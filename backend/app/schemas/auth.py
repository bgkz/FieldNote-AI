from datetime import datetime

from pydantic import BaseModel, Field, SecretStr


class LoginRequest(BaseModel):
    username: str = Field(min_length=3, max_length=30)
    password: SecretStr = Field(min_length=6, max_length=128)


class LoginResponse(BaseModel):
    username: str
    created_at: datetime
