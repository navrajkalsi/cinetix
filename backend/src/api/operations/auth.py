import hashlib
import secrets
from datetime import UTC, datetime, timedelta
from math import floor
from random import random
from typing import Annotated

import requests
import resend
from fastapi import Cookie, Depends, HTTPException, Response
from google.auth.transport.requests import Request
from google.oauth2 import id_token
from resend.exceptions import ResendError

from api.dependencies import SessionDep
from api.models.auth import AuthSession, GoogleIDToken, GoogleTokens, RequestOTP
from api.models.users import User
from config import config

COOKIE_KEY = "session"
SESSION_TTL = timedelta(days=30)
DIGITS = "0123456789"
resend.api_key = config.resend_api_key


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def get_otp() -> int:
    """Generates a random 6 digit OTP."""

    otp = ""
    for _ in range(6):
        otp += DIGITS[floor(random() * 10)]
    return int(otp)


def send_otp(model: RequestOTP, otp: int):
    params: resend.Emails.SendParams = {
        "from": "Cinetix <hello@cinetix.app>",
        "to": model.email,
        "template": {
            "id": "cinetix",
            "variables": {"first_name": model.first_name, "otp": otp},
        },
    }

    try:
        email = resend.Emails.send(params)
        print(email)
    except ResendError as error:
        print(error)
        raise HTTPException(500, "Failed to send email")


def create_session(user: User, response: Response, session: SessionDep):
    """Creates a new session for the supplied user using a random token and sets the session cookie."""

    assert user.id is not None
    token = secrets.token_urlsafe(32)  # random str 32 bytes
    auth_session = AuthSession(
        token_hash=hash_token(token),
        user_id=user.id,
        expires_at=datetime.now(tz=UTC) + SESSION_TTL,
    )
    session.add(auth_session)
    session.commit()
    # cookie docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies#privacy_and_tracking
    response.set_cookie(
        key=COOKIE_KEY,
        value=token,
        max_age=int(SESSION_TTL.total_seconds()),
        httponly=True,  # do not send cookie using JS
        secure=True,  # only send using https, except for localhost
        samesite="lax",  # default
        path="/",  # send cookie for all paths back to this server
    )


def read_session(
    session: SessionDep, token: Annotated[str | None, Cookie(alias=COOKIE_KEY)] = None
) -> AuthSession:
    """Reads the session cookie and returns the logged in session."""

    if token is None:
        raise HTTPException(401, "Not authenticated")

    auth_session = session.get(AuthSession, hash_token(token))
    if auth_session is None:
        raise HTTPException(401, "Not authenticated")

    if auth_session.expires_at.replace(tzinfo=UTC) < datetime.now(tz=UTC):  # add utc tz
        session.delete(auth_session)
        session.commit()
        raise HTTPException(401, "Not authenticated")

    return auth_session


# source: https://developers.google.com/identity/protocols/oauth2/web-server#exchange-authorization-code
def exchange_google(code: str) -> GoogleIDToken:
    """Exchanges the authorization code for refresh, access, and ID tokens from Google and returns the decoded ID token."""

    response = requests.post(
        url="https://oauth2.googleapis.com/token",
        data={
            "client_id": config.google_client_id,
            "client_secret": config.google_client_secret,
            "code": code,
            "grant_type": "authorization_code",  # required by standard
            "redirect_uri": "postmessage",  # popup mode in client, therefore no redirect_uri
        },
        headers={
            "Accept": "application/json",
        },
        timeout=10,
    )

    if response.status_code != 200:  # code is wrong
        raise HTTPException(400)

    tokens = GoogleTokens.model_validate(response.json())

    # verify id token with google
    try:
        return GoogleIDToken.model_validate(
            id_token.verify_oauth2_token(  # pyright: ignore[reportUnknownMemberType]
                id_token=tokens.id_token,
                request=Request(),
                audience=config.google_client_id,
                clock_skew_in_seconds=5,
            )
        )
    except:
        raise RuntimeError("Invalid ID token")


CurrentSession = Annotated[AuthSession, Depends(read_session)]
