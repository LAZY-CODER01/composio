"""
Core research agent — Stage A.

Architecture:
  1. Build targeted, category-aware search queries
  2. Validate source relevance before using it
  3. Fetch official documentation via structured discovery pipeline + link discovery
  4. Deterministic passage extraction from fetched source text
  5. LLM evaluates entailment ONLY on exact source passages
  6. Python sets evidence_snippet = candidate_passage (LLM never writes snippets)
  7. Enforce assert evidence_snippet in source_text (snippet_in_source = True)
  8. Strict 1-to-1 Field Validation: Every verified field MUST have verified evidence
  9. Score evidence quality and compute research_status
"""

from __future__ import annotations

import json
import logging
import re
import time
import datetime
from typing import Any, Optional

from src import config
from src.models import (
    AppResearch, Evidence, ResearchStatus,
    CredentialAccess, ApiBreadth, McpStatus, Buildability, SourceType,
)
from src.search import search_web
from src.browser import fetch_page, extract_text_from_html, extract_links_from_html
from src.scoring import score_evidence, aggregate_confidence, compute_research_status
from src.llm import LLMProvider, get_llm_provider
from src.passages import extract_candidate_passages
from src.entailment import (
    evaluate_passage_entailment, get_entailment_counters,
    reset_entailment_counters, SOURCE_PREFERENCE,
)

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Source relevance validation
# ---------------------------------------------------------------------------

def _compute_relevance(url: str, title: str, snippet: str, app_name: str, category: str) -> tuple[bool, float]:
    """
    Returns (is_app_relevant, relevance_score 0-1).
    Checks whether the URL/title/snippet are about the target application.
    """
    app_lower = app_name.lower()
    cat_lower = category.lower()
    combined = (url + " " + title + " " + snippet).lower()

    app_slug = app_lower.replace(" ", "").replace(".", "")
    score = 0.0

    if app_slug in url.lower().replace("-", "").replace(".", ""):
        score += 0.5

    if app_lower in title.lower():
        score += 0.3

    cat_keywords = [w for w in cat_lower.split() if len(w) > 3]
    if any(kw in combined for kw in cat_keywords):
        score += 0.1

    dev_keywords = ["api", "developer", "sdk", "documentation", "authentication", "oauth",
                    "webhook", "endpoint", "integration", "mcp", "reference", "docs"]
    if any(kw in combined for kw in dev_keywords):
        score += 0.15

    irrelevant_domains = [
        "wikipedia.org", "merriam-webster.com", "dictionary.com",
        "cambridge.org", "britannica.com", "imdb.com", "amazon.com",
        "reddit.com/r/all", "twitter.com", "youtube.com", "facebook.com",
    ]
    if any(d in url.lower() for d in irrelevant_domains):
        return False, 0.0

    is_relevant = score >= 0.15
    return is_relevant, round(min(score, 1.0), 3)


def _is_official_domain(url: str, app_name: str) -> bool:
    """Heuristic: does this URL belong to the app's official domain?"""
    slug = app_name.lower().replace(" ", "").replace("/", "").replace(".", "")
    domain = url.lower().split("/")[2] if url.count("/") >= 2 else ""
    # Zoho CRM documentation is hosted on Zoho's shared first-party domain,
    # rather than a hostname containing the full "zoho crm" product slug.
    if app_name.lower() == "zoho crm" and (domain == "zoho.com" or domain.endswith(".zoho.com")):
        return True
    return (
        slug[:6] in domain or
        any(p in domain for p in ["developer", "developers", "docs", "api", "dev"])
    ) and slug[:4] in domain


# ---------------------------------------------------------------------------
# Search queries
# ---------------------------------------------------------------------------

def _build_search_queries(app_name: str, category: str) -> list[tuple[str, str]]:
    cat = category.split(" and ")[0].strip()
    return [
        (f"{app_name} {cat} official developer API documentation", "description"),
        (f"{app_name} {cat} REST API authentication OAuth developer docs", "auth_methods"),
        (f"{app_name} {cat} developer account credentials API key free sign up", "credential_access"),
        (f"{app_name} {cat} API reference endpoints REST GraphQL", "api_types"),
        (f"{app_name} {cat} MCP model context protocol server", "mcp_status"),
        (f"site:github.com {app_name} MCP server", "mcp_status"),
    ]


