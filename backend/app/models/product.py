from sqlalchemy import String, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

from datetime import datetime, timezone

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.category import Category

class Product(Base):
    __tablename__="products"

    id: Mapped[int] = mapped_column(primary_key=True)
    name_product: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    purchase_price: Mapped[int] = mapped_column()
    stock_quantity: Mapped[int] = mapped_column()
    min_stock_alert: Mapped[int] = mapped_column(default=5)
    category_id: Mapped[int] = mapped_column(ForeignKey("categories.id"))
    
    #relation entre category et product
    category: Mapped["Category"] = relationship(back_populates="products")

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False
    )