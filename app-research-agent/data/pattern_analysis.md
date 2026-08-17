# Pattern Analysis

All observations below are computed from `data/research_results.json`. Absence of accepted public evidence is reported as uncertainty—not as evidence of unavailable APIs or gated credentials.

## Executive findings

- **Verified integration signals are concentrated in CRM and developer infrastructure** — CRM and Sales has 6 partial records and 23 evidence items; Developer Infra and Data Platforms has 6 partial records and 11 evidence items. Together they account for 34 of 67 evidence items (51%).
- **OAuth 2.0 is the leading verified authentication method, but not a majority of the dataset** — OAuth 2.0 is verified for 16 apps (16%); API keys for 12 (12%); basic auth for 2 (2%). Authentication remains unverified for 79 apps.
- **MCP evidence is present but still limited** — 8 apps have official MCP evidence and 4 have community MCP evidence: 12 total (12%). A non-find result is not evidence that MCP is unavailable.
- **There are 25 evidence-supported, caveated build candidates—not confirmed frictionless builds** — 12 have both a verified auth method and API type. Credential access was not verified for any app, so the dataset contains no verified self-serve or immediately buildable apps.
- **Marketing Ads Email and Social is a discovery blind spot, not a confirmed gated category** — All 10 apps have zero accepted evidence and insufficient_evidence status. The dataset does not contain credential-access evidence for any app, so it cannot establish that these apps require authenticated portals, partner agreements, or outreach.

## Verified distributions

- Research status: 29 partial; 71 insufficient evidence.
- Auth methods (multi-select): OAuth 2.0 16; API key 12; basic auth 2; unverified for 79 apps.
- API types (multi-select): REST 14; GraphQL 4; unverified for 84 apps.
- API breadth: broad 2; unknown 98.
- MCP: official 8; community 4; not found after search 88.
- Buildability: buildable with caveats 25; unknown 75.
- Credential access: unknown for all 100 apps; no self-serve/gated comparison can be made.

## Category comparison

| Category | Partial | Evidence | Verified auth | Verified API type | MCP found | Caveated builds | Avg. confidence |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| AI Research and Media | 3/10 | 3 | 0 | 0 | 3 | 0 | 0.259 |
| CRM and Sales | 6/10 | 23 | 6 | 5 | 3 | 6 | 0.589 |
| Communications and Messaging | 2/10 | 4 | 2 | 0 | 1 | 2 | 0.266 |
| Data SEO and Scraping | 4/10 | 8 | 4 | 0 | 1 | 4 | 0.417 |
| Developer Infra and Data Platforms | 6/10 | 11 | 2 | 5 | 3 | 5 | 0.572 |
| Ecommerce | 4/10 | 8 | 3 | 4 | 0 | 4 | 0.379 |
| Finance and Fintech | 1/10 | 2 | 1 | 0 | 0 | 1 | 0.187 |
| Marketing Ads Email and Social | 0/10 | 0 | 0 | 0 | 0 | 0 | 0.100 |
| Productivity and Project Management | 2/10 | 6 | 2 | 1 | 1 | 2 | 0.223 |
| Support and Helpdesk | 1/10 | 2 | 1 | 1 | 0 | 1 | 0.187 |

## Prioritization

**Caveated build candidates with verified auth and API type:** Attio, BigCommerce, Close, Ecwid, Monday.com, Pipedrive, Plain, Salesforce, Salesforce Commerce Cloud, Supabase, Vercel, Zoho CRM.

**Official MCP apps:** Apify, Close, GitHub, Higgsfield, Mermaid CLI, Pumble, Salesforce, Sentry.

## What the data cannot establish

- No app can be classified as self-serve, gated, outreach-required, partnership-required, or admin-required from this dataset: credential_access is unknown for all 100.
- No category can be called the easiest to build without qualification: 25 apps are buildable_with_caveats and 75 are unknown; none is classified buildable.
- The data verifies only two broad APIs, so it cannot support a category-level claim about the broadest APIs.
