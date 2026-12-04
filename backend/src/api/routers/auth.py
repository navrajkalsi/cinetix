from fastapi import APIRouter, Response

from api.dependencies import SessionDep
from api.models.auth import AuthCode
from api.operations.auth import create_session, google_login

router = APIRouter(
    prefix="/auth",
    tags=["auth"],
)


@router.post("/google")
def auth_google(model: AuthCode, response: Response, session: SessionDep) -> str:
    # newly created or existing user
    branch, user, *_email = google_login(model.code, session)

    match branch:
        case "found_sub" | "create_new":
            create_session(user, response, session)
            # model the response
            print(branch)
            print(user)

        case "found_email":
            assert False

    return ""
