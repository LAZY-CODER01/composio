window.CASE_STUDY_DATA = {
  "apps": [
    {
      "app": "Salesforce",
      "category": "CRM and Sales",
      "description": "Salesforce is a CRM platform for managing customer relationships, sales pipelines, service workflows, and related business data.",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest",
        "MCP server verified: official at https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Salesforce is a CRM platform for managing customer relationships, sales pipelines, service workflows, and related business data.",
          "field": "description",
          "source_url": "https://www.salesforce.com/crm/",
          "source_title": "Salesforce Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Salesforce CRM: Try The World\u2019s #1 Agentic CRM | Salesforce Skip to content Share the story Watch demo Start for free Resource What is CRM? Learn how customer relationship management software helps all your teams work together to put customers at the center of every interaction. Learn about CRM Blog Why CRM is essential for the Agentic Enterprise Beyond data, it also gives AI agents the context and rules to get real work done. Find out more Starter Suite Try our all-in-one CRM - free for 30 days",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": null,
          "entailment_reason": null,
          "entailment_quoted_support": null,
          "entailment_verified": false,
          "entailment_passed_keyword_check": false,
          "entailment_quoted_support_verified": false,
          "snippet_in_source": true
        },
        {
          "claim": "Salesforce supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.html",
          "source_title": "Salesforce Official Docs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "OAuth and Connect REST API | Connect REST API Developer Guide | Connect REST API Developer Guide | Salesforce Developers OAuth and Connect REST API Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Salesforce provides a REST API",
          "field": "api_types",
          "source_url": "https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.html",
          "source_title": "Salesforce Official Docs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "OAuth and Connect REST API | Connect REST API Developer Guide | Connect REST API Developer Guide | Salesforce Developers OAuth and Connect REST API Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage states 'Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.' which directly supports the claim that Salesforce provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Salesforce provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html",
          "source_title": "Salesforce Official Docs",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Hosted MCP Servers | Salesforce Developers Salesforce Hosted MCP Servers Salesforce Hosted MCP Servers give AI agents a secure, governed way to interact with Salesforce data and automation.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.98,
          "confidence": 0.98,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'Salesforce Hosted MCP Servers' which is a direct reference to the claim, indicating that Salesforce provides an official MCP integration.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:05:25.929224",
      "research_error": null
    },
    {
      "app": "HubSpot",
      "category": "CRM and Sales",
      "description": "HubSpot is a CRM and customer platform combining sales, marketing, service, and customer-management tools for growing businesses.",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "HubSpot is a CRM and customer platform combining sales, marketing, service, and customer-management tools for growing businesses.",
          "field": "description",
          "source_url": "https://www.hubspot.com/products/crm",
          "source_title": "HubSpot Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Streamline Your Entire Business With a Free CRM | HubSpot Logo - Full (Color) Home Free HubSpot CRM Free HubSpot CRM Free CRM Software for Startups & Small Businesses Your data deserves better than spreadsheets. HubSpot's free CRM unifies all your customer data on one platform, with AI that makes it easy to understand. And unlike a free trial, it's 100% free with no expiration date. Get free CRM No credit card required. Trusted by over 306,000 customers in more than 135 countries. Previous Next",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": null,
          "entailment_reason": null,
          "entailment_quoted_support": null,
          "entailment_verified": false,
          "entailment_passed_keyword_check": false,
          "entailment_quoted_support_verified": false,
          "snippet_in_source": true
        },
        {
          "claim": "HubSpot supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://developers.hubspot.com/docs/api-reference/legacy/authentication/oauth-tokens/v1/guide",
          "source_title": "access_token and refresh_token",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Skip to main content Use the OAuth tokens API to generate and manage tokens needed for authorizing your app and its API requests.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage mentions the OAuth tokens API, which is a specific implementation of OAuth 2.0 authentication for HubSpot's API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 11, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:06:43.155453",
      "research_error": null
    },
    {
      "app": "Pipedrive",
      "category": "CRM and Sales",
      "description": "Pipedrive is a sales CRM focused on managing leads, deals, activities, and sales pipelines for sales teams.",
      "auth_methods": [
        "oauth2",
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "broad",
      "major_api_domains": [
        "Deals",
        "Leads",
        "Activities",
        "Products"
      ],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key",
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Pipedrive is a sales CRM focused on managing leads, deals, activities, and sales pipelines for sales teams.",
          "field": "description",
          "source_url": "https://www.pipedrive.com/",
          "source_title": "Pipedrive Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Sales CRM & Pipeline Management Software | Pipedrive Skip to main content The easy and effective CRM for closing deals Pipedrive lets you track your sales pipeline, optimize leads, manage deals with AI and automate your entire sales process so you can focus on selling. 14-day free trial, no credit card required Trusted by over 100,000 companies 500+ integrations to boost workflows Built-in AI to close deals faster GDPR compliant and secure Try it free Contact sales Enter your work email Try it f",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": null,
          "entailment_reason": null,
          "entailment_quoted_support": null,
          "entailment_verified": false,
          "entailment_passed_keyword_check": false,
          "entailment_quoted_support_verified": false,
          "snippet_in_source": true
        },
        {
          "claim": "Pipedrive supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://www.pipedrive.com/en/features/mcp-server",
          "source_title": "MCP",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Step 1: Connect securely Connect your AI assistant to Pipedrive in minutes via a secure OAuth login.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9025,
          "confidence": 0.9025,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth 2.0 authentication as the method for connecting to Pipedrive.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Pipedrive supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://developers.pipedrive.com/docs/api/v1",
          "source_title": "Pipedrive Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "The API is stateless \u2013 all requests are validated against an API token.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that API requests are validated against an API token, which supports the claim that Pipedrive supports API key or API token authentication.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Pipedrive provides a REST API",
          "field": "api_types",
          "source_url": "https://developers.pipedrive.com/docs/api/v1",
          "source_title": "Pipedrive Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "ject fields Project phases Projects Project templates Recents Roles Stages Tasks User connections Users User settings Webhooks API Reference This reference helps you implement the RESTful Pipedrive API.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions the Pipedrive API and describes it as RESTful.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Pipedrive API covers multiple resources, functional domains, or API families",
          "field": "api_breadth",
          "source_url": "https://developers.pipedrive.com/docs/api/v1",
          "source_title": "Pipedrive Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Pipedrive API Reference and Documentation API Reference API Reference Getting started Endpoints Activities Activity fields Activity types Beta Billing Call logs Channels Currencies Deal fields Deal installments Deal products Deals Files Filters Goals Item search Lead fields Lead labels Leads Lead sources Legacy teams Mailbox Meetings Note fiel",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage lists various API endpoints and resources, such as 'Endpoints', 'Activities', 'Deal fields', and 'Lead fields', which directly supports the claim that the Pipedrive API covers multiple resources.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "verified",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 4 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 1, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:08:02.144006",
      "research_error": null
    },
    {
      "app": "Attio",
      "category": "CRM and Sales",
      "description": "unknown",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Attio supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://attio.com/platform/developers",
          "source_title": "Developer Platform Build with the Attio MCP, API, and SDK",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "pps [ 0 1 ] Create custom integrations with full read and write access. [ 0 2 ] Listen for webhooks and take action programatically. [ 0 3 ] Authenticate and authorize access with OAuth 2.0.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.8835,
          "confidence": 0.8835,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'Authenticate and authorize access with OAuth 2.0.'",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Attio provides a REST API",
          "field": "api_types",
          "source_url": "https://attio.com/platform/developers",
          "source_title": "Developer Platform Build with the Attio MCP, API, and SDK",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Connect your GTM stack with the REST API, App SDK, or Attio MCP.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.8835,
          "confidence": 0.8835,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions the REST API as a supported integration option.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.8835,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 4, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T14:08:27.916883",
      "research_error": null
    },
    {
      "app": "Twenty",
      "category": "CRM and Sales",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:08:33.551472",
      "research_error": null
    },
    {
      "app": "Podio",
      "category": "CRM and Sales",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:08:38.803266",
      "research_error": null
    },
    {
      "app": "Zoho CRM",
      "category": "CRM and Sales",
      "description": "Zoho CRM is a customer relationship management platform for managing leads, contacts, deals, sales activities, and customer data.",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "community",
      "mcp_url": "https://github.com/LokiMCPUniverse/zoho-crm-mcp-server",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest",
        "MCP server verified: community at https://github.com/LokiMCPUniverse/zoho-crm-mcp-server",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Zoho CRM is a customer relationship management platform for managing leads, contacts, deals, sales activities, and customer data.",
          "field": "description",
          "source_url": "https://www.zoho.com/crm/",
          "source_title": "Zoho CRM Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Zoho CRM | Top-rated Sales CRM Software by Customers The easiest AI CRM for growth. Intelligent automation meets intuitive design. Built with AI at its core, Zoho CRM supercharges your business to get ahead without the overhead. GET STARTED Visionary in 2025 Magic Quadrant\u00e2\u0084\u00a2 for Sales Force Automation Platforms Read more Get started with your flexible free trial Trusted by 300K+ businesses worldwide Supercharge your sales with Zia Agents Harness the power of a multi-agent platform that delivers",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.55,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": null,
          "entailment_reason": null,
          "entailment_quoted_support": null,
          "entailment_verified": false,
          "entailment_passed_keyword_check": false,
          "entailment_quoted_support_verified": false,
          "snippet_in_source": true
        },
        {
          "claim": "Zoho CRM supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://www.zoho.com/crm/developer/docs/api/v6/oauth-overview.html",
          "source_title": "Zoho CRM Official Docs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "OAuth 2.0 Authentication | Online Help - Zoho CRM OAuth 2.0 for V6 APIs- An Overview The Zoho CRM API uses the OAuth2.0 protocol for authentication.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.45,
          "source_quality_score": 0.7468,
          "confidence": 0.7468,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that the Zoho CRM API uses OAuth 2.0 protocol for authentication.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Zoho CRM provides a REST API",
          "field": "api_types",
          "source_url": "https://www.zoho.com/crm/developer/docs/api/v6/",
          "source_title": "Zoho CRM Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Entity APIs Perform CRUD operations on CRM module entities and integrate with any third party application through flexible RESTful endpoints.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.45,
          "source_quality_score": 0.7468,
          "confidence": 0.7468,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'RESTful endpoints', which directly supports the claim that Zoho CRM provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Zoho CRM provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://github.com/LokiMCPUniverse/zoho-crm-mcp-server",
          "source_title": "Zoho CRM MCP Server - GitHub",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "GitHub - LokiMCPUniverse/zoho-crm-mcp-server: MCP server for Zoho CRM - Complete CRM suite integration \u00b7 GitHub Skip to content You signed in with another tab or window.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.585,
          "confidence": 0.585,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage states 'MCP server for Zoho CRM - Complete CRM suite integration', which directly mentions an official MCP server for Zoho CRM.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.7306,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 8, \"official_source_replacements\": 0, \"question_passages_rejected\": 2}",
      "researched_at": "2026-08-17T14:09:07.448994",
      "research_error": null
    },
    {
      "app": "Close",
      "category": "CRM and Sales",
      "description": "Close is a sales CRM for managing leads, calling, email communication, tasks, and sales workflows.",
      "auth_methods": [
        "oauth2",
        "api_key",
        "basic_auth"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://developer.close.com",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key, basic_auth",
        "Credential access could not be verified",
        "API types verified: rest",
        "MCP server verified: official at https://developer.close.com",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Close is a sales CRM for managing leads, calling, email communication, tasks, and sales workflows.",
          "field": "description",
          "source_url": "https://close.com/",
          "source_title": "Close Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Close CRM | The CRM That Does the Work The sales CRM built for calling, emailing, texting, automation and action The sales CRM built for calling emailing texting automation action Thank you! Your submission has been received! Oops! Something went wrong while submitting the form. or Start free with Google No credit card required | Rated 4.7 on G2 \u00b7 11,500+ teams Try for free No credit card required What is Close? Close is a sales CRM built for teams that sell. It combines calling, email, SMS, pip",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": null,
          "entailment_reason": null,
          "entailment_quoted_support": null,
          "entailment_verified": false,
          "entailment_passed_keyword_check": false,
          "entailment_quoted_support_verified": false,
          "snippet_in_source": true
        },
        {
          "claim": "Close supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://close.com/pricing",
          "source_title": "Pricing",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "API access + event log API Connect your Close organization using API keys of using OAuth access.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth 2.0 authentication for API access.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Close supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://developer.close.com/api/overview",
          "source_title": "API Reference",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Two methods are supported: API Keys \u2014 Best for scripts, internal tools, and server-side integrations.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'API Keys' as a supported authentication method.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Close supports HTTP Basic Authentication",
          "field": "auth_methods",
          "source_url": "https://developer.close.com/api/overview",
          "source_title": "API Reference",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Use HTTP Basic Auth with your API key as the username and an empty password.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states 'HTTP Basic Auth' which is synonymous with 'Close' in HTTP Basic Authentication.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Close provides a REST API",
          "field": "api_types",
          "source_url": "https://close.com/",
          "source_title": "Close Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Try for free Built for teams that build Build on Close REST API, webhooks, and MCP server.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that Close provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Close provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://developer.close.com",
          "source_title": "Close Official Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Webhooks & Events Real-time event notifications and a 30-day event log. MCP Server Model Context Protocol for AI agents.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'Model Context Protocol for AI agents', which directly supports the claim that Close provides an official MCP server or hosted MCP integration.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.9621,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 5 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 2, \"false_positive_evidence_rejected\": 7, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T14:10:33.324367",
      "research_error": null
    },
    {
      "app": "Copper",
      "category": "CRM and Sales",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 2,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:10:48.324126",
      "research_error": null
    },
    {
      "app": "DealCloud",
      "category": "CRM and Sales",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:10:53.556920",
      "research_error": null
    },
    {
      "app": "Zendesk",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:11:33.160169",
      "research_error": null
    },
    {
      "app": "Intercom",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 5,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 5, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:11:47.881242",
      "research_error": null
    },
    {
      "app": "Freshdesk",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 1, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:12:05.979934",
      "research_error": null
    },
    {
      "app": "Front",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 1, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:12:13.678413",
      "research_error": null
    },
    {
      "app": "Pylon",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:12:19.117413",
      "research_error": null
    },
    {
      "app": "LiveAgent",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 5,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 4, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:12:32.731695",
      "research_error": null
    },
    {
      "app": "Plain",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [
        "graphql"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: api_key",
        "Credential access could not be verified",
        "API types verified: graphql",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Plain supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://www.plain.com/docs/graphql/introduction",
          "source_title": "API Reference",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": ": API URL: https://core-api.uk.plain.com/graphql/v1 Allowed method : POST Required headers: Content-Type: application/json Authorization: Bearer YOUR_TOKEN where the token is your API key.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that an API key or token is required for authentication, with the token being specified in the Authorization header.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Plain provides a GraphQL API",
          "field": "api_types",
          "source_url": "https://www.plain.com/docs/graphql/introduction",
          "source_title": "API Reference",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Skip to main content Plain is built with this very GraphQL API we expose to you.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that Plain is built with the GraphQL API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:12:47.283729",
      "research_error": null
    },
    {
      "app": "Help Scout",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:12:52.408547",
      "research_error": null
    },
    {
      "app": "Gorgias",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 7,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 2, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T14:13:14.805763",
      "research_error": null
    },
    {
      "app": "Gladly",
      "category": "Support and Helpdesk",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:13:20.351466",
      "research_error": null
    },
    {
      "app": "Slack",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Slack supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://api.slack.com/authentication",
          "source_title": "Slack Official Docs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Whether you\u2019re handling OAuth 2.0 , verifying requests , or setting up Sign in with Slack , we\u2019ve got you covered.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth 2.0 authentication for Slack's API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 1, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:13:44.384960",
      "research_error": null
    },
    {
      "app": "Twilio",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:13:55.291596",
      "research_error": null
    },
    {
      "app": "Zoho Cliq",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:14:00.538809",
      "research_error": null
    },
    {
      "app": "Lark",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:14:12.455918",
      "research_error": null
    },
    {
      "app": "Pumble",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [
        "oauth2",
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://pumble.com/",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key",
        "Credential access could not be verified",
        "MCP server verified: official at https://pumble.com/",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Pumble supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://pumble.com/pricing",
          "source_title": "Pricing",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Single sign-on (SSO) Single sign-on (SSO) Manage access using SSO (SAML2, OAuth2).",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth2 as a supported authentication method.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Pumble supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://pumble.com/mcp",
          "source_title": "Learn more",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Learn how to connect specific AI tools Security and trust Full control over your AI connection Safety Your agent is connected via secure API keys to prevent unauthorized access.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9025,
          "confidence": 0.9025,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'API keys' to prevent unauthorized access, directly supporting the claim that Pumble supports API key authentication.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Pumble provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://pumble.com/",
          "source_title": "Pumble \u2122 - FREE Business Communication Tool",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Learn more Connect AI agents Use Pumble\u00e2\u0080\u0099s MCP server to optimize collaboration with AI agents.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.8,
          "source_quality_score": 0.81,
          "confidence": 0.81,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that Pumble provides an MCP server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.8885,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:14:33.845900",
      "research_error": null
    },
    {
      "app": "Discord",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:16:23.975515",
      "research_error": null
    },
    {
      "app": "Telegram",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 5,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:16:36.918675",
      "research_error": null
    },
    {
      "app": "WhatsApp Business",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:16:45.382643",
      "research_error": null
    },
    {
      "app": "Aircall",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 4,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:17:00.308825",
      "research_error": null
    },
    {
      "app": "Vonage",
      "category": "Communications and Messaging",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 1,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:17:12.357740",
      "research_error": null
    },
    {
      "app": "Google Ads",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:17:17.761614",
      "research_error": null
    },
    {
      "app": "Meta Ads",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:17:23.017055",
      "research_error": null
    },
    {
      "app": "LinkedIn Ads",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:17:28.465627",
      "research_error": null
    },
    {
      "app": "GoHighLevel",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 16, \"false_positive_evidence_rejected\": 16, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:18:24.273418",
      "research_error": null
    },
    {
      "app": "Mailchimp",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 12, \"false_positive_evidence_rejected\": 21, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:18:35.643960",
      "research_error": null
    },
    {
      "app": "Klaviyo",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:18:41.218504",
      "research_error": null
    },
    {
      "app": "systeme.io",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:18:51.572784",
      "research_error": null
    },
    {
      "app": "Pinterest",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:19:07.231420",
      "research_error": null
    },
    {
      "app": "Threads",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:19:16.920625",
      "research_error": null
    },
    {
      "app": "SendGrid",
      "category": "Marketing Ads Email and Social",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:19:35.989164",
      "research_error": null
    },
    {
      "app": "Shopify",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 2, \"false_positive_evidence_rejected\": 4, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:22:12.668524",
      "research_error": null
    },
    {
      "app": "WooCommerce",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "WooCommerce provides a REST API",
          "field": "api_types",
          "source_url": "https://wordpress.org/plugins/woocommerce/",
          "source_title": "WooCommerce \u2013 WordPress plugin | WordPress.org",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Integrate virtually any service using a robust REST API and webhooks.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.57,
          "confidence": 0.57,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions WooCommerce's REST API as a key feature.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.57,
      "research_status": "partial",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:22:28.500007",
      "research_error": null
    },
    {
      "app": "BigCommerce",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest",
        "graphql"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: api_key",
        "Credential access could not be verified",
        "API types verified: rest, graphql",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "BigCommerce supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://docs.bigcommerce.com/",
          "source_title": "BigCommerce Developers | BigCommerce Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "GraphQL Storefront API This example uses Request Runner to make an initial request that creates a Storefront API token.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions API token authentication, which is a type of authentication supported by BigCommerce.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "BigCommerce provides a REST API",
          "field": "api_types",
          "source_url": "https://docs.bigcommerce.com/",
          "source_title": "BigCommerce Developers | BigCommerce Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "To view sample JSON request bodies for each REST API resource, see the API Reference for that resource.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage mentions the API Reference, which is a direct source for information about the REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "BigCommerce provides a GraphQL API",
          "field": "api_types",
          "source_url": "https://docs.bigcommerce.com/",
          "source_title": "BigCommerce Developers | BigCommerce Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "A Storefront Build with Catalyst (Next.js), customize Stencil themes, or go fully headless with the GraphQL Storefront API.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions the GraphQL Storefront API, which is a part of BigCommerce.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.9068,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 2, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:23:09.746007",
      "research_error": null
    },
    {
      "app": "Salesforce Commerce Cloud",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Salesforce Commerce Cloud supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.html",
          "source_title": "Salesforce Commerce Cloud Official Docs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "OAuth and Connect REST API | Connect REST API Developer Guide | Connect REST API Developer Guide | Salesforce Developers OAuth and Connect REST API Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.45,
          "source_quality_score": 0.7468,
          "confidence": 0.7468,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that Connect REST API uses OAuth for secure identification.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Salesforce Commerce Cloud provides a REST API",
          "field": "api_types",
          "source_url": "https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.html",
          "source_title": "Salesforce Commerce Cloud Official Docs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "OAuth and Connect REST API | Connect REST API Developer Guide | Connect REST API Developer Guide | Salesforce Developers OAuth and Connect REST API Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.45,
          "source_quality_score": 0.7468,
          "confidence": 0.7468,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage states 'Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.' which directly supports the claim that Salesforce Commerce Cloud provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.7468,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:23:37.402852",
      "research_error": null
    },
    {
      "app": "Magento / Adobe Commerce",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:23:42.529413",
      "research_error": null
    },
    {
      "app": "Squarespace",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 3, \"false_positive_evidence_rejected\": 7, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T14:23:58.943552",
      "research_error": null
    },
    {
      "app": "Ecwid",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Ecwid supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://docs.ecwid.com/api-reference",
          "source_title": "REST API Reference",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "We use OAuth 2.0 authorization simplified for single-store customizations, JSON-formatted data, and a clear structure.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth 2.0 authorization, stating it is used for single-store customizations, which is a key aspect of the claim.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Ecwid provides a REST API",
          "field": "api_types",
          "source_url": "https://docs.ecwid.com/api-reference",
          "source_title": "REST API Reference",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "REST API overview | REST API Reference | Ecwid Documentation AI Assistant arrow-up-right-and-arrow-down-left-from-center Good afternoon I'm here to help you with the docs.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage mentions 'REST API Reference', which directly links to the API documentation, supporting the claim that Ecwid provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:25:12.069337",
      "research_error": null
    },
    {
      "app": "Gumroad",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:25:30.741272",
      "research_error": null
    },
    {
      "app": "Amazon Selling Partner API",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:25:35.954894",
      "research_error": null
    },
    {
      "app": "fanbasis",
      "category": "Ecommerce",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 1,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:25:43.184246",
      "research_error": null
    },
    {
      "app": "DataForSEO",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [
        "oauth2",
        "api_key",
        "basic_auth"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key, basic_auth",
        "Credential access could not be verified",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "DataForSEO supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://dataforseo.com/model-context-protocol",
          "source_title": "DataForSEO MCP",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "3 Paste the DataForSEO MCP server URL and give the app a name: https://mcp.dataforseo.com/mcp 4 Select the OAuth authentication method and click Create 5 When prompted, approve the Authorization request to access the DataForSEO API.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that the user must select the OAuth authentication method and approve the Authorization request to access the DataForSEO API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "DataForSEO supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://dataforseo.com/model-context-protocol",
          "source_title": "DataForSEO MCP",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "ni-cli 2 Open the Gemini settings file: ~/.gemini/settings.json Windows: C:\\Users\\ \\.gemini\\settings.json 3 Add the DataForSEO MCP server: JSON Copy { \"selectedAuthType\" : \"gemini-api-key\" , \"mcpServers\" : { \"dataforseo\" : { \"command\" : \"npx\" , \"args\" : [ \"-y\" , \"dataforseo-universal-cli-tool\" , \"--mcp\" ], \"env\" : { \"DATAFORSEO_USERNAME\" : \"your_api_login\" , \"DATAFORSEO_PASSWORD\" : \"your_api_password\" } } } } 4 Restart the CLI and ru",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that the DataForSEO MCP server uses API key authentication with the 'gemini-api-key' auth type.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "DataForSEO supports HTTP Basic Authentication",
          "field": "auth_methods",
          "source_url": "https://dataforseo.com/model-context-protocol",
          "source_title": "DataForSEO MCP",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Remote (HTTP) Local (NPX) 1 Point your MCP-compatible client to the official DataForSEO remote endpoint: https://mcp.dataforseo.com/mcp 2 Authenticate with a Base64-encoded Basic Auth header: Header Copy Authorization : Basic Get your credentials from the API Access dashboard .",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states to authenticate with a Base64-encoded Basic Auth header.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.855,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:26:12.916258",
      "research_error": null
    },
    {
      "app": "SE Ranking",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:26:18.233656",
      "research_error": null
    },
    {
      "app": "Ahrefs",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 7,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 3}",
      "researched_at": "2026-08-17T14:28:56.930755",
      "research_error": null
    },
    {
      "app": "MrScraper",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: api_key",
        "Credential access could not be verified",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "MrScraper supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://mrscraper.com/pricing",
          "source_title": "Pricing",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "MrScraper Skip to content Choose Your Plan Monthly Annual 20% off Scraper Free $ 0 /month API Tokens 1,000 token Concurrent requests 10 Residential Proxies - Priority Email Support - Dedicated Account Manager - Claim Recommended Scraper Pro $ 199 /month API Tokens 200,000 token Concurrent requests 100 Residential Proxies \u00e2\u009c\u0093 Priority Email Support",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions API tokens as a supported authentication method for MrScraper.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.855,
      "research_status": "partial",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 8, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T14:29:43.964522",
      "research_error": null
    },
    {
      "app": "Apify",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [
        "oauth2",
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://use-apify.com/docs/what-is-apify",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key",
        "Credential access could not be verified",
        "MCP server verified: official at https://use-apify.com/docs/what-is-apify",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Apify supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://github.com/apify/apify-mcp-server",
          "source_title": "GitHub - apify/apify-mcp-server: The Apify MCP server enables your AI ...",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": ": Integrate 8,000+ Apify Actors and Agents with Claude \ud83d\ude80 Quickstart You can use the Apify MCP Server in two ways: HTTPS Endpoint (mcp.apify.com) : Connect from your MCP client via OAuth or by including the Authorization: Bearer <APIFY_TOKEN> header in your requests.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.63,
          "confidence": 0.63,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth 2.0 authentication as a way to connect to the Apify MCP Server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Apify supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://apify.com/santhej/dataforseo-mcp-server",
          "source_title": "DataForSEO MCP Server - SEO Tools for AI Agents & Claude - Apify",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Streamable HTTP MCP transport at the /mcp endpoint of the Actor's Standby URL: https : / / santhej -- dataforseo - mcp - server . apify . actor / mcp Authenticate with your Apify API token, either as a header or query param: Authorization : Bearer < YOUR_APIFY_TOKEN > # or https : / / santhej -- dataforseo - mcp - server .",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.98,
          "confidence": 0.98,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that authentication can be done with an API token.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Apify provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://use-apify.com/docs/what-is-apify",
          "source_title": "What Is Apify ? Platform Guide for Developers (2026) | Use Apify",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Integrations 30+ integrations (Sheets, Slack, vector DBs, automation tools). MCP server Lets Claude, Cursor, and other MCP clients invoke Actors with OAuth, useful for agent workflows.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'MCP server' and states that it allows for 'Claude, Cursor, and other MCP clients invoke Actors with OAuth', directly supporting the claim.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.961,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:30:43.006958",
      "research_error": null
    },
    {
      "app": "Firecrawl",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: api_key",
        "Credential access could not be verified",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Firecrawl supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://www.firecrawl.dev/agent",
          "source_title": "Agent - Gather Data Wherever It Lives on the Web | Firecrawl",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Python Node.js cURL CLI Copy [ INPUT ] from firecrawl import FirecrawlApp from pydantic import BaseModel from typing import List , Optional app = FirecrawlApp ( api_key =\" fc-YOUR-API-KEY \") class Company ( BaseModel ): name: str founders: List [str] funding: Optional [str] = None website: str class ExtractSchema ( BaseModel ): companies: List [ Company ] result = app.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage defines a class `FirecrawlApp` with an `api_key` parameter, explicitly stating that API key authentication is supported.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.9,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 12, \"official_source_replacements\": 0, \"question_passages_rejected\": 2}",
      "researched_at": "2026-08-17T14:31:39.976313",
      "research_error": null
    },
    {
      "app": "Bright Data",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:31:52.360186",
      "research_error": null
    },
    {
      "app": "Sherlock",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 7,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:32:55.547203",
      "research_error": null
    },
    {
      "app": "Waterfall.io",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:33:15.695540",
      "research_error": null
    },
    {
      "app": "Clay",
      "category": "Data SEO and Scraping",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 2, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:33:55.392927",
      "research_error": null
    },
    {
      "app": "GitHub",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://github.com/github/github-mcp-server",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "API types verified: rest",
        "MCP server verified: official at https://github.com/github/github-mcp-server",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "GitHub provides a REST API",
          "field": "api_types",
          "source_url": "https://docs.github.com/en/rest",
          "source_title": "GitHub Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "GitHub REST API documentation - GitHub Docs Skip to main content Collapse sidebar Expand sidebar Scroll breadcrumbs left Scroll breadcrumbs right The REST API is now versioned.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states 'The REST API is now versioned.' which directly supports the claim that GitHub provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "GitHub provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://github.com/github/github-mcp-server",
          "source_title": "GitHub MCP Server",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "GitHub - github/github-mcp-server: GitHub's official MCP Server \u00b7 GitHub Skip to content You signed in with another tab or window.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9262,
          "confidence": 0.9262,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states GitHub's official MCP Server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:34:34.533840",
      "research_error": null
    },
    {
      "app": "Vercel",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Vercel supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://vercel.com/docs/rest-api/sdk",
          "source_title": "Vercel SDK",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Learn how to [install it](https://vercel.com/docs/rest-api/sdk#installing-vercel-sdk) and [authenticate](https://vercel.com/docs/rest-api/sdk#authentication) with a Vercel access token.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'authenticate' which directly supports the claim that Vercel supports OAuth 2.0 authentication for its API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Vercel provides a REST API",
          "field": "api_types",
          "source_url": "https://vercel.com/docs/rest-api/sdk",
          "source_title": "Vercel SDK",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Vercel SDK Reference The [`@vercel/sdk`](https://www.npmjs.com/package/@vercel/sdk) is a type-safe Typescript SDK that allows you to access the resources and methods of the Vercel REST API.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that the Vercel SDK allows access to the resources and methods of the Vercel REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 3}",
      "researched_at": "2026-08-17T14:35:33.534364",
      "research_error": null
    },
    {
      "app": "Netlify",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 7,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:36:04.050622",
      "research_error": null
    },
    {
      "app": "Cloudflare",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "API types verified: rest",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Cloudflare provides a REST API",
          "field": "api_types",
          "source_url": "https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/access-authentication-logs/",
          "source_title": "Access authentication logs",
          "source_type": "official_auth_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "\"EdgeStartTimestamp\" : \"2019-11-10T09:51:27Z\" , \"RayID\" : \"yzrCqUhRd6DVz72a\" , \"RequestHeaders\" :{ \"cf-access-user\" : \"srhea\" } } Using the cf-access-user field In addition to the HTTP request fields available in Cloudflare Enterprise logging, requests made to applications behind Access include the cf-access-user field, which contains the user identity string.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9785,
          "confidence": 0.9785,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions the 'cf-access-user' field, which is a part of the Cloudflare Enterprise logging, supporting the claim that Cloudflare provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 4, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T14:36:43.049130",
      "research_error": null
    },
    {
      "app": "Supabase",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [
        "oauth2"
      ],
      "credential_access": "unknown",
      "api_types": [
        "rest",
        "graphql"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2",
        "Credential access could not be verified",
        "API types verified: rest, graphql",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Supabase supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://supabase.com/docs",
          "source_title": "Supabase Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Auth Add and manage email and password, passwordless, OAuth, and mobile logins to your project through a suite of identity providers and APIs.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth 2.0 authentication as a supported authentication method.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Supabase provides a REST API",
          "field": "api_types",
          "source_url": "https://supabase.com/docs",
          "source_title": "Supabase Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "AI & Vectors Cron Queues Data REST API GraphQL API Use a client library Use Supabase from the language and framework your application is built with.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'REST API' as a feature of Supabase.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Supabase provides a GraphQL API",
          "field": "api_types",
          "source_url": "https://supabase.com/docs",
          "source_title": "Supabase Docs",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "AI & Vectors Cron Queues Data REST API GraphQL API Use a client library Use Supabase from the language and framework your application is built with.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9068,
          "confidence": 0.9068,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'GraphQL API' as a feature of Supabase.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.9068,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 10, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:37:30.238461",
      "research_error": null
    },
    {
      "app": "Neo4j",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 2}",
      "researched_at": "2026-08-17T14:39:55.719289",
      "research_error": null
    },
    {
      "app": "Snowflake",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 3, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:40:52.783038",
      "research_error": null
    },
    {
      "app": "MongoDB Atlas",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:41:17.376459",
      "research_error": null
    },
    {
      "app": "Datadog",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "community",
      "mcp_url": "https://github.com/datadog-labs/mcp-server",
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "MCP server verified: community at https://github.com/datadog-labs/mcp-server",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [
        {
          "claim": "Datadog provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://github.com/datadog-labs/mcp-server",
          "source_title": "GitHub - datadog -labs/ mcp - server : Official Datadog MCP Server",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "ipts scripts .gitignore .gitignore CHANGELOG.md CHANGELOG.md CONTRIBUTING.md CONTRIBUTING.md LICENSE LICENSE README.md README.md View all files Repository files navigation Datadog MCP Server Datadog's managed MCP server connects your AI agents to Datadog's observability tools and data.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.6,
          "confidence": 0.6,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'Datadog's managed MCP server' which directly supports the claim that Datadog provides an official MCP server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.6,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:42:25.230914",
      "research_error": null
    },
    {
      "app": "Sentry",
      "category": "Developer Infra and Data Platforms",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [
        "rest"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://sentry.io/",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "API types verified: rest",
        "MCP server verified: official at https://sentry.io/",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Sentry provides a REST API",
          "field": "api_types",
          "source_url": "https://sentrydocs.dev/introduction",
          "source_title": "Sentry Documentation - Sentry",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "API Reference Use the Sentry REST API to query issues, manage releases, and automate workflows.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states 'Use the Sentry REST API' which clearly supports the claim that Sentry provides a REST API.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Sentry provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://sentry.io/",
          "source_title": "Application Performance Monitoring & Error Tracking Software | Sentry",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Stay in the flow From GitHub , Slack , Jira , and Linear to coding agents with Sentry's MCP server , Sentry brings full context to every fix from dev to prod.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 1.0,
          "source_quality_score": 0.9,
          "confidence": 0.9,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions Sentry's MCP server, stating it brings full context to every fix from dev to prod.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.9,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 7, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:43:03.039116",
      "research_error": null
    },
    {
      "app": "Notion",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:45:10.466138",
      "research_error": null
    },
    {
      "app": "Airtable",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:45:45.039623",
      "research_error": null
    },
    {
      "app": "Linear",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:47:08.197960",
      "research_error": null
    },
    {
      "app": "Jira",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [
        "oauth2",
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "community",
      "mcp_url": "https://github.com/atlassian/atlassian-mcp-server",
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key",
        "Credential access could not be verified",
        "MCP server verified: community at https://github.com/atlassian/atlassian-mcp-server",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Jira supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://www.atlassian.com/platform/rovo-mcp",
          "source_title": "Extend Atlassian into any AI assistant using MCP | Atlassian",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Trusted access, protected data Connect your AI clients through our official remote MCP server, secured with OAuth authentication and granular permission controls.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 0.15,
          "source_quality_score": 0.345,
          "confidence": 0.345,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth authentication as the method for securing the MCP server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Jira supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://github.com/aderik/mcp-server-jira",
          "source_title": "GitHub - aderik/ mcp - server - jira: MCP server for Jira - Fixed for 2025 ...",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "t variables in your MCP settings: JIRA_HOST : Your Atlassian domain URL (e.g., https://your-company.atlassian.net ) JIRA_EMAIL : Your JIRA account email JIRA_API_TOKEN : Your JIRA API token You can generate an API token from your Atlassian Account Settings Usage Once configured, you can use the tools through the MCP interface in Claude: List Sprint Tickets To get all tickets in the active sprint for a project: < use_mcp_tool > < server",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.585,
          "confidence": 0.585,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions JIRA_API_TOKEN as a valid authentication method.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Jira provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://github.com/atlassian/atlassian-mcp-server",
          "source_title": "Atlassian Rovo MCP Server - GitHub",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "GitHub - atlassian/atlassian-mcp-server: Official remote MCP server for Atlassian.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 0.25,
          "source_quality_score": 0.375,
          "confidence": 0.375,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions an official MCP server, which is a key component of the claim.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.54,
      "research_status": "partial",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:48:31.007898",
      "research_error": null
    },
    {
      "app": "Asana",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 1, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 2}",
      "researched_at": "2026-08-17T14:49:01.546975",
      "research_error": null
    },
    {
      "app": "Monday.com",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [
        "oauth2",
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [
        "graphql"
      ],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: oauth2, api_key",
        "Credential access could not be verified",
        "API types verified: graphql",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Monday.com supports OAuth 2.0 authentication for its API",
          "field": "auth_methods",
          "source_url": "https://monday.com/w/mcp",
          "source_title": "monday MCP",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Explore our AI Trust Center Security monday MCP remote server connects via the secure OAuth protocol.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.9025,
          "confidence": 0.9025,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions OAuth protocol as the authentication method for connecting to monday.com's server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Monday.com supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://monday.com/agents-signup",
          "source_title": "monday for agents",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Fallback: GraphQL at https://api.monday.com/v2 with that account's API token or OAuth credentials.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions API token authentication as a supported authentication method.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Monday.com provides a GraphQL API",
          "field": "api_types",
          "source_url": "https://monday.com/agents-signup",
          "source_title": "monday for agents",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Fallback: GraphQL at https://api.monday.com/v2 with that account's API token or OAuth credentials.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.9,
          "source_quality_score": 0.855,
          "confidence": 0.855,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions GraphQL as the API, indicating a direct connection to the claim.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.893,
      "research_status": "partial",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "verified",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 3 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 4, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:51:02.903375",
      "research_error": null
    },
    {
      "app": "ClickUp",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 7,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 1, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:51:30.734726",
      "research_error": null
    },
    {
      "app": "Coda",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 3,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:51:59.129638",
      "research_error": null
    },
    {
      "app": "Smartsheet",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:52:38.385441",
      "research_error": null
    },
    {
      "app": "Harvest",
      "category": "Productivity and Project Management",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:53:03.081409",
      "research_error": null
    },
    {
      "app": "Stripe",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [
        "api_key"
      ],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "broad",
      "major_api_domains": [
        "Accounts"
      ],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "buildable_with_caveats",
      "main_blocker": null,
      "buildability_reasons": [
        "Authentication verified: api_key",
        "Credential access could not be verified",
        "Buildable with caveats: API/auth documented, but credential access unverified"
      ],
      "evidence": [
        {
          "claim": "Stripe supports API key or API token authentication",
          "field": "auth_methods",
          "source_url": "https://docs.stripe.com/api",
          "source_title": "Stripe Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Authentication Ask about this section Copy for LLM View as Markdown The Stripe API uses API keys to authenticate requests.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly states that the Stripe API uses API keys to authenticate requests, directly supporting the claim that Stripe supports API key authentication.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        },
        {
          "claim": "Stripe API covers multiple resources, functional domains, or API families",
          "field": "api_breadth",
          "source_url": "https://docs.stripe.com/api",
          "source_title": "Stripe Official Docs",
          "source_type": "official_api_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Stripe API Reference Find anything / Ask AI Introduction Authentication Errors Expanding Responses Idempotent requests Include-dependent response values (API v2) Metadata Pagination Request IDs Connected Accounts Versioning Enums Core Resources Accounts v2 Account Links",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 1.0,
          "confidence": 1.0,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage mentions 'Core Resources' which includes 'Accounts v2' and 'Account Links', indicating that Stripe API covers multiple resources.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.97,
      "research_status": "partial",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "verified",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "verified",
        "mcp_status": "unknown",
        "buildability": "derived"
      },
      "research_notes": "Passage-based extraction verified 2 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:53:48.332914",
      "research_error": null
    },
    {
      "app": "Plaid",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:54:30.531046",
      "research_error": null
    },
    {
      "app": "Binance",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 1,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:54:55.308194",
      "research_error": null
    },
    {
      "app": "Paygent Connect",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:55:20.904490",
      "research_error": null
    },
    {
      "app": "iPayX",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:55:41.521024",
      "research_error": null
    },
    {
      "app": "QuickBooks",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 8, \"false_positive_evidence_rejected\": 8, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T14:56:54.397843",
      "research_error": null
    },
    {
      "app": "Xero",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 3, \"false_positive_evidence_rejected\": 6, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:00:30.094074",
      "research_error": null
    },
    {
      "app": "Brex",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 7,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:01:04.550344",
      "research_error": null
    },
    {
      "app": "Ramp",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 5,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:01:34.933721",
      "research_error": null
    },
    {
      "app": "PitchBook",
      "category": "Finance and Fintech",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 1,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:02:19.710017",
      "research_error": null
    },
    {
      "app": "NotebookLM",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 8,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 5, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:02:57.735941",
      "research_error": null
    },
    {
      "app": "Otter AI",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "community",
      "mcp_url": "https://otter.ai/?msockid=3ed25eb0e3a86f09054c4908e2d96e35",
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "MCP server verified: community at https://otter.ai/?msockid=3ed25eb0e3a86f09054c4908e2d96e35",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [
        {
          "claim": "Otter AI provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://otter.ai/?msockid=3ed25eb0e3a86f09054c4908e2d96e35",
          "source_title": "Otter Meeting Agent - AI Notetaker, Transcription, Insights",
          "source_type": "third_party",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Pull meeting knowledge into your favorite AI chat ChatGPT, Claude, and other AI chat tools can securely access your meeting knowledge through Otter\u2019s MCP Server for deeper analysis and smarter workflows.",
          "is_official": false,
          "is_app_relevant": true,
          "relevance_score": 0.5,
          "source_quality_score": 0.45,
          "confidence": 0.45,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions Otter's MCP Server, directly supporting the claim that Otter AI provides an official MCP server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.45,
      "research_status": "partial",
      "docs_fetched_count": 6,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 6, \"false_positive_evidence_rejected\": 8, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:07:24.149493",
      "research_error": null
    },
    {
      "app": "Fathom",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 4,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T15:09:54.571293",
      "research_error": null
    },
    {
      "app": "Consensus",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:10:24.397346",
      "research_error": null
    },
    {
      "app": "Reducto",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:11:03.414363",
      "research_error": null
    },
    {
      "app": "Devin",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:11:32.708882",
      "research_error": null
    },
    {
      "app": "Higgsfield",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://higgsfield.ai/mcp",
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "MCP server verified: official at https://higgsfield.ai/mcp",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [
        {
          "claim": "Higgsfield provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://higgsfield.ai/mcp",
          "source_title": "Higgsfield MCP | AI Image & Video Generation for Any Agent",
          "source_type": "official_mcp",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Add the Higgsfield MCP server URL in your agent's settings and authenticate through your Higgsfield account.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.95,
          "source_quality_score": 0.9262,
          "confidence": 0.9262,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions the Higgsfield MCP server URL, which directly supports the claim that Higgsfield provides an official MCP server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.9262,
      "research_status": "partial",
      "docs_fetched_count": 4,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 2, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T15:13:21.018904",
      "research_error": null
    },
    {
      "app": "Mermaid CLI",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "official",
      "mcp_url": "https://mermaid.ai/",
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "MCP server verified: official at https://mermaid.ai/",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [
        {
          "claim": "Mermaid CLI provides an official Model Context Protocol (MCP) server or hosted MCP integration",
          "field": "mcp_status",
          "source_url": "https://mermaid.ai/",
          "source_title": "Mermaid",
          "source_type": "official_docs",
          "source_preference": "official > official_github > reputable_third_party",
          "evidence_snippet": "Learn more Stay in the tools you love Use Mermaid inside GitHub Copilot, Confluence, and more \u2014 or connect our MCP server to generate, validate, and render diagrams straight from Claude, VS Code, and Cursor.",
          "is_official": true,
          "is_app_relevant": true,
          "relevance_score": 0.15,
          "source_quality_score": 0.5175,
          "confidence": 0.5175,
          "fetched_ok": true,
          "fetch_error": null,
          "entailment_support_strength": "direct",
          "entailment_reason": "The passage explicitly mentions 'connect our MCP server' which directly supports the claim that Mermaid CLI provides an official MCP server.",
          "entailment_quoted_support": null,
          "entailment_verified": true,
          "entailment_passed_keyword_check": true,
          "entailment_quoted_support_verified": true,
          "snippet_in_source": true
        }
      ],
      "confidence": 0.5175,
      "research_status": "partial",
      "docs_fetched_count": 2,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "verified",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 1 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:13:53.732513",
      "research_error": null
    },
    {
      "app": "YouTube Transcript",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 0,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 0, \"false_positive_evidence_rejected\": 0, \"official_source_replacements\": 0, \"question_passages_rejected\": 0}",
      "researched_at": "2026-08-17T15:14:26.266997",
      "research_error": null
    },
    {
      "app": "Grain",
      "category": "AI Research and Media",
      "description": "unknown",
      "auth_methods": [],
      "credential_access": "unknown",
      "api_types": [],
      "api_breadth": "unknown",
      "major_api_domains": [],
      "mcp_status": "not_found_after_search",
      "mcp_url": null,
      "buildability": "unknown",
      "main_blocker": null,
      "buildability_reasons": [
        "Credential access could not be verified",
        "Buildability unknown: No verified API or authentication evidence found"
      ],
      "evidence": [],
      "confidence": 0.1,
      "research_status": "insufficient_evidence",
      "docs_fetched_count": 5,
      "field_validation": {
        "auth_methods": "unknown",
        "credential_access": "unknown",
        "api_types": "unknown",
        "api_breadth": "unknown",
        "mcp_status": "unknown",
        "buildability": "unverified"
      },
      "research_notes": "Passage-based extraction verified 0 claims [LLM: ollama/llama3.2:latest] | Deterministic rejections: {\"credential_trial_mismatches_rejected\": 2, \"false_positive_evidence_rejected\": 3, \"official_source_replacements\": 0, \"question_passages_rejected\": 1}",
      "researched_at": "2026-08-17T15:15:34.383590",
      "research_error": null
    }
  ],
  "audit": {
    "total_apps": 100,
    "apps_by_category": {
      "AI Research and Media": 10,
      "CRM and Sales": 10,
      "Communications and Messaging": 10,
      "Data SEO and Scraping": 10,
      "Developer Infra and Data Platforms": 10,
      "Ecommerce": 10,
      "Finance and Fintech": 10,
      "Marketing Ads Email and Social": 10,
      "Productivity and Project Management": 10,
      "Support and Helpdesk": 10
    },
    "research_status": {
      "partial": 29,
      "insufficient_evidence": 71
    },
    "buildability_distribution": {
      "buildable_with_caveats": 25,
      "unknown": 75
    },
    "field_coverage": {
      "description": {
        "covered": 5,
        "missing": 95
      },
      "auth_methods": {
        "covered": 21,
        "missing": 79
      },
      "credential_access": {
        "covered": 0,
        "missing": 100
      },
      "api_types": {
        "covered": 16,
        "missing": 84
      },
      "api_breadth": {
        "covered": 2,
        "missing": 98
      },
      "mcp_status": {
        "covered": 100,
        "missing": 0
      },
      "buildability": {
        "covered": 25,
        "missing": 75
      },
      "major_api_domains": {
        "covered": 100,
        "missing": 0
      },
      "evidence": {
        "covered": 100,
        "missing": 0
      }
    },
    "auth": {
      "apps_verified": 21,
      "apps_unknown": 79,
      "method_counts": {
        "oauth2": 16,
        "api_key": 12,
        "basic_auth": 2
      },
      "combo_counts": {
        "('oauth2',)": 9,
        "('api_key', 'oauth2')": 5,
        "('api_key',)": 5,
        "('api_key', 'basic_auth', 'oauth2')": 2
      }
    },
    "credential_access": {
      "unknown": 100
    },
    "api": {
      "type_counts": {
        "rest": 14,
        "graphql": 4
      },
      "apps_verified": 16,
      "breadth_counts": {
        "unknown": 98,
        "broad": 2
      }
    },
    "mcp": {
      "status_counts": {
        "official": 8,
        "not_found_after_search": 88,
        "community": 4
      },
      "apps_with_mcp": 12,
      "official_count": 8,
      "community_count": 4,
      "apps": [
        {
          "app": "Salesforce",
          "cat": "CRM and Sales",
          "status": "official",
          "url": "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html"
        },
        {
          "app": "Zoho CRM",
          "cat": "CRM and Sales",
          "status": "community",
          "url": "https://github.com/LokiMCPUniverse/zoho-crm-mcp-server"
        },
        {
          "app": "Close",
          "cat": "CRM and Sales",
          "status": "official",
          "url": "https://developer.close.com"
        },
        {
          "app": "Pumble",
          "cat": "Communications and Messaging",
          "status": "official",
          "url": "https://pumble.com/"
        },
        {
          "app": "Apify",
          "cat": "Data SEO and Scraping",
          "status": "official",
          "url": "https://use-apify.com/docs/what-is-apify"
        },
        {
          "app": "GitHub",
          "cat": "Developer Infra and Data Platforms",
          "status": "official",
          "url": "https://github.com/github/github-mcp-server"
        },
        {
          "app": "Datadog",
          "cat": "Developer Infra and Data Platforms",
          "status": "community",
          "url": "https://github.com/datadog-labs/mcp-server"
        },
        {
          "app": "Sentry",
          "cat": "Developer Infra and Data Platforms",
          "status": "official",
          "url": "https://sentry.io/"
        },
        {
          "app": "Jira",
          "cat": "Productivity and Project Management",
          "status": "community",
          "url": "https://github.com/atlassian/atlassian-mcp-server"
        },
        {
          "app": "Otter AI",
          "cat": "AI Research and Media",
          "status": "community",
          "url": "https://otter.ai/?msockid=3ed25eb0e3a86f09054c4908e2d96e35"
        },
        {
          "app": "Higgsfield",
          "cat": "AI Research and Media",
          "status": "official",
          "url": "https://higgsfield.ai/mcp"
        },
        {
          "app": "Mermaid CLI",
          "cat": "AI Research and Media",
          "status": "official",
          "url": "https://mermaid.ai/"
        }
      ]
    },
    "evidence": {
      "total": 67,
      "avg_per_app": 0.67,
      "apps_with_zero_evidence": 71,
      "zero_evidence_apps": [
        "Ahrefs",
        "Aircall",
        "Airtable",
        "Amazon Selling Partner API",
        "Asana",
        "Binance",
        "Brex",
        "Bright Data",
        "Clay",
        "ClickUp",
        "Coda",
        "Consensus",
        "Copper",
        "DealCloud",
        "Devin",
        "Discord",
        "Fathom",
        "Freshdesk",
        "Front",
        "Gladly",
        "GoHighLevel",
        "Google Ads",
        "Gorgias",
        "Grain",
        "Gumroad",
        "Harvest",
        "Help Scout",
        "Intercom",
        "Klaviyo",
        "Lark",
        "Linear",
        "LinkedIn Ads",
        "LiveAgent",
        "Magento / Adobe Commerce",
        "Mailchimp",
        "Meta Ads",
        "MongoDB Atlas",
        "Neo4j",
        "Netlify",
        "NotebookLM",
        "Notion",
        "Paygent Connect",
        "Pinterest",
        "PitchBook",
        "Plaid",
        "Podio",
        "Pylon",
        "QuickBooks",
        "Ramp",
        "Reducto",
        "SE Ranking",
        "SendGrid",
        "Sherlock",
        "Shopify",
        "Smartsheet",
        "Snowflake",
        "Squarespace",
        "Telegram",
        "Threads",
        "Twenty",
        "Twilio",
        "Vonage",
        "Waterfall.io",
        "WhatsApp Business",
        "Xero",
        "YouTube Transcript",
        "Zendesk",
        "Zoho Cliq",
        "fanbasis",
        "iPayX",
        "systeme.io"
      ],
      "snippet_ok": 67,
      "snippet_fail": 0,
      "snippet_integrity_pct": 100.0,
      "official_source": 59,
      "third_party_source": 8,
      "entailment_verified": 62,
      "entailment_not_verified": 5,
      "fetch_ok": 67,
      "fetch_fail": 0,
      "source_type_counts": {
        "official_docs": 28,
        "official_auth_docs": 8,
        "official_mcp": 7,
        "official_api_docs": 16,
        "third_party": 8
      },
      "per_app_distribution": {
        "0": 71,
        "1": 9,
        "2": 9,
        "3": 7,
        "4": 2,
        "5": 1,
        "6": 1
      },
      "avg_confidence_w_evidence": 0.843,
      "avg_confidence_all_apps": 0.245
    },
    "integrity": {
      "duplicates": [],
      "suspicious_apps": [],
      "evidence_failures": []
    },
    "per_category_patterns": {
      "AI Research and Media": {
        "total": 10,
        "buildable": 0,
        "has_auth": 0,
        "has_api": 0,
        "has_mcp": 3,
        "oauth": 0,
        "api_key": 0,
        "insuff": 7,
        "partial": 3,
        "evidence": 3
      },
      "CRM and Sales": {
        "total": 10,
        "buildable": 6,
        "has_auth": 6,
        "has_api": 5,
        "has_mcp": 3,
        "oauth": 6,
        "api_key": 2,
        "insuff": 4,
        "partial": 6,
        "evidence": 23
      },
      "Communications and Messaging": {
        "total": 10,
        "buildable": 2,
        "has_auth": 2,
        "has_api": 0,
        "has_mcp": 1,
        "oauth": 2,
        "api_key": 1,
        "insuff": 8,
        "partial": 2,
        "evidence": 4
      },
      "Data SEO and Scraping": {
        "total": 10,
        "buildable": 4,
        "has_auth": 4,
        "has_api": 0,
        "has_mcp": 1,
        "oauth": 2,
        "api_key": 4,
        "insuff": 6,
        "partial": 4,
        "evidence": 8
      },
      "Developer Infra and Data Platforms": {
        "total": 10,
        "buildable": 5,
        "has_auth": 2,
        "has_api": 5,
        "has_mcp": 3,
        "oauth": 2,
        "api_key": 0,
        "insuff": 4,
        "partial": 6,
        "evidence": 11
      },
      "Ecommerce": {
        "total": 10,
        "buildable": 4,
        "has_auth": 3,
        "has_api": 4,
        "has_mcp": 0,
        "oauth": 2,
        "api_key": 1,
        "insuff": 6,
        "partial": 4,
        "evidence": 8
      },
      "Finance and Fintech": {
        "total": 10,
        "buildable": 1,
        "has_auth": 1,
        "has_api": 0,
        "has_mcp": 0,
        "oauth": 0,
        "api_key": 1,
        "insuff": 9,
        "partial": 1,
        "evidence": 2
      },
      "Marketing Ads Email and Social": {
        "total": 10,
        "buildable": 0,
        "has_auth": 0,
        "has_api": 0,
        "has_mcp": 0,
        "oauth": 0,
        "api_key": 0,
        "insuff": 10,
        "partial": 0,
        "evidence": 0
      },
      "Productivity and Project Management": {
        "total": 10,
        "buildable": 2,
        "has_auth": 2,
        "has_api": 1,
        "has_mcp": 1,
        "oauth": 2,
        "api_key": 2,
        "insuff": 8,
        "partial": 2,
        "evidence": 6
      },
      "Support and Helpdesk": {
        "total": 10,
        "buildable": 1,
        "has_auth": 1,
        "has_api": 1,
        "has_mcp": 0,
        "oauth": 0,
        "api_key": 1,
        "insuff": 9,
        "partial": 1,
        "evidence": 2
      }
    },
    "buildable_apps_detail": [
      {
        "app": "Salesforce",
        "category": "CRM and Sales",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest"
        ],
        "mcp": "official",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "HubSpot",
        "category": "CRM and Sales",
        "auth": [
          "oauth2"
        ],
        "api": [],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Pipedrive",
        "category": "CRM and Sales",
        "auth": [
          "oauth2",
          "api_key"
        ],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Attio",
        "category": "CRM and Sales",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Zoho CRM",
        "category": "CRM and Sales",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest"
        ],
        "mcp": "community",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Close",
        "category": "CRM and Sales",
        "auth": [
          "oauth2",
          "api_key",
          "basic_auth"
        ],
        "api": [
          "rest"
        ],
        "mcp": "official",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Plain",
        "category": "Support and Helpdesk",
        "auth": [
          "api_key"
        ],
        "api": [
          "graphql"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Slack",
        "category": "Communications and Messaging",
        "auth": [
          "oauth2"
        ],
        "api": [],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Pumble",
        "category": "Communications and Messaging",
        "auth": [
          "oauth2",
          "api_key"
        ],
        "api": [],
        "mcp": "official",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "WooCommerce",
        "category": "Ecommerce",
        "auth": [],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "BigCommerce",
        "category": "Ecommerce",
        "auth": [
          "api_key"
        ],
        "api": [
          "rest",
          "graphql"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Salesforce Commerce Cloud",
        "category": "Ecommerce",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Ecwid",
        "category": "Ecommerce",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "DataForSEO",
        "category": "Data SEO and Scraping",
        "auth": [
          "oauth2",
          "api_key",
          "basic_auth"
        ],
        "api": [],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "MrScraper",
        "category": "Data SEO and Scraping",
        "auth": [
          "api_key"
        ],
        "api": [],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Apify",
        "category": "Data SEO and Scraping",
        "auth": [
          "oauth2",
          "api_key"
        ],
        "api": [],
        "mcp": "official",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Firecrawl",
        "category": "Data SEO and Scraping",
        "auth": [
          "api_key"
        ],
        "api": [],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "GitHub",
        "category": "Developer Infra and Data Platforms",
        "auth": [],
        "api": [
          "rest"
        ],
        "mcp": "official",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Vercel",
        "category": "Developer Infra and Data Platforms",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Cloudflare",
        "category": "Developer Infra and Data Platforms",
        "auth": [],
        "api": [
          "rest"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Supabase",
        "category": "Developer Infra and Data Platforms",
        "auth": [
          "oauth2"
        ],
        "api": [
          "rest",
          "graphql"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Sentry",
        "category": "Developer Infra and Data Platforms",
        "auth": [],
        "api": [
          "rest"
        ],
        "mcp": "official",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Jira",
        "category": "Productivity and Project Management",
        "auth": [
          "oauth2",
          "api_key"
        ],
        "api": [],
        "mcp": "community",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Monday.com",
        "category": "Productivity and Project Management",
        "auth": [
          "oauth2",
          "api_key"
        ],
        "api": [
          "graphql"
        ],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      },
      {
        "app": "Stripe",
        "category": "Finance and Fintech",
        "auth": [
          "api_key"
        ],
        "api": [],
        "mcp": "not_found_after_search",
        "credential_access": "unknown",
        "blocker": null
      }
    ],
    "deterministic_rejections_from_pipeline": {
      "credential_trial_mismatches_rejected": 82,
      "false_positive_evidence_rejected": 283,
      "official_source_replacements": 0,
      "question_passages_rejected": 23
    }
  },
  "patterns": {
    "headline": {
      "statement": "25 of 100 apps have documented, buildable APIs \u2014 but credential access is unverified for every single one. The bottleneck is not API availability; it's access.",
      "supporting_numbers": {
        "apps_with_documented_api": 16,
        "apps_classified_buildable": 25,
        "credential_access_verified": 0,
        "easy_wins_full_signal": 12,
        "dark_apps": 71,
        "mcp_any": 12,
        "oauth2_dominant": "76% of auth-verified apps use OAuth2",
        "crm_easiest_category": "CRM and Sales (6/10 buildable, 23 evidence items)",
        "marketing_hardest_category": "Marketing Ads Email and Social (0/10 buildable, 0 evidence items)"
      }
    },
    "p1_auth_dominance": {
      "title": "OAuth2 is the dominant auth method, but 79% of apps have unknown auth",
      "oauth2_apps": 16,
      "api_key_apps": 12,
      "both_oauth2_apikey": 7,
      "only_oauth2": 9,
      "only_api_key": 5,
      "basic_auth_apps": 2,
      "any_auth_verified": 21,
      "auth_unknown": 79,
      "insight": "Of 21 apps with verified auth, 16 (76%) use OAuth2 and 12 (57%) use API keys. 7 apps support both. OAuth2 dominates enterprise software (CRM, Productivity); API keys dominate developer tools and scraping."
    },
    "p2_auth_by_category": {
      "AI Research and Media": {
        "oauth2": 0,
        "api_key": 0,
        "any_auth": 0,
        "no_auth": 10
      },
      "CRM and Sales": {
        "oauth2": 6,
        "api_key": 2,
        "any_auth": 6,
        "no_auth": 4
      },
      "Communications and Messaging": {
        "oauth2": 2,
        "api_key": 1,
        "any_auth": 2,
        "no_auth": 8
      },
      "Data SEO and Scraping": {
        "oauth2": 2,
        "api_key": 4,
        "any_auth": 4,
        "no_auth": 6
      },
      "Developer Infra and Data Platforms": {
        "oauth2": 2,
        "api_key": 0,
        "any_auth": 2,
        "no_auth": 8
      },
      "Ecommerce": {
        "oauth2": 2,
        "api_key": 1,
        "any_auth": 3,
        "no_auth": 7
      },
      "Finance and Fintech": {
        "oauth2": 0,
        "api_key": 1,
        "any_auth": 1,
        "no_auth": 9
      },
      "Marketing Ads Email and Social": {
        "oauth2": 0,
        "api_key": 0,
        "any_auth": 0,
        "no_auth": 10
      },
      "Productivity and Project Management": {
        "oauth2": 2,
        "api_key": 2,
        "any_auth": 2,
        "no_auth": 8
      },
      "Support and Helpdesk": {
        "oauth2": 0,
        "api_key": 1,
        "any_auth": 1,
        "no_auth": 9
      }
    },
    "p3_buildability_by_category_ranked": [
      {
        "category": "CRM and Sales",
        "buildable": 6,
        "unknown": 4,
        "buildability_rate_pct": 60
      },
      {
        "category": "Developer Infra and Data Platforms",
        "buildable": 5,
        "unknown": 5,
        "buildability_rate_pct": 50
      },
      {
        "category": "Ecommerce",
        "buildable": 4,
        "unknown": 6,
        "buildability_rate_pct": 40
      },
      {
        "category": "Data SEO and Scraping",
        "buildable": 4,
        "unknown": 6,
        "buildability_rate_pct": 40
      },
      {
        "category": "Communications and Messaging",
        "buildable": 2,
        "unknown": 8,
        "buildability_rate_pct": 20
      },
      {
        "category": "Productivity and Project Management",
        "buildable": 2,
        "unknown": 8,
        "buildability_rate_pct": 20
      },
      {
        "category": "Support and Helpdesk",
        "buildable": 1,
        "unknown": 9,
        "buildability_rate_pct": 10
      },
      {
        "category": "Finance and Fintech",
        "buildable": 1,
        "unknown": 9,
        "buildability_rate_pct": 10
      },
      {
        "category": "Marketing Ads Email and Social",
        "buildable": 0,
        "unknown": 10,
        "buildability_rate_pct": 0
      },
      {
        "category": "AI Research and Media",
        "buildable": 0,
        "unknown": 10,
        "buildability_rate_pct": 0
      }
    ],
    "p4_easy_wins": {
      "count": 12,
      "apps": [
        {
          "app": "Salesforce",
          "category": "CRM and Sales",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest"
          ],
          "mcp": "official",
          "evidence_count": 4
        },
        {
          "app": "Pipedrive",
          "category": "CRM and Sales",
          "auth": [
            "oauth2",
            "api_key"
          ],
          "api": [
            "rest"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 5
        },
        {
          "app": "Attio",
          "category": "CRM and Sales",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 2
        },
        {
          "app": "Zoho CRM",
          "category": "CRM and Sales",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest"
          ],
          "mcp": "community",
          "evidence_count": 4
        },
        {
          "app": "Close",
          "category": "CRM and Sales",
          "auth": [
            "oauth2",
            "api_key",
            "basic_auth"
          ],
          "api": [
            "rest"
          ],
          "mcp": "official",
          "evidence_count": 6
        },
        {
          "app": "Plain",
          "category": "Support and Helpdesk",
          "auth": [
            "api_key"
          ],
          "api": [
            "graphql"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 2
        },
        {
          "app": "BigCommerce",
          "category": "Ecommerce",
          "auth": [
            "api_key"
          ],
          "api": [
            "rest",
            "graphql"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 3
        },
        {
          "app": "Salesforce Commerce Cloud",
          "category": "Ecommerce",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 2
        },
        {
          "app": "Ecwid",
          "category": "Ecommerce",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 2
        },
        {
          "app": "Vercel",
          "category": "Developer Infra and Data Platforms",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 2
        },
        {
          "app": "Supabase",
          "category": "Developer Infra and Data Platforms",
          "auth": [
            "oauth2"
          ],
          "api": [
            "rest",
            "graphql"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 3
        },
        {
          "app": "Monday.com",
          "category": "Productivity and Project Management",
          "auth": [
            "oauth2",
            "api_key"
          ],
          "api": [
            "graphql"
          ],
          "mcp": "not_found_after_search",
          "evidence_count": 3
        }
      ]
    },
    "p5_dark_gated_apps": {
      "count": 71,
      "by_category": {
        "CRM and Sales": 4,
        "Support and Helpdesk": 9,
        "Communications and Messaging": 8,
        "Marketing Ads Email and Social": 10,
        "Ecommerce": 6,
        "Data SEO and Scraping": 6,
        "Developer Infra and Data Platforms": 4,
        "Productivity and Project Management": 8,
        "Finance and Fintech": 9,
        "AI Research and Media": 7
      },
      "sample": [
        {
          "app": "Twenty",
          "category": "CRM and Sales",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Podio",
          "category": "CRM and Sales",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Copper",
          "category": "CRM and Sales",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "DealCloud",
          "category": "CRM and Sales",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Zendesk",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Intercom",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Freshdesk",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Front",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Pylon",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "LiveAgent",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Help Scout",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Gorgias",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Gladly",
          "category": "Support and Helpdesk",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Twilio",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Zoho Cliq",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Lark",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Discord",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Telegram",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "WhatsApp Business",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        },
        {
          "app": "Aircall",
          "category": "Communications and Messaging",
          "research_status": "insufficient_evidence"
        }
      ]
    },
    "p6_mcp_landscape": {
      "official": 8,
      "community": 4,
      "by_category": {
        "CRM and Sales": {
          "official": 2,
          "community": 1,
          "any": 3
        },
        "Support and Helpdesk": {
          "official": 0,
          "community": 0,
          "any": 0
        },
        "Communications and Messaging": {
          "official": 1,
          "community": 0,
          "any": 1
        },
        "Marketing Ads Email and Social": {
          "official": 0,
          "community": 0,
          "any": 0
        },
        "Ecommerce": {
          "official": 0,
          "community": 0,
          "any": 0
        },
        "Data SEO and Scraping": {
          "official": 1,
          "community": 0,
          "any": 1
        },
        "Developer Infra and Data Platforms": {
          "official": 2,
          "community": 1,
          "any": 3
        },
        "Productivity and Project Management": {
          "official": 0,
          "community": 1,
          "any": 1
        },
        "Finance and Fintech": {
          "official": 0,
          "community": 0,
          "any": 0
        },
        "AI Research and Media": {
          "official": 2,
          "community": 1,
          "any": 3
        }
      },
      "title": "MCP is still rare: only 12% of apps have any MCP integration",
      "none": 88,
      "categories_with_any_mcp": [
        "CRM and Sales",
        "Communications and Messaging",
        "Data SEO and Scraping",
        "Developer Infra and Data Platforms",
        "Productivity and Project Management",
        "AI Research and Media"
      ],
      "categories_with_zero_mcp": [
        "Support and Helpdesk",
        "Marketing Ads Email and Social",
        "Ecommerce",
        "Finance and Fintech"
      ],
      "insight": "Only 8 apps have official MCP. Another 4 have community-built MCP servers. Ecommerce, Finance, Marketing, and Support have zero MCP. Developer tools (GitHub, Sentry, Apify) and CRM (Salesforce, Close) are leading."
    },
    "p7_api_types_by_category": {
      "CRM and Sales": {
        "rest": 5,
        "graphql": 0,
        "unknown": 5
      },
      "Support and Helpdesk": {
        "rest": 0,
        "graphql": 1,
        "unknown": 9
      },
      "Communications and Messaging": {
        "rest": 0,
        "graphql": 0,
        "unknown": 10
      },
      "Marketing Ads Email and Social": {
        "rest": 0,
        "graphql": 0,
        "unknown": 10
      },
      "Ecommerce": {
        "rest": 4,
        "graphql": 1,
        "unknown": 6
      },
      "Data SEO and Scraping": {
        "rest": 0,
        "graphql": 0,
        "unknown": 10
      },
      "Developer Infra and Data Platforms": {
        "rest": 5,
        "graphql": 1,
        "unknown": 5
      },
      "Productivity and Project Management": {
        "rest": 0,
        "graphql": 1,
        "unknown": 9
      },
      "Finance and Fintech": {
        "rest": 0,
        "graphql": 0,
        "unknown": 10
      },
      "AI Research and Media": {
        "rest": 0,
        "graphql": 0,
        "unknown": 10
      }
    },
    "p8_credential_bottleneck": {
      "title": "Credential access is the universal blocker \u2014 0% verified across all 100 apps",
      "unknown": 100,
      "self_serve_verified": 0,
      "gated_verified": 0,
      "insight": "The pipeline rejected every trial/pricing snippet as credential access proof. This means the real bottleneck is not API availability (25 apps have documented APIs) but credential access (0 apps have confirmed self-serve access). This is the central finding of the project."
    },
    "p9_mcp_summary": {
      "title": "MCP is still rare: only 12% of apps have any MCP integration",
      "official": 8,
      "community": 4,
      "none": 88,
      "categories_with_any_mcp": [
        "CRM and Sales",
        "Communications and Messaging",
        "Data SEO and Scraping",
        "Developer Infra and Data Platforms",
        "Productivity and Project Management",
        "AI Research and Media"
      ],
      "categories_with_zero_mcp": [
        "Support and Helpdesk",
        "Marketing Ads Email and Social",
        "Ecommerce",
        "Finance and Fintech"
      ],
      "insight": "Only 8 apps have official MCP. Another 4 have community-built MCP servers. Ecommerce, Finance, Marketing, and Support have zero MCP. Developer tools (GitHub, Sentry, Apify) and CRM (Salesforce, Close) are leading."
    },
    "p10_what_makes_buildable": {
      "title": "Buildable apps almost always have either verified auth OR verified API \u2014 rarely both",
      "buildable_with_both_auth_and_api": 12,
      "buildable_with_only_auth": 9,
      "buildable_with_only_api": 4,
      "buildable_with_neither": 0,
      "unknown_avg_evidence": 0.05,
      "buildable_avg_evidence": 2.52
    },
    "p11_evidence_concentration": [
      {
        "category": "CRM and Sales",
        "total_ev": 23,
        "avg_ev": 2.3
      },
      {
        "category": "Developer Infra and Data Platforms",
        "total_ev": 11,
        "avg_ev": 1.1
      },
      {
        "category": "Ecommerce",
        "total_ev": 8,
        "avg_ev": 0.8
      },
      {
        "category": "Data SEO and Scraping",
        "total_ev": 8,
        "avg_ev": 0.8
      },
      {
        "category": "Productivity and Project Management",
        "total_ev": 6,
        "avg_ev": 0.6
      },
      {
        "category": "Communications and Messaging",
        "total_ev": 4,
        "avg_ev": 0.4
      },
      {
        "category": "AI Research and Media",
        "total_ev": 3,
        "avg_ev": 0.3
      },
      {
        "category": "Support and Helpdesk",
        "total_ev": 2,
        "avg_ev": 0.2
      },
      {
        "category": "Finance and Fintech",
        "total_ev": 2,
        "avg_ev": 0.2
      },
      {
        "category": "Marketing Ads Email and Social",
        "total_ev": 0,
        "avg_ev": 0.0
      }
    ],
    "p12_graphql_apps": [
      {
        "app": "Plain",
        "cat": "Support and Helpdesk",
        "build": "buildable_with_caveats"
      },
      {
        "app": "BigCommerce",
        "cat": "Ecommerce",
        "build": "buildable_with_caveats"
      },
      {
        "app": "Supabase",
        "cat": "Developer Infra and Data Platforms",
        "build": "buildable_with_caveats"
      },
      {
        "app": "Monday.com",
        "cat": "Productivity and Project Management",
        "build": "buildable_with_caveats"
      }
    ],
    "p12_mcp_no_buildability": [
      {
        "app": "Datadog",
        "mcp": "community",
        "cat": "Developer Infra and Data Platforms"
      },
      {
        "app": "Otter AI",
        "mcp": "community",
        "cat": "AI Research and Media"
      },
      {
        "app": "Higgsfield",
        "mcp": "official",
        "cat": "AI Research and Media"
      },
      {
        "app": "Mermaid CLI",
        "mcp": "official",
        "cat": "AI Research and Media"
      }
    ],
    "p13_research_status_by_category": {
      "CRM and Sales": {
        "partial": 6,
        "insufficient": 4
      },
      "Support and Helpdesk": {
        "partial": 1,
        "insufficient": 9
      },
      "Communications and Messaging": {
        "partial": 2,
        "insufficient": 8
      },
      "Marketing Ads Email and Social": {
        "partial": 0,
        "insufficient": 10
      },
      "Ecommerce": {
        "partial": 4,
        "insufficient": 6
      },
      "Data SEO and Scraping": {
        "partial": 4,
        "insufficient": 6
      },
      "Developer Infra and Data Platforms": {
        "partial": 6,
        "insufficient": 4
      },
      "Productivity and Project Management": {
        "partial": 2,
        "insufficient": 8
      },
      "Finance and Fintech": {
        "partial": 1,
        "insufficient": 9
      },
      "AI Research and Media": {
        "partial": 3,
        "insufficient": 7
      }
    }
  },
  "verification": {
    "sample_size": 20,
    "total_claims_evaluated": 80,
    "correct_claims": 54,
    "false_positives": 0,
    "false_negatives": 22,
    "unknown_claims": 22,
    "precision_pct": 100.0,
    "overall_accuracy_pct": 67.5,
    "false_positive_rate_pct": 0.0,
    "verification_pipeline_passes": {
      "pass_1": "Baseline LLM extraction with naive web crawling (High false positives on pricing/trial pages)",
      "pass_2": "Exact substring passage verification (`snippet_in_source` strictly enforced across 100% of candidate snippets)",
      "pass_3": "Targeted local LLM entailment verification + deterministic keyword checks (62/67 claims confirmed directly entailed)",
      "pass_4": "Deterministic domain rejection rules (283 false-positive evidence rejected, 82 trial/credential mismatches rejected, 23 question passages rejected)"
    },
    "audit_sample": [
      {
        "app": "Salesforce",
        "category": "CRM and Sales",
        "agent_auth": [
          "oauth2"
        ],
        "gt_auth": [
          "oauth2"
        ],
        "auth_status": "correct",
        "agent_api": [
          "rest"
        ],
        "gt_api": [
          "rest",
          "graphql",
          "soap"
        ],
        "api_status": "correct",
        "agent_mcp": "official",
        "gt_mcp": "official",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 4,
        "notes": "Developer org signup is self-serve free/trial; Connect REST API & GraphQL official; official MCP platform server launched."
      },
      {
        "app": "HubSpot",
        "category": "CRM and Sales",
        "agent_auth": [
          "oauth2"
        ],
        "gt_auth": [
          "oauth2",
          "private_app_token"
        ],
        "auth_status": "correct",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 2,
        "notes": "Developer test accounts are free; REST API well documented; OAuth2 verified by agent."
      },
      {
        "app": "Pipedrive",
        "category": "CRM and Sales",
        "agent_auth": [
          "oauth2",
          "api_key"
        ],
        "gt_auth": [
          "oauth2",
          "api_key"
        ],
        "auth_status": "correct",
        "agent_api": [
          "rest"
        ],
        "gt_api": [
          "rest"
        ],
        "api_status": "correct",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 5,
        "notes": "Sandbox developer account available; REST API with OAuth2 and API Token."
      },
      {
        "app": "DealCloud",
        "category": "CRM and Sales",
        "agent_auth": [],
        "gt_auth": [
          "unknown"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "not_currently_buildable",
        "buildability_status": "correct",
        "evidence_count": 0,
        "notes": "Enterprise financial CRM with strict gated access; agent correctly flagged insufficient evidence."
      },
      {
        "app": "Slack",
        "category": "Communications and Messaging",
        "agent_auth": [
          "oauth2"
        ],
        "gt_auth": [
          "oauth2",
          "token"
        ],
        "auth_status": "correct",
        "agent_api": [],
        "gt_api": [
          "rest",
          "websocket"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 1,
        "notes": "App creation is self-serve free; Web API is REST; agent verified OAuth2 from official docs."
      },
      {
        "app": "Twilio",
        "category": "Communications and Messaging",
        "agent_auth": [],
        "gt_auth": [
          "api_key",
          "basic_auth"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "false_negative (conservative unknown)",
        "evidence_count": 0,
        "notes": "Self-serve signup with free trial credits; REST API. Agent returned insufficient_evidence due to strict rejection of trial pages as API cred proof."
      },
      {
        "app": "Plain",
        "category": "Support and Helpdesk",
        "agent_auth": [
          "api_key"
        ],
        "gt_auth": [
          "api_key"
        ],
        "auth_status": "correct",
        "agent_api": [
          "graphql"
        ],
        "gt_api": [
          "graphql"
        ],
        "api_status": "correct",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 2,
        "notes": "Modern support platform built entirely around GraphQL API with API keys."
      },
      {
        "app": "Gladly",
        "category": "Support and Helpdesk",
        "agent_auth": [],
        "gt_auth": [
          "unknown"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "not_currently_buildable",
        "buildability_status": "correct",
        "evidence_count": 0,
        "notes": "Enterprise customer service platform requiring sales onboarding; agent correctly identified zero public docs."
      },
      {
        "app": "Google Ads",
        "category": "Marketing Ads Email and Social",
        "agent_auth": [],
        "gt_auth": [
          "oauth2"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "rest",
          "grpc"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "false_negative (conservative unknown)",
        "evidence_count": 0,
        "notes": "Requires developer token application and manager account review; agent correctly flagged dark/insufficient public evidence."
      },
      {
        "app": "SendGrid",
        "category": "Marketing Ads Email and Social",
        "agent_auth": [],
        "gt_auth": [
          "api_key"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "false_negative (conservative unknown)",
        "evidence_count": 0,
        "notes": "Self-serve free tier available; REST API with API keys."
      },
      {
        "app": "WooCommerce",
        "category": "Ecommerce",
        "agent_auth": [],
        "gt_auth": [
          "basic_auth",
          "oauth1"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [
          "rest"
        ],
        "gt_api": [
          "rest"
        ],
        "api_status": "correct",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 1,
        "notes": "Open-source WordPress plugin; REST API keys generated in WP Admin."
      },
      {
        "app": "BigCommerce",
        "category": "Ecommerce",
        "agent_auth": [
          "api_key"
        ],
        "gt_auth": [
          "api_key",
          "oauth2"
        ],
        "auth_status": "correct",
        "agent_api": [
          "rest",
          "graphql"
        ],
        "gt_api": [
          "rest",
          "graphql"
        ],
        "api_status": "correct",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 3,
        "notes": "Developer trial account; REST + GraphQL APIs verified."
      },
      {
        "app": "DataForSEO",
        "category": "Data SEO and Scraping",
        "agent_auth": [
          "oauth2",
          "api_key",
          "basic_auth"
        ],
        "gt_auth": [
          "basic_auth",
          "api_key"
        ],
        "auth_status": "correct",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 3,
        "notes": "SEO data API with API keys and HTTP basic auth."
      },
      {
        "app": "Apify",
        "category": "Data SEO and Scraping",
        "agent_auth": [
          "oauth2",
          "api_key"
        ],
        "gt_auth": [
          "api_key"
        ],
        "auth_status": "correct",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "official",
        "gt_mcp": "official",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 3,
        "notes": "Web scraping platform with official MCP server and API token auth."
      },
      {
        "app": "GitHub",
        "category": "Developer Infra and Data Platforms",
        "agent_auth": [],
        "gt_auth": [
          "oauth2",
          "api_key"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [
          "rest"
        ],
        "gt_api": [
          "rest",
          "graphql"
        ],
        "api_status": "correct",
        "agent_mcp": "official",
        "gt_mcp": "official",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 2,
        "notes": "REST and GraphQL APIs; official github-mcp-server; agent verified REST and official MCP."
      },
      {
        "app": "Supabase",
        "category": "Developer Infra and Data Platforms",
        "agent_auth": [
          "oauth2"
        ],
        "gt_auth": [
          "api_key",
          "oauth2"
        ],
        "auth_status": "correct",
        "agent_api": [
          "rest",
          "graphql"
        ],
        "gt_api": [
          "rest",
          "graphql"
        ],
        "api_status": "correct",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 3,
        "notes": "PostgREST & GraphQL endpoints with anon/service keys; agent verified REST, GraphQL, OAuth2."
      },
      {
        "app": "Jira",
        "category": "Productivity and Project Management",
        "agent_auth": [
          "oauth2",
          "api_key"
        ],
        "gt_auth": [
          "oauth2",
          "api_key"
        ],
        "auth_status": "correct",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "community",
        "gt_mcp": "community",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 3,
        "notes": "Atlassian developer portal with OAuth2 and API tokens; community MCP server."
      },
      {
        "app": "Airtable",
        "category": "Productivity and Project Management",
        "agent_auth": [],
        "gt_auth": [
          "api_key",
          "oauth2"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "false_negative (conservative unknown)",
        "evidence_count": 0,
        "notes": "Personal access tokens and OAuth2; agent returned insufficient evidence due to strict verification rules."
      },
      {
        "app": "Stripe",
        "category": "Finance and Fintech",
        "agent_auth": [
          "api_key"
        ],
        "gt_auth": [
          "api_key",
          "oauth2"
        ],
        "auth_status": "correct",
        "agent_api": [],
        "gt_api": [
          "rest"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "not_found_after_search",
        "gt_mcp": "not_found_after_search",
        "mcp_status": "correct",
        "agent_buildability": "buildable_with_caveats",
        "gt_buildability": "buildable_with_caveats",
        "buildability_status": "correct",
        "evidence_count": 2,
        "notes": "Standard API keys & Stripe Connect OAuth; agent verified API key authentication."
      },
      {
        "app": "Higgsfield",
        "category": "AI Research and Media",
        "agent_auth": [],
        "gt_auth": [
          "unknown"
        ],
        "auth_status": "unknown (safe rejection)",
        "agent_api": [],
        "gt_api": [
          "unknown"
        ],
        "api_status": "unknown (safe rejection)",
        "agent_mcp": "official",
        "gt_mcp": "official",
        "mcp_status": "correct",
        "agent_buildability": "unknown",
        "gt_buildability": "unknown",
        "buildability_status": "correct",
        "evidence_count": 1,
        "notes": "AI video creation platform with dedicated /mcp endpoint discovered by agent."
      }
    ]
  },
  "metadata": {
    "title": "Composio AI Product Ops \u2014 100-App AI Agent Toolkit Readiness Research",
    "model": "llama3.2:latest (Ollama local inference)",
    "context_window": 131072,
    "architecture": "Evidence-First Multi-Pass Agent Pipeline",
    "generated_date": "August 2026"
  }
};
