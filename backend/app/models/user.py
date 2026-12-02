from enum import Enum

from sqlalchemy import Boolean, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base


class UserRole(str, Enum):
    PROPRIETAIRE = "proprietaire"
    CAISSIER = "caissier"
    MAGASINIER = "magasinier"
    COMPTABLE = "comptable"


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    full_name: Mapped[str] = mapped_column(String(100))
    hashed_password: Mapped[str] = mapped_column(String(255))
    role: Mapped[UserRole] = mapped_column(default=UserRole.CAISSIER)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    stock_movements: Mapped[list["StockMovement"]] = relationship(back_populates="user")