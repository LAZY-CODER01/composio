"""
LLM Provider Abstraction.

Supports:
  1. Ollama (local LLM, no API keys required, checks installed models dynamically)
  2. OpenAI (optional external provider)

All calls extract structured JSON matching the research and verification schemas.
"""

from __future__ import annotations

import abc
import json
import logging
import re
from typing import Any, Optional, Type
from pydantic import BaseModel
import requests

from src import config

logger = logging.getLogger(__name__)


def extract_json_object(text: str) -> dict[str, Any]:
    """
    Robustly extract a JSON object from text that may contain markdown fences or commentary.
    """
    text = text.strip()
    # Strip markdown fences if present
    if text.startswith("```json"):
        text = text[7:]
    elif text.startswith("```"):
        text = text[3:]
    if text.endswith("```"):
        text = text[:-3]
    text = text.strip()

    # Try direct parse
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # Find leftmost { and rightmost }
    start = text.find("{")
    end = text.rfind("}")
    if start != -1 and end != -1 and end > start:
        candidate = text[start : end + 1]
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            # Clean common trailing comma issues
            cleaned = re.sub(r",\s*([\]}])", r"\1", candidate)
            return json.loads(cleaned)

    raise ValueError(f"Could not parse valid JSON from text: {text[:200]}...")


class LLMProvider(abc.ABC):
    """Abstract Base Class for LLM Providers."""

    @abc.abstractmethod
    def get_provider_name(self) -> str:
        pass

    @abc.abstractmethod
    def get_model_name(self) -> str:
        pass

    @abc.abstractmethod
    def is_available(self) -> tuple[bool, str]:
        """Returns (is_available, error_message_or_info)."""
        pass

    @abc.abstractmethod
    def chat_json(
        self,
        messages: list[dict[str, str]],
        temperature: float = 0.1,
    ) -> dict[str, Any]:
        """
        Send messages and return a parsed JSON object.
        """
        pass


class OllamaProvider(LLMProvider):
    """
    Ollama local LLM provider.
    Connects to local Ollama instance (default: http://localhost:11434).
    Dynamically checks installed models.
    """

    def __init__(self, base_url: str | None = None, model: str | None = None):
        self.base_url = (base_url or config.OLLAMA_BASE_URL).rstrip("/")
        self.requested_model = model or config.OLLAMA_MODEL
        self._cached_model: Optional[str] = None

    def get_provider_name(self) -> str:
        return "ollama"

    def list_installed_models(self) -> list[str]:
        """Query Ollama API to get list of currently downloaded models."""
        try:
            resp = requests.get(f"{self.base_url}/api/tags", timeout=5)
            if resp.status_code == 200:
                data = resp.json()
                models = []
                for m in data.get("models", []):
                    name = m.get("name", "")
                    if name:
                        models.append(name)
                return models
            return []
        except Exception as exc:
            logger.warning("Could not contact Ollama at %s: %s", self.base_url, exc)
            return []

    def resolve_model(self) -> str:
        """
        Verify the requested model is installed.
        If not specified or not found, pick the best installed model.
        """
        if self._cached_model:
            return self._cached_model

        installed = self.list_installed_models()
        if not installed:
            raise ConnectionError(
                f"No models found in local Ollama instance at {self.base_url}. "
                "Please run `ollama pull llama3.2` or another model."
            )

        # Check exact or prefix match for requested model
        if self.requested_model:
            req = self.requested_model.lower()
            for m in installed:
                if m.lower() == req or m.lower().startswith(req + ":") or req in m.lower():
                    self._cached_model = m
                    return m
            logger.warning(
                "Requested model '%s' not found in installed Ollama models (%s). "
                "Defaulting to installed model '%s'.",
                self.requested_model,
                installed,
                installed[0],
            )

        # Pick the first installed model
        self._cached_model = installed[0]
        return self._cached_model

    def get_model_name(self) -> str:
        try:
            return self.resolve_model()
        except Exception:
            return self.requested_model or "ollama-unresolved"

    def is_available(self) -> tuple[bool, str]:
        try:
            installed = self.list_installed_models()
            if not installed:
                return (
                    False,
                    f"Ollama server is running at {self.base_url} but no models are installed. "
                    "Run `ollama pull llama3.2` to download a model.",
                )
            model = self.resolve_model()
            return True, f"Ollama is ready at {self.base_url} using model '{model}'."
        except Exception as exc:
            return (
                False,
                f"Cannot connect to Ollama at {self.base_url}: {exc}. "
                "Ensure Ollama is running (`ollama serve` or open Ollama app).",
            )

    def chat_json(
        self,
        messages: list[dict[str, str]],
        temperature: float = 0.1,
    ) -> dict[str, Any]:
        model = self.resolve_model()
        payload = {
            "model": model,
            "messages": messages,
            "stream": False,
            "format": "json",
            "options": {
                "temperature": temperature,
            },
        }

        resp = requests.post(
            f"{self.base_url}/api/chat",
            json=payload,
            timeout=180,  # Generous timeout for local LLM inference on CPU/Apple Silicon
        )

        if resp.status_code != 200:
            raise RuntimeError(
                f"Ollama API returned HTTP {resp.status_code}: {resp.text}"
            )

        data = resp.json()
        content = data.get("message", {}).get("content", "")
        if not content:
            raise ValueError(f"Ollama returned empty response: {data}")

        return extract_json_object(content)


class OpenAIProvider(LLMProvider):
    """Optional OpenAI provider."""

    def __init__(self, api_key: str | None = None, model: str | None = None):
        self.api_key = api_key or config.OPENAI_API_KEY
        self.model = model or config.RESEARCH_MODEL

    def get_provider_name(self) -> str:
        return "openai"

    def get_model_name(self) -> str:
        return self.model

    def is_available(self) -> tuple[bool, str]:
        if not self.api_key:
            return False, "OPENAI_API_KEY is not set."
        return True, f"OpenAI configured with model '{self.model}'."

    def chat_json(
        self,
        messages: list[dict[str, str]],
        temperature: float = 0.1,
    ) -> dict[str, Any]:
        from openai import OpenAI

        client = OpenAI(api_key=self.api_key)
        response = client.chat.completions.create(
            model=self.model,
            messages=messages,  # type: ignore
            temperature=temperature,
            response_format={"type": "json_object"},
        )
        content = response.choices[0].message.content or ""
        return extract_json_object(content)


def get_llm_provider(
    provider_name: str | None = None,
    model_name: str | None = None,
) -> LLMProvider:
    """
    Factory function to get the appropriate LLM provider.
    Priority:
      1. Explicit provider_name argument ('ollama' or 'openai')
      2. LLM_PROVIDER env var
      3. If Ollama is running and has models, default to Ollama (100% local/free)
      4. Fallback to OpenAI if OPENAI_API_KEY is set
      5. Default to Ollama
    """
    selected = (provider_name or config.LLM_PROVIDER).strip().lower()

    if selected == "openai":
        return OpenAIProvider(model=model_name)
    elif selected == "ollama":
        return OllamaProvider(model=model_name)

    # Auto-detection
    ollama = OllamaProvider(model=model_name)
    avail, _ = ollama.is_available()
    if avail:
        return ollama

    if config.OPENAI_API_KEY:
        return OpenAIProvider(model=model_name)

    return ollama
