from fastapi import APIRouter, Response

from api.dependencies import SessionDep
from api.models.auth import AuthCode
from api.models.users import UserRead
from api.operations.auth import (
    COOKIE_KEY,
    CurrentSession,
    create_session,
    google_login,
)
from api.operations.users import CurrentUser

router = APIRouter(
    prefix="/auth",
    tags=["auth"],
)


@router.post("/google")
def auth_google(model: AuthCode, response: Response, session: SessionDep) -> UserRead:
    """Communicates with Google, creates or retrieves the user database and creates a session for the said user.

    Returns the logged in user information.
    """

    # newly created or existing user
    branch, user, *_email = google_login(model.code, session)

    match branch:
        case "found_sub" | "create_new":
            create_session(user, response, session)
            print(branch)

        case "found_email":  # implement later
            assert False

    return UserRead(
        first_name=user.first_name, last_name=user.last_name, email=user.email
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
    response.delete_cookie(COOKIE_KEY)


@router.get("/me")
def active_user(user: CurrentUser) -> UserRead:
    return UserRead(
        first_name=user.first_name, last_name=user.last_name, email=user.email
    )
