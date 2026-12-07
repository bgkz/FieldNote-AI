from fastapi import APIRouter, Depends, HTTPException, status

from backend.app.dependencies.users import get_users_service
from backend.app.exceptions.auth import InvalidCredentialsError
from backend.app.exceptions.users import UserRetrievalError
from backend.app.schemas.auth import LoginRequest, LoginResponse
from backend.app.services.users_service import UsersService

router = APIRouter(prefix="/auth")


@router.post("/login")
def login(
    login_request: LoginRequest,
    users_service: UsersService = Depends(get_users_service),  # noqa: B008
) -> LoginResponse:

    try:
        return users_service.authenticate(login_request=login_request)

    except UserRetrievalError as error:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(error)
        )
    except InvalidCredentialsError as error:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(error))
