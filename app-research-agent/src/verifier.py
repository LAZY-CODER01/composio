"""
Verification Agent — Stage B.

Receives AppResearch results and independently checks:
  - Whether claims are supported by cited evidence
  - Whether auth classification is correct
  - Whether credential_access classification is correct
  - Whether buildability classification is reasonable
  - Whether MCP classification is correct
  - Whether source URLs are real and official

Produces AppVerification with corrections and verified_confidence.
Supports local Ollama LLM provider.
"""

from __future__ import annotations

import json
import logging
import datetime
from typing import Any

from src import config
from src.models import (
    AppResearch, AppVerification, ClaimVerification,
    Evidence, VerificationStatus,
)
from src.browser import fetch_page, extract_text_from_html
from src.scoring import score_evidence, aggregate_confidence
from src.llm import LLMProvider, get_llm_provider

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Verification prompt
# ---------------------------------------------------------------------------

VERIFICATION_SYSTEM_PROMPT = """You are a rigorous independent verification analyst. You are checking the work of another AI research agent.

YOUR MISSION: Determine whether each claim made about an app is actually supported by the evidence provided.

CRITICAL RULES:
1. Do NOT simply trust the original research.
2. Check each claim independently.
3. If a cited URL was fetched and the content does NOT support the claim, mark it unsupported.
4. If a URL could not be fetched, mark confidence lower.
5. If the auth method classification seems wrong based on the docs, correct it.
6. If credential_access is claimed as "self_serve_free" but the docs mention paid plans only, correct it.
7. If MCP is claimed as "official" but the mcp_url is NOT from the app's own domain/GitHub org, mark it unsupported and suggest "unknown" or the correct status.
8. Be specific about what is wrong.

VERIFICATION STATUS OPTIONS:
- supported: Evidence clearly supports the claim
- unsupported: Evidence does NOT support the claim or contradicts it
- partially_supported: Evidence partially supports but is incomplete or ambiguous
- stale: Evidence is from old documentation
- wrong_url: Cited URL doesn't contain the claimed information
- unknown: Cannot determine

MCP CLASSIFICATION — STRICT EVIDENCE REQUIRED:
- official: ONLY use this if the MCP server is published by the app's own team. The mcp_url MUST be a GitHub repo under the app's official org, or an endpoint on the app's own domain (e.g., mcp.app.com). A generic homepage or dashboard URL does NOT count.
- community: Maintained by a known open-source community contributor (not the official team)
- third_party: Built by an unaffiliated third party
- none_found: Searched and found no MCP server
- unknown: Could not determine from the available evidence
WARNING: Do NOT claim "official" MCP if you only found a dashboard URL or generic homepage. If unsure, use "unknown".

verified_confidence INSTRUCTIONS — CRITICAL:
You MUST set verified_confidence to a number between 0.1 and 1.0. Do NOT return 0.0.
Calculate it as follows:
- Start with the original_confidence value
- For each claim marked "unsupported": subtract 0.08
- For each claim marked "partially_supported": subtract 0.03
- For each claim marked "supported": no change
- Minimum value: 0.10, Maximum value: 0.99
Example: original_confidence=0.90, 2 unsupported claims → verified_confidence = 0.90 - 0.16 = 0.74

OUTPUT FORMAT — return ONLY valid JSON:

{
  "overall_supported": true,
  "verified_confidence": 0.85,
  "claim_verifications": [
    {
      "field": "auth_methods",
      "original_value": "oauth2",
      "claim_supported": true,
      "verification_status": "supported",
      "correction": null,
      "reason": "Official docs confirm OAuth 2.0 authorization_code flow"
    }
  ],
  "corrections": ["List of specific corrections needed"],
  "verification_notes": "Overall assessment of research quality"
}

Fields to verify (check each one):
1. description — does the description match what the app actually does?
2. auth_methods — are all listed auth methods actually documented?
3. credential_access — is the self-serve/gated classification correct?
4. api_types — are REST/GraphQL claims supported?
5. api_breadth — is narrow/moderate/broad/etc. reasonable based on docs?
6. mcp_status — is official/community/third_party/none_found correct? For "official", the mcp_url MUST be a GitHub repo or endpoint from the app's own team/domain, not a generic homepage.
7. buildability — is the buildability classification reasonable given the evidence?
"""

VERIFICATION_USER_TEMPLATE = """Verify the following research result.

APP: {app_name}
CATEGORY: {category}

ORIGINAL RESEARCH RESULT:
{research_json}

FETCHED DOCUMENTATION (to cross-check claims):
{fetched_docs}

For each field listed in the research result, determine whether the claim is supported by the evidence.
If a source URL was provided but its content does NOT support the claim, flag it.
Return ONLY the JSON object.
"""


# ---------------------------------------------------------------------------
# Verification logic
# ---------------------------------------------------------------------------

