"""
Central configuration — reads from environment variables via .env.
Supports fully local execution using Ollama (zero paid API keys required).
"""

from __future__ import annotations
import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env from project root
_BASE = Path(__file__).resolve().parent.parent
load_dotenv(_BASE / ".env")


# ---------------------------------------------------------------------------
# LLM Provider Configuration
# ---------------------------------------------------------------------------

# 'ollama' (local, default) or 'openai'
LLM_PROVIDER: str = os.getenv("LLM_PROVIDER", "ollama")

# Ollama local settings
OLLAMA_BASE_URL: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
OLLAMA_MODEL: str = os.getenv("OLLAMA_MODEL", "")  # Empty means auto-detect installed model

# OpenAI (optional)
OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

# Composio (optional)
COMPOSIO_API_KEY: str = os.getenv("COMPOSIO_API_KEY", "")

# Search API Keys (optional — DuckDuckGo is used if none provided)
TAVILY_API_KEY: str = os.getenv("TAVILY_API_KEY", "")
SERPER_API_KEY: str = os.getenv("SERPER_API_KEY", "")

# ---------------------------------------------------------------------------
# Model selection (for OpenAI or custom provider overrides)
# ---------------------------------------------------------------------------

RESEARCH_MODEL: str = os.getenv("RESEARCH_MODEL", "gpt-4o-mini")
VERIFICATION_MODEL: str = os.getenv("VERIFICATION_MODEL", "gpt-4o-mini")
ANALYSIS_MODEL: str = os.getenv("ANALYSIS_MODEL", "gpt-4o-mini")

# ---------------------------------------------------------------------------
# Pipeline behaviour
# ---------------------------------------------------------------------------

MAX_SEARCH_RESULTS: int = int(os.getenv("MAX_SEARCH_RESULTS", "5"))
MAX_PAGES_PER_APP: int = int(os.getenv("MAX_PAGES_PER_APP", "4"))
REQUEST_TIMEOUT_SEC: int = int(os.getenv("REQUEST_TIMEOUT_SEC", "60"))
INTER_APP_DELAY_SEC: float = float(os.getenv("INTER_APP_DELAY_SEC", "1.0"))
MAX_RETRIES: int = int(os.getenv("MAX_RETRIES", "3"))

# ---------------------------------------------------------------------------
# Verification sample
# ---------------------------------------------------------------------------

VERIFICATION_SAMPLE_SIZE: int = int(os.getenv("VERIFICATION_SAMPLE_SIZE", "30"))

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------

DATA_DIR: Path = _BASE / "data"
SRC_DIR: Path = _BASE / "src"
SCRIPTS_DIR: Path = _BASE / "scripts"

APPS_JSON: Path = DATA_DIR / "apps.json"
RAW_RESULTS_JSON: Path = DATA_DIR / "raw_results.json"
RESEARCH_RESULTS_JSON: Path = DATA_DIR / "research_results.json"
VERIFICATION_RESULTS_JSON: Path = DATA_DIR / "verification_results.json"
VERIFICATION_SAMPLE_CSV: Path = DATA_DIR / "verification_sample.csv"
FINAL_RESULTS_JSON: Path = DATA_DIR / "final_results.json"

CASE_STUDY_DIR: Path = _BASE / "case-study"


# ---------------------------------------------------------------------------
# Sanity checks
# ---------------------------------------------------------------------------

def check_provider_readiness(provider: str | None = None) -> tuple[bool, str]:
    """
    Check if the chosen provider is ready.
    For Ollama: checks connection to local instance.
    For OpenAI: checks OPENAI_API_KEY.
    """
    p = (provider or LLM_PROVIDER).strip().lower()
    if p == "openai":
        if not OPENAI_API_KEY:
            return False, "OPENAI_API_KEY is not set in environment or .env."
        return True, "OpenAI is configured."

    # Default to Ollama
    try:
        import requests
        resp = requests.get(f"{OLLAMA_BASE_URL.rstrip('/')}/api/tags", timeout=3)
        if resp.status_code == 200:
            models = [m.get("name") for m in resp.json().get("models", [])]
            if not models:
                return False, f"Ollama is running at {OLLAMA_BASE_URL}, but no models are installed. Run `ollama pull llama3.2`."
            return True, f"Ollama is ready with models: {', '.join(models)}"
        return False, f"Ollama returned HTTP {resp.status_code}."
    except Exception as exc:
        return False, f"Cannot connect to Ollama at {OLLAMA_BASE_URL} ({exc}). Is Ollama running?"
