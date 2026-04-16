"""Chat request/response schemas."""

import uuid
from datetime import datetime

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=10000)
    user_id: uuid.UUID | None = None
    stream: bool = False


class ChatResponse(BaseModel):
    message_id: uuid.UUID
    conversation_id: uuid.UUID
    content: str
    intent: "IntentResultSchema | None" = None
    provider: str | None = None
    model: str | None = None
    latency_ms: int | None = None


class MessageSchema(BaseModel):
    id: uuid.UUID
    conversation_id: uuid.UUID
    role: str
    content: str
    intent_json: dict | None = None
    sentiment: str | None = None
    urgency: str | None = None
    llm_provider: str | None = None
    llm_model: str | None = None
    token_count: int | None = None
    latency_ms: int | None = None
    created_at: datetime


class ConversationHistory(BaseModel):
    conversation_id: uuid.UUID
    messages: list[MessageSchema]
    total: int
    offset: int
    limit: int


class StreamEvent(BaseModel):
    delta: str = ""
    done: bool = False
    message_id: uuid.UUID | None = None
    intent: "IntentResultSchema | None" = None
    provider: str | None = None
    model: str | None = None


# Avoid circular import — use forward ref
from app.schemas.intent import IntentResultSchema  # noqa: E402

ChatResponse.model_rebuild()
StreamEvent.model_rebuild()
