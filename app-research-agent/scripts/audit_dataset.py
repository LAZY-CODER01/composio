#!/usr/bin/env python3
"""Read-only audit for the completed research dataset.

Usage:
    ./venv/bin/python scripts/audit_dataset.py

Reads ``data/research_results.json`` only and writes audit artifacts. It never
calls the research agent or modifies research/raw result files.
"""

from __future__ import annotations

import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "research_results.json"
JSON_REPORT_PATH = ROOT / "data" / "dataset_audit.json"
MARKDOWN_REPORT_PATH = ROOT / "data" / "dataset_audit.md"

CRITICAL_FIELDS = (
    "description",
    "auth_methods",
    "credential_access",
    "api_types",
    "api_breadth",
    "mcp_status",
    "buildability",
)


def _is_known(field: str, record: dict[str, Any]) -> bool:
    value = record.get(field)
    if field in {"auth_methods", "api_types"}:
        return bool(value)
    return value not in (None, "", "unknown")


def _is_verified(field: str, record: dict[str, Any]) -> bool:
    """Descriptions are source-backed; buildability is intentionally derived."""
    if field == "description":
        return any(
            evidence.get("field") == "description"
            and evidence.get("snippet_in_source")
            for evidence in record.get("evidence", [])
        )
    if field == "buildability":
        return record.get("field_validation", {}).get(field) == "derived"
    return record.get("field_validation", {}).get(field) == "verified"


def _counter(records: list[dict[str, Any]], field: str, list_field: bool = False) -> dict[str, int]:
    values: Counter[str] = Counter()
    for record in records:
        raw = record.get(field)
        if list_field:
            values.update(raw or ["unknown"])
        else:
            values[str(raw if raw not in (None, "") else "unknown")] += 1
    return dict(sorted(values.items()))


def _rejection_counters(record: dict[str, Any]) -> dict[str, int]:
    marker = "Deterministic rejections: "
    notes = record.get("research_notes", "")
    if marker not in notes:
        return {}
    try:
        payload = notes.split(marker, 1)[1].split(" |", 1)[0]
        return {key: int(value) for key, value in json.loads(payload).items()}
    except (json.JSONDecodeError, TypeError, ValueError):
        return {}


def audit(records: list[dict[str, Any]]) -> dict[str, Any]:
    categories = _counter(records, "category")
    evidence = [ev for record in records for ev in record.get("evidence", [])]
    evidence_by_source = _counter(evidence, "source_type")
    field_coverage = {
        field: {
            "known": sum(_is_known(field, record) for record in records),
            "verified_or_derived": sum(_is_verified(field, record) for record in records),
        }
        for field in CRITICAL_FIELDS
    }

    names = Counter(record.get("app", "") for record in records)
    duplicates = sorted(name for name, count in names.items() if name and count > 1)
    missing_fields: dict[str, int] = {}
    for field in CRITICAL_FIELDS:
        missing_fields[field] = sum(not _is_known(field, record) for record in records)

    integrity_failures: list[dict[str, str]] = []
    suspicious: list[dict[str, str]] = []
    direct_evidence = 0
    verified_evidence = 0
    rejected_evidence = Counter()
    for record in records:
        for key, value in _rejection_counters(record).items():
            rejected_evidence[key] += value
        field_validation = record.get("field_validation", {})
        for ev in record.get("evidence", []):
            strength = ev.get("entailment_support_strength")
            if strength == "direct":
                direct_evidence += 1
            if ev.get("entailment_verified"):
                verified_evidence += 1
            if ev.get("field") == "description":
                continue
            if ev.get("entailment_verified") and not (
                ev.get("snippet_in_source")
                and strength == "direct"
                and ev.get("entailment_quoted_support_verified")
            ):
                integrity_failures.append({
                    "app": record.get("app", ""),
                    "field": ev.get("field", ""),
                    "issue": "verified evidence lacks exact-snippet/direct-entailment metadata",
                })
        for field in ("auth_methods", "credential_access", "api_types", "api_breadth", "mcp_status"):
            if _is_known(field, record) and field_validation.get(field) != "verified":
                # not_found_after_search is a deliberate, non-claim MCP result.
                if field == "mcp_status" and record.get(field) == "not_found_after_search":
                    continue
                suspicious.append({
                    "app": record.get("app", ""),
                    "field": field,
                    "issue": "known value without verified field status",
                })
            if field_validation.get(field) == "verified" and not any(
                ev.get("field") == field
                and ev.get("entailment_verified")
                and ev.get("snippet_in_source")
                and ev.get("entailment_support_strength") == "direct"
                for ev in record.get("evidence", [])
            ):
                suspicious.append({
                    "app": record.get("app", ""),
                    "field": field,
                    "issue": "verified field has no qualifying evidence",
                })

    return {
        "total_apps": len(records),
        "apps_by_category": categories,
        "research_status": _counter(records, "research_status"),
        "auth_method_distribution": _counter(records, "auth_methods", list_field=True),
        "credential_access_distribution": _counter(records, "credential_access"),
        "api_type_distribution": _counter(records, "api_types", list_field=True),
        "api_breadth_distribution": _counter(records, "api_breadth"),
        "mcp_distribution": _counter(records, "mcp_status"),
        "buildability_distribution": _counter(records, "buildability"),
        "field_coverage": field_coverage,
        "verified_auth_apps": field_coverage["auth_methods"]["verified_or_derived"],
        "unknown_auth_apps": sum(not record.get("auth_methods") for record in records),
        "average_confidence": round(sum(float(record.get("confidence", 0.0)) for record in records) / len(records), 4) if records else 0.0,
        "evidence": {
            "total": len(evidence),
            "average_per_app": round(len(evidence) / len(records), 2) if records else 0.0,
            "apps_with_zero_evidence": sorted(record.get("app", "") for record in records if not record.get("evidence")),
            "by_source_type": evidence_by_source,
            "official": sum(1 for ev in evidence if ev.get("is_official")),
            "third_party": sum(1 for ev in evidence if not ev.get("is_official")),
            "direct": direct_evidence,
            "verified": verified_evidence,
            "deterministic_rejections": dict(sorted(rejected_evidence.items())),
        },
        "duplicates": duplicates,
        "missing_fields": missing_fields,
        "evidence_integrity_failures": integrity_failures,
        "suspicious_or_inconsistent_fields": suspicious,
    }


