"""
Core Pydantic data models for the AI Product Ops Research Agent.
Every claim must be backed by evidence. No fabrication allowed.
"""

from __future__ import annotations

from enum import Enum
from typing import Optional
from pydantic import BaseModel, Field
import datetime


# ---------------------------------------------------------------------------
# Enumerations
# ---------------------------------------------------------------------------

class SourceType(str, Enum):
    OFFICIAL_DOCS        = "official_docs"
    OFFICIAL_API_DOCS    = "official_api_docs"
    OFFICIAL_AUTH_DOCS   = "official_auth_docs"
    OFFICIAL_PRICING     = "official_pricing"
    OFFICIAL_GITHUB      = "official_github"
    OFFICIAL_MCP         = "official_mcp"
    THIRD_PARTY          = "third_party"
    SEARCH_RESULT        = "search_result"
    UNKNOWN              = "unknown"


# Source quality weights (Problems 6)
SOURCE_QUALITY_WEIGHTS: dict[str, float] = {
    SourceType.OFFICIAL_API_DOCS:  1.00,
    SourceType.OFFICIAL_AUTH_DOCS: 1.00,
    SourceType.OFFICIAL_DOCS:      0.90,
    SourceType.OFFICIAL_GITHUB:    0.95,
    SourceType.OFFICIAL_PRICING:   0.90,
    SourceType.OFFICIAL_MCP:       0.95,
    SourceType.THIRD_PARTY:        0.60,
    SourceType.SEARCH_RESULT:      0.30,
    SourceType.UNKNOWN:            0.00,
}


class CredentialAccess(str, Enum):
    SELF_SERVE_FREE      = "self_serve_free"
    SELF_SERVE_TRIAL     = "self_serve_trial"
    PAID_REQUIRED        = "paid_required"
    ADMIN_REQUIRED       = "admin_required"
    PARTNERSHIP_REQUIRED = "partnership_required"
    CONTACT_SALES        = "contact_sales"
    UNKNOWN              = "unknown"


class ApiBreadth(str, Enum):
    NONE        = "none"
    NARROW      = "narrow"
    MODERATE    = "moderate"
    BROAD       = "broad"
    VERY_BROAD  = "very_broad"
    UNKNOWN     = "unknown"


class McpStatus(str, Enum):
    OFFICIAL                = "official"
    COMMUNITY               = "community"
    THIRD_PARTY             = "third_party"
    NOT_FOUND_AFTER_SEARCH  = "not_found_after_search"   # Searched; no MCP found
    NONE_FOUND              = "none_found"               # Legacy alias
    UNKNOWN                 = "unknown"                  # Did not search / unclear


class Buildability(str, Enum):
    BUILDABLE               = "buildable"
    BUILDABLE_WITH_CAVEATS  = "buildable_with_caveats"
    NOT_CURRENTLY_BUILDABLE = "not_currently_buildable"
    UNKNOWN                 = "unknown"


class VerificationStatus(str, Enum):
    SUPPORTED           = "supported"
    UNSUPPORTED         = "unsupported"
    PARTIALLY_SUPPORTED = "partially_supported"
    STALE               = "stale"
    WRONG_URL           = "wrong_url"
    UNKNOWN             = "unknown"


class ResearchStatus(str, Enum):
    """Overall quality of the research result. (Problem 8)"""
    COMPLETE              = "complete"             # All key fields have evidence
    PARTIAL               = "partial"              # Some fields lack evidence
    INSUFFICIENT_EVIDENCE = "insufficient_evidence"  # Too little reliable evidence
    ERROR                 = "error"                # Research failed entirely


# ---------------------------------------------------------------------------
# Evidence
# ---------------------------------------------------------------------------

