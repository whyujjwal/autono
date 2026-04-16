"""Ollama (local) LLM provider via litellm."""

import time
from collections.abc import AsyncIterator

import litellm

from app.core.logging import get_logger
from app.services.llm.base import BaseLLMProvider, LLMResponse, LLMStreamChunk

logger = get_logger(__name__)


class OllamaProvider(BaseLLMProvider):
    provider_name = "ollama"

    def __init__(self, base_url: str = "http://localhost:11434"):
        self.base_url = base_url

    async def complete(
        self,
        messages: list[dict[str, str]],
        model: str,
        temperature: float = 0.7,
        max_tokens: int = 1024,
    ) -> LLMResponse:
        start = time.monotonic()
        response = await litellm.acompletion(
            model=f"ollama/{model}",
            messages=messages,
            temperature=temperature,
            max_tokens=max_tokens,
            api_base=self.base_url,
        )
        latency_ms = int((time.monotonic() - start) * 1000)

        usage = response.usage
        return LLMResponse(
            content=response.choices[0].message.content or "",
            provider=self.provider_name,
            model=model,
            prompt_tokens=usage.prompt_tokens if usage else 0,
            completion_tokens=usage.completion_tokens if usage else 0,
            total_tokens=usage.total_tokens if usage else 0,
            latency_ms=latency_ms,
        )

    async def stream(
        self,
        messages: list[dict[str, str]],
        model: str,
        temperature: float = 0.7,
        max_tokens: int = 1024,
    ) -> AsyncIterator[LLMStreamChunk]:
        response = await litellm.acompletion(
            model=f"ollama/{model}",
            messages=messages,
            temperature=temperature,
            max_tokens=max_tokens,
            api_base=self.base_url,
            stream=True,
        )
        async for chunk in response:
            delta = chunk.choices[0].delta
            content = delta.content or ""
            finish = chunk.choices[0].finish_reason
            yield LLMStreamChunk(
                delta=content,
                finish_reason=finish,
            )
