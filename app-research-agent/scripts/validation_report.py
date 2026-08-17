#!/usr/bin/env python3
"""
Validation Report — prints a detailed per-claim entailment report
for specified apps from raw_results.json.

Usage:
  python scripts/validation_report.py Salesforce HubSpot Pipedrive
"""

from __future__ import annotations
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "raw_results.json"

STRENGTH_DISPLAY = {
    "direct":        "DIRECT       ✓",
    "partial":       "PARTIAL      ~ (needs human review)",
    "indirect":      "INDIRECT     ✗",
    "contradictory": "CONTRADICTS  ✗",
    "unsupported":   "UNSUPPORTED  ✗",
    None:            "NOT CHECKED  ?",
}

def load_results(path: Path) -> list[dict]:
    with open(path, encoding="utf-8") as f:
        return json.load(f)

def field_status(fv: dict, field: str) -> str:
    v = fv.get(field, "unknown")
    if "verified" in v:
        return "VERIFIED ✓"
    elif v == "unknown":
        return "UNKNOWN  ✗"
    elif v == "unverified":
        return "UNVERIFIED ✗"
    return v.upper()

def print_report(app: dict) -> None:
    name     = app["app"]
    evidence = app.get("evidence", [])
    fv       = app.get("field_validation", {})
    br       = app.get("buildability_reasons", [])
    conf     = app.get("confidence", 0.0)
    status   = app.get("research_status", "unknown")

    # Group evidence by field
    by_field: dict[str, list[dict]] = {}
    for ev in evidence:
        f = ev.get("field", "unknown")
        by_field.setdefault(f, []).append(ev)

    total       = len(evidence)
    direct      = sum(1 for e in evidence if e.get("entailment_support_strength") == "direct")
    partial     = sum(1 for e in evidence if e.get("entailment_support_strength") == "partial")
    indirect    = sum(1 for e in evidence if e.get("entailment_support_strength") == "indirect")
    contradict  = sum(1 for e in evidence if e.get("entailment_support_strength") == "contradictory")
    unsupported = sum(1 for e in evidence if e.get("entailment_support_strength") in ("unsupported", None))
    rejected    = sum(1 for e in evidence if not e.get("entailment_passed_keyword_check", True))
    coverage    = round(direct / total * 100, 1) if total else 0.0

    sep = "=" * 70
    print(f"\n{sep}")
    print(f"APP: {name}")
    print(sep)

    def show_field(label: str, field: str, value: object) -> None:
        print(f"\n{'─'*50}")
        print(f"{label}  [{field_status(fv, field)}]  → {value}")
        field_evidence = by_field.get(field, [])
        if not field_evidence:
            print("  SOURCE    : (no direct evidence)")
            print("  EVIDENCE  : (none)")
            print("  ENTAILMENT: unsupported")
            print("  VERIFIED  : NO ✗")
            return
        for ev in field_evidence:
            strength = ev.get("entailment_support_strength")
            verified = "YES ✓" if ev.get("entailment_verified") else "NO  ✗"
            print(f"  SOURCE    : {ev.get('source_url','')}")
            print(f"  EVIDENCE  : {ev.get('evidence_snippet','')[:500]}")
            print(f"  ENTAILMENT: {STRENGTH_DISPLAY.get(strength, strength)} — {ev.get('entailment_reason','')[:160]}")
            print(f"  VERIFIED  : {verified}")

    show_field("AUTH", "auth_methods", app.get("auth_methods", []))
    show_field("CREDENTIAL ACCESS", "credential_access", app.get("credential_access", "unknown"))
    show_field("API TYPE", "api_types", app.get("api_types", []))
    show_field("API BREADTH", "api_breadth", app.get("api_breadth", "unknown"))
    show_field("MCP", "mcp_status", app.get("mcp_status", "unknown"))

    # ---- BUILDABILITY ----
    print(f"\n{'─'*50}")
    print(f"BUILDABILITY  [DERIVED]  → {app.get('buildability','unknown')}")
    for r in br:
        print(f"  • {r}")

    # Legacy detailed section retained for field-level debugging.
    print(f"\n{'─'*50}")
    print("EVIDENCE DETAIL")
    for ev in by_field.get("auth_methods", []):
        strength = ev.get("entailment_support_strength")
        verified = "YES ✓" if ev.get("entailment_verified") else "NO  ✗"
        kw_pass  = ev.get("entailment_passed_keyword_check", False)
        in_src   = ev.get("snippet_in_source", False)
        print(f"  Claim   : {ev.get('claim','')[:90]}")
        print(f"  Snippet : {ev.get('evidence_snippet','')[:100]}")
        print(f"  Source  : {ev.get('source_url','')[:80]}")
        print(f"  Support : {STRENGTH_DISPLAY.get(strength, strength)}")
        print(f"  Reason  : {ev.get('entailment_reason','')[:120]}")
        print(f"  Quote   : {(ev.get('entailment_quoted_support') or '')[:100]}")
        print(f"  KW pass : {'YES' if kw_pass else 'NO'}  | Snippet in source: {'YES' if in_src else 'NO'}  | Verified: {verified}")
        print()

    # ---- CREDENTIAL ACCESS ----
    print(f"{'─'*50}")
    print("CREDENTIAL ACCESS DETAIL")
    cred_ev = by_field.get("credential_access", [])
    if cred_ev:
        for ev in cred_ev:
            strength = ev.get("entailment_support_strength")
            verified = "YES ✓" if ev.get("entailment_verified") else "NO  ✗"
            print(f"  Claim   : {ev.get('claim','')[:90]}")
            print(f"  Snippet : {ev.get('evidence_snippet','')[:100]}")
            print(f"  Support : {STRENGTH_DISPLAY.get(strength, strength)}")
            print(f"  Reason  : {ev.get('entailment_reason','')[:120]}")
            print(f"  Verified: {verified}")
            print()
    else:
        print("  (no evidence items)\n")

    # ---- API TYPE ----
    print(f"{'─'*50}")
    print("API TYPE DETAIL")
    api_ev = by_field.get("api_types", [])
    if api_ev:
        for ev in api_ev:
            strength = ev.get("entailment_support_strength")
            verified = "YES ✓" if ev.get("entailment_verified") else "NO  ✗"
            print(f"  Claim   : {ev.get('claim','')[:90]}")
            print(f"  Snippet : {ev.get('evidence_snippet','')[:100]}")
            print(f"  Support : {STRENGTH_DISPLAY.get(strength, strength)}")
            print(f"  Reason  : {ev.get('entailment_reason','')[:120]}")
            print(f"  Verified: {verified}")
            print()
    else:
        print("  (no evidence items)\n")

    # ---- API BREADTH ----
    print(f"{'─'*50}")
    print("API BREADTH DETAIL")

    # ---- MCP ----
    print(f"{'─'*50}")
    print("MCP DETAIL")
    mcp_ev = by_field.get("mcp_status", [])
    if mcp_ev:
        for ev in mcp_ev:
            strength = ev.get("entailment_support_strength")
            verified = "YES ✓" if ev.get("entailment_verified") else "NO  ✗"
            print(f"  Claim   : {ev.get('claim','')[:90]}")
            print(f"  Snippet : {ev.get('evidence_snippet','')[:100]}")
            print(f"  Support : {STRENGTH_DISPLAY.get(strength, strength)}")
            print(f"  Reason  : {ev.get('entailment_reason','')[:120]}")
            print(f"  Verified: {verified}")
            print()
    else:
        print("  (no MCP evidence found after search)\n")

    print()

    # ---- SUMMARY ----
    print(f"{'─'*50}")
    print(f"SUMMARY")
    print(f"  Total evidence items   : {total}")
    print(f"  Directly supported     : {direct}  ({coverage}%)")
    print(f"  Partially supported    : {partial}")
    print(f"  Indirect               : {indirect}")
    print(f"  Contradictory          : {contradict}")
    print(f"  Unsupported/Unchecked  : {unsupported}")
    print(f"  Rejected (keyword)     : {rejected}")
    print(f"  Evidence coverage      : {coverage}%")
    print(f"  Final confidence       : {conf:.3f}")
    print(f"  Research status        : {status}")
    notes = app.get("research_notes", "")
    marker = "Deterministic rejections: "
    if marker in notes:
        try:
            counters = json.loads(notes.split(marker, 1)[1].split(" |", 1)[0])
            print(f"  False-positive evidence rejected: {counters.get('false_positive_evidence_rejected', 0)}")
            print(f"  Question passages rejected: {counters.get('question_passages_rejected', 0)}")
            print(f"  Credential/trial mismatches rejected: {counters.get('credential_trial_mismatches_rejected', 0)}")
            print(f"  Official-source replacements: {counters.get('official_source_replacements', 0)}")
        except json.JSONDecodeError:
            pass
    print()


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python scripts/validation_report.py <AppName1> [<AppName2> ...]")
        sys.exit(1)

    target_apps = [a.strip() for a in sys.argv[1:]]
    results = load_results(DATA_FILE)

    found = {r["app"]: r for r in results}
    totals = {
        "false_positive_evidence_rejected": 0,
        "question_passages_rejected": 0,
        "credential_trial_mismatches_rejected": 0,
        "official_source_replacements": 0,
    }
    for name in target_apps:
        if name in found:
            print_report(found[name])
            notes = found[name].get("research_notes", "")
            marker = "Deterministic rejections: "
            if marker in notes:
                try:
                    counters = json.loads(notes.split(marker, 1)[1].split(" |", 1)[0])
                    for key in totals:
                        totals[key] += int(counters.get(key, 0))
                except json.JSONDecodeError:
                    pass
        else:
            print(f"\n[WARNING] App '{name}' not found in {DATA_FILE}")

    print("\nVALIDATION TOTALS")
    print(f"False-positive evidence rejected: {totals['false_positive_evidence_rejected']}")
    print(f"Question passages rejected: {totals['question_passages_rejected']}")
    print(f"Credential/trial mismatches rejected: {totals['credential_trial_mismatches_rejected']}")
    print(f"Official-source replacements: {totals['official_source_replacements']}")
    print("\nReport complete.")


if __name__ == "__main__":
    main()
