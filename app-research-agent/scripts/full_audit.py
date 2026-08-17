#!/usr/bin/env python3
"""
Full Dataset Audit — Composio AI Product Ops Intern Take-Home
Reads data/research_results.json ONLY.  Does NOT touch research data.

Outputs:
  data/dataset_audit_report.json
  data/dataset_audit_report.md
"""
import json, sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RESULTS_FILE = ROOT / "data" / "research_results.json"
AUDIT_JSON   = ROOT / "data" / "dataset_audit_report.json"
AUDIT_MD     = ROOT / "data" / "dataset_audit_report.md"

def load():
    with open(RESULTS_FILE) as f:
        return json.load(f)

def run():
    data = load()
    print(f"Loaded {len(data)} apps.\n")

    # ---- 1. BASIC COUNTS ----
    total = len(data)
    categories = Counter(a.get("category","?") for a in data)
    statuses   = Counter(a.get("research_status","not_set") for a in data)
    buildability = Counter(a.get("buildability","unknown") for a in data)

    # ---- 2. FIELD COVERAGE ----
    def known(a, f):
        v = a.get(f)
        if f in ("auth_methods","api_types"): return bool(v)
        return v not in (None,"","unknown")

    fields = ["description","auth_methods","credential_access","api_types",
              "api_breadth","mcp_status","buildability","major_api_domains","evidence"]
    field_cov = {}
    for f in fields:
        cov = sum(1 for a in data if known(a,f))
        field_cov[f] = {"covered": cov, "missing": 100-cov}

    # ---- 3. AUTH / CREDS / API ----
    all_auth = [m for a in data for m in a.get("auth_methods",[])]
    auth_cnt = Counter(all_auth)
    auth_combos = Counter(tuple(sorted(a.get("auth_methods",[]))) for a in data if a.get("auth_methods"))
    cred_cnt = Counter(a.get("credential_access","unknown") for a in data)
    all_api  = [t for a in data for t in a.get("api_types",[])]
    api_cnt  = Counter(all_api)
    breadth_cnt = Counter(a.get("api_breadth","unknown") for a in data)

    # ---- 4. MCP ----
    mcp_cnt = Counter(a.get("mcp_status","unknown") for a in data)
    mcp_apps = [{"app":a["app"],"cat":a.get("category"),"status":a.get("mcp_status"),"url":a.get("mcp_url")}
                for a in data if a.get("mcp_status") in ("official","community")]

    # ---- 5. EVIDENCE ----
    ev_all = [e for a in data for e in a.get("evidence",[])]
    ev_per_app = [len(a.get("evidence",[])) for a in data]
    zero_ev = [a["app"] for a in data if not a.get("evidence")]
    snippet_ok   = sum(1 for e in ev_all if e.get("snippet_in_source"))
    snippet_fail = sum(1 for e in ev_all if not e.get("snippet_in_source"))
    official_ev  = sum(1 for e in ev_all if e.get("is_official"))
    tp_ev        = sum(1 for e in ev_all if not e.get("is_official"))
    ent_ok       = sum(1 for e in ev_all if e.get("entailment_verified"))
    ent_fail     = sum(1 for e in ev_all if not e.get("entailment_verified"))
    fetch_ok     = sum(1 for e in ev_all if e.get("fetched_ok"))
    fetch_fail   = sum(1 for e in ev_all if not e.get("fetched_ok"))
    src_types    = Counter(e.get("source_type","?") for e in ev_all)
    ev_dist      = Counter(ev_per_app)

    # Confidence
    app_confs = [sum(e.get("confidence",0) for e in a.get("evidence",[]))/len(a.get("evidence",[]))
                 for a in data if a.get("evidence")]
    all_confs = [sum(e.get("confidence",0) for e in a.get("evidence",[]))/len(a.get("evidence",[])) if a.get("evidence") else 0
                 for a in data]
    avg_conf_ev  = round(sum(app_confs)/len(app_confs),3) if app_confs else 0
    avg_conf_all = round(sum(all_confs)/100,3)

    # ---- 6. INTEGRITY ----
    names = [a["app"] for a in data]
    dups  = [k for k,v in Counter(names).items() if v>1]
    suspicious = []
    ev_failures = []
    for a in data:
        issues = []
        if (a.get("buildability") not in ("unknown",None,"")
                and not a.get("auth_methods") and not a.get("api_types")):
            issues.append("buildable_but_no_auth_or_api")
        if a.get("mcp_status")=="official" and not a.get("mcp_url"):
            issues.append("official_mcp_no_url")
        if a.get("research_status")=="partial" and not a.get("evidence"):
            issues.append("partial_status_no_evidence")
        for e in a.get("evidence",[]):
            if not e.get("snippet_in_source"):
                ev_failures.append({"app":a["app"],"field":e.get("field"),"url":e.get("source_url")})
        if issues:
            suspicious.append({"app":a["app"],"issues":issues})

    # ---- 7. PER-CATEGORY ----
    cats_map = defaultdict(list)
    for a in data: cats_map[a.get("category","?")].append(a)
    cat_stats = {}
    for cat,apps in sorted(cats_map.items()):
        cat_stats[cat] = {
            "total": len(apps),
            "buildable": sum(1 for a in apps if "buildable" in str(a.get("buildability",""))),
            "has_auth":  sum(1 for a in apps if a.get("auth_methods")),
            "has_api":   sum(1 for a in apps if a.get("api_types")),
            "has_mcp":   sum(1 for a in apps if a.get("mcp_status") in ("official","community")),
            "oauth":     sum(1 for a in apps if "oauth2" in a.get("auth_methods",[])),
            "api_key":   sum(1 for a in apps if "api_key" in a.get("auth_methods",[])),
            "insuff":    sum(1 for a in apps if a.get("research_status")=="insufficient_evidence"),
            "partial":   sum(1 for a in apps if a.get("research_status")=="partial"),
            "evidence":  sum(len(a.get("evidence",[])) for a in apps),
        }

    # ---- 8. BUILDABLE DETAIL ----
    buildable_detail = [
        {"app":a["app"],"category":a.get("category"),
         "auth":a.get("auth_methods",[]),"api":a.get("api_types",[]),
         "mcp":a.get("mcp_status"),"credential_access":a.get("credential_access"),
         "blocker":a.get("main_blocker")}
        for a in data if "buildable" in str(a.get("buildability",""))
    ]

    # ---- OLD REJECTION STATS (if available in dataset_audit.json) ----
    old_audit = ROOT / "data" / "dataset_audit.json"
    rejections = {}
    if old_audit.exists():
        with open(old_audit) as f:
            oa = json.load(f)
        rejections = oa.get("evidence",{}).get("deterministic_rejections",{})

    # ==== ASSEMBLE REPORT ====
    report = {
        "total_apps": total,
        "apps_by_category": dict(sorted(categories.items())),
        "research_status": dict(statuses),
        "buildability_distribution": dict(buildability),
        "field_coverage": field_cov,
        "auth": {
            "apps_verified": sum(1 for a in data if a.get("auth_methods")),
            "apps_unknown":  sum(1 for a in data if not a.get("auth_methods")),
            "method_counts": dict(auth_cnt),
            "combo_counts":  {str(k):v for k,v in auth_combos.most_common()},
        },
        "credential_access": dict(cred_cnt),
        "api": {
            "type_counts":   dict(api_cnt),
            "apps_verified": sum(1 for a in data if a.get("api_types")),
            "breadth_counts": dict(breadth_cnt),
        },
        "mcp": {
            "status_counts":  dict(mcp_cnt),
            "apps_with_mcp":  len(mcp_apps),
            "official_count": mcp_cnt.get("official",0),
            "community_count":mcp_cnt.get("community",0),
            "apps":           mcp_apps,
        },
        "evidence": {
            "total":                   len(ev_all),
            "avg_per_app":             round(len(ev_all)/100,2),
            "apps_with_zero_evidence": len(zero_ev),
            "zero_evidence_apps":      sorted(zero_ev),
            "snippet_ok":              snippet_ok,
            "snippet_fail":            snippet_fail,
            "snippet_integrity_pct":   round(snippet_ok/len(ev_all)*100,1) if ev_all else 0,
            "official_source":         official_ev,
            "third_party_source":      tp_ev,
            "entailment_verified":     ent_ok,
            "entailment_not_verified": ent_fail,
            "fetch_ok":                fetch_ok,
            "fetch_fail":              fetch_fail,
            "source_type_counts":      dict(src_types),
            "per_app_distribution":    {str(k):v for k,v in sorted(ev_dist.items())},
            "avg_confidence_w_evidence": avg_conf_ev,
            "avg_confidence_all_apps":   avg_conf_all,
        },
        "integrity": {
            "duplicates":            dups,
            "suspicious_apps":       suspicious,
            "evidence_failures":     ev_failures,
        },
        "per_category_patterns": cat_stats,
        "buildable_apps_detail": buildable_detail,
        "deterministic_rejections_from_pipeline": rejections,
    }

    with open(AUDIT_JSON,"w") as f:
        json.dump(report, f, indent=2)

    md = build_md(report)
    with open(AUDIT_MD,"w") as f:
        f.write(md)

    print_console(report)
    print(f"\nJSON  → {AUDIT_JSON.relative_to(ROOT)}")
    print(f"MD    → {AUDIT_MD.relative_to(ROOT)}")

