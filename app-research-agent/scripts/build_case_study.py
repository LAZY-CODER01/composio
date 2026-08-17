#!/usr/bin/env python3
"""
HTML Case Study Builder
Consolidates research results, audit reports, pattern analysis, and human verification benchmarks
into a standalone, premium, interactive single-page HTML case study.
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RESULTS_FILE = ROOT / "data" / "research_results.json"
AUDIT_FILE = ROOT / "data" / "dataset_audit_report.json"
PATTERNS_FILE = ROOT / "data" / "pattern_analysis.json"
VERIFICATION_FILE = ROOT / "data" / "human_verification_audit.json"
CASE_STUDY_DIR = ROOT / "case-study"

def build():
    apps = json.loads(RESULTS_FILE.read_text())
    audit = json.loads(AUDIT_FILE.read_text())
    patterns = json.loads(PATTERNS_FILE.read_text())
    verification = json.loads(VERIFICATION_FILE.read_text())

    # Bundle payload
    payload = {
        "apps": apps,
        "audit": audit,
        "patterns": patterns,
        "verification": verification,
        "metadata": {
            "title": "Composio AI Product Ops — 100-App AI Agent Toolkit Readiness Research",
            "model": "llama3.2:latest (Ollama local inference)",
            "context_window": 131072,
            "architecture": "Evidence-First Multi-Pass Agent Pipeline",
            "generated_date": "August 2026",
        }
    }

    # Write data.js for external modular usage if needed
    data_js_path = CASE_STUDY_DIR / "data.js"
    data_js_path.write_text("window.CASE_STUDY_DATA = " + json.dumps(payload, indent=2) + ";\n")
    print(f"Written: {data_js_path.relative_to(ROOT)}")

    return payload

if __name__ == "__main__":
    build()
