from datetime import datetime, timezone
from decimal import Decimal

import pytest
from pydantic import ValidationError

from app.models import Category, Product, StockMovement, StockMovementType, User, UserRole
from app.core.security import hash_password
from app.schemas.stock_movement import StockMovementCreate, StockMovementOut


def test_stock_movement_relationships(db):
    category = Category(name="Epicerie")
    product = Product(
        name="Riz",
        price=Decimal("3.50"),
        stock=20,
        category=category,
    )
    user = User(
        username="magasinier",
        full_name="Magasinier",
        hashed_password=hash_password("Stock1234"),
        role=UserRole.MAGASINIER,
    )
    movement = StockMovement(
        product=product,
        user=user,
        movement_type=StockMovementType.ENTRY,
        quantity=10,
        note="Réception fournisseur",
    )
    db.add(movement)
    db.commit()
    db.refresh(movement)

    assert movement.product.name == "Riz"
    assert movement.user.username == "magasinier"
    assert product.stock_movements == [movement]
    assert user.stock_movements == [movement]


def test_stock_movement_schemas():
    payload = StockMovementCreate(
        product_id=1,
        movement_type="sortie",
        quantity=2,
    )
    assert payload.movement_type is StockMovementType.EXIT
    assert payload.note == ""

    movement = StockMovement(
        id=1,
        product_id=1,
        user_id=None,
        movement_type=StockMovementType.EXIT,
        quantity=2,
        note="Vente",
        created_at=datetime.now(timezone.utc),
    )
    assert StockMovementOut.model_validate(movement).movement_type is StockMovementType.EXIT


@pytest.mark.parametrize(
    "payload",
    [
        {"product_id": 1, "movement_type": "entree", "quantity": 0},
        {"product_id": 0, "movement_type": "sortie", "quantity": 1},
        {"product_id": 1, "movement_type": "inconnu", "quantity": 1},
    ],
)
def test_stock_movement_schema_rejects_invalid_values(payload):
    with pytest.raises(ValidationError):
        StockMovementCreate.model_validate(payload)
