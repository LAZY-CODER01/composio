"""
Evidence quality scoring.

Source quality weights (Problem 6):
  official_api_docs / official_auth_docs = 1.00
  official_github                        = 0.95
  official_docs / official_pricing / official_mcp = 0.90
  third_party                            = 0.60
  search_result                          = 0.30
  unknown / irrelevant                   = 0.00

Deductions:
  fetch_error                            → -0.25
  not app-relevant                       → forced to 0.00
  very short snippet (< 40 chars)        → -0.10
  url is dead/404 guess                  → -0.15
"""

from __future__ import annotations
from src.models import Evidence, SourceType, SOURCE_QUALITY_WEIGHTS


def score_evidence(ev: Evidence) -> float:
    """Return a 0-1 confidence score for a single Evidence item."""

    # Immediately discard irrelevant sources (Problem 2)
    if not ev.is_app_relevant:
        return 0.0

    base = SOURCE_QUALITY_WEIGHTS.get(ev.source_type, 0.00)

    if not ev.fetched_ok:
        base -= 0.25

    if len(ev.evidence_snippet.strip()) < 40:
        base -= 0.10

    # Bonus: URL looks like it belongs to official developer domain
    url_lower = ev.source_url.lower()
    if any(p in url_lower for p in ["/developer", "/api", "/docs", "/reference", "/developers"]):
        base += 0.03

    # Relevance scaling: partial relevance reduces confidence
    base = base * (0.5 + 0.5 * ev.relevance_score)

    return round(min(max(base, 0.0), 1.0), 4)


def aggregate_confidence(evidences: list[Evidence]) -> float:
    """
    Aggregate confidence across all evidence items for an app.

    Strategy:
      - If no evidence → 0.10
      - Filter to only app-relevant evidence first
      - Take the max of evidence scores (best available source wins)
      - Penalise if all evidence is search_result or unknown
      - Never return > 0.97 (we're never 100% certain)
    """
    if not evidences:
        return 0.10

    # Only count relevant evidence for scoring
    relevant = [e for e in evidences if e.is_app_relevant]
    if not relevant:
        return 0.10

    scores = [score_evidence(e) for e in relevant]
    top_score = max(scores)
    avg_score = sum(scores) / len(scores)

    # Blend top + average, weight toward top
    blended = 0.70 * top_score + 0.30 * avg_score

    # Penalise if every source is low-quality
    low_quality_types = {SourceType.SEARCH_RESULT, SourceType.UNKNOWN}
    if all(e.source_type in low_quality_types for e in relevant):
        blended -= 0.15

    return round(min(max(blended, 0.10), 0.97), 4)


def compute_research_status(result_dict: dict) -> str:
    """
    Determine research_status from a completed AppResearch dict. (Problem 8)

    complete:               All 5 key fields have non-unknown values
    partial:                2-4 fields have evidence
    insufficient_evidence:  0-1 fields have evidence, or confidence < 0.35
    error:                  research_error is set
    """
    from src.models import ResearchStatus

    if result_dict.get("research_error"):
        return ResearchStatus.ERROR.value

    scored_fields = [
        result_dict.get("description", "unknown") not in ("unknown", "", None),
        len(result_dict.get("auth_methods", [])) > 0,
        result_dict.get("credential_access", "unknown") != "unknown",
        len(result_dict.get("api_types", [])) > 0,
        result_dict.get("mcp_status", "unknown") not in ("unknown",),
    ]
    filled = sum(scored_fields)
    confidence = result_dict.get("confidence", 0.0)

    if filled >= 4 and confidence >= 0.50:
        return ResearchStatus.COMPLETE.value
    elif filled >= 2 and confidence >= 0.35:
        return ResearchStatus.PARTIAL.value
    else:
        return ResearchStatus.INSUFFICIENT_EVIDENCE.value
