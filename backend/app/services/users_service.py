from backend.app.exceptions.auth import InvalidCredentialsError
from backend.app.models.users import Users
from backend.app.repositories.users_repository import UsersRepository
from backend.app.schemas.auth import LoginRequest
from backend.app.security.passwords import verify_password


class UsersService:
    def __init__(self, repo: UsersRepository) -> None:
        self.repo = repo

    def authenticate(self, login_request: LoginRequest) -> Users:
        user = self.repo.find_by_username(username=login_request.username)
        if user is None or not verify_password(
            password=login_request.password.get_secret_value(),
            hashed_password=user.hashed_password,
        ):
            raise InvalidCredentialsError("Invalid email or password")

        return user
