# Composio AI Product Ops — 100-App AI Agent Toolkit Readiness Research

An evidence-first, multi-pass research pipeline powered by local **Ollama (`llama3.2:latest`)** that evaluated 100 SaaS applications across 10 industry categories for AI agent buildability and credential access.

**Zero Paid API Keys Required** · **100% Local Inference** · **Evidence-Grounded Guarantees**

---

## 🎯 Executive Finding

> **25 of 100 apps have documented, buildable APIs — but credential access is unverified for every single one.**
> Technical API capability is rarely the blocker; credential gating and enterprise access controls are the primary bottleneck for AI agent operations.

---

## 📊 Key Dataset Statistics (from `data/research_results.json`)

| Metric | Real Value | Description |
|---|---|---|
| **Total Apps Researched** | **100** | 10 apps across 10 categories |
| **Buildable with Caveats** | **25** | Documented REST/GraphQL API + Auth |
| **Buildability Unknown** | **75** | Conservative status due to incomplete evidence |
| **Credential Access (Self-Serve)** | **0%** | Trial/pricing pages strictly rejected as API cred proof |
| **Auth Methods Distribution** | **21%** | 16 OAuth2, 12 API Key, 2 Basic Auth (7 hybrid) |
| **API Types Distribution** | **16%** | 14 REST, 4 GraphQL |
| **MCP Availability** | **12%** | 8 Official MCP servers, 4 Community MCP servers |
| **Evidence Snippet Integrity** | **100.0%** | 67/67 snippets verified exact substrings in fetched source HTML |
| **Positive Claim Precision** | **100.0%** | 0 false positives in 20-app stratified ground truth audit |
| **Deterministic Filter Rejections** | **388** | 283 false-positive claims + 82 trial proxies + 23 question passages |

---

## 🏗️ Architecture & Pipeline Flow

The research agent pipeline operates via strict evidence-first guardrails:

```
100 Apps (data/apps.json)
   │
   ▼
1. Targeted Discovery & Search (DuckDuckGo / Search APIs)
   │
   ▼
2. Public Documentation Ingestion (HTML parsing + passage chunking)
   │
   ▼
3. Local LLM Claim Extraction (Ollama llama3.2:latest, 131k context)
   │
   ▼
4. Exact Substring Verification (snippet_in_source == True enforcement)
   │
   ▼
5. Local Entailment Validation (Logical check that passage proves claim)
   │
   ▼
6. Deterministic Guardrails (Rejects trial pricing, questions, generic pages)
   │
   ▼
7. Conservative Field Mapping (Unverified claims map to "unknown")
   │
   ▼
8. Final Dataset & Audits (data/research_results.json)
```

---

## ⚙️ Prerequisites & Environment Setup

### 1. Ollama Local Inference
Install and run [Ollama](https://ollama.com):
```bash
# Verify Ollama is running
curl http://localhost:11434/api/tags

# Pull Llama 3.2 (3.2B parameters)
ollama pull llama3.2:latest
```

### 2. Python Environment Setup
```bash
cd app-research-agent
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## 🚀 Execution Guide & Reproducibility

### 1. Run Read-Only Dataset Audit
Analyzes `data/research_results.json` without modifying any data:
```bash
./venv/bin/python scripts/full_audit.py
```
*Outputs:* `data/dataset_audit_report.json` and `data/dataset_audit_report.md`.

### 2. Run Pattern & Cluster Analysis
Extracts category patterns, easy wins, auth distributions, and quadrant clusters:
```bash
./venv/bin/python scripts/pattern_analysis.py
```
*Outputs:* `data/pattern_analysis.json`.

### 3. Run Human Verification Benchmark
Evaluates a stratified 20-app sample against official developer portals:
```bash
./venv/bin/python scripts/generate_verification_audit.py
```
*Outputs:* `data/human_verification_audit.json` and `data/human_verification_audit.md`.

### 4. Build and View the HTML Case Study
Bundles all verified data into the interactive case study dashboard:
```bash
./venv/bin/python scripts/build_case_study.py
open case-study/index.html
```

---

## 🔍 How Verification & Safety Checks Work

The system evolved through 4 distinct quality passes:

1. **Pass 1 (Baseline Ingestion):** Naive LLM extraction had high false positive risk (e.g. citing pricing pages as OAuth proof).
2. **Pass 2 (Exact Substring Verification):** Enforced `snippet_in_source = True`. Any quote not literally present in fetched HTML is immediately discarded. Result: **100% snippet integrity**.
3. **Pass 3 (Entailment Verification):** A secondary local prompt checks if the passage logically entails the claim. 62/67 verified items passed direct entailment.
4. **Pass 4 (Deterministic Guardrails):** Rule-based rejection of trial pages (**82** blocked), false-positive evidence (**283** blocked), and question-only passages (**23** blocked).

---

## 🔒 Known Limitations

1. **0% Credential Access Coverage:** The pipeline strictly refuses to accept marketing trial pages as API credential proof. Because true credential generation requires logging into dashboards and generating developer keys, public web crawlers cannot confirm self-serve access without automated sandbox account creation.
2. **71/100 Apps Return Zero Evidence:** Enterprise platforms (DealCloud, Gladly, PitchBook, Meta Ads) place their developer documentation behind authenticated single-sign-on or partner agreements. Zero evidence is an accurate reflection of public opacity, not a scraper bug.
3. **Strict API Breadth Filtering (2% Coverage):** Only 2 apps had explicit text matching claims like "comprehensive API with 200+ endpoints". Most documentation lists endpoints without meta-summaries of breadth, leading the entailment model to conservatively classify breadth as `unknown`.
4. **MCP Homepage Domain Aliasing:** In a few instances (e.g., Close, Pumble), the discovered MCP URL resolved to general developer or homepage domains rather than a standalone dedicated GitHub repository, though the existence claim was verified.

---

## 📁 Repository Structure

```
app-research-agent/
├── data/
│   ├── apps.json                       # 100 target apps across 10 categories
│   ├── research_results.json           # Primary completed research dataset (100 apps)
│   ├── raw_results.json                # Raw pipeline execution log
│   ├── dataset_audit_report.json       # Comprehensive machine-readable audit
│   ├── dataset_audit_report.md         # Human-readable audit report
│   ├── pattern_analysis.json           # Statistical category and auth patterns
│   └── human_verification_audit.json   # 20-app stratified ground truth benchmark
├── scripts/
│   ├── full_audit.py                   # Read-only dataset auditor
│   ├── pattern_analysis.py             # Pattern and cluster analysis runner
│   ├── generate_verification_audit.py  # Ground truth verification benchmark
│   └── build_case_study.py             # Bundles data into case study
├── case-study/
│   ├── index.html                      # Standalone interactive case study UI
│   ├── styles.css                      # Modern dark theme design system
│   ├── app.js                          # Search, filter, sort & modal controller
│   └── data.js                         # Injected JSON payload
└── README.md
```
