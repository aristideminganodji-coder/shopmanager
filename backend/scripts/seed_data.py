import os

from sqlalchemy import select

from app.core.database import SessionLocal, engine
from app.core.database import Base
from app.core.security import hash_password
from app.models.user import User, UserRole


def seed_owner() -> None:
    username = os.getenv("OWNER_USERNAME")
    password = os.getenv("OWNER_PASSWORD")
    full_name = os.getenv("OWNER_FULL_NAME", "Propriétaire")
    if not username or not password:
        raise RuntimeError("Définissez OWNER_USERNAME et OWNER_PASSWORD avant de créer le compte propriétaire.")
    if not 3 <= len(username) <= 50:
        raise ValueError("OWNER_USERNAME doit contenir entre 3 et 50 caractères.")
    if not 8 <= len(password) <= 128:
        raise ValueError("OWNER_PASSWORD doit contenir entre 8 et 128 caractères.")

    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        owner = db.scalar(select(User).where(User.role == UserRole.PROPRIETAIRE))
        if owner is None:
            db.add(
                User(
                    username=username,
                    full_name=full_name,
                    hashed_password=hash_password(password),
                    role=UserRole.PROPRIETAIRE,
                    is_active=True,
                )
            )
            db.commit()
            print(f"Compte propriétaire créé : {username}")
        else:
            print("Un compte propriétaire existe déjà.")


if __name__ == "__main__":
    seed_owner()