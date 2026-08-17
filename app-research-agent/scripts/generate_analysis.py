#!/usr/bin/env python3
"""
Stage C — Analysis Runner.

Computes statistics from research + verification results.
Generates:
  - data/final_results.json
  - data/verification_sample.csv

Usage:
  python scripts/generate_analysis.py
"""

from __future__ import annotations

import logging
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src import config
from src.pipeline import analyze

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(levelname)-8s  %(name)s  %(message)s",
    datefmt="%H:%M:%S",
)
logger = logging.getLogger(__name__)


def main() -> None:
    logger.info("Running analysis pipeline...")
    result = analyze()
    logger.info("Stats:")
    logger.info("  Researched: %d", result.stats.researched_successfully)
    logger.info("  Errors:     %d", result.stats.research_errors)
    logger.info("  Buildable:  %d", result.stats.buildable_count)
    logger.info("  With caveats: %d", result.stats.buildable_with_caveats_count)
    logger.info("  Not buildable: %d", result.stats.not_buildable_count)
    logger.info("Final results: %s", config.FINAL_RESULTS_JSON)
    logger.info("Verification sample: %s", config.VERIFICATION_SAMPLE_CSV)


if __name__ == "__main__":
    main()
