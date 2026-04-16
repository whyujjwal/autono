from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # App
    APP_NAME: str = "AutonoCX API"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = False

    # Database
    DATABASE_URL: str = "sqlite:///./dev.db"

    # AI Memory (ChromaDB)
    MEMORY_DB_PATH: str = ".data/chromadb"

    # LLM Providers
    OPENAI_API_KEY: str | None = None
    ANTHROPIC_API_KEY: str | None = None
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    TOGETHER_API_KEY: str | None = None

    # LLM Defaults
    DEFAULT_LLM_PROVIDER: str = "openai"
    DEFAULT_LLM_MODEL: str = "gpt-4o-mini"
    DEFAULT_LLM_TEMPERATURE: float = 0.7
    DEFAULT_LLM_MAX_TOKENS: int = 1024
    LLM_FALLBACK_CHAIN: str = "openai:gpt-4o-mini,anthropic:claude-3-5-haiku-20241022"

    # RAG Settings
    RAG_CHUNK_SIZE: int = 512
    RAG_CHUNK_OVERLAP: int = 64
    RAG_TOP_K: int = 5
    RAG_RELEVANCE_THRESHOLD: float = 0.6

    # Chat Settings
    CHAT_SESSION_WINDOW: int = 20
    CHAT_MAX_RESPONSE_TOKENS: int = 2048

    # CRM Integration (deferred)
    CRM_PROVIDER: str | None = None
    CRM_API_KEY: str | None = None
    CRM_BASE_URL: str | None = None

    # Logging
    LOG_LEVEL: str = "INFO"
    LOG_JSON: bool = False  # Set True in production for structured JSON logs


settings = Settings()
