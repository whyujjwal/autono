"""LLM Router with cost-based model selection and fallback logic."""

from __future__ import annotations

import uuid
from collections.abc import AsyncIterator

from app.core.config import Settings
from app.core.exceptions import LLMAllProvidersFailedError, LLMProviderError
from app.core.logging import get_logger
from app.services.llm.anthropic_provider import AnthropicProvider
from app.services.llm.base import (
    BaseLLMProvider,
    DEFAULT_MODEL_CONFIGS,
    LLMResponse,
    LLMStreamChunk,
    ModelCostConfig,
    QUALITY_TIER_THRESHOLDS,
)
from app.services.llm.ollama_provider import OllamaProvider
from app.services.llm.openai_provider import OpenAIProvider
from app.services.llm.together_provider import TogetherProvider

logger = get_logger(__name__)


class LLMRouter:
    """Routes LLM requests with cost-based selection and fallback."""

    def __init__(self, settings: Settings):
        self.settings = settings
        self.providers: dict[str, BaseLLMProvider] = {}
        self.model_configs: list[ModelCostConfig] = list(DEFAULT_MODEL_CONFIGS)
        self._register_providers(settings)

    def _register_providers(self, settings: Settings) -> None:
        if settings.OPENAI_API_KEY:
            self.providers["openai"] = OpenAIProvider(settings.OPENAI_API_KEY)
            logger.info("llm provider registered", provider="openai")

        if settings.ANTHROPIC_API_KEY:
            self.providers["anthropic"] = AnthropicProvider(settings.ANTHROPIC_API_KEY)
            logger.info("llm provider registered", provider="anthropic")

        if settings.TOGETHER_API_KEY:
            self.providers["together_ai"] = TogetherProvider(settings.TOGETHER_API_KEY)
            logger.info("llm provider registered", provider="together_ai")

        # Ollama is always registered (local, no key needed)
        self.providers["ollama"] = OllamaProvider(settings.OLLAMA_BASE_URL)
        logger.info("llm provider registered", provider="ollama")

        if not self.providers:
            logger.warning("no llm providers registered — set API keys in .env")

    def _select_model(
        self, purpose: str, quality_tier: str
    ) -> list[tuple[str, str, ModelCostConfig]]:
        """Select models sorted by cost for the given quality tier.

        Returns list of (provider, model, config) tuples, cheapest first.
        Only includes providers that are currently registered.
        """
        min_quality = QUALITY_TIER_THRESHOLDS.get(quality_tier, 60)

        candidates = [
            cfg
            for cfg in self.model_configs
            if cfg.quality_score >= min_quality
            and cfg.provider in self.providers
            and quality_tier in cfg.tags
        ]

        if not candidates:
            # Fallback: any registered model meeting quality threshold
            candidates = [
                cfg
                for cfg in self.model_configs
                if cfg.quality_score >= min_quality
                and cfg.provider in self.providers
            ]

        # Sort by total cost (input + output) ascending
        candidates.sort(key=lambda c: c.cost_per_1k_input + c.cost_per_1k_output)

        return [(c.provider, c.model, c) for c in candidates]

    def _parse_fallback_chain(self) -> list[tuple[str, str]]:
        """Parse LLM_FALLBACK_CHAIN env var into (provider, model) pairs."""
        chain = []
        for entry in self.settings.LLM_FALLBACK_CHAIN.split(","):
            entry = entry.strip()
            if ":" in entry:
                provider, model = entry.split(":", 1)
                if provider in self.providers:
                    chain.append((provider, model))
        return chain

    def _calculate_cost(
        self, config: ModelCostConfig, prompt_tokens: int, completion_tokens: int
    ) -> float:
        return (
            (prompt_tokens / 1000) * config.cost_per_1k_input
            + (completion_tokens / 1000) * config.cost_per_1k_output
        )

    async def complete(
        self,
        messages: list[dict[str, str]],
        *,
        purpose: str = "chat",
        quality_tier: str = "standard",
        temperature: float = 0.7,
        max_tokens: int = 1024,
        conversation_id: uuid.UUID | None = None,
    ) -> LLMResponse:
        """Complete a chat with cost-based model selection and fallback."""
        candidates = self._select_model(purpose, quality_tier)

        if not candidates:
            # Last resort: use fallback chain
            fallback = self._parse_fallback_chain()
            if not fallback:
                raise LLMAllProvidersFailedError([])
            candidates = [
                (p, m, self._find_config(p, m)) for p, m in fallback
            ]

        errors: list[LLMProviderError] = []

        for provider_name, model_name, config in candidates:
            provider = self.providers.get(provider_name)
            if not provider:
                continue

            try:
                logger.info(
                    "llm request",
                    provider=provider_name,
                    model=model_name,
                    purpose=purpose,
                    quality_tier=quality_tier,
                )
                response = await provider.complete(
                    messages, model_name, temperature, max_tokens
                )

                # Calculate cost
                if config:
                    response.cost_usd = self._calculate_cost(
                        config, response.prompt_tokens, response.completion_tokens
                    )

                logger.info(
                    "llm response",
                    provider=provider_name,
                    model=model_name,
                    tokens=response.total_tokens,
                    latency_ms=response.latency_ms,
                    cost_usd=response.cost_usd,
                )
                return response

            except Exception as e:
                err = LLMProviderError(provider_name, model_name, str(e))
                errors.append(err)
                logger.warning(
                    "llm provider failed, trying fallback",
                    provider=provider_name,
                    model=model_name,
                    error=str(e),
                )
                continue

        raise LLMAllProvidersFailedError(errors)

    async def stream(
        self,
        messages: list[dict[str, str]],
        *,
        purpose: str = "chat",
        quality_tier: str = "standard",
        temperature: float = 0.7,
        max_tokens: int = 1024,
    ) -> tuple[str, str, AsyncIterator[LLMStreamChunk]]:
        """Stream a chat response. Returns (provider, model, chunk_iterator)."""
        candidates = self._select_model(purpose, quality_tier)

        if not candidates:
            fallback = self._parse_fallback_chain()
            candidates = [
                (p, m, self._find_config(p, m)) for p, m in fallback
            ]

        errors: list[LLMProviderError] = []

        for provider_name, model_name, _config in candidates:
            provider = self.providers.get(provider_name)
            if not provider:
                continue

            try:
                logger.info(
                    "llm stream request",
                    provider=provider_name,
                    model=model_name,
                    purpose=purpose,
                )
                chunk_iter = provider.stream(
                    messages, model_name, temperature, max_tokens
                )
                return provider_name, model_name, chunk_iter

            except Exception as e:
                err = LLMProviderError(provider_name, model_name, str(e))
                errors.append(err)
                logger.warning(
                    "llm stream provider failed",
                    provider=provider_name,
                    model=model_name,
                    error=str(e),
                )
                continue

        raise LLMAllProvidersFailedError(errors)

    def _find_config(
        self, provider: str, model: str
    ) -> ModelCostConfig | None:
        for cfg in self.model_configs:
            if cfg.provider == provider and cfg.model == model:
                return cfg
        return None
