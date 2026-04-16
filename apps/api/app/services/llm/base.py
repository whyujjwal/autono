"""Base LLM provider abstract class and shared data types."""

from abc import ABC, abstractmethod
from collections.abc import AsyncIterator
from dataclasses import dataclass, field


@dataclass
class LLMResponse:
    content: str
    provider: str
    model: str
    prompt_tokens: int = 0
    completion_tokens: int = 0
    total_tokens: int = 0
    latency_ms: int = 0
    cost_usd: float | None = None


@dataclass
class LLMStreamChunk:
    delta: str
    finish_reason: str | None = None
    usage: dict | None = None


@dataclass
class ModelCostConfig:
    provider: str
    model: str
    cost_per_1k_input: float = 0.0
    cost_per_1k_output: float = 0.0
    quality_score: int = 50
    max_tokens: int = 4096
    supports_streaming: bool = True
    tags: list[str] = field(default_factory=list)


# Default model cost/quality configs
DEFAULT_MODEL_CONFIGS: list[ModelCostConfig] = [
    # OpenAI
    ModelCostConfig(
        provider="openai", model="gpt-4o-mini",
        cost_per_1k_input=0.00015, cost_per_1k_output=0.0006,
        quality_score=75, max_tokens=16384, tags=["economy", "standard"],
    ),
    ModelCostConfig(
        provider="openai", model="gpt-4o",
        cost_per_1k_input=0.0025, cost_per_1k_output=0.01,
        quality_score=95, max_tokens=16384, tags=["standard", "high"],
    ),
    # Anthropic
    ModelCostConfig(
        provider="anthropic", model="claude-3-5-haiku-20241022",
        cost_per_1k_input=0.0008, cost_per_1k_output=0.004,
        quality_score=70, max_tokens=8192, tags=["economy", "standard"],
    ),
    ModelCostConfig(
        provider="anthropic", model="claude-sonnet-4-20250514",
        cost_per_1k_input=0.003, cost_per_1k_output=0.015,
        quality_score=93, max_tokens=8192, tags=["standard", "high"],
    ),
    # Together AI
    ModelCostConfig(
        provider="together_ai", model="meta-llama/Llama-3.1-8B-Instruct-Turbo",
        cost_per_1k_input=0.00018, cost_per_1k_output=0.00018,
        quality_score=55, max_tokens=4096, tags=["economy"],
    ),
    ModelCostConfig(
        provider="together_ai", model="meta-llama/Llama-3.1-70B-Instruct-Turbo",
        cost_per_1k_input=0.00088, cost_per_1k_output=0.00088,
        quality_score=80, max_tokens=4096, tags=["standard"],
    ),
    # Ollama (local — zero cost)
    ModelCostConfig(
        provider="ollama", model="llama3.1:8b",
        cost_per_1k_input=0.0, cost_per_1k_output=0.0,
        quality_score=50, max_tokens=4096, tags=["economy"],
    ),
]

# Quality tier minimum scores
QUALITY_TIER_THRESHOLDS: dict[str, int] = {
    "economy": 0,
    "standard": 60,
    "high": 85,
}


class BaseLLMProvider(ABC):
    """Abstract base class for LLM providers."""

    provider_name: str

    @abstractmethod
    async def complete(
        self,
        messages: list[dict[str, str]],
        model: str,
        temperature: float = 0.7,
        max_tokens: int = 1024,
    ) -> LLMResponse:
        ...

    @abstractmethod
    async def stream(
        self,
        messages: list[dict[str, str]],
        model: str,
        temperature: float = 0.7,
        max_tokens: int = 1024,
    ) -> AsyncIterator[LLMStreamChunk]:
        ...
