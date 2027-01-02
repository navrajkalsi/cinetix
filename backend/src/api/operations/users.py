from typing import Annotated

from fastapi import Depends, HTTPException
from sqlmodel import select

from api.dependencies import SessionDep
from api.models.auth import Email
from api.models.users import User, UserCreate
from api.operations.auth import CurrentSession


def user_email(email: Email, session: SessionDep) -> User | None:
    """Checks if the email exists for a user."""

    user = session.execute(select(User).where(User.email == email.email)).first()
    return None if user is None else user.tuple()[0]


def read_current_user(auth_session: CurrentSession, session: SessionDep) -> User:
    """Finds the logged in user in the database using the user token from supplied session cookie."""

    user = session.get(User, auth_session.user_id)
    if user is None:
        raise HTTPException(401, "Not authenticated")

    return user


def create_user(model: UserCreate, session: SessionDep) -> User:
    """Creates a new user row in the database.

    User can only be created using a `google_sub` or `email`.
    But the user may later decide to add Google login or email.

    Returns:
        User: If returning an already found user, the returned user MAY contain both `google_sub` and `email`.

    Raises:
        VaueError: If the supplied model contains both `google_sub` and `email`.
    """

    if (model.google_sub and model.email) or (
        model.google_sub is None and model.email is None
    ):
        raise ValueError(
            "Account can must be created using either Google sub or email, not both."
        )

    if model.google_sub:
        # search google first as most users would use social login
        sub_present = session.execute(
            select(User).where(User.google_sub == model.google_sub)
        ).first()

        if sub_present is not None:
            return User.model_validate(sub_present.tuple()[0])  # sub found

    if model.email:
        email_present = session.execute(
            select(User).where(User.email == model.email)
        ).first()

        if email_present is not None:
            return User.model_validate(email_present.tuple()[0])  # email found

    user = User(
        first_name=model.first_name,
        last_name=model.last_name,
        email=model.email,
        profile_picture=model.profile_picture,
        google_sub=model.google_sub,
    )
    session.add(user)
    session.commit()  # assigned an id here by the db
    session.refresh(user)  # user with id filled

    return User.model_validate(user)


CurrentUser = Annotated[User, Depends(read_current_user)]
