from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.models.stock_movement import StockMovementType


class StockMovementCreate(BaseModel):
    product_id: int = Field(gt=0)
    movement_type: StockMovementType
    quantity: int = Field(gt=0)
    note: str = Field(default="", max_length=255)


class StockMovementOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    product_id: int
    user_id: int | None
    movement_type: StockMovementType
    quantity: int
    note: str
    created_at: datetime