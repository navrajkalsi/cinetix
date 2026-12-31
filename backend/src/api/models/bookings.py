import datetime
from decimal import Decimal

from sqlalchemy import String
from sqlalchemy.dialects.postgresql import ARRAY
from sqlmodel import Field, SQLModel

from api.models.formats import Formats


class BookingBase(SQLModel):
    """Fields shared by every booking model."""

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


class BookingCreate(BookingBase):
    """Request body for creating a booking."""


class BookingRead(BookingBase):
    """Response body for quering a booking from the database."""

    id: int


class Booking(BookingBase, table=True):
    """A row in the `bookings` table."""

    __tablename__ = "bookings"

    id: int | None = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="users.id")


class BookingSeed(SQLModel):
    """Model used for seeding all database tables at once. Not visible via public API."""

    date: datetime.date
    # No timezone info is stored
    time: datetime.time | None = Field(default=None)
    seats: list[str] = Field(default_factory=list)
    price: Decimal | None = Field(default=None, ge=0, decimal_places=2)
    movie: str
    location: str
    format: Formats
