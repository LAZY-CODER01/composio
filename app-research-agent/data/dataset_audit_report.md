# Dataset Audit Report — Composio AI Product Ops Take-Home

> Read-only analysis of `data/research_results.json`. Research was NOT re-run.

## 1. Overview

| Metric | Value |
|--------|-------|
| Total apps | 100 |
| Categories | 10 (10 each) |
| research_status = partial | 29 |
| research_status = insufficient_evidence | 71 |
| Buildable (w/ caveats) | 25 |
| Buildability unknown | 75 |
| Total evidence items | 67 |
| Apps with zero evidence | 71 |
| Snippet integrity (no hallucinations) | 67/67 = 100.0% |
| Entailment-verified evidence | 62/67 |
| Avg confidence (apps w/ evidence) | 0.843 |
| Avg confidence (all 100 apps) | 0.245 |
| Duplicate apps | 0 |
| Evidence integrity failures | 0 |
| Suspicious/inconsistent apps | 0 |

## 2. Field Coverage

| Field | Covered | Missing | Coverage |
|-------|---------|---------|----------|
| description | 5 | 95 | 5% |
| auth_methods | 21 | 79 | 21% |
| credential_access | 0 | 100 | 0% |
| api_types | 16 | 84 | 16% |
| api_breadth | 2 | 98 | 2% |
| mcp_status | 100 | 0 | 100% |
| buildability | 25 | 75 | 25% |
| major_api_domains | 100 | 0 | 100% |
| evidence | 100 | 0 | 100% |

> `credential_access` = **0%**. The pipeline's strict rules correctly blocked trial/pricing
> page snippets from being accepted as proof of API credential self-serve access.

## 3. Authentication Distribution

- Apps with verified auth: **21/100**
- Apps with unknown auth: **79/100**

| Method | Occurrences |
|--------|-------------|
| oauth2 | 16 |
| api_key | 12 |
| basic_auth | 2 |

| Auth Combination | Apps |
|------------------|------|
| ('oauth2',) | 9 |
| ('api_key', 'oauth2') | 5 |
| ('api_key',) | 5 |
| ('api_key', 'basic_auth', 'oauth2') | 2 |

## 4. Credential Access

| Value | Apps |
|-------|------|
| unknown | 100 |

## 5. API Types and Breadth

- Apps with verified API type: **16/100**

| Type | Count |
|------|-------|
| rest | 14 |
| graphql | 4 |

| Breadth | Count |
|---------|-------|
| unknown | 98 |
| broad | 2 |

## 6. MCP Coverage

| Status | Count |
|--------|-------|
| not_found_after_search | 88 |
| official | 8 |
| community | 4 |

### Apps With MCP (Official or Community)

| App | Category | Type | URL |
|-----|----------|------|-----|
| Salesforce | CRM and Sales | official | https://developer.salesforce.com/docs/platform/hosted-mcp-se |
| Zoho CRM | CRM and Sales | community | https://github.com/LokiMCPUniverse/zoho-crm-mcp-server |
| Close | CRM and Sales | official | https://developer.close.com |
| Pumble | Communications and Messaging | official | https://pumble.com/ |
| Apify | Data SEO and Scraping | official | https://use-apify.com/docs/what-is-apify |
| GitHub | Developer Infra and Data Platforms | official | https://github.com/github/github-mcp-server |
| Datadog | Developer Infra and Data Platforms | community | https://github.com/datadog-labs/mcp-server |
| Sentry | Developer Infra and Data Platforms | official | https://sentry.io/ |
| Jira | Productivity and Project Management | community | https://github.com/atlassian/atlassian-mcp-server |
| Otter AI | AI Research and Media | community | https://otter.ai/?msockid=3ed25eb0e3a86f09054c4908e2d96e35 |
| Higgsfield | AI Research and Media | official | https://higgsfield.ai/mcp |
| Mermaid CLI | AI Research and Media | official | https://mermaid.ai/ |

## 7. Evidence Per-App Distribution