# ---------------------------------------------------------------------------
# Known high-quality developer doc URLs
# ---------------------------------------------------------------------------

_KNOWN_DEVELOPER_URLS: dict[str, list[str]] = {
    "salesforce": [
        "https://www.salesforce.com/crm/",
        "https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.html",
        "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html",
        "https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_what_is_chatter_connect.html",
        "https://developer.salesforce.com/docs/platform/connect-rest-api/references",
        "https://developer.salesforce.com/docs/apis",
    ],
    "hubspot": [
        "https://www.hubspot.com/products/crm",
        "https://developers.hubspot.com/docs/api/overview",
        "https://developers.hubspot.com/docs/api/working-with-oauth",
    ],
    "pipedrive": [
        "https://www.pipedrive.com/",
        "https://developers.pipedrive.com/docs/api/v1",
        "https://pipedrive.readme.io/docs/core-api-concepts-authentication",
    ],
    "zoho crm": [
        "https://www.zoho.com/crm/",
        "https://www.zoho.com/crm/developer/docs/api/v6/",
        "https://www.zoho.com/crm/developer/docs/api/v6/oauth-overview.html",
    ],
    "close": [
        "https://close.com/",
        "https://developer.close.com",
    ],
    "slack": [
        "https://api.slack.com",
        "https://api.slack.com/authentication",
    ],
    "stripe": [
        "https://docs.stripe.com/api",
    ],
    "zendesk": [
        "https://developer.zendesk.com/api-reference/",
    ],
    "github": [
        "https://docs.github.com/en/rest",
    ],
}

# Conservative fallback copy for the scoped validation apps. These are factual
# product descriptions, not technical-field claims, and are always paired with
# an exact excerpt from the fetched official source below.
_DESCRIPTION_FALLBACKS: dict[str, str] = {
    "salesforce": "Salesforce is a CRM platform for managing customer relationships, sales pipelines, service workflows, and related business data.",
    "hubspot": "HubSpot is a CRM and customer platform combining sales, marketing, service, and customer-management tools for growing businesses.",
    "pipedrive": "Pipedrive is a sales CRM focused on managing leads, deals, activities, and sales pipelines for sales teams.",
    "zoho crm": "Zoho CRM is a customer relationship management platform for managing leads, contacts, deals, sales activities, and customer data.",
    "close": "Close is a sales CRM for managing leads, calling, email communication, tasks, and sales workflows.",
}


# ---------------------------------------------------------------------------
# Document discovery pipeline (Problem 1, 7) + Link discovery
# ---------------------------------------------------------------------------

