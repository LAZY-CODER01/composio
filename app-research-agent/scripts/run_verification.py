#!/usr/bin/env python3
"""
Stage B — Independent Verification Runner.

Supports local Ollama LLM provider or OpenAI.

Usage:
  python scripts/run_verification.py --provider ollama --apps Salesforce Slack Stripe
  python scripts/run_verification.py --provider ollama --apps 3
  python scripts/run_verification.py --provider ollama
"""

from __future__ import annotations

import argparse
import json
import logging
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src import config
from src.llm import get_llm_provider
from src.pipeline import verify_all

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(levelname)-8s  %(name)s  %(message)s",
    datefmt="%H:%M:%S",
)
logger = logging.getLogger(__name__)


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the verification agent on researched results.")
    parser.add_argument(
        "--provider",
        choices=["ollama", "openai"],
        default=config.LLM_PROVIDER,
        help="LLM provider to use (default: config.LLM_PROVIDER / ollama)",
    )
    parser.add_argument(
        "--model",
        default=None,
        help="Model override (e.g. llama3.2, gpt-4o-mini)",
    )
    parser.add_argument(
        "--apps",
        nargs="*",
        default=None,
        help="Specific app names or count (e.g. --apps Salesforce Slack Stripe OR --apps 3)",
    )
    parser.add_argument(
        "--no-resume",
        action="store_true",
        help="Start fresh",
    )
    args = parser.parse_args()

    provider = get_llm_provider(provider_name=args.provider, model_name=args.model)
    is_ready, status_msg = provider.is_available()

    if not is_ready:
        logger.error("LLM Provider '%s' is not ready: %s", args.provider, status_msg)
        sys.exit(1)

    logger.info("Provider ready: %s", status_msg)

    app_filter = None
    if args.apps:
        if len(args.apps) == 1 and args.apps[0].isdigit():
            count = int(args.apps[0])
            with open(config.APPS_JSON, "r", encoding="utf-8") as f:
                all_apps = json.load(f)
            app_filter = [a["name"] for a in all_apps[:count]]
        else:
            app_filter = args.apps

    resume = not args.no_resume
    logger.info("Starting verification pipeline. Provider=%s, Model=%s, Filter=%s", provider.get_provider_name(), provider.get_model_name(), app_filter)

    verifications = verify_all(resume=resume, app_filter=app_filter, provider=provider)
    logger.info("Done. %d verifications in %s", len(verifications), config.VERIFICATION_RESULTS_JSON)


if __name__ == "__main__":
    main()
