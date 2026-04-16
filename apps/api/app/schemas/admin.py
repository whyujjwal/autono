"""Admin dashboard schemas."""

from datetime import datetime

from pydantic import BaseModel


class UsageAnalyticsResponse(BaseModel):
    total_requests: int
    total_tokens: int
    total_cost_usd: float
    by_provider: dict[str, dict]
    by_purpose: dict[str, dict]
    period_start: datetime | None = None
    period_end: datetime | None = None


class ConversationAnalyticsResponse(BaseModel):
    total_conversations: int
    active_conversations: int
    resolved_conversations: int
    escalated_conversations: int
    avg_messages_per_conversation: float
    avg_response_latency_ms: float


class IntentAnalyticsResponse(BaseModel):
    total_classified: int
    by_intent: dict[str, int]
    by_sentiment: dict[str, int]
    by_urgency: dict[str, int]


class SystemStatusResponse(BaseModel):
    status: str
    database: str
    chromadb: str
    llm_providers: dict[str, str]