class Evidence(BaseModel):
    """A single piece of evidence backing a specific field claim. (Problem 4)"""
    # What claim does this support, and which field
    claim:            str   = Field(default="", description="The specific claim this evidence supports")
    field:            str   = Field(default="", description="Which result field this evidence supports (auth_methods, credential_access, etc.)")

    # Source identification
    source_url:       str   = Field(default="", description="URL of the source document")
    source_title:     str   = Field(default="", description="Title of the source document")
    source_type:      SourceType = Field(default=SourceType.UNKNOWN, description="Classification of source quality")
    source_preference: str = Field(default="official > official_github > reputable_third_party", description="Required source-selection order")

    # Evidence content
    evidence_snippet: str   = Field(default="", description="Exact or near-exact quote from source")

    # Quality metadata (Problem 2, 6)
    is_official:      bool  = Field(default=False, description="Whether the source is an official domain for this app")
    is_app_relevant:  bool  = Field(default=True,  description="Whether the source is about the target app")
    relevance_score:  float = Field(default=0.5, ge=0.0, le=1.0, description="How relevant this source is to the target app")
    source_quality_score: float = Field(default=0.3, ge=0.0, le=1.0, description="Computed source quality weight")

    # Fetch status
    confidence:       float = Field(default=0.3, ge=0.0, le=1.0, description="0-1 confidence for this piece of evidence")
    fetched_ok:       bool  = Field(default=True, description="Whether the source URL was successfully fetched")
    fetch_error:      Optional[str] = Field(default=None, description="Error message if fetch failed")

    # Entailment check results (set by entailment.py)
    entailment_support_strength:      Optional[str]  = Field(default=None, description="direct|partial|indirect|contradictory|unsupported")
    entailment_reason:                Optional[str]  = Field(default=None, description="Why the evidence was accepted or rejected")
    entailment_quoted_support:        Optional[str]  = Field(default=None, description="Exact verbatim quote from source that supports the claim")
    entailment_verified:              bool           = Field(default=False, description="True only if support_strength==direct AND quote verified")
    entailment_passed_keyword_check:  bool           = Field(default=False, description="True if evidence passed the keyword pre-filter")
    entailment_quoted_support_verified: bool         = Field(default=False, description="True if quoted_support is a literal substring of source text")
    snippet_in_source:                bool           = Field(default=False, description="True if evidence_snippet is verbatim in source text")


# ---------------------------------------------------------------------------
# App Research Result (Stage A)
# ---------------------------------------------------------------------------

class AppResearch(BaseModel):
    """Full structured research result for one application."""

    # Identity
    app:        str = Field(description="Application name")
    category:   str = Field(description="Category from the assignment list")
    description: str = Field(default="unknown", description="One-line description of what the app does")

    # Authentication
    auth_methods: list[str] = Field(
        default_factory=list,
        description="List of authentication methods: oauth2, api_key, basic_auth, bearer_token, etc."
    )

    # Credential access
    credential_access: CredentialAccess = Field(
        default=CredentialAccess.UNKNOWN,
        description="How developers obtain credentials"
    )

    # API
    api_types:        list[str]  = Field(default_factory=list, description="e.g. REST, GraphQL, gRPC, Webhook")
    api_breadth:      ApiBreadth = Field(default=ApiBreadth.UNKNOWN)
    major_api_domains: list[str] = Field(default_factory=list, description="High-level functional areas covered by the API")

    # MCP
    mcp_status:   McpStatus = Field(default=McpStatus.UNKNOWN)
    mcp_url:      Optional[str] = Field(default=None, description="URL to official/community MCP server if found")

    # Buildability
    buildability:  Buildability       = Field(default=Buildability.UNKNOWN)
    main_blocker:  Optional[str]      = Field(default=None, description="Primary obstacle if not fully buildable")
    buildability_reasons: list[str]   = Field(default_factory=list, description="Evidence-derived reasons for the buildability verdict")

    # Evidence
    evidence: list[Evidence] = Field(default_factory=list)

    # Confidence (aggregate)
    confidence: float = Field(ge=0.0, le=1.0, default=0.0, description="Aggregate evidence-based confidence")

    # Research quality (Problem 8)
    research_status: ResearchStatus = Field(
        default=ResearchStatus.INSUFFICIENT_EVIDENCE,
        description="Quality of the research result: complete / partial / insufficient_evidence / error"
    )
    docs_fetched_count: int = Field(default=0, description="Number of documentation pages successfully fetched")

    # Consistency & Field validation (Strict Rule)
    field_validation: dict[str, str] = Field(
        default_factory=dict,
        description="Tracks verification status per field (verified / unverified / derived)"
    )

    # Notes
    research_notes: str = Field(default="", description="Agent notes, caveats, dead links, etc.")

    # Metadata
    researched_at:  Optional[str] = Field(default=None)
    research_error: Optional[str] = Field(default=None, description="Set if research failed or was partial")


