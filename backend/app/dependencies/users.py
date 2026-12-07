from app.services.users_service import UsersService
from database import get_db
from fastapi import Depends
from sqlalchemy.orm import Session


def get_users_service(
    db: Session = Depends(get_db),  # noqa: B008
) -> UsersService:
    pass
