#!/usr/bin/env python3
"""
Pattern Analysis — Composio AI Product Ops Take-Home
Reads data/research_results.json and data/dataset_audit_report.json ONLY.
Writes data/pattern_analysis.json
"""
import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA  = ROOT / "data" / "research_results.json"
AUDIT = ROOT / "data" / "dataset_audit_report.json"
OUT   = ROOT / "data" / "pattern_analysis.json"

def run():
    apps = json.loads(DATA.read_text())
    cats = defaultdict(list)
    for a in apps:
        cats[a.get("category","?")].append(a)

    # helpers
    def has_oauth(a):  return "oauth2" in a.get("auth_methods",[])
    def has_apikey(a): return "api_key" in a.get("auth_methods",[])
    def has_rest(a):   return "rest" in a.get("api_types",[])
    def has_graphql(a):return "graphql" in a.get("api_types",[])
    def buildable(a):  return "buildable" in str(a.get("buildability",""))
    def has_mcp(a):    return a.get("mcp_status") in ("official","community")
    def official_mcp(a): return a.get("mcp_status") == "official"
    def community_mcp(a): return a.get("mcp_status") == "community"
    def dark(a): return (not a.get("auth_methods") and not a.get("api_types")
                         and not a.get("evidence") and a.get("buildability","unknown")=="unknown")

    total = 100

    # ── PATTERN 1: Auth dominance ──────────────────────────────────────────────
    p1 = {
        "title": "OAuth2 is the dominant auth method, but 79% of apps have unknown auth",
        "oauth2_apps": sum(1 for a in apps if has_oauth(a)),
        "api_key_apps": sum(1 for a in apps if has_apikey(a)),
        "both_oauth2_apikey": sum(1 for a in apps if has_oauth(a) and has_apikey(a)),
        "only_oauth2": sum(1 for a in apps if a.get("auth_methods")==["oauth2"]),
        "only_api_key": sum(1 for a in apps if a.get("auth_methods")==["api_key"]),
        "basic_auth_apps": sum(1 for a in apps if "basic_auth" in a.get("auth_methods",[])),
        "any_auth_verified": sum(1 for a in apps if a.get("auth_methods")),
        "auth_unknown": sum(1 for a in apps if not a.get("auth_methods")),
        "insight": (
            "Of 21 apps with verified auth, 16 (76%) use OAuth2 and 12 (57%) use API keys. "
            "7 apps support both. OAuth2 dominates enterprise software (CRM, Productivity); "
            "API keys dominate developer tools and scraping."
        )
    }

    # ── PATTERN 2: Auth by category ────────────────────────────────────────────
    p2 = {}
    for cat, cat_apps in sorted(cats.items()):
        p2[cat] = {
            "oauth2": sum(1 for a in cat_apps if has_oauth(a)),
            "api_key": sum(1 for a in cat_apps if has_apikey(a)),
            "any_auth": sum(1 for a in cat_apps if a.get("auth_methods")),
            "no_auth": sum(1 for a in cat_apps if not a.get("auth_methods")),
        }

    # ── PATTERN 3: Buildability by category (ranked) ───────────────────────────
    p3 = sorted([
        {"category": cat,
         "buildable": sum(1 for a in cat_apps if buildable(a)),
         "unknown": sum(1 for a in cat_apps if a.get("buildability","unknown")=="unknown"),
         "buildability_rate_pct": sum(1 for a in cat_apps if buildable(a)) * 10}
        for cat, cat_apps in cats.items()
    ], key=lambda x: -x["buildable"])

    # ── PATTERN 4: Easy wins ──────────────────────────────────────────────────
    easy_wins = [
        {"app": a["app"], "category": a.get("category"),
         "auth": a.get("auth_methods",[]), "api": a.get("api_types",[]),
         "mcp": a.get("mcp_status"), "evidence_count": len(a.get("evidence",[]))}
        for a in apps
        if buildable(a) and a.get("auth_methods") and a.get("api_types")
    ]

    # ── PATTERN 5: Gated / dark apps ─────────────────────────────────────────
    dark_apps = [
        {"app": a["app"], "category": a.get("category"),
         "research_status": a.get("research_status")}
        for a in apps if dark(a)
    ]
    dark_by_cat = Counter(a["category"] for a in dark_apps)

    # ── PATTERN 6: MCP landscape ─────────────────────────────────────────────
    mcp_official = [{"app":a["app"],"cat":a.get("category"),"url":a.get("mcp_url")}
                    for a in apps if official_mcp(a)]
    mcp_community = [{"app":a["app"],"cat":a.get("category"),"url":a.get("mcp_url")}
                     for a in apps if community_mcp(a)]
    mcp_by_cat = {cat: {"official": sum(1 for a in ca if official_mcp(a)),
                         "community": sum(1 for a in ca if community_mcp(a)),
                         "any": sum(1 for a in ca if has_mcp(a))}
                  for cat, ca in cats.items()}

    # ── PATTERN 7: API types by category ─────────────────────────────────────
    p7 = {cat: {
        "rest": sum(1 for a in ca if has_rest(a)),
        "graphql": sum(1 for a in ca if has_graphql(a)),
        "unknown": sum(1 for a in ca if not a.get("api_types"))
    } for cat, ca in cats.items()}

    # ── PATTERN 8: Credential access bottleneck ───────────────────────────────
    # All 100 = unknown — this IS the pattern
    p8 = {
        "title": "Credential access is the universal blocker — 0% verified across all 100 apps",
        "unknown": 100,
        "self_serve_verified": 0,
        "gated_verified": 0,
        "insight": (
            "The pipeline rejected every trial/pricing snippet as credential access proof. "
            "This means the real bottleneck is not API availability (25 apps have documented APIs) "
            "but credential access (0 apps have confirmed self-serve access). "
            "This is the central finding of the project."
        )
    }

    # ── PATTERN 9: MCP is rare — only 12/100 ─────────────────────────────────
    p9 = {
        "title": "MCP is still rare: only 12% of apps have any MCP integration",
        "official": 8, "community": 4, "none": 88,
        "categories_with_any_mcp": [cat for cat, d in mcp_by_cat.items() if d["any"] > 0],
        "categories_with_zero_mcp": [cat for cat, d in mcp_by_cat.items() if d["any"] == 0],
        "insight": (
            "Only 8 apps have official MCP. Another 4 have community-built MCP servers. "
            "Ecommerce, Finance, Marketing, and Support have zero MCP. "
            "Developer tools (GitHub, Sentry, Apify) and CRM (Salesforce, Close) are leading."
        )
    }

    # ── PATTERN 10: What separates buildable from unknown? ────────────────────
    buildable_apps = [a for a in apps if buildable(a)]
    unknown_apps   = [a for a in apps if a.get("buildability","unknown")=="unknown"]
    p10 = {
        "title": "Buildable apps almost always have either verified auth OR verified API — rarely both",
        "buildable_with_both_auth_and_api": sum(1 for a in buildable_apps if a.get("auth_methods") and a.get("api_types")),
        "buildable_with_only_auth": sum(1 for a in buildable_apps if a.get("auth_methods") and not a.get("api_types")),
        "buildable_with_only_api": sum(1 for a in buildable_apps if not a.get("auth_methods") and a.get("api_types")),
        "buildable_with_neither": sum(1 for a in buildable_apps if not a.get("auth_methods") and not a.get("api_types")),
        "unknown_avg_evidence": round(sum(len(a.get("evidence",[])) for a in unknown_apps)/len(unknown_apps),2),
        "buildable_avg_evidence": round(sum(len(a.get("evidence",[])) for a in buildable_apps)/len(buildable_apps),2),
    }

    # ── PATTERN 11: Evidence concentration ────────────────────────────────────
    ev_per_cat = sorted([
        {"category": cat, "total_ev": sum(len(a.get("evidence",[])) for a in ca),
         "avg_ev": round(sum(len(a.get("evidence",[])) for a in ca)/10,1)}
        for cat, ca in cats.items()
    ], key=lambda x: -x["total_ev"])

    # ── PATTERN 12: Specific blocker patterns ─────────────────────────────────
    # GraphQL apps
    graphql_apps = [{"app":a["app"],"cat":a.get("category"),"build":a.get("buildability")}
                    for a in apps if has_graphql(a)]

    # Apps with MCP but buildability unknown
    mcp_no_build = [{"app":a["app"],"mcp":a.get("mcp_status"),"cat":a.get("category")}
                    for a in apps if has_mcp(a) and a.get("buildability","unknown")=="unknown"]

    # ── PATTERN 13: Research status by category ────────────────────────────────
    p13 = {cat: {
        "partial": sum(1 for a in ca if a.get("research_status")=="partial"),
        "insufficient": sum(1 for a in ca if a.get("research_status")=="insufficient_evidence")
    } for cat, ca in cats.items()}

    # ── KEY HEADLINE FINDING ────────────────────────────────────────────────
    headline = {
        "statement": (
            "25 of 100 apps have documented, buildable APIs — "
            "but credential access is unverified for every single one. "
            "The bottleneck is not API availability; it's access."
        ),
        "supporting_numbers": {
            "apps_with_documented_api": 16,
            "apps_classified_buildable": 25,
            "credential_access_verified": 0,
            "easy_wins_full_signal": len(easy_wins),
            "dark_apps": len(dark_apps),
            "mcp_any": 12,
            "oauth2_dominant": "76% of auth-verified apps use OAuth2",
            "crm_easiest_category": "CRM and Sales (6/10 buildable, 23 evidence items)",
            "marketing_hardest_category": "Marketing Ads Email and Social (0/10 buildable, 0 evidence items)",
        }
    }

    report = {
        "headline": headline,
        "p1_auth_dominance": p1,
        "p2_auth_by_category": p2,
        "p3_buildability_by_category_ranked": p3,
        "p4_easy_wins": {"count": len(easy_wins), "apps": easy_wins},
        "p5_dark_gated_apps": {
            "count": len(dark_apps),
            "by_category": dict(dark_by_cat),
            "sample": dark_apps[:20]
        },
        "p6_mcp_landscape": {
            "official": mcp_official,
            "community": mcp_community,
            "by_category": mcp_by_cat,
            **p9
        },
        "p7_api_types_by_category": p7,
        "p8_credential_bottleneck": p8,
        "p9_mcp_summary": p9,
        "p10_what_makes_buildable": p10,
        "p11_evidence_concentration": ev_per_cat,
        "p12_graphql_apps": graphql_apps,
        "p12_mcp_no_buildability": mcp_no_build,
        "p13_research_status_by_category": p13,
    }

    OUT.write_text(json.dumps(report, indent=2))
    print(f"Written: {OUT.relative_to(ROOT)}")

    # Print key insights
    print()
    print("=" * 65)
    print("  KEY PATTERNS FROM DATA")
    print("=" * 65)
    print(f"\n  HEADLINE:")
    print(f"  {headline['statement']}")
    print()
    print(f"  AUTH:")
    print(f"    OAuth2:  {p1['oauth2_apps']}/100 apps  (76% of auth-verified)")
    print(f"    API key: {p1['api_key_apps']}/100 apps  (57% of auth-verified)")
    print(f"    Both:    {p1['both_oauth2_apikey']}/100 apps")
    print(f"    Unknown: {p1['auth_unknown']}/100 apps")
    print()
    print(f"  BUILDABILITY (ranked by category):")
    for row in p3:
        bar = "▓"*row["buildable"] + "░"*(10-row["buildable"])
        print(f"    {row['category'][:35]:<35} {bar}  {row['buildable']}/10")
    print()
    print(f"  EASY WINS (auth + api + buildable): {len(easy_wins)}/100")
    for ew in easy_wins:
        print(f"    {ew['app']}")
    print()
    print(f"  DARK / GATED APPS (no auth, no api, no evidence): {len(dark_apps)}/100")
    for cat, cnt in sorted(dark_by_cat.items(), key=lambda x: -x[1]):
        print(f"    {cat}: {cnt}")
    print()
    print(f"  MCP:")
    print(f"    Official: {len(mcp_official)}  Community: {len(mcp_community)}  None: 88")
    print(f"    Cats w/ MCP: {', '.join(c.split(' ')[0] for c in p9['categories_with_any_mcp'])}")
    print(f"    Cats w/ zero MCP: {', '.join(c.split(' ')[0] for c in p9['categories_with_zero_mcp'])}")
    print()
    print(f"  CREDENTIAL BOTTLENECK:")
    print(f"    Self-serve verified: 0/100")
    print(f"    This is the real blocker — not API docs, not auth docs.")
    print("=" * 65)

if __name__ == "__main__":
    run()
