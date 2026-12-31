from collections.abc import Sequence

from fastapi import APIRouter, HTTPException

from api.dependencies import SessionDep
from api.models.bookings import BookingCreate, BookingRead
from api.operations.bookings import (
    create_booking,
    read_bookings,
    read_creator_bookings,
    remove_booking,
)
from api.operations.users import CurrentUser

router = APIRouter(
    prefix="/bookings",
    tags=["bookings"],
)


@router.get("/creator")
def get_creator_bookings(session: SessionDep) -> Sequence[BookingRead]:
    """Returns all the bookings of the creator."""

    return read_creator_bookings(session)


@router.get("/")
def get_bookings(
    user: CurrentUser,
    session: SessionDep,
) -> Sequence[BookingRead]:
    """Returns the list of all bookings in the database from all years."""

    return read_bookings(user, session)


@router.post("/")
def post_booking(
    model: BookingCreate, user: CurrentUser, session: SessionDep
) -> BookingRead:
    """Adds a new booking row in the database."""

    return create_booking(model, user, session)


@router.delete("/{id}", status_code=204)
def delete_booking(id: int, user: CurrentUser, session: SessionDep):
    """Removes a row from the booking table from its ID."""

    booking = remove_booking(id, user, session)

    if booking is None:
        raise HTTPException(404)
