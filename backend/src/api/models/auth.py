from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, EmailStr, Field
from sqlmodel import Field as SQLField
from sqlmodel import SQLModel


class Email(BaseModel):
    email: Annotated[EmailStr, Field(description="Email of the user.")]


class EmailExists(Email):
    exists: Literal[False] | tuple[str, str] = Field(
        description="User first and last names if the email is found."
    )


class RequestOTP(Email):
    first_name: str = Field(min_length=1)
    last_name: str = Field(min_length=1)


class VerifyOTP(RequestOTP):
    otp: str = Field(pattern=r"^\d{6}$", description="6 digit OTP.")


class AuthCode(BaseModel):
    code: str = Field(description="Authorization code generated on user consent.")


class GoogleTokens(BaseModel):
    access_token: str = Field(description="Token to authorize a Google API request.")
    expires_in: int = Field(
        description="The remaining lifetime of the access token in seconds."
    )
    refresh_token: str = Field(
        description="Token that can be used to obtain a new access token."
    )
    scope: str = Field(description="The scopes of access granted by the access token.")
    token_type: Literal["Bearer"] = Field(description="Type of token. Always Bearer.")
    id_token: str = Field(description="A JWT with user information.")


# Users may register for Google Accounts without using Gmail or Google Workspace. When email does not contain a @gmail.com suffix and hd is absent Google is not authoritative and password or other challenge methods are recommended to verify the user. email_verified can also be true as Google initially verified the user when the Google Account was created, however ownership of the third party email account may have since changed.
class GoogleIDToken(BaseModel):
    given_name: str = Field(description="User's first name.")
    family_name: str = Field(description="User's last name.")
    sub: str = Field(description="Unique ID of user's Google account.")
    email: str = Field(description="User's email.")
    email_verified: bool = Field(description="Has Google verified the email.")
    hd: str | None = Field(
        default=None, description="Host domain of the user's Google Workspace email."
    )
    picture: str | None = Field(
        default=None, description="URL to user's profile picture."
    )


class AuthSession(SQLModel, table=True):
    __tablename__ = "sessions"

    token_hash: str = SQLField(
        primary_key=True, description="Hashed random token generated at session start."
    )
    user_id: int = SQLField(foreign_key="users.id", index=True)
    expires_at: datetime = SQLField(description="Expiration time in UTC.")
