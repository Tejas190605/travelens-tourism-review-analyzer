import os
from pathlib import Path
from pydantic import model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

_DEFAULT_DEV_SECRET_KEY = "dev-secret-key-travelens-review-analyzer-2026"

# Base Directory of backend
BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
DEFAULT_DB_PATH = (BACKEND_DIR / "travelens.db").as_posix()

class Settings(BaseSettings):
    PROJECT_NAME: str = "TRAVELENS"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True

    # Database
    DATABASE_URL: str = f"sqlite:///{DEFAULT_DB_PATH}"

    # Security
    SECRET_KEY: str = _DEFAULT_DEV_SECRET_KEY
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    ALLOWED_ORIGINS: str = "*"

    # Paths
    MODELS_DIR: Path = BACKEND_DIR / "models"
    DATA_DIR: Path = BACKEND_DIR / "data"

    @model_validator(mode="after")
    def validate_production_security(self) -> "Settings":
        if self.ENVIRONMENT.strip().lower() == "production":
            if self.SECRET_KEY == _DEFAULT_DEV_SECRET_KEY or len(self.SECRET_KEY) < 32:
                raise ValueError(
                    "Production deployment requires a non-default SECRET_KEY of at least 32 characters."
                )
        return self

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