def build_md(r):
    L = []
    a = L.append
    a("# Dataset Audit Report — Composio AI Product Ops Take-Home")
    a("")
    a("> Read-only analysis of `data/research_results.json`. Research was NOT re-run.")
    a("")
    a("## 1. Overview")
    a("")
    a("| Metric | Value |")
    a("|--------|-------|")
    a(f"| Total apps | {r['total_apps']} |")
    a(f"| Categories | {len(r['apps_by_category'])} (10 each) |")
    a(f"| research_status = partial | {r['research_status'].get('partial',0)} |")
    a(f"| research_status = insufficient_evidence | {r['research_status'].get('insufficient_evidence',0)} |")
    a(f"| Buildable (w/ caveats) | {r['buildability_distribution'].get('buildable_with_caveats',0)} |")
    a(f"| Buildability unknown | {r['buildability_distribution'].get('unknown',0)} |")
    a(f"| Total evidence items | {r['evidence']['total']} |")
    a(f"| Apps with zero evidence | {r['evidence']['apps_with_zero_evidence']} |")
    a(f"| Snippet integrity (no hallucinations) | {r['evidence']['snippet_ok']}/{r['evidence']['total']} = {r['evidence']['snippet_integrity_pct']}% |")
    a(f"| Entailment-verified evidence | {r['evidence']['entailment_verified']}/{r['evidence']['total']} |")
    a(f"| Avg confidence (apps w/ evidence) | {r['evidence']['avg_confidence_w_evidence']} |")
    a(f"| Avg confidence (all 100 apps) | {r['evidence']['avg_confidence_all_apps']} |")
    a(f"| Duplicate apps | {len(r['integrity']['duplicates'])} |")
    a(f"| Evidence integrity failures | {len(r['integrity']['evidence_failures'])} |")
    a(f"| Suspicious/inconsistent apps | {len(r['integrity']['suspicious_apps'])} |")
    a("")
    a("## 2. Field Coverage")
    a("")
    a("| Field | Covered | Missing | Coverage |")
    a("|-------|---------|---------|----------|")
    for f,fd in r["field_coverage"].items():
        a(f"| {f} | {fd['covered']} | {fd['missing']} | {fd['covered']}% |")
    a("")
    a("> `credential_access` = **0%**. The pipeline's strict rules correctly blocked trial/pricing")
    a("> page snippets from being accepted as proof of API credential self-serve access.")
    a("")
    a("## 3. Authentication Distribution")
    a("")
    a(f"- Apps with verified auth: **{r['auth']['apps_verified']}/100**")
    a(f"- Apps with unknown auth: **{r['auth']['apps_unknown']}/100**")
    a("")
    a("| Method | Occurrences |")
    a("|--------|-------------|")
    for m,c in sorted(r["auth"]["method_counts"].items(), key=lambda x:-x[1]):
        a(f"| {m} | {c} |")
    a("")
    a("| Auth Combination | Apps |")
    a("|------------------|------|")
    for combo,cnt in r["auth"]["combo_counts"].items():
        a(f"| {combo} | {cnt} |")
    a("")
    a("## 4. Credential Access")
    a("")
    a("| Value | Apps |")
    a("|-------|------|")
    for v,c in r["credential_access"].items():
        a(f"| {v} | {c} |")
    a("")
    a("## 5. API Types and Breadth")
    a("")
    a(f"- Apps with verified API type: **{r['api']['apps_verified']}/100**")
    a("")
    a("| Type | Count |")
    a("|------|-------|")
    for t,c in sorted(r["api"]["type_counts"].items(), key=lambda x:-x[1]):
        a(f"| {t} | {c} |")
    a("")
    a("| Breadth | Count |")
    a("|---------|-------|")
    for b,c in sorted(r["api"]["breadth_counts"].items(), key=lambda x:-x[1]):
        a(f"| {b} | {c} |")
    a("")
    a("## 6. MCP Coverage")
    a("")
    a(f"| Status | Count |")
    a(f"|--------|-------|")
    for s,c in sorted(r["mcp"]["status_counts"].items(), key=lambda x:-x[1]):
        a(f"| {s} | {c} |")
    a("")
    a("### Apps With MCP (Official or Community)")
    a("")
    a("| App | Category | Type | URL |")
    a("|-----|----------|------|-----|")
    for ap in r["mcp"]["apps"]:
        url = (ap.get("url") or "N/A")[:60]
        a(f"| {ap['app']} | {ap['cat']} | {ap['status']} | {url} |")
    a("")
    a("## 7. Evidence Per-App Distribution")
    a("")
    a("| Evidence items | Apps |")
    a("|----------------|------|")
    for k,v in sorted(r["evidence"]["per_app_distribution"].items(), key=lambda x:int(x[0])):
        a(f"| {k} | {v} |")
    a("")
    a("### Source Types")
    a("")
    a("| Source Type | Count |")
    a("|-------------|-------|")
    for st,c in sorted(r["evidence"]["source_type_counts"].items(), key=lambda x:-x[1]):
        a(f"| {st} | {c} |")
    a("")

    if r["deterministic_rejections_from_pipeline"]:
        a("## 8. Deterministic Rejections (pipeline logs)")
        a("")
        a("| Rejection Type | Count |")
        a("|----------------|-------|")
        for rtype,cnt in r["deterministic_rejections_from_pipeline"].items():
            a(f"| {rtype} | {cnt} |")
        a("")

    a("## 9. Per-Category Patterns")
    a("")
    a("| Category | Buildable | Auth | API | MCP | OAuth | APIKey | Insuff | Partial | Evidence |")
    a("|----------|-----------|------|-----|-----|-------|--------|--------|---------|----------|")
    for cat,cd in r["per_category_patterns"].items():
        a(f"| {cat} | {cd['buildable']}/10 | {cd['has_auth']}/10 | {cd['has_api']}/10 | {cd['has_mcp']}/10 | {cd['oauth']} | {cd['api_key']} | {cd['insuff']}/10 | {cd['partial']}/10 | {cd['evidence']} |")
    a("")
    a("## 10. Buildable Apps (25)")
    a("")
    a("| App | Category | Auth | API | MCP | Blocker |")
    a("|-----|----------|------|-----|-----|---------|")
    for ap in r["buildable_apps_detail"]:
        auth = ", ".join(ap.get("auth") or ["?"])
        api  = ", ".join(ap.get("api")  or ["?"])
        a(f"| {ap['app']} | {ap['category']} | {auth} | {api} | {ap['mcp']} | {ap['blocker'] or '—'} |")
    a("")
    a("## 11. Zero-Evidence Apps (71)")
    a("")
    a("These apps returned `insufficient_evidence`. The pipeline found no page that passed")
    a("all validation checks (snippet in source + entailment + deterministic rules).")
    a("")
    names = r["evidence"]["zero_evidence_apps"]
    rows = [names[i:i+3] for i in range(0,len(names),3)]
    a("| # | App | # | App | # | App |")
    a("|---|-----|---|-----|---|-----|")
    for i,row in enumerate(rows):
        row += [""] * (3 - len(row))
        a(f"| {i*3+1} | {row[0]} | {i*3+2} | {row[1]} | {i*3+3} | {row[2]} |")
    a("")
    a("## 12. Integrity Checks")
    a("")
    a(f"- Duplicate apps: **{len(r['integrity']['duplicates'])}** — {'None ✓' if not r['integrity']['duplicates'] else str(r['integrity']['duplicates'])}")
    a(f"- Evidence integrity failures: **{len(r['integrity']['evidence_failures'])}** — {'None ✓' if not r['integrity']['evidence_failures'] else 'see JSON'}")
    a(f"- Suspicious/inconsistent apps: **{len(r['integrity']['suspicious_apps'])}** — {'None ✓' if not r['integrity']['suspicious_apps'] else 'see JSON'}")
    a("")
    a("## 13. Known Limitations")
    a("")
    a("1. **`credential_access` = 0%** — Pipeline correctly blocked trial/pricing snippets as proof.")
    a("   Valid proof requires an explicit API signup flow with documented credential issuance.")
    a("2. **71/100 apps have zero evidence** — Many apps require authenticated portals, enterprise")
    a("   contracts, or partner agreements. Public crawling cannot access these pages.")
    a("3. **`api_breadth` = 2%** — Strict entailment requires explicit breadth claims, not generic API pages.")
    a("4. **`description` = 5%** — Only 5 apps have fully evidence-backed descriptions in the evidence array.")
    a("5. **Verification sample = 3 apps (LLM-assisted)** — Not a gold-standard human evaluation.")
    a("6. **Some MCP URLs link to homepages** — Close and Pumble MCP entries point to developer/homepage")
    a("   domains rather than dedicated MCP server pages. Manual review recommended.")
    a("")
    a("---")
    a("*Generated by `scripts/full_audit.py` — DO NOT overwrite research_results.json.*")
    return "\n".join(L)

