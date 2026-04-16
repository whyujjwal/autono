"""FastAPI dependency injection factories."""

from __future__ import annotations

from functools import lru_cache

from fastapi import Depends
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.services.llm_router import LLMRouter
from app.services.orchestrator import ChatOrchestrator


@lru_cache
def get_llm_router() -> LLMRouter:
    """Singleton LLM router — registered providers based on configured API keys."""
    return LLMRouter(settings)


def get_orchestrator(
    db: Session = Depends(get_db),
    llm_router: LLMRouter = Depends(get_llm_router),
) -> ChatOrchestrator:
    """Per-request ChatOrchestrator with its own DB session."""
    return ChatOrchestrator(llm_router, db)
