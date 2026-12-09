from typing import override

from sqlmodel import Field, Relationship, SQLModel


class UserRead(SQLModel):
    """Models user data that can be shared with the frontend."""

    first_name: str = Field(min_length=1)
    last_name: str = Field(min_length=1)
    email: str | None = Field(default=None, unique=True, index=True)
    profile_picture: str | None = Field(default=None)


class UserCreate(UserRead):
    """Model for creating a user."""

    google_sub: str | None = Field(default=None, unique=True, index=True)


class User(UserCreate, table=True):
    """Full user model with private google_sub."""

    __tablename__ = "users"

    id: int | None = Field(default=None, primary_key=True)
    bookings: list["Booking"] = Relationship(back_populates="user")

    @override
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, User):
            return False

        return (
            self.id == other.id
            and self.first_name == other.first_name
            and self.last_name == other.last_name
            and self.email == other.email
            and self.profile_picture == other.profile_picture
            and self.google_sub == other.google_sub
        )