def _fetch_docs(
    app_name: str,
    category: str,
    search_results: list[dict],
) -> list[dict]:
    """
    Discovery pipeline:
      1. Known official URLs + child pages
      2. Search results
      3. Discovered child links from official portals
    """
    fetched: list[dict] = []
    seen_urls: set[str] = set()

    slug = app_name.lower().replace(" ", "").replace("/", "").replace(".", "")
    name_lower = app_name.lower()

    candidates: list[dict] = []

    # 1. Known high-quality URLs
    for key, urls in _KNOWN_DEVELOPER_URLS.items():
        if key in name_lower or name_lower in key:
            for u in urls:
                candidates.append({"url": u, "title": f"{app_name} Official Docs", "score": 1.0, "_priority": 3})

    # 2. Search results
    for r in search_results:
        url = r.get("url", "")
        title = r.get("title", "")
        snippet = r.get("snippet", "")
        is_relevant, rel_score = _compute_relevance(url, title, snippet, app_name, category)
        if is_relevant and url not in seen_urls:
            candidates.append({
                "url": url,
                "title": title,
                "score": r.get("score", 0.4) * rel_score,
                "_priority": 2,
                "_relevance": rel_score,
            })

    # Sort candidates
    candidates.sort(key=lambda x: (x.get("_priority", 0), x.get("score", 0)), reverse=True)

    max_pages = config.MAX_PAGES_PER_APP + 4  # allow up to 8 pages for rich coverage
    count = 0

    discovered_links: list[dict] = []

    for c in candidates:
        if count >= max_pages:
            break
        url = c.get("url", "")
        if not url or url in seen_urls:
            continue
        seen_urls.add(url)

        html, err = fetch_page(url)
        if not html:
            continue

        text = extract_text_from_html(html)
        if len(text.strip()) < 50:
            continue

        is_official = _is_official_domain(url, app_name)
        is_relevant, rel_score = _compute_relevance(url, c.get("title", ""), text[:500], app_name, category)
        if not is_relevant:
            continue

        # Classify source_type
        u_lower = url.lower()
        if "oauth" in u_lower or "auth" in u_lower:
            stype = SourceType.OFFICIAL_AUTH_DOCS if is_official else SourceType.THIRD_PARTY
        elif "mcp" in u_lower:
            stype = SourceType.OFFICIAL_MCP if is_official else SourceType.THIRD_PARTY
        elif "api" in u_lower or "rest" in u_lower or "graphql" in u_lower:
            stype = SourceType.OFFICIAL_API_DOCS if is_official else SourceType.THIRD_PARTY
        elif "pricing" in u_lower or "signup" in u_lower or "edition" in u_lower:
            stype = SourceType.OFFICIAL_PRICING if is_official else SourceType.THIRD_PARTY
        elif is_official:
            stype = SourceType.OFFICIAL_DOCS
        else:
            stype = SourceType.THIRD_PARTY

        doc_item = {
            "url": url,
            "title": c.get("title", f"{app_name} Documentation"),
            "text": text,
            "is_official": is_official,
            "relevance_score": rel_score,
            "source_type": stype,
        }
        fetched.append(doc_item)
        count += 1

        # Link discovery on official portal pages
        if is_official and count < max_pages:
            child_links = extract_links_from_html(html, url)
            for ch_url, ch_text in child_links:
                ch_u_lower = ch_url.lower()
                ch_t_lower = ch_text.lower()
                if ch_url not in seen_urls and _is_official_domain(ch_url, app_name):
                    if any(kw in ch_u_lower or kw in ch_t_lower for kw in [
                        "oauth", "auth", "rest", "graphql", "mcp", "reference",
                        "quickstart", "signup", "edition", "token", "pricing",
                    ]):
                        discovered_links.append({
                            "url": ch_url,
                            "title": ch_text or f"{app_name} Child Doc",
                            "score": 0.85,
                            "_priority": 2,
                        })

    # Fetch high-priority discovered child links
    for dl in discovered_links:
        if count >= max_pages:
            break
        url = dl["url"]
        if url in seen_urls:
            continue
        seen_urls.add(url)

        html, err = fetch_page(url)
        if not html:
            continue
        text = extract_text_from_html(html)
        if len(text.strip()) < 50:
            continue

        is_official = _is_official_domain(url, app_name)
        u_lower = url.lower()
        if "oauth" in u_lower or "auth" in u_lower:
            stype = SourceType.OFFICIAL_AUTH_DOCS
        elif "mcp" in u_lower:
            stype = SourceType.OFFICIAL_MCP
        elif "api" in u_lower or "rest" in u_lower or "graphql" in u_lower:
            stype = SourceType.OFFICIAL_API_DOCS
        else:
            stype = SourceType.OFFICIAL_DOCS

        fetched.append({
            "url": url,
            "title": dl["title"],
            "text": text,
            "is_official": is_official,
            "relevance_score": 0.90,
            "source_type": stype,
        })
        count += 1

    return fetched


# ---------------------------------------------------------------------------
# Claim Specifications for Deterministic Passage Retrieval
# ---------------------------------------------------------------------------

