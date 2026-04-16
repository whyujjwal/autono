"""Custom exception classes for AutonoCX."""


class AutonoCXError(Exception):
    """Base exception for all AutonoCX errors."""


class LLMProviderError(AutonoCXError):
    """Raised when an LLM provider fails."""

    def __init__(self, provider: str, model: str, message: str):
        self.provider = provider
        self.model = model
        super().__init__(f"[{provider}/{model}] {message}")


class LLMAllProvidersFailedError(AutonoCXError):
    """Raised when all LLM providers in the fallback chain fail."""

    def __init__(self, errors: list[LLMProviderError]):
        self.errors = errors
        providers = ", ".join(f"{e.provider}/{e.model}" for e in errors)
        super().__init__(f"All LLM providers failed: {providers}")


class ConversationNotFoundError(AutonoCXError):
    """Raised when a conversation is not found."""

    def __init__(self, conversation_id: str):
        super().__init__(f"Conversation not found: {conversation_id}")


class DocumentIngestionError(AutonoCXError):
    """Raised when document ingestion fails."""

    def __init__(self, document_id: str, message: str):
        self.document_id = document_id
        super().__init__(f"Ingestion failed for {document_id}: {message}")


class RAGRetrievalError(AutonoCXError):
    """Raised when RAG retrieval fails."""
