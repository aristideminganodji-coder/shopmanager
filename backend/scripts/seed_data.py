from sqlalchemy import select

from app.core.database import SessionLocal, engine
from app.core.database import Base
from app.core.security import hash_password
from app.models.user import User, UserRole


def seed_owner() -> None:
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        owner = db.scalar(select(User).where(User.role == UserRole.PROPRIETAIRE))
        if owner is None:
            db.add(
                User(
                    username="yomie",
                    full_name="Propriétaire",
                    hashed_password=hash_password("yopi4321"),
                    role=UserRole.PROPRIETAIRE,
                    is_active=True,
                )
            )
            db.commit()
            print("Compte propriétaire créé : yomie / yopi4321")
        else:
            print("Un compte propriétaire existe déjà.")


if __name__ == "__main__":
    seed_owner()