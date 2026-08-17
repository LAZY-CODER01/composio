"""
HTTP page fetcher with:
  - requests-based fast path (static HTML)
  - Playwright fallback for JS-heavy pages
  - redirect following
  - rate-limit back-off
  - configurable timeout
  - graceful failure (never crashes the pipeline)
"""

from __future__ import annotations

import logging
import time
from typing import Optional

import requests
from requests.exceptions import RequestException

from src import config

logger = logging.getLogger(__name__)

_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (compatible; AppResearchBot/1.0; "
        "+https://github.com/app-research-agent)"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}


def _fetch_static(url: str, timeout: int) -> Optional[str]:
    """Fetch URL with requests. Returns text or None."""
    try:
        resp = requests.get(
            url,
            headers=_HEADERS,
            timeout=timeout,
            allow_redirects=True,
        )
        if resp.status_code == 429:
            retry_after = int(resp.headers.get("Retry-After", "10"))
            logger.warning("Rate limited by %s; waiting %ds", url, retry_after)
            time.sleep(retry_after)
            resp = requests.get(url, headers=_HEADERS, timeout=timeout, allow_redirects=True)

        if resp.status_code == 200:
            return resp.text
        logger.warning("HTTP %s fetching %s", resp.status_code, url)
        return None
    except RequestException as exc:
        logger.warning("Request failed for %s: %s", url, exc)
        return None


def _fetch_playwright(url: str, timeout: int) -> Optional[str]:
    """Fetch a JS-heavy page using Playwright (Chromium headless)."""
    try:
        from playwright.sync_api import sync_playwright, TimeoutError as PWTimeout  # type: ignore

        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True)
            page = browser.new_page()
            page.set_extra_http_headers({"User-Agent": _HEADERS["User-Agent"]})
            try:
                page.goto(url, timeout=timeout * 1000, wait_until="domcontentloaded")
                content = page.content()
            except PWTimeout:
                logger.warning("Playwright timeout fetching %s", url)
                content = None
            finally:
                browser.close()
        return content
    except Exception as exc:
        logger.warning("Playwright fetch failed for %s: %s", url, exc)
        return None


def fetch_page(url: str, use_playwright: bool = False) -> tuple[Optional[str], Optional[str]]:
    """
    Fetch a web page.  Returns (html_text, error_message).
    Tries static fetch first; falls back to Playwright if use_playwright=True
    or if the static result looks like a JS-render-required page.
    """
    timeout = config.REQUEST_TIMEOUT_SEC
    html = _fetch_static(url, timeout)

    # Detect pages that need JS rendering
    needs_js = (
        html is not None
        and len(html) < 2000
        and (
            "enable javascript" in html.lower()
            or "you need to enable javascript" in html.lower()
            or "<noscript>" in html.lower()
        )
    )

    if (html is None or needs_js) and use_playwright:
        logger.info("Falling back to Playwright for %s", url)
        html = _fetch_playwright(url, timeout)

    if html is None:
        return None, f"Failed to fetch {url}"
    return html, None


def extract_text_from_html(html: str) -> str:
    """
    Lightly strip HTML tags and return readable text (< 8000 chars).
    Uses BeautifulSoup when available, regex fallback otherwise.
    """
    try:
        from bs4 import BeautifulSoup  # type: ignore
        soup = BeautifulSoup(html, "html.parser")
        # Remove script and style elements
        for tag in soup(["script", "style", "nav", "footer", "header"]):
            tag.decompose()
        text = soup.get_text(separator=" ", strip=True)
    except ImportError:
        import re
        text = re.sub(r"<[^>]+>", " ", html)

    # Collapse whitespace and truncate
    import re
    text = re.sub(r"\s+", " ", text).strip()
    return text[:8000]


def extract_links_from_html(html: str, base_url: str) -> list[tuple[str, str]]:
    """
    Extract (absolute_url, anchor_text) links from HTML.
    Resolves relative links using base_url.
    """
    if not html:
        return []
    import urllib.parse
    try:
        from bs4 import BeautifulSoup
        soup = BeautifulSoup(html, "html.parser")
        links = []
        seen = set()
        for a in soup.find_all("a", href=True):
            raw_href = a["href"].strip()
            if not raw_href or raw_href.startswith(("#", "javascript:", "mailto:", "tel:")):
                continue
            abs_url = urllib.parse.urljoin(base_url, raw_href)
            # Remove hash fragment
            abs_url = abs_url.split("#")[0]
            if abs_url and abs_url.startswith("http") and abs_url not in seen:
                seen.add(abs_url)
                text = a.get_text(separator=" ", strip=True)
                links.append((abs_url, text))
        return links
    except Exception as exc:
        logger.debug("extract_links_from_html error: %s", exc)
        return []
