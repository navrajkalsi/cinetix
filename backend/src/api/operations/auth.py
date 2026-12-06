import hashlib
import secrets
from datetime import UTC, datetime, timedelta
from typing import Annotated, Literal

import requests
from fastapi import Cookie, Depends, HTTPException, Response
from google.auth.transport.requests import Request
from google.oauth2 import id_token
from sqlmodel import select

from api.dependencies import SessionDep
from api.models.auth import AuthSession, GoogleIDToken, GoogleTokens
from api.models.users import User
from config import config

COOKIE_KEY = "session"
SESSION_TTL = timedelta(days=30)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def create_session(user: User, response: Response, session: SessionDep):
    """Creates a new session for the supplied user using a random token and sets the session cookie."""

    assert user.id is not None
    token = secrets.token_urlsafe(32)  # random str 32 bytes
    auth_session = AuthSession(
        token_hash=hash_token(token),
        user_id=user.id,
        expires_at=datetime.now(UTC) + SESSION_TTL,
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
    if auth_session is None or auth_session.expires_at < datetime.now(tz=UTC):
        raise HTTPException(401, "Not authenticated")

    return auth_session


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
        data={
            "client_id": config.google_client_id,
            "client_secret": config.google_client_secret,
            "code": code,
            "grant_type": "authorization_code",  # required by standard
            "redirect_uri": "",  # popup mode in client, therefore no redirect_uri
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

    # TODO check what happens when the code is invalid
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

    user = User(
        first_name=info.given_name, last_name=info.family_name, google_sub=info.sub
    )
    session.add(user)
    session.commit()
    session.refresh(user)

    return "create_new", user


CurrentSession = Annotated[AuthSession, Depends(read_session)]
