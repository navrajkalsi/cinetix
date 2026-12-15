from collections.abc import Sequence
from datetime import date

from sqlmodel import desc, select

from api.dependencies import SessionDep
from api.models.bookings import Booking, BookingCreate, BookingRead, BookingSeed
from api.models.locations import LocationCreate
from api.models.movies import MovieCreate
from api.models.users import User
from api.operations.formats import create_format
from api.operations.locations import create_location
from api.operations.movies import create_movie
from maps.client import search_place
from tmdb.client import search_movie


def read_booking_years(user: User, session: SessionDep) -> Sequence[int]:
    """Returns all the years that have a booking listed in them for the provided user."""

    years = [booking.date.year for booking in read_bookings(user, session)]
    return list(set(years))


def read_booking(id: int, user: User, session: SessionDep) -> BookingRead | None:
    """Returns the booking with the provided `id`, if found and if the `user_id` matches the supplied user."""

    booking = session.get(Booking, id)
    if booking is None or booking.user_id != user.id:
        return None

    return BookingRead.model_validate(booking)


def read_bookings(
    user: User,
    session: SessionDep,
    year: int | None = None,
) -> Sequence[BookingRead]:
    """Returns all the bookings for a user from the supplied year.

    Args:
        year: Year the returned bookings should be from.
            If no `year` is provided, bookings from all years are returned.

    Returns:
        A sequence of bookings ordered by the date of the booking.
    """

    statement = select(Booking).where(Booking.user_id == user.id)

    if year:
        statement = statement.where(
            Booking.date >= date(year, 1, 1),
            Booking.date < date(year + 1, 1, 1),
        )

    # order
    bookings = session.execute(statement.order_by(desc(Booking.date))).all()
    return [BookingRead.model_validate(booking[0]) for booking in bookings]


def create_booking(
    model: BookingCreate, user: User, session: SessionDep
) -> BookingRead:
    """Creates a new booking row in the database."""

    assert user.id is not None

    # booking with None id
    booking = Booking(
        id=None,
        user_id=user.id,
        external_id=model.external_id,
        date=model.date,
        time=model.time,
        seats=model.seats,
        price=model.price,
        movie_id=model.movie_id,
        location_id=model.location_id,
        format_id=model.format_id,
        source=model.source,
    )

    session.add(booking)
    session.commit()  # assigned an id here by the db
    session.refresh(booking)  # fetch the booking with id filled

    return BookingRead.model_validate(booking)


def remove_booking(id: int, user: User, session: SessionDep) -> BookingRead | None:
    """Deletes the requested booking from the database.

    Args:
        id: ID of the booking to delete.

    Returns:
        Removed booking on success or `None` if no booking was found with the requested `id`.
    """

    booking = session.get(Booking, id)

    if booking is not None and booking.user_id == user.id:
        session.delete(booking)
        session.commit()
        return BookingRead.model_validate(booking)

    return None


# def update_booking(
#     id: int, model: BookingUpdate, session: SessionDep
# ) -> BookingRead | None:
#     """Updates the booking in database with `id` to the fields of provided `model`.
#
#     Args:
#         id: ID of the booking to update.
#         model: Updated model with changes.
#
#     Returns:
#         Updated version of the booking on success or `None` if no booking was found with the
#         requested `id`.
#     """
#
#     booking = read_booking(id, session)
#
#     if booking is not None:
#         # retrieve only fields that are set in booking_update by the client
#         # then update those in db booking
#         _ = booking.sqlmodel_update(model.model_dump(exclude_unset=True))
#
#         session.add(booking)
#         session.commit()
#         session.refresh(booking)
#
#     return booking


def seed_booking(
    model: BookingSeed,
    user: User,
    session: SessionDep,
    movie_id: int | None = None,
    location_id: int | None = None,
    format_id: int | None = None,
) -> BookingRead | str:
    """Creates a booking from a seeding model for booking.

    Optional `movie_id`, `location_id` and `format_id` can also be provided if the caller wants to
    bypass the database check. The provided ids are not validated though.
    Returns a reason `str` if the booking could not be created for some reason.
    """

    if movie_id is None:
        tmdb = search_movie(model.movie)

        if tmdb is None:
            return f"No results found on TMDB for {model.movie}."

        if tmdb.poster_path is None:
            return "Primary TMDB movie does not have a poster."

        movie = create_movie(
            MovieCreate(
                name=tmdb.title,
                external_id=tmdb.id,
                poster_path=tmdb.poster_path,
                release_date=tmdb.release_date,
            ),
            session,
        )
        movie_id = movie.id

    if location_id is None:
        maps = search_place(model.location)

        if maps is None:
            return f"No results found on Google Maps for {model.location}."

        location = create_location(
            LocationCreate(
                name=maps.name,
                address=maps.address,
                external_id=maps.id,
            ),
            session,
        )
        location_id = location.id

    if format_id is None:
        format = create_format(model.format, session)
        format_id = format.id

    booking = BookingCreate(
        external_id=model.external_id,
        date=model.date,
        time=model.time,
        seats=model.seats,
        price=model.price,
        source="manual",
        movie_id=movie_id,
        location_id=location_id,
        format_id=format_id,
    )

    return create_booking(booking, user, session)
