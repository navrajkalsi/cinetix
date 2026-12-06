import time
from typing import get_args

from sqlmodel import Session

from api.database import engine
from api.dependencies import SessionDep
from api.models.bookings import BookingRead
from api.models.formats import Formats
from api.models.users import User
from api.operations.bookings import seed_booking
from api.operations.formats import create_format
from api.seed.creator_seed_data import CREATOR_BOOKINGS, CREATOR_USER


def seed_formats(session: SessionDep):
    """Creates all the formats in the database at startup.

    Format creation by the users is not allowed.
    """

    for format in get_args(Formats):
        _ = create_format(format, session)


def seed_creator(session: SessionDep):
    """Creates the default user of the developer in the database."""

    present = session.get(User, CREATOR_USER.id)

    if present is None:
        session.add(CREATOR_USER)
        return session.commit()

    if present != CREATOR_USER:
        raise RuntimeError("creator user id already taken.")


def seed_bookings():
    """Seeds the database with private bookings.

    MUST NOT be called from anywhere in the codebase.
    """

    BOLD = "\033[1m"
    UNDERLINE = "\033[4m"
    RESET = "\033[0m"

    if len(CREATOR_BOOKINGS) > 100:
        raise ValueError(
            "the seeding list if too large. please reduce list size or seed in increments."
        )

    failed: list[str] = []
    # store ids to bypass checks and external api requests
    seen_movies: dict[str, int] = {}
    seen_locations: dict[str, int] = {}
    seen_formats: dict[Formats, int] = {}

    with Session(engine) as session:
        creator = session.get(User, CREATOR_USER.id)

        if creator is None:
            raise RuntimeError(
                "creator user must be created before seeding database with bookings."
            )

        for booking in CREATOR_BOOKINGS:
            print(
                f"Creating {BOLD}{UNDERLINE}{booking.movie}{RESET} | {BOLD}{UNDERLINE}{booking.date.__str__()}{RESET}...",
                end="",
            )

            time.sleep(1.25)  # pause to prevent rate limiting of 50 requests per second
            movie_id = seen_movies.get(booking.movie)
            location_id = seen_locations.get(booking.location)
            format_id = seen_formats.get(booking.format)
            try:
                res = seed_booking(
                    booking, creator, session, movie_id, location_id, format_id
                )

                if isinstance(res, BookingRead):  # success
                    seen_movies[booking.movie] = res.movie_id
                    seen_locations[booking.location] = res.location_id
                    seen_locations[booking.format] = res.format_id
                    print("\u2713")

                else:  # failure
                    print("\u2717")
                    failed.append(
                        BOLD
                        + booking.movie
                        + " | "
                        + booking.date.__str__()
                        + RESET
                        + ": "
                        + res
                    )

            except:
                print("\u2717")
                failed.append(
                    BOLD
                    + booking.movie
                    + " | "
                    + booking.date.__str__()
                    + RESET
                    + ": Unknown Error."
                )

    if len(failed) > 0:
        print("\n\nFailed to create the following movie bookings:")
        for booking in failed:
            print(booking)