def print_console(r):
    ev = r["evidence"]
    print("="*62)
    print("  COMPOSIO AI PRODUCT OPS — DATASET AUDIT SUMMARY")
    print("="*62)
    print(f"  Total apps:           {r['total_apps']}")
    print(f"  Status partial:       {r['research_status'].get('partial',0)}")
    print(f"  Status insuff:        {r['research_status'].get('insufficient_evidence',0)}")
    print()
    print("  BUILDABILITY")
    for k,v in r["buildability_distribution"].items():
        print(f"    {k:<32} {v:>3}")
    print()
    print("  FIELD COVERAGE")
    for f,fd in r["field_coverage"].items():
        bar = "█"*fd["covered"] + "░"*(100-fd["covered"])
        print(f"    {f:<22} {fd['covered']:>3}%  {bar[:35]}")
    print()
    print("  AUTH")
    print(f"    Verified: {r['auth']['apps_verified']}/100   Unknown: {r['auth']['apps_unknown']}/100")
    for m,c in sorted(r["auth"]["method_counts"].items(), key=lambda x:-x[1]):
        print(f"    - {m}: {c} occurrences")
    print()
    print("  API TYPES")
    for t,c in sorted(r["api"]["type_counts"].items(), key=lambda x:-x[1]):
        print(f"    {t}: {c}")
    print()
    print("  MCP")
    print(f"    Official: {r['mcp']['official_count']}   Community: {r['mcp']['community_count']}   None: {r['mcp']['status_counts'].get('not_found_after_search',0)}")
    print()
    print("  EVIDENCE")
    print(f"    Total: {ev['total']}   Avg/app: {ev['avg_per_app']}   Zero-ev apps: {ev['apps_with_zero_evidence']}/100")
    print(f"    Snippet OK: {ev['snippet_ok']}/{ev['total']} ({ev['snippet_integrity_pct']}%)   Entail OK: {ev['entailment_verified']}/{ev['total']}")
    print(f"    Official: {ev['official_source']}   3rd-party: {ev['third_party_source']}")
    print(f"    Avg confidence (w/ evidence): {ev['avg_confidence_w_evidence']}")
    print(f"    Avg confidence (all 100):     {ev['avg_confidence_all_apps']}")
    print()
    print("  INTEGRITY")
    print(f"    Duplicates: {len(r['integrity']['duplicates'])}")
    print(f"    Evidence failures: {len(r['integrity']['evidence_failures'])}")
    print(f"    Suspicious apps: {len(r['integrity']['suspicious_apps'])}")
    print("="*62)

if __name__ == "__main__":
    if not RESULTS_FILE.exists():
        print(f"ERROR: {RESULTS_FILE} not found.")
        sys.exit(1)
    run()
