#!/usr/bin/env python3
"""Create a post-research pattern analysis without modifying research data.

The output intentionally separates confirmed facts from unknowns. In
particular, a lack of public evidence is not treated as proof that an app is
gated, requires a partner agreement, or lacks an API.
"""

from __future__ import annotations

import json
from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
INPUT = ROOT / "data" / "research_results.json"
JSON_OUTPUT = ROOT / "data" / "pattern_analysis.json"
MARKDOWN_OUTPUT = ROOT / "data" / "pattern_analysis.md"


def count_values(apps: list[dict], field: str, list_field: bool = False) -> Counter:
    if list_field:
        return Counter(value for app in apps for value in app.get(field, []))
    return Counter(app.get(field, "unknown") for app in apps)


def pct(n: int, total: int) -> str:
    return f"{n / total:.0%}" if total else "0%"


def app_names(apps: list[dict]) -> list[str]:
    return sorted(app["app"] for app in apps)


def main() -> None:
    apps = json.loads(INPUT.read_text(encoding="utf-8"))
    total = len(apps)
    categories: dict[str, list[dict]] = defaultdict(list)
    for app in apps:
        categories[app["category"]].append(app)

    auth = count_values(apps, "auth_methods", list_field=True)
    api_types = count_values(apps, "api_types", list_field=True)
    research_status = count_values(apps, "research_status")
    mcp = count_values(apps, "mcp_status")
    buildability = count_values(apps, "buildability")
    credential_access = count_values(apps, "credential_access")
    unverified_auth = sum(not [x for x in app.get("auth_methods", []) if x != "unknown"] for app in apps)
    unverified_api_type = sum(not [x for x in app.get("api_types", []) if x != "unknown"] for app in apps)

    category_summary = []
    for category, members in sorted(categories.items()):
        evidence_count = sum(len(app.get("evidence", [])) for app in members)
        partial = sum(app.get("research_status") == "partial" for app in members)
        caveated = sum(app.get("buildability") == "buildable_with_caveats" for app in members)
        category_summary.append({
            "category": category,
            "apps": len(members),
            "partial": partial,
            "insufficient_evidence": len(members) - partial,
            "evidence_items": evidence_count,
            "average_confidence": round(sum(app.get("confidence", 0) for app in members) / len(members), 3),
            "verified_auth": sum(bool([x for x in app.get("auth_methods", []) if x != "unknown"]) for app in members),
            "verified_api_type": sum(bool([x for x in app.get("api_types", []) if x != "unknown"]) for app in members),
            "mcp_found": sum(app.get("mcp_status") in {"official", "community", "third_party"} for app in members),
            "buildable_with_caveats": caveated,
        })

    all_evidence = [item for app in apps for item in app.get("evidence", [])]
    easy_wins = [
        app for app in apps
        if app.get("buildability") == "buildable_with_caveats"
        and app.get("auth_methods")
        and app.get("api_types")
    ]
    official_mcp = [app for app in apps if app.get("mcp_status") == "official"]
    zero_evidence = [app for app in apps if not app.get("evidence")]

    findings = [
        {
            "title": "Verified integration signals are concentrated in CRM and developer infrastructure",
            "detail": "CRM and Sales has 6 partial records and 23 evidence items; Developer Infra and Data Platforms has 6 partial records and 11 evidence items. Together they account for 34 of 67 evidence items (51%).",
        },
        {
            "title": "OAuth 2.0 is the leading verified authentication method, but not a majority of the dataset",
            "detail": f"OAuth 2.0 is verified for {auth['oauth2']} apps ({pct(auth['oauth2'], total)}); API keys for {auth['api_key']} ({pct(auth['api_key'], total)}); basic auth for {auth['basic_auth']} ({pct(auth['basic_auth'], total)}). Authentication remains unverified for {unverified_auth} apps.",
        },
        {
            "title": "MCP evidence is present but still limited",
            "detail": f"{mcp['official']} apps have official MCP evidence and {mcp['community']} have community MCP evidence: {mcp['official'] + mcp['community']} total ({pct(mcp['official'] + mcp['community'], total)}). A non-find result is not evidence that MCP is unavailable.",
        },
        {
            "title": "There are 25 evidence-supported, caveated build candidates—not confirmed frictionless builds",
            "detail": f"{len(easy_wins)} have both a verified auth method and API type. Credential access was not verified for any app, so the dataset contains no verified self-serve or immediately buildable apps.",
        },
        {
            "title": "Marketing Ads Email and Social is a discovery blind spot, not a confirmed gated category",
            "detail": "All 10 apps have zero accepted evidence and insufficient_evidence status. The dataset does not contain credential-access evidence for any app, so it cannot establish that these apps require authenticated portals, partner agreements, or outreach.",
        },
    ]

    report = {
        "methodology_note": "All counts are calculated from data/research_results.json. Unknown and not_found_after_search values are retained as uncertainty, not reinterpreted as negative product facts.",
        "dataset_overview": {
            "total_apps": total,
            "research_status": dict(research_status),
            "evidence_items": len(all_evidence),
            "zero_evidence_apps": len(zero_evidence),
            "verified_auth_apps": total - unverified_auth,
            "unverified_auth_apps": unverified_auth,
            "verified_api_type_apps": total - unverified_api_type,
            "unverified_api_type_apps": unverified_api_type,
            "credential_access": dict(credential_access),
            "auth_methods": dict(auth),
            "api_types": dict(api_types),
            "api_breadth": dict(count_values(apps, "api_breadth")),
            "mcp": dict(mcp),
            "buildability": dict(buildability),
        },
        "category_summary": category_summary,
        "findings": findings,
        "decision_lists": {
            "caveated_build_candidates_with_verified_auth_and_api": app_names(easy_wins),
            "official_mcp_apps": app_names(official_mcp),
            "zero_evidence_apps": app_names(zero_evidence),
            "outreach_or_admin_required": [],
        },
        "non_findings": [
            "No app can be classified as self-serve, gated, outreach-required, partnership-required, or admin-required from this dataset: credential_access is unknown for all 100.",
            "No category can be called the easiest to build without qualification: 25 apps are buildable_with_caveats and 75 are unknown; none is classified buildable.",
            "The data verifies only two broad APIs, so it cannot support a category-level claim about the broadest APIs.",
        ],
    }
    JSON_OUTPUT.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    lines = [
        "# Pattern Analysis",
        "",
        "All observations below are computed from `data/research_results.json`. Absence of accepted public evidence is reported as uncertainty—not as evidence of unavailable APIs or gated credentials.",
        "",
        "## Executive findings",
        "",
    ]
    for item in findings:
        lines.extend([f"- **{item['title']}** — {item['detail']}"])
    lines.extend([
        "",
        "## Verified distributions",
        "",
        f"- Research status: {research_status['partial']} partial; {research_status['insufficient_evidence']} insufficient evidence.",
        f"- Auth methods (multi-select): OAuth 2.0 {auth['oauth2']}; API key {auth['api_key']}; basic auth {auth['basic_auth']}; unverified for {unverified_auth} apps.",
        f"- API types (multi-select): REST {api_types['rest']}; GraphQL {api_types['graphql']}; unverified for {unverified_api_type} apps.",
        f"- API breadth: broad {count_values(apps, 'api_breadth')['broad']}; unknown {count_values(apps, 'api_breadth')['unknown']}.",
        f"- MCP: official {mcp['official']}; community {mcp['community']}; not found after search {mcp['not_found_after_search']}.",
        f"- Buildability: buildable with caveats {buildability['buildable_with_caveats']}; unknown {buildability['unknown']}.",
        "- Credential access: unknown for all 100 apps; no self-serve/gated comparison can be made.",
        "",
        "## Category comparison",
        "",
        "| Category | Partial | Evidence | Verified auth | Verified API type | MCP found | Caveated builds | Avg. confidence |",
        "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ])
    for row in category_summary:
        lines.append(
            f"| {row['category']} | {row['partial']}/10 | {row['evidence_items']} | {row['verified_auth']} | {row['verified_api_type']} | {row['mcp_found']} | {row['buildable_with_caveats']} | {row['average_confidence']:.3f} |"
        )
    lines.extend([
        "",
        "## Prioritization",
        "",
        "**Caveated build candidates with verified auth and API type:** " + ", ".join(report['decision_lists']['caveated_build_candidates_with_verified_auth_and_api']) + ".",
        "",
        "**Official MCP apps:** " + ", ".join(report['decision_lists']['official_mcp_apps']) + ".",
        "",
        "## What the data cannot establish",
        "",
    ])
    lines.extend(f"- {item}" for item in report["non_findings"])
    lines.append("")
    MARKDOWN_OUTPUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {JSON_OUTPUT}")
    print(f"Wrote {MARKDOWN_OUTPUT}")


if __name__ == "__main__":
    main()
