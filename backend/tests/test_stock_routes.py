from app.core.security import hash_password
from app.models import Category, Product, StockMovement, StockMovementType, User, UserRole


def create_product(db, *, name="Riz", stock=10):
    category = Category(name=f"Catégorie {name}")
    product = Product(
        name=name,
        price="3.50",
        stock=stock,
        category=category,
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


def test_stock_entry_and_exit_update_product_and_record_history(client, db, owner_headers):
    product = create_product(db)

    entry_response = client.post(
        "/stock/movements",
        headers=owner_headers,
        json={
            "product_id": product.id,
            "movement_type": "entree",
            "quantity": 5,
            "note": "Réception",
        },
    )
    assert entry_response.status_code == 201
    assert entry_response.json()["user_id"] is not None
    assert entry_response.json()["movement_type"] == "entree"
    assert db.get(Product, product.id).stock == 15

    exit_response = client.post(
        "/stock/movements",
        headers=owner_headers,
        json={
            "product_id": product.id,
            "movement_type": "sortie",
            "quantity": 4,
            "note": "Vente",
        },
    )
    assert exit_response.status_code == 201
    assert db.get(Product, product.id).stock == 11
    assert db.query(StockMovement).filter_by(product_id=product.id).count() == 2

    history = client.get(f"/stock/movements?product_id={product.id}", headers=owner_headers)
    assert history.status_code == 200
    assert [movement["movement_type"] for movement in history.json()] == ["sortie", "entree"]


def test_stock_exit_cannot_make_stock_negative(client, db, owner_headers):
    product = create_product(db, stock=2)

    response = client.post(
        "/stock/movements",
        headers=owner_headers,
        json={"product_id": product.id, "movement_type": "sortie", "quantity": 3},
    )

    assert response.status_code == 409
    assert db.get(Product, product.id).stock == 2
    assert db.query(StockMovement).filter_by(product_id=product.id).count() == 0


def test_movement_for_unknown_product_returns_404(client, owner_headers):
    response = client.post(
        "/stock/movements",
        headers=owner_headers,
        json={"product_id": 999, "movement_type": "entree", "quantity": 1},
    )

    assert response.status_code == 404


def test_cashier_can_record_exit_but_not_entry(client, db):
    product = create_product(db)
    cashier = User(
        username="cashier",
        full_name="Cashier",
        hashed_password=hash_password("Cashier1234"),
        role=UserRole.CAISSIER,
        is_active=True,
    )
    db.add(cashier)
    db.commit()
    response = client.post(
        "/auth/login",
        json={"username": "cashier", "password": "Cashier1234"},
    )
    headers = {"Authorization": f"Bearer {response.json()['access_token']}"}

    exit_response = client.post(
        "/stock/movements",
        headers=headers,
        json={"product_id": product.id, "movement_type": "sortie", "quantity": 1},
    )
    entry_response = client.post(
        "/stock/movements",
        headers=headers,
        json={"product_id": product.id, "movement_type": "entree", "quantity": 1},
    )

    assert exit_response.status_code == 201
    assert entry_response.status_code == 403
