"""Knowledge base schemas."""

import uuid
from datetime import datetime

from pydantic import BaseModel, Field


class KBUploadResponse(BaseModel):
    document_id: uuid.UUID
    title: str
    status: str
    chunk_count: int


class KBTextIngestRequest(BaseModel):
    title: str = Field(..., min_length=1, max_length=500)
    content: str = Field(..., min_length=1)
    metadata: dict | None = None


class KBDocumentSummary(BaseModel):
    id: uuid.UUID
    title: str
    source_type: str
    chunk_count: int
    status: str
    created_at: datetime
    updated_at: datetime


class KBDocumentListResponse(BaseModel):
    documents: list[KBDocumentSummary]
    total: int