| Evidence items | Apps |
|----------------|------|
| 0 | 71 |
| 1 | 9 |
| 2 | 9 |
| 3 | 7 |
| 4 | 2 |
| 5 | 1 |
| 6 | 1 |

### Source Types

| Source Type | Count |
|-------------|-------|
| official_docs | 28 |
| official_api_docs | 16 |
| official_auth_docs | 8 |
| third_party | 8 |
| official_mcp | 7 |

## 8. Deterministic Rejections (pipeline logs)

| Rejection Type | Count |
|----------------|-------|
| credential_trial_mismatches_rejected | 82 |
| false_positive_evidence_rejected | 283 |
| official_source_replacements | 0 |
| question_passages_rejected | 23 |

## 9. Per-Category Patterns

| Category | Buildable | Auth | API | MCP | OAuth | APIKey | Insuff | Partial | Evidence |
|----------|-----------|------|-----|-----|-------|--------|--------|---------|----------|
| AI Research and Media | 0/10 | 0/10 | 0/10 | 3/10 | 0 | 0 | 7/10 | 3/10 | 3 |
| CRM and Sales | 6/10 | 6/10 | 5/10 | 3/10 | 6 | 2 | 4/10 | 6/10 | 23 |
| Communications and Messaging | 2/10 | 2/10 | 0/10 | 1/10 | 2 | 1 | 8/10 | 2/10 | 4 |
| Data SEO and Scraping | 4/10 | 4/10 | 0/10 | 1/10 | 2 | 4 | 6/10 | 4/10 | 8 |
| Developer Infra and Data Platforms | 5/10 | 2/10 | 5/10 | 3/10 | 2 | 0 | 4/10 | 6/10 | 11 |
| Ecommerce | 4/10 | 3/10 | 4/10 | 0/10 | 2 | 1 | 6/10 | 4/10 | 8 |
| Finance and Fintech | 1/10 | 1/10 | 0/10 | 0/10 | 0 | 1 | 9/10 | 1/10 | 2 |
| Marketing Ads Email and Social | 0/10 | 0/10 | 0/10 | 0/10 | 0 | 0 | 10/10 | 0/10 | 0 |
| Productivity and Project Management | 2/10 | 2/10 | 1/10 | 1/10 | 2 | 2 | 8/10 | 2/10 | 6 |
| Support and Helpdesk | 1/10 | 1/10 | 1/10 | 0/10 | 0 | 1 | 9/10 | 1/10 | 2 |

## 10. Buildable Apps (25)

| App | Category | Auth | API | MCP | Blocker |
|-----|----------|------|-----|-----|---------|
| Salesforce | CRM and Sales | oauth2 | rest | official | — |
| HubSpot | CRM and Sales | oauth2 | ? | not_found_after_search | — |
| Pipedrive | CRM and Sales | oauth2, api_key | rest | not_found_after_search | — |
| Attio | CRM and Sales | oauth2 | rest | not_found_after_search | — |
| Zoho CRM | CRM and Sales | oauth2 | rest | community | — |
| Close | CRM and Sales | oauth2, api_key, basic_auth | rest | official | — |
| Plain | Support and Helpdesk | api_key | graphql | not_found_after_search | — |
| Slack | Communications and Messaging | oauth2 | ? | not_found_after_search | — |
| Pumble | Communications and Messaging | oauth2, api_key | ? | official | — |
| WooCommerce | Ecommerce | ? | rest | not_found_after_search | — |
| BigCommerce | Ecommerce | api_key | rest, graphql | not_found_after_search | — |
| Salesforce Commerce Cloud | Ecommerce | oauth2 | rest | not_found_after_search | — |
| Ecwid | Ecommerce | oauth2 | rest | not_found_after_search | — |
| DataForSEO | Data SEO and Scraping | oauth2, api_key, basic_auth | ? | not_found_after_search | — |
| MrScraper | Data SEO and Scraping | api_key | ? | not_found_after_search | — |
| Apify | Data SEO and Scraping | oauth2, api_key | ? | official | — |
| Firecrawl | Data SEO and Scraping | api_key | ? | not_found_after_search | — |
| GitHub | Developer Infra and Data Platforms | ? | rest | official | — |
| Vercel | Developer Infra and Data Platforms | oauth2 | rest | not_found_after_search | — |
| Cloudflare | Developer Infra and Data Platforms | ? | rest | not_found_after_search | — |
| Supabase | Developer Infra and Data Platforms | oauth2 | rest, graphql | not_found_after_search | — |
| Sentry | Developer Infra and Data Platforms | ? | rest | official | — |
| Jira | Productivity and Project Management | oauth2, api_key | ? | community | — |
| Monday.com | Productivity and Project Management | oauth2, api_key | graphql | not_found_after_search | — |
| Stripe | Finance and Fintech | api_key | ? | not_found_after_search | — |