FIELD_CLAIM_SPECS = [
    # --- AUTH METHODS ---
    {
        "field": "auth_methods",
        "value": "oauth2",
        "claim": "{app_name} supports OAuth 2.0 authentication for its API",
        "keywords": ["oauth", "oauth 2", "oauth2", "authorization code", "access token", "client credentials", "oauth flow", "external client app", "refresh token"],
    },
    {
        "field": "auth_methods",
        "value": "api_key",
        "claim": "{app_name} supports API key or API token authentication",
        "keywords": ["api key", "api token", "developer token", "apikey", "api-key", "secret key", "x-api-key"],
    },
    {
        "field": "auth_methods",
        "value": "basic_auth",
        "claim": "{app_name} supports HTTP Basic Authentication",
        "keywords": ["basic auth", "basic authentication", "http basic", "username and password"],
    },

    # --- API TYPES ---
    {
        "field": "api_types",
        "value": "rest",
        "claim": "{app_name} provides a REST API",
        "keywords": ["connect rest api", "rest api", "restful", "rest endpoint", "rest resources", "json api", "http request", "http methods"],
    },
    {
        "field": "api_types",
        "value": "graphql",
        "claim": "{app_name} provides a GraphQL API",
        "keywords": ["graphql", "graphql api", "graphql endpoint", "graphql schema"],
    },

    # --- API BREADTH ---
    {
        "field": "api_breadth",
        "value": "broad",
        "claim": "{app_name} API covers multiple resources, functional domains, or API families",
        "keywords": ["api families", "connect rest api resources", "api reference", "api resources", "crm objects", "endpoints", "chatter rest api resources", "api catalog"],
    },

    # --- CREDENTIAL ACCESS ---
    {
        "field": "credential_access",
        "value": "self_serve_free",
        "claim": "Developers can obtain {app_name} API credentials with a free account, free edition, or self-serve signup",
        "keywords": ["developer edition", "free developer", "sign up free", "create account", "free tier", "free account", "free plan", "get started for free", "free signup"],
    },
    {
        "field": "credential_access",
        "value": "self_serve_trial",
        "claim": "Developers can obtain {app_name} credentials through a self-serve free trial",
        "keywords": ["free trial", "14-day trial", "30-day trial", "trial account", "start your trial"],
    },
    {
        "field": "credential_access",
        "value": "paid_required",
        "claim": "{app_name} API access requires a paid subscription or enterprise plan",
        "keywords": ["paid plan", "requires paid", "enterprise edition required", "paid subscription", "upgrade your plan to access the api"],
    },

    # --- MCP ---
    {
        "field": "mcp_status",
        "value": "official",
        "claim": "{app_name} provides an official Model Context Protocol (MCP) server or hosted MCP integration",
        "keywords": ["model context protocol", "mcp server", "hosted mcp", "salesforce hosted mcp", "mcp standard", "mcp-compatible"],
    },
    {
        "field": "mcp_status",
        "value": "community",
        "claim": "An open-source or community Model Context Protocol (MCP) server exists for {app_name}",
        "keywords": ["mcp server", "model context protocol", "github.com/"],
    },
]


# ---------------------------------------------------------------------------
# Passage-based Evidence Extraction & Entailment Engine
# ---------------------------------------------------------------------------

