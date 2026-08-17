"""
Claim-Evidence Entailment Checker.

Evaluates whether an exact candidate passage extracted from source documentation
directly and explicitly supports a specific factual claim.

Rules:
  - "direct"        : The passage unambiguously and explicitly states what the claim says.
  - "partial"       : The passage partially supports the claim but is incomplete or ambiguous.
  - "indirect"      : The passage implies the claim but does not explicitly state it.
  - "contradictory" : The passage contradicts the claim.
  - "unsupported"   : The passage does not address the claim at all.

Only "direct" counts as VERIFIED evidence.
"""

from __future__ import annotations

import logging
import re
from typing import Any, TYPE_CHECKING

if TYPE_CHECKING:
    from src.llm import LLMProvider

logger = logging.getLogger(__name__)


SOURCE_PREFERENCE = "official > official_github > reputable_third_party"
_COUNTERS = {
    "false_positive_evidence_rejected": 0,
    "question_passages_rejected": 0,
    "credential_trial_mismatches_rejected": 0,
    "official_source_replacements": 0,
}


def reset_entailment_counters() -> None:
    """Reset per-run deterministic rejection counters."""
    for key in _COUNTERS:
        _COUNTERS[key] = 0


def get_entailment_counters() -> dict[str, int]:
    return dict(_COUNTERS)


def _reject(reason: str, counter: str | None = None) -> dict[str, Any]:
    _COUNTERS["false_positive_evidence_rejected"] += 1
    if counter:
        _COUNTERS[counter] += 1
    return {"supports_claim": False, "strength": "unsupported", "reason": reason}


def _has_explicit_affirmative_answer(text: str) -> bool:
    """A question can be retained only when its own passage answers it positively."""
    answer = text.split("?", 1)[1] if "?" in text else ""
    return bool(re.search(
        r"\b(yes|indeed|available|supported|provides?|offers?|you can)\b",
        answer,
        re.IGNORECASE,
    ))


def _deterministic_rejection(claim: str, passage: str, field: str | None) -> dict[str, Any] | None:
    """Reject unambiguous non-entailment before an LLM can overrule it."""
    text = re.sub(r"\s+", " ", passage).strip()
    lower = text.lower()

    question = bool(re.search(
        r"(^|[.!]\s*)(does\s+.+\bhave|does\s+.+\bsupport|can\s+(i|you|we|\w+)|is\s+there|is\s+\w+|how\s+does)\b",
        lower,
    )) or ("?" in text and not _has_explicit_affirmative_answer(text))
    if question and not _has_explicit_affirmative_answer(text):
        return _reject("Question-only passage cannot directly prove a positive claim", "question_passages_rejected")

    # These terms express absence, qualification, or future/uncertain capability.
    if re.search(r"\b(no|not|doesn't|does not|cannot|unsupported|deprecated|planned|coming soon|experimental|may|might|could)\b", lower):
        return _reject("Passage contains negation, uncertainty, or future-only support")

    # A trial is commercial-product evidence, not credential-access evidence.
    if field == "credential_access":
        credential_terms = r"\b(api\s*(key|token|credential)|developer\s+(portal|dashboard|account)|create\s+(an\s+)?app|generate\s+(an?\s+)?token|access\s+the\s+api)\b"
        if not re.search(credential_terms, lower):
            counter = "credential_trial_mismatches_rejected" if "trial" in lower or "try it free" in lower or "no credit card" in lower else None
            return _reject("Credential-access claim lacks explicit developer/API credential access", counter)
        if "free account, free edition, or self-serve signup" in claim.lower() and not re.search(
            r"\b(free\s+(account|plan|tier|edition|signup)|developer edition|sign up\s+for\s+free)\b", lower
        ):
            return _reject("Self-serve-free claim lacks evidence that API credential access is free")
        if "free trial" in claim.lower() and "trial" not in lower:
            return _reject("Trial credential claim lacks explicit API credential access during a trial")

    # Broad API coverage requires at least two concrete resource/domain names.
    if field == "api_breadth":
        domains = re.findall(
            r"\b(contacts?|companies|deals?|tickets?|marketing|conversations?|webhooks?|crm\s+objects?|leads?|accounts?|opportunities|activities|products?|orders?|payments?|users?|reports?)\b",
            lower,
        )
        if len(set(domains)) < 2:
            return _reject("Broad API claim lacks multiple concrete API resources or domains")

    # A GraphQL claim must contain affirmative GraphQL documentation, not merely a mention.
    if field == "api_types" and "graphql" in claim.lower():
        if "graphql" not in lower or not re.search(r"\b(provides?|supports?|available|use|query|endpoint|schema|api)\b", lower):
            return _reject("GraphQL claim lacks an affirmative GraphQL API statement")

    if field == "mcp_status" and not re.search(r"\b(mcp|model context protocol)\b", lower):
        return _reject("MCP claim lacks an explicit MCP server or integration statement")
    return None


ENTAILMENT_SYSTEM = """You are a strict claim-verification assistant.
Given a CLAIM and a SOURCE PASSAGE, determine whether the passage DIRECTLY and EXPLICITLY supports the claim.

Definitions:
- "direct": The passage explicitly, unambiguously states what the claim asserts.
- "partial": The passage partially mentions concepts from the claim but lacks key elements.
- "indirect": The passage implies or hints at the claim without explicit confirmation.
- "contradictory": The passage contradicts the claim.
- "unsupported": The passage is irrelevant or does not prove the claim.

Return ONLY valid JSON:
{
  "supports_claim": true,
  "strength": "direct",
  "reason": "One clear sentence explaining why the passage supports or does not support the claim."
}"""

ENTAILMENT_USER = """CLAIM: {claim}

SOURCE PASSAGE:
{passage}

Does this source passage directly support the claim? Return ONLY the JSON object."""


def evaluate_passage_entailment(
    claim: str,
    passage: str,
    llm: "LLMProvider",
    field: str | None = None,
) -> dict[str, Any]:
    """
    Query the LLM to evaluate whether `passage` directly entails `claim`.
    Returns dict:
      supports_claim: bool (True only if strength == 'direct')
      strength: 'direct' | 'partial' | 'indirect' | 'contradictory' | 'unsupported'
      reason: str
    """
    if not claim or not passage or not passage.strip():
        return {
            "supports_claim": False,
            "strength": "unsupported",
            "reason": "Empty claim or passage",
        }

    deterministic = _deterministic_rejection(claim, passage, field)
    if deterministic:
        return deterministic

    user_msg = ENTAILMENT_USER.format(claim=claim.strip()[:300], passage=passage.strip()[:1000])
    messages = [
        {"role": "system", "content": ENTAILMENT_SYSTEM},
        {"role": "user",   "content": user_msg},
    ]

    try:
        result = llm.chat_json(messages, temperature=0.0)
        if not isinstance(result, dict):
            result = {}
    except Exception as exc:
        logger.warning("  [entailment] LLM call failed: %s", exc)
        result = {}

    if not result:
        return {
            "supports_claim": False,
            "strength": "unsupported",
            "reason": "LLM returned empty response",
        }

    # Normalize strength field (handling LLM key variations 'strength' vs 'support_strength')
    raw_strength = str(
        result.get("strength") or result.get("support_strength") or "unsupported"
    ).lower().strip()

    if raw_strength not in ("direct", "partial", "indirect", "contradictory", "unsupported"):
        raw_strength = "unsupported"

    supports = raw_strength == "direct"
    reason = str(result.get("reason") or "").strip()

    return {
        "supports_claim": supports,
        "strength": raw_strength,
        "reason": reason,
    }
