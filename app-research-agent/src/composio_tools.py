"""
Composio integration for the research pipeline.

Provides:
- ComposioSearchTool: Uses Composio's SERPAPI/TAVILY/EXA tools for web search
- ComposioResearcher: Composio-augmented research agent using tool-calling
- Falls back to standard search/fetch if Composio is unavailable

Usage:
  If COMPOSIO_API_KEY is set, the pipeline uses Composio tools automatically.
  Otherwise, the standard search.py + browser.py pipeline is used.
"""

from __future__ import annotations

import json
import logging
from typing import Any, Optional

from src import config

logger = logging.getLogger(__name__)

_composio_available = False

try:
    from composio_openai import ComposioToolSet, App, Action  # type: ignore
    from openai import OpenAI
    _composio_available = bool(config.COMPOSIO_API_KEY)
except Exception as exc:
    logger.debug("composio import not available (%s) — using standard search pipeline", exc)
    _composio_available = False


def is_composio_available() -> bool:
    return _composio_available and bool(config.COMPOSIO_API_KEY)


# ---------------------------------------------------------------------------
# Composio-based web search
# ---------------------------------------------------------------------------

def composio_search(query: str, max_results: int = 5) -> list[dict[str, Any]]:
    """
    Search the web using Composio tool actions.
    Returns list of {title, url, snippet, score} dicts.
    Falls back gracefully if Composio is unavailable.
    """
    if not is_composio_available():
        logger.debug("Composio not available — returning empty (will fallback to standard search)")
        return []

    try:
        from composio_openai import ComposioToolSet, Action  # type: ignore
        from openai import OpenAI

        toolset = ComposioToolSet(api_key=config.COMPOSIO_API_KEY)
        client  = OpenAI(api_key=config.OPENAI_API_KEY)

        # Try to use TAVILY_SEARCH or EXA_SEARCH via Composio
        tools = toolset.get_tools(actions=[
            Action.TAVILY_TAVILY_SEARCH,
        ])

        messages = [
            {"role": "user", "content": f"Search the web for: {query}. Return the top {max_results} results."}
        ]

        response = client.chat.completions.create(
            model=config.RESEARCH_MODEL,
            messages=messages,
            tools=tools,
            tool_choice="auto",
        )

        # Process tool calls
        results = []
        if response.choices[0].message.tool_calls:
            for tool_call in response.choices[0].message.tool_calls:
                tool_result = toolset.execute_tool_call(tool_call, entity_id="default")
                # Parse results from tool output
                if isinstance(tool_result, dict):
                    for r in tool_result.get("results", []):
                        results.append({
                            "title":   r.get("title", ""),
                            "url":     r.get("url", ""),
                            "snippet": r.get("content", r.get("snippet", "")),
                            "score":   float(r.get("score", 0.6)),
                        })
                elif isinstance(tool_result, str):
                    try:
                        parsed = json.loads(tool_result)
                        for r in parsed.get("results", []):
                            results.append({
                                "title":   r.get("title", ""),
                                "url":     r.get("url", ""),
                                "snippet": r.get("content", ""),
                                "score":   0.6,
                            })
                    except (json.JSONDecodeError, AttributeError):
                        pass

        return results[:max_results]

    except Exception as exc:
        logger.warning("Composio search failed: %s — falling back to standard search", exc)
        return []


# ---------------------------------------------------------------------------
# Composio-augmented research agent
# ---------------------------------------------------------------------------