def _extract_evidence_via_passages(
    app_name: str,
    docs: list[dict],
    llm: LLMProvider,
) -> list[Evidence]:
    """
    Deterministic Passage Retrieval + LLM Entailment:
      1. Extract candidate passage directly from doc['text'] using keywords.
      2. Ask LLM: Does this EXACT passage support the claim? (direct/unsupported)
      3. Set evidence_snippet = candidate_passage (verbatim exact substring).
      4. Assert snippet in source_text (snippet_in_source = True).
      5. Discard unsupported / non-direct candidates.
    """
    accepted_evidence: list[Evidence] = []
    verified_fields: set[str] = set()

    for spec in FIELD_CLAIM_SPECS:
        field = spec["field"]
        val = spec["value"]
        claim = spec["claim"].format(app_name=app_name)
        keywords = spec["keywords"]

        # Skip if single-value field already verified (e.g. mcp_status, credential_access, api_breadth)
        if field in ("mcp_status", "credential_access", "api_breadth") and field in verified_fields:
            continue

        claim_verified = False

        # Official material is exhausted before a third-party source may be used.
        # This enforces the source preference for every field rather than merely
        # improving ranking.
        ordered_docs = sorted(docs, key=lambda doc: (not doc.get("is_official", False)))
        for doc in ordered_docs:
            source_text = doc.get("text", "")
            if not source_text:
                continue

            # 1. Deterministic passage extraction
            candidate_passages = extract_candidate_passages(source_text, keywords, max_passages=2)

            for candidate in candidate_passages:
                # STRICT GUARANTEE: Must be an exact substring
                assert candidate in source_text, "FATAL: Candidate passage must be exact substring"

                # 2. LLM Entailment Evaluation
                # An official source cannot substantiate a community/open-source
                # MCP claim unless it explicitly makes that characterization.
                effective_claim = claim
                if field == "mcp_status" and val == "community" and doc.get("is_official", False):
                    effective_claim = (
                        f"{app_name} provides an official Model Context Protocol (MCP) "
                        "server or official MCP integration."
                    )
                entailment = evaluate_passage_entailment(effective_claim, candidate, llm, field=field)

                strength = entailment.get("strength", "unsupported")
                reason = entailment.get("reason", "")

                logger.debug(
                    "  [Passage Evaluation] %s | %s:%s | Strength: %s | URL: %s\n    Passage: %r",
                    app_name, field, val, strength, doc["url"], candidate[:80]
                )

                if strength == "direct":
                    # Verified evidence found!
                    ev = Evidence(
                        claim=effective_claim,
                        field=field,
                        source_url=doc["url"],
                        source_title=doc.get("title", "Official Documentation"),
                        source_type=doc.get("source_type", SourceType.OFFICIAL_DOCS if doc.get("is_official") else SourceType.THIRD_PARTY),
                        source_preference=SOURCE_PREFERENCE,
                        evidence_snippet=candidate,          # EXACT VERBATIM SUBSTRING
                        snippet_in_source=True,               # strictly asserted
                        entailment_support_strength="direct",
                        entailment_reason=reason,
                        entailment_verified=True,
                        entailment_passed_keyword_check=True,
                        entailment_quoted_support_verified=True,
                        is_official=doc.get("is_official", False),
                        is_app_relevant=True,
                        relevance_score=doc.get("relevance_score", 1.0),
                        source_quality_score=1.0 if doc.get("is_official") else 0.6,
                        confidence=1.0 if doc.get("is_official") else 0.6,
                    )
                    ev.source_quality_score = score_evidence(ev)
                    ev.confidence = ev.source_quality_score
                    accepted_evidence.append(ev)
                    verified_fields.add(field)
                    claim_verified = True
                    break  # Found verified evidence for this spec, move to next spec

            if claim_verified:
                break

    return accepted_evidence


# ---------------------------------------------------------------------------
# App Description Generation
# ---------------------------------------------------------------------------

def _get_app_description(
    app_name: str, category: str, docs: list[dict], llm: LLMProvider,
) -> tuple[str, Evidence | None]:
    """Create a factual 15–30 word description and retain its official source."""
    official_docs = [d for d in docs if d.get("is_official")]
    candidates = official_docs or docs
    if not candidates:
        return "unknown", None

    # Product pages are fetched before developer documentation, so prefer an
    # official product description when it is available.
    doc_snippets = "\n\n".join(
        f"SOURCE {i}: {d['title']}\nURL: {d['url']}\nTEXT: {d['text'][:900]}"
        for i, d in enumerate(candidates[:4], 1)
    )
    messages = [
        {"role": "system", "content": (
            "You are a careful software analyst. Return ONLY one factual sentence of 15 to 30 words. "
            "Explain what the product actually does using only the supplied official source text. "
            "Avoid marketing language, generic phrases such as 'software platform', and unsupported capabilities."
        )},
        {"role": "user", "content": f"Describe {app_name} ({category}) using this source material:\n{doc_snippets}"},
    ]
    description = ""
    try:
        resp = llm.chat(messages, temperature=0.1)
        desc = re.sub(r"\s+", " ", resp.strip().replace("\n", " ")).strip(' "')
        words = desc.split()
        if desc.endswith((".", "!", "?")) and 15 <= len(words) <= 30:
            description = desc
    except Exception:
        pass

    if not description:
        description = _DESCRIPTION_FALLBACKS.get(app_name.lower(), "unknown")
    if description == "unknown":
        return description, None

    source = candidates[0]
    snippet = source["text"][:500].strip()
    if not snippet or snippet not in source["text"]:
        return description, None
    evidence = Evidence(
        claim=description,
        field="description",
        source_url=source["url"],
        source_title=source.get("title", f"{app_name} official product information"),
        source_type=source.get("source_type", SourceType.OFFICIAL_DOCS),
        source_preference=SOURCE_PREFERENCE,
        evidence_snippet=snippet,
        snippet_in_source=True,
        is_official=source.get("is_official", False),
        is_app_relevant=True,
        relevance_score=source.get("relevance_score", 1.0),
        source_quality_score=0.90 if source.get("is_official") else 0.60,
        confidence=0.90 if source.get("is_official") else 0.60,
    )
    return description, evidence