def markdown(report: dict[str, Any]) -> str:
    lines = ["# Dataset Audit", "", f"- Apps audited: **{report['total_apps']}**", f"- Average confidence: **{report['average_confidence']:.4f}**", ""]
    sections = [
        ("Apps by category", report["apps_by_category"]),
        ("Research status", report["research_status"]),
        ("Auth methods", report["auth_method_distribution"]),
        ("Credential access", report["credential_access_distribution"]),
        ("API types", report["api_type_distribution"]),
        ("API breadth", report["api_breadth_distribution"]),
        ("MCP", report["mcp_distribution"]),
        ("Buildability", report["buildability_distribution"]),
    ]
    for title, values in sections:
        lines.extend([f"## {title}", "", "| Value | Apps |", "| --- | ---: |"])
        lines.extend(f"| {key} | {value} |" for key, value in values.items())
        lines.append("")
    lines.extend(["## Field coverage", "", "| Field | Known | Verified / derived |", "| --- | ---: | ---: |"])
    for field, values in report["field_coverage"].items():
        lines.append(f"| {field} | {values['known']} | {values['verified_or_derived']} |")
    ev = report["evidence"]
    lines.extend([
        "", "## Evidence and integrity", "",
        f"- Evidence items: **{ev['total']}** ({ev['average_per_app']:.2f} per app)",
        f"- Official evidence: **{ev['official']}**; third-party evidence: **{ev['third_party']}**",
        f"- Verified evidence: **{ev['verified']}**; direct evidence: **{ev['direct']}**",
        f"- Apps with zero evidence: **{len(ev['apps_with_zero_evidence'])}**",
        f"- Duplicate apps: **{len(report['duplicates'])}**",
        f"- Evidence integrity failures: **{len(report['evidence_integrity_failures'])}**",
        f"- Suspicious/inconsistent fields: **{len(report['suspicious_or_inconsistent_fields'])}**",
        "",
    ])
    return "\n".join(lines)


def main() -> None:
    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    report = audit(records)
    JSON_REPORT_PATH.write_text(json.dumps(report, indent=2), encoding="utf-8")
    MARKDOWN_REPORT_PATH.write_text(markdown(report), encoding="utf-8")
    print(markdown(report))
    print(f"Detailed JSON: {JSON_REPORT_PATH}")


if __name__ == "__main__":
    main()
