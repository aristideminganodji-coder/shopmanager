from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime

from app.schemas.category import CategoryOut

class ProductCreate(BaseModel):
    name_product: str = Field(min_length=3, max_length=50)
    purchase_price: int = Field(ge=0)
    stock_quantity: int = Field(ge=0)
    min_stock_alert: int = Field(default=5, ge=0)
    category_id: int = Field(gt=0)

class ProductUpdate(BaseModel):
    name_product: str | None = Field(default=None, max_length=50)
    purchase_price: int | None = Field(default=None, ge=0)
    stock_quantity: int | None = Field(default=None, ge=0)
    min_stock_alert: int | None = Field(default=None, ge=0)
    category_id: int | None = Field(default=None, gt=0)

class ProductOut(BaseModel):
    id: int
    name_product: str
    purchase_price: int
    stock_quantity: int
    min_stock_alert: int
    category_id: CategoryOut
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
