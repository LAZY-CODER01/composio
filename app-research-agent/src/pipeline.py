"""
End-to-end pipeline orchestrator.

Stages:
  A — research_all()    → research_results.json
  B — verify_all()      → verification_results.json
  C — analyze()         → final_results.json + verification_sample.csv
"""

from __future__ import annotations

import json
import logging
import time
import datetime
from pathlib import Path

from src import config
from src.models import AppResearch, AppVerification, FinalResult, PipelineStats
from src.researcher import research_app
from src.verifier import verify_app
from src.llm import LLMProvider, get_llm_provider
from src.analysis import (
    calculate_stats, generate_verification_sample,
    save_verification_sample_csv, load_verification_sample_csv,
)

logger = logging.getLogger(__name__)


def _load_apps() -> list[dict]:
    with open(config.APPS_JSON, "r", encoding="utf-8") as f:
        return json.load(f)


def _save_json(data: list | dict, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, default=str)
    logger.info("Saved → %s", path)


def _load_research_results() -> list[AppResearch]:
    if not config.RESEARCH_RESULTS_JSON.exists():
        return []
    with open(config.RESEARCH_RESULTS_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)
    return [AppResearch.model_validate(d) for d in data]


def _load_verification_results() -> list[AppVerification]:
    if not config.VERIFICATION_RESULTS_JSON.exists():
        return []
    with open(config.VERIFICATION_RESULTS_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)
    return [AppVerification.model_validate(d) for d in data]


# ---------------------------------------------------------------------------
# Stage A: Research
# ---------------------------------------------------------------------------

def research_all(
    resume: bool = True,
    app_filter: list[str] | None = None,
    provider: LLMProvider | None = None,
) -> list[AppResearch]:
    """
    Research apps.
    If resume=True, skips apps that already have results.
    If app_filter is set, only researches those app names.
    """
    llm = provider or get_llm_provider()
    apps_data = _load_apps()
    existing = {r.app: r for r in _load_research_results()} if resume else {}

    results: list[AppResearch] = list(existing.values())
    done_names = set(existing.keys())

    to_research = [
        a for a in apps_data
        if a["name"] not in done_names
        and (app_filter is None or a["name"] in app_filter or a["name"].lower() in [x.lower() for x in app_filter])
    ]

    logger.info("Apps to research: %d (already done: %d) [Provider: %s/%s]", len(to_research), len(done_names), llm.get_provider_name(), llm.get_model_name())

    for i, app_dict in enumerate(to_research, 1):
        name = app_dict["name"]
        category = app_dict["category"]
        logger.info("[%d/%d] Researching: %s (%s)", i, len(to_research), name, category)

        result = research_app(name, category, provider=llm)
        results.append(result)

        # Save incrementally (survive crashes)
        _save_json([r.model_dump() for r in results], config.RESEARCH_RESULTS_JSON)
        _save_json([r.model_dump() for r in results], config.RAW_RESULTS_JSON)

        # Polite delay
        time.sleep(config.INTER_APP_DELAY_SEC)

    logger.info("Research complete. %d apps in dataset.", len(results))
    return results


# ---------------------------------------------------------------------------
# Stage B: Verification
# ---------------------------------------------------------------------------

def verify_all(
    resume: bool = True,
    app_filter: list[str] | None = None,
    provider: LLMProvider | None = None,
) -> list[AppVerification]:
    """
    Run independent verification pass on researched apps.
    If resume=True, skips apps already verified.
    """
    llm = provider or get_llm_provider()
    research_results = _load_research_results()
    existing = {v.app: v for v in _load_verification_results()} if resume else {}

    verifications: list[AppVerification] = list(existing.values())
    done_names = set(existing.keys())

    to_verify = [
        r for r in research_results
        if r.app not in done_names
        and (app_filter is None or r.app in app_filter or r.app.lower() in [x.lower() for x in app_filter])
    ]

    logger.info("Apps to verify: %d (already done: %d) [Provider: %s/%s]", len(to_verify), len(done_names), llm.get_provider_name(), llm.get_model_name())

    for i, research in enumerate(to_verify, 1):
        logger.info("[%d/%d] Verifying: %s", i, len(to_verify), research.app)
        verification = verify_app(research, provider=llm)
        verifications.append(verification)

        _save_json([v.model_dump() for v in verifications], config.VERIFICATION_RESULTS_JSON)
        time.sleep(config.INTER_APP_DELAY_SEC)

    logger.info("Verification complete. %d apps verified.", len(verifications))
    return verifications


# ---------------------------------------------------------------------------
# Stage C: Analysis
# ---------------------------------------------------------------------------

def analyze() -> FinalResult:
    """
    Compute statistics and produce final_results.json.
    Also generates verification_sample.csv if not already present.
    """
    apps = _load_research_results()
    verifications = _load_verification_results()

    # Load human verification
    human_rows = load_verification_sample_csv(config.VERIFICATION_SAMPLE_CSV)

    # Generate sample CSV if it doesn't exist yet
    if not config.VERIFICATION_SAMPLE_CSV.exists() and apps:
        sample = generate_verification_sample(apps, sample_size=min(config.VERIFICATION_SAMPLE_SIZE, len(apps)))
        save_verification_sample_csv(sample, config.VERIFICATION_SAMPLE_CSV)
        logger.info("Generated verification sample: %s", config.VERIFICATION_SAMPLE_CSV)

    stats = calculate_stats(apps, verifications, human_rows)

    final = FinalResult(
        generated_at=datetime.datetime.utcnow().isoformat(),
        stats=stats,
        apps=apps,
        verifications=verifications,
    )

    _save_json(final.model_dump(), config.FINAL_RESULTS_JSON)
    logger.info("Final results saved → %s", config.FINAL_RESULTS_JSON)
    return final
