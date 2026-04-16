"""Pydantic request/response schemas.

These are the source of truth for the OpenAPI spec and shared-types generation.
"""

from app.schemas.admin import (
    ConversationAnalyticsResponse,
    IntentAnalyticsResponse,
    SystemStatusResponse,
    UsageAnalyticsResponse,
)
from app.schemas.chat import (
    ChatRequest,
    ChatResponse,
    ConversationHistory,
    MessageSchema,
    StreamEvent,
)
from app.schemas.conversation import (
    ConversationCreate,
    ConversationListResponse,
    ConversationResponse,
)
from app.schemas.health import HealthResponse
from app.schemas.intent import IntentResultSchema
from app.schemas.knowledge import (
    KBDocumentListResponse,
    KBDocumentSummary,
    KBTextIngestRequest,
    KBUploadResponse,
)
from app.schemas.llm import LLMUsageSchema, ModelConfig
from app.schemas.memory import (
    MemoryAddRequest,
    MemoryAddResponse,
    MemorySearchRequest,
    MemorySearchResponse,
    MemorySearchResult,
)

__all__ = [
    "ChatRequest",
    "ChatResponse",
    "ConversationAnalyticsResponse",
    "ConversationCreate",
    "ConversationHistory",
    "ConversationListResponse",
    "ConversationResponse",
    "HealthResponse",
    "IntentAnalyticsResponse",
    "IntentResultSchema",
    "KBDocumentListResponse",
    "KBDocumentSummary",
    "KBTextIngestRequest",
    "KBUploadResponse",
    "LLMUsageSchema",
    "MemoryAddRequest",
    "MemoryAddResponse",
    "MemorySearchRequest",
    "MemorySearchResponse",
    "MemorySearchResult",
    "MessageSchema",
    "ModelConfig",
    "StreamEvent",
    "SystemStatusResponse",
    "UsageAnalyticsResponse",
]