def composio_research_app(app_name: str, category: str) -> Optional[dict]:
    """
    Use a Composio-augmented agent with tool access to research one app.
    
    This creates an OpenAI agent with Composio tools for:
    - Web search (Tavily/Exa via Composio)
    - URL fetching
    
    Returns raw JSON dict from the agent, or None if unavailable.
    """
    if not is_composio_available():
        return None

    try:
        from composio_openai import ComposioToolSet, Action  # type: ignore
        from openai import OpenAI

        toolset = ComposioToolSet(api_key=config.COMPOSIO_API_KEY)
        client  = OpenAI(api_key=config.OPENAI_API_KEY)

        # Get available search and fetch tools
        try:
            tools = toolset.get_tools(actions=[
                Action.TAVILY_TAVILY_SEARCH,
            ])
        except Exception:
            # Not all Composio accounts have all tools — graceful fallback
            logger.warning("Could not load Composio Tavily tools — using standard pipeline")
            return None

        if not tools:
            return None

        system_prompt = """You are an evidence-first API research analyst.

Your job: Research the given application and determine its API surface, auth methods, credential access model, MCP availability, and toolkit buildability.

RULES:
1. Use your search tool to find official developer documentation.
2. ONLY cite URLs you actually searched for and found.
3. Never invent facts. Mark unknown when evidence is missing.
4. Search specifically for: "{app} developer API documentation", "{app} authentication OAuth", "{app} MCP model context protocol"

Return a JSON object with these exact fields:
{
  "description": "one sentence",
  "auth_methods": ["oauth2", "api_key"],
  "credential_access": "self_serve_free|self_serve_trial|paid_required|admin_required|partnership_required|contact_sales|unknown",
  "api_types": ["REST"],
  "api_breadth": "none|narrow|moderate|broad|very_broad|unknown",
  "major_api_domains": [],
  "mcp_status": "official|community|third_party|none_found|unknown",
  "mcp_url": null,
  "buildability": "buildable|buildable_with_caveats|not_currently_buildable|unknown",
  "main_blocker": null,
  "evidence": [{"claim":"...","source_url":"...","source_title":"...","source_type":"official_api_docs","evidence_snippet":"...","confidence":0.9}],
  "research_notes": ""
}"""

        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user",   "content": f"Research this application for AI agent toolkit readiness:\n\nApp: {app_name}\nCategory: {category}\n\nSearch for its official developer documentation and return the JSON result."},
        ]

        # Agentic loop — allow multiple tool calls
        MAX_ITERATIONS = 8
        for iteration in range(MAX_ITERATIONS):
            response = client.chat.completions.create(
                model=config.RESEARCH_MODEL,
                messages=messages,
                tools=tools,
                tool_choice="auto",
                temperature=0.1,
            )

            msg = response.choices[0].message

            # If the model wants to call tools, execute them
            if msg.tool_calls:
                messages.append({"role": "assistant", "content": msg.content or "", "tool_calls": [
                    {"id": tc.id, "type": "function", "function": {"name": tc.function.name, "arguments": tc.function.arguments}}
                    for tc in msg.tool_calls
                ]})

                for tool_call in msg.tool_calls:
                    try:
                        result = toolset.execute_tool_call(tool_call, entity_id="default")
                        result_str = json.dumps(result) if not isinstance(result, str) else result
                    except Exception as e:
                        result_str = f"Tool execution failed: {e}"

                    messages.append({
                        "role": "tool",
                        "content": result_str[:4000],  # truncate long results
                        "tool_id": tool_call.id,
                    })
            else:
                # Model returned a final response
                content = msg.content or ""
                # Try to parse JSON from the response
                try:
                    # Find JSON in the response
                    start = content.find('{')
                    end   = content.rfind('}') + 1
                    if start >= 0 and end > start:
                        return json.loads(content[start:end])
                except json.JSONDecodeError:
                    pass
                break

        return None

    except Exception as exc:
        logger.warning("Composio research agent failed for %s: %s", app_name, exc)
        return None


# ---------------------------------------------------------------------------
# Status check
# ---------------------------------------------------------------------------

def check_composio_connection() -> dict:
    """Check Composio connectivity and available tools."""
    result = {"available": False, "tools": [], "error": None}

    if not is_composio_available():
        result["error"] = "COMPOSIO_API_KEY not set or composio-openai not installed"
        return result

    try:
        from composio_openai import ComposioToolSet  # type: ignore
        toolset = ComposioToolSet(api_key=config.COMPOSIO_API_KEY)
        # Just check that the toolset initialises
        result["available"] = True
        result["tools"] = ["composio_openai available"]
    except Exception as exc:
        result["error"] = str(exc)

    return result
