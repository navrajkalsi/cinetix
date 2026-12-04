import secrets
from datetime import UTC, datetime, timedelta
from typing import Literal

import requests
from fastapi import Response
from google.auth.transport.requests import Request
from google.oauth2 import id_token
from sqlmodel import select

from api.dependencies import SessionDep
from api.models.auth import AuthSession, GoogleIDToken, GoogleTokens
from api.models.users import User
from config import config

SESSION_COOKIE = "cinetix_session"
SESSION_TTL = timedelta(days=30)


def create_session(user: User, response: Response, session: SessionDep):
    assert user.id is not None
    token = secrets.token_urlsafe(32)  # random str 32 bytes
    auth_session = AuthSession(
        token_hash=AuthSession.hash_token(token),
        user_id=user.id,
        expires_at=datetime.now(UTC) + SESSION_TTL,
    )
    session.add(auth_session)
    session.commit()
    # cookie docs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies#privacy_and_tracking
    response.set_cookie(
        key=SESSION_COOKIE,
        value=token,
        max_age=int(SESSION_TTL.total_seconds()),
        httponly=True,  # do not send cookie using JS
        secure=True,  # only send using https, except for localhost
        samesite="lax",  # default
        path="/",  # send cookie for all paths back to this server
    )


# source: https://developers.google.com/identity/protocols/oauth2/web-server#exchange-authorization-code
def google_login(
    code: str, session: SessionDep
) -> (
    tuple[Literal["found_sub"], User]
    | tuple[Literal["found_email"], User, str]
    | tuple[Literal["create_new"], User]
):
    """Exchanges the authorization code for refresh, access, and ID tokens from Google."""

    response = requests.post(
        url="https://oauth2.googleapis.com/token",
        params={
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

    response.raise_for_status()  # raises exception for any status code more than 400

    if response.status_code != 200:
        raise requests.HTTPError(
            f"failed to exchange code with Google, received status: {response.status_code}"
        )

    tokens = GoogleTokens.model_validate(response.json())

    # verify id token with google
    try:
        info = GoogleIDToken.model_validate(
            id_token.verify_oauth2_token(  # pyright: ignore[reportUnknownMemberType]
                id_token=tokens.id_token,
                request=Request(),
                audience=config.google_client_id,
                clock_skew_in_seconds=5,
            )
        )
    except ValueError as e:
        raise RuntimeError("Invalid ID token") from e

    # unique google id, google recommends only using this to identify a user
    user = session.execute(select(User).where(User.google_sub == info.sub)).first()
    if user:
        return "found_sub", user.tuple()[0]

    if info.email_verified:
        email = info.email.lower()
        existing = session.execute(select(User).where(User.email == email)).first()
        existing = None if existing is None else existing.tuple()[0]

        if existing is not None and existing.google_sub is None:
            # email verified, exists in db and does not have any sub
            return "found_email", existing, email

    user = User(name=info.name, google_sub=info.sub)
    session.add(user)
    session.commit()
    session.refresh(user)

    return "create_new", user
