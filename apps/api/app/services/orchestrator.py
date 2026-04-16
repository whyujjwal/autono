"""ChatOrchestrator — central coordinator for the chat pipeline.

Phase 1: Minimal version with LLM routing + session messages.
Intent, RAG, and long-term memory will be wired in later phases.
"""

from __future__ import annotations

import json
import time
import uuid
from collections.abc import AsyncIterator
from dataclasses import dataclass

from sqlalchemy.orm import Session

from app.core.logging import get_logger
from app.models.conversation import Conversation, Message
from app.services.llm.base import LLMResponse
from app.services.llm_router import LLMRouter

logger = get_logger(__name__)

SYSTEM_PROMPT = """You are AutonoCX, an AI-powered customer experience assistant. \
You are helpful, professional, and empathetic. You aim to resolve customer \
inquiries efficiently while maintaining a warm, human tone.

Guidelines:
- Be concise but thorough
- Ask clarifying questions when the request is ambiguous
- If you cannot help, explain why and suggest next steps
- Never make up information — say "I don't know" when appropriate
"""


@dataclass
class AssistantResponse:
    message_id: uuid.UUID
    content: str
    provider: str
    model: str
    latency_ms: int
    token_count: int


class ChatOrchestrator:
    """Coordinates the chat pipeline: context → LLM → persist."""

    def __init__(self, llm_router: LLMRouter, db: Session):
        self.llm = llm_router
        self.db = db

    def _load_session_messages(
        self, conversation_id: uuid.UUID, window: int = 20
    ) -> list[dict[str, str]]:
        """Load recent messages from the conversation for session context."""
        messages = (
            self.db.query(Message)
            .filter(Message.conversation_id == conversation_id)
            .order_by(Message.created_at.desc())
            .limit(window)
            .all()
        )
        # Reverse to chronological order
        messages.reverse()
        return [{"role": m.role, "content": m.content} for m in messages]

    def _save_message(
        self,
        conversation_id: uuid.UUID,
        role: str,
        content: str,
        **kwargs,
    ) -> Message:
        """Persist a message to PostgreSQL."""
        msg = Message(
            conversation_id=conversation_id,
            role=role,
            content=content,
            **kwargs,
        )
        self.db.add(msg)
        self.db.commit()
        self.db.refresh(msg)
        return msg

    def _build_prompt(
        self,
        session_messages: list[dict[str, str]],
        user_message: str,
    ) -> list[dict[str, str]]:
        """Assemble the full prompt with system message + history + user message."""
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        messages.extend(session_messages)
        messages.append({"role": "user", "content": user_message})
        return messages

    async def handle_message(
        self,
        conversation_id: uuid.UUID,
        user_message: str,
    ) -> AssistantResponse:
        """Full pipeline: load context → LLM complete → persist."""
        start = time.monotonic()

        # 1. Save user message
        self._save_message(conversation_id, "user", user_message)

        # 2. Load session context
        session_messages = self._load_session_messages(conversation_id)

        # 3. Build prompt (session only for Phase 1)
        prompt = self._build_prompt(session_messages[:-1], user_message)

        # 4. LLM completion
        response: LLMResponse = await self.llm.complete(
            prompt,
            purpose="chat",
            quality_tier="standard",
        )

        total_latency = int((time.monotonic() - start) * 1000)

        # 5. Save assistant message
        assistant_msg = self._save_message(
            conversation_id,
            "assistant",
            response.content,
            llm_provider=response.provider,
            llm_model=response.model,
            token_count=response.total_tokens,
            latency_ms=total_latency,
        )

        logger.info(
            "chat completed",
            conversation_id=str(conversation_id),
            provider=response.provider,
            model=response.model,
            tokens=response.total_tokens,
            latency_ms=total_latency,
        )

        return AssistantResponse(
            message_id=assistant_msg.id,
            content=response.content,
            provider=response.provider,
            model=response.model,
            latency_ms=total_latency,
            token_count=response.total_tokens,
        )

    async def handle_message_stream(
        self,
        conversation_id: uuid.UUID,
        user_message: str,
    ) -> AsyncIterator[str]:
        """Streaming pipeline: yields SSE-formatted JSON chunks."""
        start = time.monotonic()

        # 1. Save user message
        self._save_message(conversation_id, "user", user_message)

        # 2. Load session context
        session_messages = self._load_session_messages(conversation_id)

        # 3. Build prompt
        prompt = self._build_prompt(session_messages[:-1], user_message)

        # 4. Stream from LLM
        provider_name, model_name, chunk_iter = await self.llm.stream(
            prompt,
            purpose="chat",
            quality_tier="standard",
        )

        full_content = []
        total_tokens = 0

        async for chunk in chunk_iter:
            full_content.append(chunk.delta)
            event = json.dumps({
                "delta": chunk.delta,
                "done": False,
            })
            yield f"data: {event}\n\n"

            if chunk.usage:
                total_tokens = chunk.usage.get("total_tokens", 0)

        # Assemble full response
        content = "".join(full_content)
        total_latency = int((time.monotonic() - start) * 1000)

        # 5. Save assistant message
        assistant_msg = self._save_message(
            conversation_id,
            "assistant",
            content,
            llm_provider=provider_name,
            llm_model=model_name,
            token_count=total_tokens,
            latency_ms=total_latency,
        )

        # Final SSE event with metadata
        final_event = json.dumps({
            "delta": "",
            "done": True,
            "message_id": str(assistant_msg.id),
            "provider": provider_name,
            "model": model_name,
            "latency_ms": total_latency,
        })
        yield f"data: {final_event}\n\n"

        logger.info(
            "chat stream completed",
            conversation_id=str(conversation_id),
            provider=provider_name,
            model=model_name,
            latency_ms=total_latency,
        )
