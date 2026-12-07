from app.dependencies.users import get_users_service
from app.schemas.auth import LoginRequest
from app.services.users_service import UsersService
from fastapi import APIRouter, Depends, HTTPException, status

router = APIRouter(prefix="/auth")


@router.post("/login")
def login(
    login_request: LoginRequest,
    users_service: UsersService = Depends(get_users_service),  # noqa: B008
):
    pass
