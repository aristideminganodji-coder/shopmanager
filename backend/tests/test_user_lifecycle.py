from app.core.security import hash_password
from app.models import Category, Product, StockMovement, StockMovementType, User, UserRole


def test_cors_allows_local_nextjs_origin(client):
    response = client.options(
        "/auth/login",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"


def test_auth_me_returns_logged_in_user(client, owner, owner_headers):
    response = client.get("/auth/me", headers=owner_headers)

    assert response.status_code == 200
    assert response.json() == {
        "id": owner.id,
        "username": "owner",
        "full_name": "Test Owner",
        "role": "proprietaire",
        "is_active": True,
    }


def test_deleting_user_deactivates_account_and_preserves_movement_history(
    client, db, owner_headers
):
    user = User(
        username="cashier",
        full_name="Test Cashier",
        hashed_password=hash_password("Cashier1234"),
        role=UserRole.CAISSIER,
        is_active=True,
    )
    product = Product(
        name="Riz",
        price="3.50",
        stock=10,
        category=Category(name="Alimentation"),
    )
    db.add_all([user, product])
    db.commit()
    db.refresh(user)
    db.refresh(product)

    movement = StockMovement(
        product_id=product.id,
        user_id=user.id,
        movement_type=StockMovementType.EXIT,
        quantity=1,
        note="Vente",
    )
    db.add(movement)
    db.commit()
    db.refresh(movement)

    response = client.delete(f"/users/{user.id}", headers=owner_headers)

    assert response.status_code == 204
    assert db.get(User, user.id) is not None
    assert db.get(User, user.id).is_active is False
    assert db.get(StockMovement, movement.id).user_id == user.id

    login_response = client.post(
        "/auth/login",
        json={"username": "cashier", "password": "Cashier1234"},
    )
    assert login_response.status_code == 403


def test_last_active_owner_cannot_be_deactivated(client, owner, owner_headers):
    response = client.patch(
        f"/users/{owner.id}",
        headers=owner_headers,
        json={"is_active": False},
    )

    assert response.status_code == 409
    assert owner.is_active is True
