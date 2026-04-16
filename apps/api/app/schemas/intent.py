"""Intent classification schemas."""

from pydantic import BaseModel, Field


class IntentResultSchema(BaseModel):
    primary_intent: str
    secondary_intents: list[str] = Field(default_factory=list)
    confidence: float = Field(ge=0.0, le=1.0)
    sentiment: str = Field(
        default="neutral",
        pattern="^(positive|negative|neutral|frustrated)$",
    )
    urgency: str = Field(
        default="medium",
        pattern="^(critical|high|medium|low)$",
    )
    entities: dict[str, str] = Field(default_factory=dict)