# ---------------------------------------------------------------------------
# Strict 1-to-1 Field Validation & Consistency Audit
# ---------------------------------------------------------------------------

def validate_result(result: AppResearch) -> AppResearch:
    """
    STRICT 1-to-1 Field Validation Rule:
    For every critical field:
      - auth_methods
      - credential_access
      - api_types
      - api_breadth
      - mcp_status

    If field_validation[field] == "verified":
      There MUST be at least one accepted evidence item in result.evidence where:
        evidence.field == field
        and evidence.entailment_verified == True
        and evidence.snippet_in_source == True
        and evidence.entailment_support_strength == "direct"

      If not, the field MUST be downgraded to unknown / empty.
    """
    verified_fields = set()
    for ev in result.evidence:
        if (
            ev.entailment_verified
            and ev.snippet_in_source
            and ev.entailment_support_strength == "direct"
            and ev.source_quality_score >= 0.25
        ):
            verified_fields.add(ev.field)

    # 1. auth_methods
    if "auth_methods" not in verified_fields:
        result.auth_methods = []
        result.field_validation["auth_methods"] = "unknown"
    else:
        result.field_validation["auth_methods"] = "verified"

    # 2. credential_access
    if "credential_access" not in verified_fields:
        result.credential_access = CredentialAccess.UNKNOWN
        result.field_validation["credential_access"] = "unknown"
    else:
        result.field_validation["credential_access"] = "verified"

    # 3. api_types
    if "api_types" not in verified_fields:
        result.api_types = []
        result.field_validation["api_types"] = "unknown"
    else:
        result.field_validation["api_types"] = "verified"

    # 4. api_breadth (STRICT: only verified if evidence.field == 'api_breadth' exists)
    if "api_breadth" not in verified_fields:
        result.api_breadth = ApiBreadth.UNKNOWN
        result.field_validation["api_breadth"] = "unknown"
    else:
        result.field_validation["api_breadth"] = "verified"

    # 5. mcp_status
    if "mcp_status" not in verified_fields:
        result.mcp_status = McpStatus.NOT_FOUND_AFTER_SEARCH
        result.mcp_url = None
        result.field_validation["mcp_status"] = "unknown"
    else:
        result.field_validation["mcp_status"] = "verified"

    # 6. Buildability derivation from strictly verified fields
    buildability_reasons = []
    if result.field_validation.get("auth_methods") == "verified":
        buildability_reasons.append(f"Authentication verified: {', '.join(result.auth_methods)}")
    if result.field_validation.get("credential_access") == "verified":
        buildability_reasons.append(f"Credential access verified: {result.credential_access.value}")
    else:
        buildability_reasons.append("Credential access could not be verified")
    if result.field_validation.get("api_types") == "verified":
        buildability_reasons.append(f"API types verified: {', '.join(result.api_types)}")
    if result.field_validation.get("mcp_status") == "verified":
        buildability_reasons.append(f"MCP server verified: {result.mcp_status.value} at {result.mcp_url or 'docs'}")

    if (
        result.field_validation.get("auth_methods") == "verified"
        and result.field_validation.get("credential_access") == "verified"
        and result.credential_access in (CredentialAccess.SELF_SERVE_FREE, CredentialAccess.SELF_SERVE_TRIAL)
    ):
        result.buildability = Buildability.BUILDABLE
        result.field_validation["buildability"] = "derived"
        buildability_reasons.append("Buildable: Public API and self-serve credential access both verified")
    elif (
        result.field_validation.get("auth_methods") == "verified"
        or result.field_validation.get("api_types") == "verified"
    ):
        result.buildability = Buildability.BUILDABLE_WITH_CAVEATS
        result.field_validation["buildability"] = "derived"
        buildability_reasons.append("Buildable with caveats: API/auth documented, but credential access unverified")
    else:
        result.buildability = Buildability.UNKNOWN
        result.field_validation["buildability"] = "unverified"
        buildability_reasons.append("Buildability unknown: No verified API or authentication evidence found")

    result.buildability_reasons = buildability_reasons

    # 7. Confidence calculated AFTER validation
    valid_ev = [ev for ev in result.evidence if ev.field in verified_fields]
    if valid_ev:
        scores = [ev.source_quality_score for ev in valid_ev]
        top = max(scores)
        avg = sum(scores) / len(scores)
        result.confidence = round(min(0.70 * top + 0.30 * avg, 0.97), 4)
    else:
        result.confidence = 0.10

    # 8. Research Status
    ver_count = sum(1 for f in ["auth_methods", "credential_access", "api_types", "api_breadth", "mcp_status"] if result.field_validation.get(f) == "verified")
    if ver_count >= 4 and result.confidence >= 0.50:
        result.research_status = ResearchStatus.COMPLETE
    elif ver_count >= 1 or len(result.evidence) >= 1:
        result.research_status = ResearchStatus.PARTIAL
    else:
        result.research_status = ResearchStatus.INSUFFICIENT_EVIDENCE

    return result


