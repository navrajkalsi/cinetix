import datetime
from decimal import Decimal
from typing import Literal

from pydantic import model_validator
from sqlalchemy import String
from sqlalchemy.dialects.postgresql import ARRAY
from sqlmodel import CheckConstraint, Field, Relationship, SQLModel

from api.models.formats import Formats
from api.models.users import User


class BookingBase(SQLModel):
    """Fields shared by every booking model.

    The model is validated to always have an `external_id` if not `added_manually`.
    """

    # Users may find it inconvenient if this field was required when entering data manually
    external_id: str | None = Field(
        default=None,
        min_length=1,
        description="Booking ID from the movie theater chain.",
    )
    date: datetime.date = Field(description="Date of the showing.")
    # No timezone info is stored
    time: datetime.time | None = Field(
        default=None, description="Time, with no timezone info, of the showing."
    )
    seats: list[str] = Field(
        default_factory=list,
        sa_type=ARRAY(String),
        description="List of seats with each seat being a row and seat number.",
    )
    price: Decimal | None = Field(
        default=None,
        ge=0,
        decimal_places=2,
        description="Price of the booking in local currency.",
    )
    movie_id: int = Field(
        foreign_key="movies.id", description="ID of the movie already in the database."
    )
    location_id: int = Field(
        foreign_key="locations.id",
        description="ID of the location already in the database.",
    )
    format_id: int = Field(
        foreign_key="formats.id",
        description="ID of the format already in the database.",
    )
    source: Literal["manual", "auto", "auto_edit"] = Field(
        description="Was this booking created 'manually', generated 'auto'matically, generated automatically but then 'edit'ed by the user.",
        sa_type=String(),
    )

    @model_validator(mode="after")
    def validate_external_id(self):
        if self.source == "auto" and self.external_id is None:
            raise ValueError("auto generated booking must contain the external_id")

        return self


class BookingCreate(BookingBase):
    """Request body for creating a booking."""


class BookingRead(BookingBase):
    """Response body for quering a booking from the database."""

    id: int


class Booking(BookingBase, table=True):
    """A row in the `bookings` table.

    The table is constraint to always require `external_id` when the booking is generated `manual`ly.
    This is to make sure that `external_id` is always received from the email client but the user
    may choose to not enter it.
    """

    __tablename__ = "bookings"

    # ensures external id is not null if source is not manual
    __table_args__ = (
        CheckConstraint(
            "source = 'manual' OR external_id IS NOT NULL",
            name="check_external_id_for_auto_added",
        ),
    )

    id: int | None = Field(default=None, primary_key=True)
    user_id: int | None = Field(default=None, foreign_key="users.id")
    user: User = Relationship(back_populates="bookings")


class BookingSeed(SQLModel):
    """Model used for seeding all database tables at once. Not visible via public API."""

    external_id: str | None = Field(default=None, min_length=1)
    date: datetime.date
    # No timezone info is stored
    time: datetime.time | None = Field(default=None)
    seats: list[str] = Field(default_factory=list, sa_type=ARRAY(String))
    price: Decimal | None = Field(default=None, ge=0, decimal_places=2)
    movie: str
    location: str
    format: Formats
