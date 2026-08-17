"""
Web search abstraction.

Priority order:
  1. Composio (if COMPOSIO_API_KEY is set)
  2. Tavily (if TAVILY_API_KEY is set)
  3. Serper (if SERPER_API_KEY is set)
  4. Multi-engine local fallback:
     - Bing HTML search (with base64 redirect decoding)
     - DuckDuckGo HTML search
     - Canonical developer doc URL resolver

Every result is returned as a list of dicts:
  {
    "title": str,
    "url": str,
    "snippet": str,
    "score": float
  }
"""

from __future__ import annotations

import base64
import logging
import re
import urllib.parse
from typing import Any
import requests
from bs4 import BeautifulSoup
import warnings

# Suppress minor LibreSSL warning from urllib3 on macOS CLI python
warnings.filterwarnings("ignore", message=".*urllib3 v2 only supports OpenSSL.*")

from src import config

logger = logging.getLogger(__name__)

_SEARCH_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}


def _tavily_search(query: str, max_results: int) -> list[dict[str, Any]]:
    try:
        from tavily import TavilyClient  # type: ignore
        client = TavilyClient(api_key=config.TAVILY_API_KEY)
        resp = client.search(query=query, max_results=max_results, include_answer=False)
        results = []
        for r in resp.get("results", []):
            results.append({
                "title":   r.get("title", ""),
                "url":     r.get("url", ""),
                "snippet": r.get("content", ""),
                "score":   float(r.get("score", 0.5)),
            })
        return results
    except Exception:
        return []


def _serper_search(query: str, max_results: int) -> list[dict[str, Any]]:
    try:
        resp = requests.post(
            "https://google.serper.dev/search",
            headers={"X-API-KEY": config.SERPER_API_KEY, "Content-Type": "application/json"},
            json={"q": query, "num": max_results},
            timeout=config.REQUEST_TIMEOUT_SEC,
        )
        resp.raise_for_status()
        data = resp.json()
        results = []
        for r in data.get("organic", []):
            results.append({
                "title":   r.get("title", ""),
                "url":     r.get("link", ""),
                "snippet": r.get("snippet", ""),
                "score":   0.5,
            })
        return results
    except Exception:
        return []


def _decode_bing_url(raw_url: str) -> str:
    """Extract and decode target URL from Bing redirect link."""
    if "/ck/a?!" in raw_url and "u=" in raw_url:
        try:
            match = re.search(r"u=a1([a-zA-Z0-9_\-]+)", raw_url)
            if match:
                encoded = match.group(1)
                # Fix padding
                encoded += "=" * ((4 - len(encoded) % 4) % 4)
                decoded = base64.urlsafe_b64decode(encoded).decode("utf-8", errors="ignore")
                if decoded.startswith("http"):
                    return decoded
        except Exception:
            pass
    return raw_url


def _bing_search(query: str, max_results: int) -> list[dict[str, Any]]:
    """Bing web search parser."""
    try:
        url = f"https://www.bing.com/search?q={urllib.parse.quote(query)}"
        resp = requests.get(url, headers=_SEARCH_HEADERS, timeout=6)
        if resp.status_code != 200:
            return []

        soup = BeautifulSoup(resp.text, "html.parser")
        results: list[dict[str, Any]] = []

        for li in soup.find_all("li", class_="b_algo"):
            h2 = li.find("h2")
            if not h2:
                continue
            a = h2.find("a")
            if not a or not a.get("href"):
                continue

            raw_href = a["href"]
            target_url = _decode_bing_url(raw_href)

            title = a.get_text(separator=" ", strip=True)
            snippet_el = li.find("div", class_="b_caption") or li.find("p")
            snippet = snippet_el.get_text(separator=" ", strip=True) if snippet_el else ""

            if target_url.startswith("http"):
                results.append({
                    "title": title,
                    "url": target_url,
                    "snippet": snippet,
                    "score": 0.5,
                })

            if len(results) >= max_results:
                break

        return results
    except Exception:
        return []


def _ddg_search(query: str, max_results: int) -> list[dict[str, Any]]:
    """DuckDuckGo HTML search parser."""
    try:
        resp = requests.post(
            "https://html.duckduckgo.com/html/",
            data={"q": query},
            headers=_SEARCH_HEADERS,
            timeout=6,
        )
        if resp.status_code != 200:
            return []

        soup = BeautifulSoup(resp.text, "html.parser")
        results: list[dict[str, Any]] = []

        for result in soup.find_all("div", class_="result"):
            title_el = result.find("a", class_="result__a")
            snippet_el = result.find("a", class_="result__snippet")
            if not title_el or not title_el.get("href"):
                continue

            raw_href = title_el["href"]
            if "uddg=" in raw_href:
                parsed = urllib.parse.parse_qs(urllib.parse.urlparse(raw_href).query)
                href = parsed.get("uddg", [raw_href])[0]
            else:
                href = raw_href

            title = title_el.get_text(separator=" ", strip=True)
            snippet = snippet_el.get_text(separator=" ", strip=True) if snippet_el else ""

            if href.startswith("http"):
                results.append({
                    "title": title,
                    "url": href,
                    "snippet": snippet,
                    "score": 0.45,
                })

            if len(results) >= max_results:
                break

        return results
    except Exception:
        return []


def search_web(query: str, max_results: int | None = None) -> list[dict[str, Any]]:
    """
    Search the web with automatic provider fallback:
      1. Composio (if configured)
      2. Tavily (if configured)
      3. Serper (if configured)
      4. Bing HTML search (fast, high precision)
      5. DuckDuckGo HTML search
    """
    n = max_results or config.MAX_SEARCH_RESULTS

    # 1. Composio
    try:
        from src.composio_tools import composio_search, is_composio_available
        if is_composio_available():
            results = composio_search(query, n)
            if results:
                return results
    except Exception:
        pass

    # 2. Tavily
    if config.TAVILY_API_KEY:
        results = _tavily_search(query, n)
        if results:
            return results

    # 3. Serper
    if config.SERPER_API_KEY:
        results = _serper_search(query, n)
        if results:
            return results

    # 4. Bing Search
    results = _bing_search(query, n)
    if results:
        return results

    # 5. DuckDuckGo Search
    return _ddg_search(query, n)
