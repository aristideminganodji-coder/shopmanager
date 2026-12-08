from decimal import Decimal

import pytest
from pydantic import ValidationError

from app.models import Category, Product
from app.schemas.category import CategoryCreate, CategoryOut, CategoryUpdate
from app.schemas.product import ProductCreate, ProductOut, ProductUpdate


def test_category_schemas():
    category = Category(id=1, name="Boissons", description="Jus et boissons")

    assert CategoryCreate(name="Boissons").description == ""
    assert CategoryOut.model_validate(category).name == "Boissons"
    assert CategoryUpdate(name="Jus").model_dump(exclude_unset=True) == {"name": "Jus"}


def test_product_schemas():
    product = Product(
        id=1,
        name="Jus",
        description="Jus de fruits",
        price=Decimal("2.50"),
        stock=10,
        category_id=3,
    )

    created = ProductCreate(name="Jus", price="2.50", category_id=3)
    assert created.category_id == 3
    assert ProductOut.model_validate(product).price == Decimal("2.50")
    assert ProductUpdate(name="Nouveau jus").model_dump(exclude_unset=True) == {"name": "Nouveau jus"}


@pytest.mark.parametrize(
    "payload",
    [
        {"name": "Jus", "price": "0", "category_id": 1},
        {"name": "Jus", "price": "2.50", "category_id": 0},
        {"name": "Jus", "price": "2.50", "stock": 1, "category_id": 1},
    ],
)
def test_product_create_rejects_invalid_values(payload):
    with pytest.raises(ValidationError):
        ProductCreate.model_validate(payload)
