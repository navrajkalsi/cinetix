from collections.abc import Sequence

from fastapi import APIRouter

from api.dependencies import SessionDep
from api.models.formats import FormatRead
from api.operations.formats import read_formats

router = APIRouter(
    prefix="/formats",
    tags=["formats"],
)


@router.get("/")
def get_formats(session: SessionDep) -> Sequence[FormatRead]:
    """Returns the list of all formats in the database."""

    return read_formats(session)


# Formats cannot be created through public api
