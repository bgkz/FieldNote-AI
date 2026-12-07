import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")


BASE_BACKEND_URL = "http://127.0.0.1:8000"


DATABASE_URL = os.getenv("DATABASE_URL")
