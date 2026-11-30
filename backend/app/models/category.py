from sqlalchemy import func, String, DateTime
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base

from datetime import datetime, timezone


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