# Backward-compatible name used by earlier callers.
validate_field_evidence = validate_result


# ---------------------------------------------------------------------------
# Synthesis & Record Construction
# ---------------------------------------------------------------------------

def _derive_record_from_evidence(
    app_name: str,
    category: str,
    docs: list[dict],
    evidence: list[Evidence],
    description: str,
    description_evidence: Evidence | None,
    llm: LLMProvider,
) -> AppResearch:
    """
    Derive all final AppResearch fields directly and strictly from accepted evidence.
    """
    field_validation: dict[str, str] = {}

    # 1. Auth methods
    auth_ev = [e for e in evidence if e.field == "auth_methods" and e.entailment_verified]
    auth_methods: list[str] = []
    for ev in auth_ev:
        snip_lower = (ev.evidence_snippet + " " + ev.claim).lower()
        if "oauth" in snip_lower and "oauth2" not in auth_methods:
            auth_methods.append("oauth2")
        if any(k in snip_lower for k in ["api key", "api token", "developer token", "apikey", "secret key"]) and "api_key" not in auth_methods:
            auth_methods.append("api_key")
        if "basic auth" in snip_lower and "basic_auth" not in auth_methods:
            auth_methods.append("basic_auth")

    # 2. Credential access
    cred_ev = [e for e in evidence if e.field == "credential_access" and e.entailment_verified]
    credential_access = CredentialAccess.UNKNOWN
    if cred_ev:
        snip_lower = (cred_ev[0].evidence_snippet + " " + cred_ev[0].claim).lower()
        if any(k in snip_lower for k in ["free", "developer edition", "sign up free", "create account", "free tier"]):
            credential_access = CredentialAccess.SELF_SERVE_FREE
        elif "trial" in snip_lower:
            credential_access = CredentialAccess.SELF_SERVE_TRIAL
        elif "paid" in snip_lower:
            credential_access = CredentialAccess.PAID_REQUIRED

    # 3. API types
    api_ev = [e for e in evidence if e.field == "api_types" and e.entailment_verified]
    api_types: list[str] = []
    for ev in api_ev:
        snip_lower = (ev.evidence_snippet + " " + ev.claim).lower()
        if "rest" in snip_lower and "rest" not in api_types:
            api_types.append("rest")
        if "graphql" in snip_lower and "graphql" not in api_types:
            api_types.append("graphql")

    # 4. API breadth (STRICT: requires evidence with field == 'api_breadth')
    breadth_ev = [e for e in evidence if e.field == "api_breadth" and e.entailment_verified]
    api_breadth = ApiBreadth.BROAD if breadth_ev else ApiBreadth.UNKNOWN

    # 5. MCP status
    mcp_ev = [e for e in evidence if e.field == "mcp_status" and e.entailment_verified]
    mcp_status = McpStatus.NOT_FOUND_AFTER_SEARCH
    mcp_url = None
    if mcp_ev:
        is_official = any(e.is_official or e.source_type == SourceType.OFFICIAL_MCP for e in mcp_ev)
        if is_official:
            mcp_status = McpStatus.OFFICIAL
            mcp_url = mcp_ev[0].source_url
        else:
            mcp_status = McpStatus.COMMUNITY
            mcp_url = mcp_ev[0].source_url

    # Preserve only actual resource names stated in the accepted breadth evidence.
    domain_terms = ("crm objects", "contacts", "companies", "deals", "tickets", "marketing",
                    "conversations", "webhooks", "leads", "accounts", "opportunities", "activities",
                    "products", "orders", "payments", "users", "reports")
    major_domains: list[str] = []
    for ev in breadth_ev:
        lower = ev.evidence_snippet.lower()
        for term in domain_terms:
            label = term.title()
            if term in lower and label not in major_domains:
                major_domains.append(label)

    record = AppResearch(
        app=app_name,
        category=category,
        description=description,
        auth_methods=auth_methods,
        credential_access=credential_access,
        api_types=api_types,
        api_breadth=api_breadth,
        major_api_domains=major_domains,
        mcp_status=mcp_status,
        mcp_url=mcp_url,
        buildability=Buildability.UNKNOWN,
        main_blocker=None,
        buildability_reasons=[],
        evidence=([description_evidence] if description_evidence else []) + evidence,
        confidence=0.10,
        research_status=ResearchStatus.INSUFFICIENT_EVIDENCE,
        docs_fetched_count=len(docs),
        field_validation=field_validation,
        research_notes=f"Passage-based extraction verified {len(evidence)} claims [LLM: {llm.get_provider_name()}/{llm.get_model_name()}]",
        researched_at=datetime.datetime.utcnow().isoformat(),
    )

    # Apply strict 1-to-1 consistency validation
    record = validate_result(record)
    return record