# ---------------------------------------------------------------------------
# Verification Result (Stage B)
# ---------------------------------------------------------------------------

class ClaimVerification(BaseModel):
    """Verification result for a single claim/field."""
    field:              str
    original_value:     str
    claim_supported:    bool
    verification_status: VerificationStatus
    correction:         Optional[str] = None
    reason:             str


class AppVerification(BaseModel):
    """Independent verification result for one application."""
    app:                str
    category:           str
    original_confidence: float
    verified_confidence: float

    claim_verifications: list[ClaimVerification] = Field(default_factory=list)
    corrections:         list[str]               = Field(default_factory=list)
    overall_supported:   bool                    = True
    verification_notes:  str                     = ""
    verified_at:         Optional[str]           = None


# ---------------------------------------------------------------------------
# Human Verification Sample Row
# ---------------------------------------------------------------------------

class HumanVerificationRow(BaseModel):
    """One row of the human-verification CSV."""
    app:                str
    category:           str
    agent_claim:        str       = Field(description="The specific claim being verified")
    evidence_url:       str
    agent_confidence:   float
    human_verdict:      str       = Field(default="", description="correct / incorrect / partial")
    human_correction:   str       = Field(default="")
    notes:              str       = Field(default="")


# ---------------------------------------------------------------------------
# Analysis / Statistics
# ---------------------------------------------------------------------------

class CategoryStats(BaseModel):
    category:               str
    total:                  int
    buildable:              int
    buildable_with_caveats: int
    not_buildable:          int
    unknown_buildability:   int
    avg_confidence:         float
    most_common_auth:       str
    most_common_credential: str
    mcp_count:              int


class PipelineStats(BaseModel):
    """Aggregate statistics across all 100 apps."""
    total_apps:             int = 100
    researched_successfully: int = 0
    research_errors:         int = 0

    # Research status distribution (Problem 8)
    complete_count:              int = 0
    partial_count:               int = 0
    insufficient_evidence_count: int = 0
    error_count:                 int = 0

    # Auth distribution
    oauth2_count:           int = 0
    api_key_count:          int = 0
    basic_auth_count:       int = 0
    bearer_token_count:     int = 0
    multi_auth_count:       int = 0
    unknown_auth_count:     int = 0

    # Credential access distribution
    self_serve_free_count:      int = 0
    self_serve_trial_count:     int = 0
    paid_required_count:        int = 0
    admin_required_count:       int = 0
    partnership_required_count: int = 0
    contact_sales_count:        int = 0
    unknown_credential_count:   int = 0

    # API distribution
    rest_count:             int = 0
    graphql_count:          int = 0
    both_rest_graphql:      int = 0
    no_public_api_count:    int = 0
    unknown_api_count:      int = 0

    # MCP distribution
    official_mcp_count:         int = 0
    community_mcp_count:        int = 0
    third_party_mcp_count:      int = 0
    not_found_after_search_count: int = 0
    unknown_mcp_count:          int = 0

    # Buildability distribution
    buildable_count:                int = 0
    buildable_with_caveats_count:   int = 0
    not_buildable_count:            int = 0
    unknown_buildability_count:     int = 0

    # Confidence bands
    high_confidence_count:   int = 0   # >= 0.90
    medium_confidence_count: int = 0   # 0.75 – 0.89
    low_confidence_count:    int = 0   # < 0.75

    # Per-category
    category_stats: list[CategoryStats] = Field(default_factory=list)

    # Verification
    verification_sample_size:    int   = 0
    first_pass_correct:          int   = 0
    first_pass_accuracy:         float = 0.0
    after_evidence_correct:      int   = 0
    after_evidence_accuracy:     float = 0.0
    final_human_correct:         int   = 0
    final_human_accuracy:        float = 0.0

    # Key patterns (computed text)
    patterns: list[str] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# Final pipeline output
# ---------------------------------------------------------------------------

class FinalResult(BaseModel):
    """Wrapper that holds everything — emitted as final_results.json."""
    generated_at:   str
    stats:          PipelineStats
    apps:           list[AppResearch]
    verifications:  list[AppVerification]
