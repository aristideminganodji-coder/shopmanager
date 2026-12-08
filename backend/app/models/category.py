<<<<<<< HEAD
from sqlalchemy import String,DateTime
=======
from sqlalchemy import String
>>>>>>> yopi
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

<<<<<<< HEAD
from datetime import datetime, timezone

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.product import Product

class Category(Base):
    __tablename__="categories"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    description: Mapped[str | None] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    #Relation avec la table Produit
    products: Mapped[list["Product"]] = relationship(back_populates="category")
=======

class Category(Base):
    __tablename__ = "categories"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    description: Mapped[str] = mapped_column(String(255), default="")

    products: Mapped[list["Product"]] = relationship(
        back_populates="category",
        passive_deletes=True,
    )
>>>>>>> yopi