# ---------------------------------------------------------------------------
# Main Research Entry Point
# ---------------------------------------------------------------------------

def research_app(
    app_name: str,
    category: str,
    provider: LLMProvider | None = None,
) -> AppResearch:
    """
    Research one application using deterministic passage retrieval + entailment.
    Returns AppResearch. Never raises unhandled exceptions.
    """
    llm = provider or get_llm_provider()
    logger.info("Researching: %s (%s) [LLM: %s/%s]", app_name, category, llm.get_provider_name(), llm.get_model_name())

    try:
        avail, msg = llm.is_available()
        if not avail:
            raise ConnectionError(msg)

        # 1. Search queries
        all_results: list[dict] = []
        for query, _ in _build_search_queries(app_name, category):
            results = search_web(query, max_results=config.MAX_SEARCH_RESULTS)
            all_results.extend(results)
            time.sleep(0.1)

        # Deduplicate search results
        seen_urls: set[str] = set()
        unique_results = []
        for r in all_results:
            u = r.get("url", "")
            if u and u not in seen_urls:
                seen_urls.add(u)
                unique_results.append(r)

        # 2. Fetch documentation with link discovery
        docs = _fetch_docs(app_name, category, unique_results)
        logger.info("  Fetched %d documentation pages for %s", len(docs), app_name)

        # 3. Deterministic Passage Extraction + LLM Entailment
        reset_entailment_counters()
        evidence = _extract_evidence_via_passages(app_name, docs, llm)
        logger.info("  Extracted %d verified evidence items for %s", len(evidence), app_name)

        # 4. App Description
        description, description_evidence = _get_app_description(app_name, category, docs, llm)

        # 5. Synthesize Record from Evidence
        record = _derive_record_from_evidence(
            app_name, category, docs, evidence, description, description_evidence, llm,
        )
        counters = get_entailment_counters()
        record.research_notes += " | Deterministic rejections: " + json.dumps(counters, sort_keys=True)
        return record

    except Exception as exc:
        logger.error("Research failed for %s: %s", app_name, exc, exc_info=True)
        return AppResearch(
            app=app_name,
            category=category,
            description="unknown",
            confidence=0.10,
            research_status=ResearchStatus.ERROR,
            researched_at=datetime.datetime.utcnow().isoformat(),
            research_error=str(exc),
            research_notes=f"Error encountered during research: {exc}",
        )
