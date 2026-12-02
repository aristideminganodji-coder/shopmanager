from functools import lru_cache
import os


class Settings:
    nom_app: str = "ShopManager API"
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./storage/database/shop.db")
    jwt_secret_key: str = os.getenv("JWT_SECRET_KEY", "b364432f5938efc79d0a9e1aa47ec841f5cc0d157fc27dae14c6dc5c4d9d33d6")
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "480"))
    cors_origins: list[str] = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://localhost:3000,http://127.0.0.1:3000",
        ).split(",")
        if origin.strip()
    ]


@lru_cache
def get_settings() -> Settings:
    return Settings()