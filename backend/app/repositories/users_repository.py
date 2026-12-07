from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from backend.app.exceptions.users import UserRetrievalError
from backend.app.models.users import Users


class UsersRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def find_by_username(self, username: str):
        try:
            stmt = select(Users).where(Users.username == username)
            return self.db.execute(statement=stmt).scalar_one_or_none()

        except SQLAlchemyError as error:
            raise UserRetrievalError("User could not be retrieved") from error