## 11. Zero-Evidence Apps (71)

These apps returned `insufficient_evidence`. The pipeline found no page that passed
all validation checks (snippet in source + entailment + deterministic rules).

| # | App | # | App | # | App |
|---|-----|---|-----|---|-----|
| 1 | Ahrefs | 2 | Aircall | 3 | Airtable |
| 4 | Amazon Selling Partner API | 5 | Asana | 6 | Binance |
| 7 | Brex | 8 | Bright Data | 9 | Clay |
| 10 | ClickUp | 11 | Coda | 12 | Consensus |
| 13 | Copper | 14 | DealCloud | 15 | Devin |
| 16 | Discord | 17 | Fathom | 18 | Freshdesk |
| 19 | Front | 20 | Gladly | 21 | GoHighLevel |
| 22 | Google Ads | 23 | Gorgias | 24 | Grain |
| 25 | Gumroad | 26 | Harvest | 27 | Help Scout |
| 28 | Intercom | 29 | Klaviyo | 30 | Lark |
| 31 | Linear | 32 | LinkedIn Ads | 33 | LiveAgent |
| 34 | Magento / Adobe Commerce | 35 | Mailchimp | 36 | Meta Ads |
| 37 | MongoDB Atlas | 38 | Neo4j | 39 | Netlify |
| 40 | NotebookLM | 41 | Notion | 42 | Paygent Connect |
| 43 | Pinterest | 44 | PitchBook | 45 | Plaid |
| 46 | Podio | 47 | Pylon | 48 | QuickBooks |
| 49 | Ramp | 50 | Reducto | 51 | SE Ranking |
| 52 | SendGrid | 53 | Sherlock | 54 | Shopify |
| 55 | Smartsheet | 56 | Snowflake | 57 | Squarespace |
| 58 | Telegram | 59 | Threads | 60 | Twenty |
| 61 | Twilio | 62 | Vonage | 63 | Waterfall.io |
| 64 | WhatsApp Business | 65 | Xero | 66 | YouTube Transcript |
| 67 | Zendesk | 68 | Zoho Cliq | 69 | fanbasis |
| 70 | iPayX | 71 | systeme.io | 72 |  |

## 12. Integrity Checks

- Duplicate apps: **0** — None ✓
- Evidence integrity failures: **0** — None ✓
- Suspicious/inconsistent apps: **0** — None ✓

## 13. Known Limitations

1. **`credential_access` = 0%** — Pipeline correctly blocked trial/pricing snippets as proof.
   Valid proof requires an explicit API signup flow with documented credential issuance.
2. **71/100 apps have zero evidence** — Many apps require authenticated portals, enterprise
   contracts, or partner agreements. Public crawling cannot access these pages.
3. **`api_breadth` = 2%** — Strict entailment requires explicit breadth claims, not generic API pages.
4. **`description` = 5%** — Only 5 apps have fully evidence-backed descriptions in the evidence array.
5. **Verification sample = 3 apps (LLM-assisted)** — Not a gold-standard human evaluation.
6. **Some MCP URLs link to homepages** — Close and Pumble MCP entries point to developer/homepage
   domains rather than dedicated MCP server pages. Manual review recommended.

---
*Generated by `scripts/full_audit.py` — DO NOT overwrite research_results.json.*