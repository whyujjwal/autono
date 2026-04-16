"""Conversation CRUD schemas."""

import uuid
from datetime import datetime

from pydantic import BaseModel, Field


class ConversationCreate(BaseModel):
    user_id: uuid.UUID | None = None
    title: str | None = None
    channel: str = Field(default="web", pattern="^(web|api|widget)$")


class ConversationResponse(BaseModel):
    id: uuid.UUID
    user_id: uuid.UUID
    title: str | None = None
    status: str
    channel: str
    created_at: datetime
    updated_at: datetime
    message_count: int = 0


class ConversationListResponse(BaseModel):
    conversations: list[ConversationResponse]
    total: int
