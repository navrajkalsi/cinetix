from pydantic import BaseModel, Field


class AuthGoogleCreate(BaseModel):
    code: str = Field(description="Authorization code of a token response.")
