from fastapi import APIRouter

from api.dependencies import SessionDep
from api.models.auth import AuthGoogleCreate

router = APIRouter(
    prefix="/auth",
    tags=["auth"],
)


@router.post("/google")
def auth_google(
    model: AuthGoogleCreate,
    session: SessionDep,
) -> str:
    return ""
