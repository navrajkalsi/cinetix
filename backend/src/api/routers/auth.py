from fastapi import APIRouter, Response

from api.dependencies import SessionDep
from api.models.auth import AuthCode, Email, EmailExists, RequestOTP
from api.models.users import UserCreate, UserRead
from api.operations.auth import (
    COOKIE_KEY,
    CurrentSession,
    create_session,
    exchange_google,
    get_otp,
    send_otp,
)
from api.operations.users import CurrentUser, create_user, user_email

router = APIRouter(
    prefix="/auth",
    tags=["auth"],
)


@router.post("/email/exists")
def email_exists(model: Email, session: SessionDep) -> EmailExists:
    """Checks if the email is already linked to a user."""

    user = user_email(model, session)
    if user is None:
        return EmailExists(email=model.email, exists=False)
    return EmailExists(email=model.email, exists=(user.first_name, user.last_name))


@router.post("/email/request")
def request_otp(model: RequestOTP):
    """Sends a new random OTP on user's email."""

    send_otp(model, get_otp())


@router.post("/google", responses={400: {"description": "Invalid Authorization Code"}})
def auth_google(model: AuthCode, response: Response, session: SessionDep) -> UserRead:
    """Communicates with Google, creates or retrieves the user database and creates a session for the said user.

    Returns the logged in user information.
    """

    id_token = exchange_google(model.code)

    # create the user with just google sub
    # the returned user may have both email and sub if being retrieved from the db
    user = create_user(
        UserCreate(
            first_name=id_token.given_name,
            last_name=id_token.family_name,
            email=None,
            profile_picture=id_token.picture,
            google_sub=id_token.sub,
        ),
        session,
    )

    create_session(user, response, session)

    return UserRead(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        profile_picture=user.profile_picture,
    )


@router.post("/logout")
def logout(
    response: Response,
    auth_session: CurrentSession,
    session: SessionDep,
):
    """Removes session record and deletes session cookie."""

    session.delete(auth_session)
    session.commit()
    response.delete_cookie(COOKIE_KEY, path="/")


@router.get("/me")
def active_user(user: CurrentUser) -> UserRead:
    return UserRead(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        profile_picture=user.profile_picture,
    )
