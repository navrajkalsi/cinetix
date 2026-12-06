from typing import Annotated

from fastapi import Depends, HTTPException

from api.dependencies import SessionDep
from api.models.users import User
from api.operations.auth import CurrentSession


def read_current_user(auth_session: CurrentSession, session: SessionDep) -> User:
    """Finds the logged in user in the database using the user token from supplied session cookie."""

    user = session.get(User, auth_session.user_id)
    if user is None:
        raise HTTPException(401, "Not authenticated")

    return user


CurrentUser = Annotated[User, Depends(read_current_user)]
