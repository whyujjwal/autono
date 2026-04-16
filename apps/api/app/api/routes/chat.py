"""Chat API routes — conversation management and messaging."""

from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sse_starlette.sse import EventSourceResponse

from app.core.database import get_db
from app.core.dependencies import get_orchestrator
from app.core.exceptions import ConversationNotFoundError, LLMAllProvidersFailedError
from app.core.logging import get_logger
from app.models.conversation import Conversation, Message
from app.models.user import User
from app.schemas.chat import ChatRequest, ChatResponse, ConversationHistory, MessageSchema
from app.schemas.conversation import ConversationCreate, ConversationResponse
from app.services.orchestrator import ChatOrchestrator

logger = get_logger(__name__)

router = APIRouter(prefix="/chat")


def _get_or_create_user(db: Session, user_id: uuid.UUID | None) -> User:
    """Get existing user or create an anonymous one."""
    if user_id:
        user = db.query(User).filter(User.id == user_id).first()
        if user:
            return user

    # Create anonymous user
    user = User(display_name="Anonymous")
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def _get_conversation(db: Session, conversation_id: uuid.UUID) -> Conversation:
    """Get conversation or raise 404."""
    conv = db.query(Conversation).filter(Conversation.id == conversation_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail=f"Conversation {conversation_id} not found")
    return conv


@router.post("/conversations", response_model=ConversationResponse)
async def create_conversation(
    req: ConversationCreate,
    db: Session = Depends(get_db),
):
    """Create a new conversation."""
    user = _get_or_create_user(db, req.user_id)

    conv = Conversation(
        user_id=user.id,
        title=req.title,
        channel=req.channel,
    )
    db.add(conv)
    db.commit()
    db.refresh(conv)

    logger.info("conversation created", conversation_id=str(conv.id), user_id=str(user.id))

    return ConversationResponse(
        id=conv.id,
        user_id=conv.user_id,
        title=conv.title,
        status=conv.status,
        channel=conv.channel,
        created_at=conv.created_at,
        updated_at=conv.updated_at,
        message_count=0,
    )


@router.post(
    "/conversations/{conversation_id}/messages",
    response_model=ChatResponse,
)
async def send_message(
    conversation_id: uuid.UUID,
    req: ChatRequest,
    db: Session = Depends(get_db),
    orchestrator: ChatOrchestrator = Depends(get_orchestrator),
):
    """Send a message and receive a complete (non-streaming) response."""
    _get_conversation(db, conversation_id)

    try:
        result = await orchestrator.handle_message(conversation_id, req.message)
    except LLMAllProvidersFailedError as e:
        logger.error("all llm providers failed", error=str(e))
        raise HTTPException(status_code=502, detail="All LLM providers failed") from e

    return ChatResponse(
        message_id=result.message_id,
        conversation_id=conversation_id,
        content=result.content,
        provider=result.provider,
        model=result.model,
        latency_ms=result.latency_ms,
    )


@router.get("/conversations/{conversation_id}/messages/stream")
async def stream_message(
    conversation_id: uuid.UUID,
    message: str = Query(..., min_length=1, max_length=10000),
    db: Session = Depends(get_db),
    orchestrator: ChatOrchestrator = Depends(get_orchestrator),
):
    """Stream a response via Server-Sent Events (SSE)."""
    _get_conversation(db, conversation_id)

    return EventSourceResponse(
        orchestrator.handle_message_stream(conversation_id, message)
    )


@router.get(
    "/conversations/{conversation_id}/history",
    response_model=ConversationHistory,
)
async def get_history(
    conversation_id: uuid.UUID,
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
):
    """Get conversation message history with pagination."""
    _get_conversation(db, conversation_id)

    total = (
        db.query(Message)
        .filter(Message.conversation_id == conversation_id)
        .count()
    )

    messages = (
        db.query(Message)
        .filter(Message.conversation_id == conversation_id)
        .order_by(Message.created_at.asc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    return ConversationHistory(
        conversation_id=conversation_id,
        messages=[
            MessageSchema(
                id=m.id,
                conversation_id=m.conversation_id,
                role=m.role,
                content=m.content,
                intent_json=m.intent_json,
                sentiment=m.sentiment,
                urgency=m.urgency,
                llm_provider=m.llm_provider,
                llm_model=m.llm_model,
                token_count=m.token_count,
                latency_ms=m.latency_ms,
                created_at=m.created_at,
            )
            for m in messages
        ],
        total=total,
        offset=offset,
        limit=limit,
    )