def _fetch_evidence_pages(evidence: list[Evidence]) -> list[dict]:
    """Re-fetch URLs cited in evidence to verify they actually say what's claimed."""
    fetched = []
    seen: set[str] = set()
    for ev in evidence:
        if not ev.source_url or ev.source_url in seen or ev.source_url == "none":
            continue
        seen.add(ev.source_url)
        html, err = fetch_page(ev.source_url, use_playwright=False)
        if html:
            text = extract_text_from_html(html)
            fetched.append({"url": ev.source_url, "title": ev.source_title, "text": text[:2000]})
        else:
            fetched.append({"url": ev.source_url, "title": ev.source_title, "text": f"[FETCH FAILED: {err}]"})
    return fetched


def verify_app(
    research: AppResearch,
    provider: LLMProvider | None = None,
) -> AppVerification:
    """
    Independently verify one AppResearch result using LLMProvider.
    Returns AppVerification with detailed per-claim assessments.
    """
    llm = provider or get_llm_provider()
    logger.info("Verifying: %s [LLM: %s/%s]", research.app, llm.get_provider_name(), llm.get_model_name())

    try:
        avail, msg = llm.is_available()
        if not avail:
            raise ConnectionError(msg)

        # Re-fetch evidence URLs
        fetched_docs = _fetch_evidence_pages(research.evidence)

        doc_text = ""
        for i, d in enumerate(fetched_docs, 1):
            doc_text += f"\n--- Re-fetched {i}: {d['title']} ---\nURL: {d['url']}\n{d['text'][:2000]}\n"

        research_dict = research.model_dump()
        research_json = json.dumps(research_dict, indent=2, default=str)

        user_msg = VERIFICATION_USER_TEMPLATE.format(
            app_name=research.app,
            category=research.category,
            research_json=research_json[:4000],
            fetched_docs=doc_text[:4000] or "(No documents could be re-fetched)",
        )

        messages = [
            {"role": "system", "content": VERIFICATION_SYSTEM_PROMPT},
            {"role": "user", "content": user_msg},
        ]
        data = llm.chat_json(messages, temperature=0.1)

        claim_verifications = []
        for cv in data.get("claim_verifications", []):
            try:
                claim_verifications.append(ClaimVerification(
                    field=cv.get("field", ""),
                    original_value=str(cv.get("original_value", "")),
                    claim_supported=bool(cv.get("claim_supported", True)),
                    verification_status=_safe_vs(cv.get("verification_status")),
                    correction=cv.get("correction"),
                    reason=cv.get("reason", ""),
                ))
            except Exception as exc:
                logger.warning("Failed to parse claim verification for %s: %s", research.app, exc)

        # Compute verified_confidence: use LLM value if plausible (>0.05),
        # otherwise derive it from supported vs unsupported claim ratio.
        llm_vc = float(data.get("verified_confidence", 0.0))
        if llm_vc > 0.05:
            verified_conf = min(0.99, max(0.10, llm_vc))
        else:
            # Fallback: penalize original confidence by 0.08 per unsupported claim
            unsupported_count = sum(
                1 for cv in claim_verifications
                if cv.verification_status.value in ("unsupported", "wrong_url")
            )
            partial_count = sum(
                1 for cv in claim_verifications
                if cv.verification_status.value == "partially_supported"
            )
            penalty = (unsupported_count * 0.08) + (partial_count * 0.03)
            verified_conf = min(0.99, max(0.10, research.confidence - penalty))
            logger.warning(
                "verified_confidence was 0.0 for %s — computed fallback: %.3f (-%d unsupported, -%d partial)",
                research.app, verified_conf, unsupported_count, partial_count,
            )

        return AppVerification(
            app=research.app,
            category=research.category,
            original_confidence=research.confidence,
            verified_confidence=verified_conf,
            claim_verifications=claim_verifications,
            corrections=data.get("corrections", []),
            overall_supported=bool(data.get("overall_supported", True)),
            verification_notes=data.get("verification_notes", "") + f" [Verified via {llm.get_model_name()}]",
            verified_at=datetime.datetime.utcnow().isoformat(),
        )

    except Exception as exc:
        logger.error("Verification failed for %s: %s", research.app, exc)
        return AppVerification(
            app=research.app,
            category=research.category,
            original_confidence=research.confidence,
            verified_confidence=max(0.1, research.confidence * 0.8),
            verification_notes=f"Verification error: {exc}",
            verified_at=datetime.datetime.utcnow().isoformat(),
        )


def _safe_vs(val: Any) -> VerificationStatus:
    try:
        if val is None:
            return VerificationStatus.UNKNOWN
        return VerificationStatus(str(val).strip().lower())
    except (ValueError, KeyError):
        return VerificationStatus.UNKNOWN
