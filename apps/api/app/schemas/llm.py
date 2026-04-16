"""LLM provider and usage schemas."""

from pydantic import BaseModel, Field


class ModelConfig(BaseModel):
    provider: str
    model: str
    cost_per_1k_input: float = 0.0
    cost_per_1k_output: float = 0.0
    quality_score: int = Field(default=50, ge=0, le=100)
    max_tokens: int = 4096
    supports_streaming: bool = True


class LLMUsageSchema(BaseModel):
    provider: str
    model: str
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    cost_usd: float | None = None
    latency_ms: int
    purpose: str
    success: bool = True
