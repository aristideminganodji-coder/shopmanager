from app.models.user import User, UserRole
from app.core.security import hash_password


def test_login_with_username_and_password(client, db):
    db.add(
        User(
            username="cashier",
            full_name="Test Cashier",
            hashed_password=hash_password("Cashier1234"),
            role=UserRole.CAISSIER,
            is_active=True,
        )
    )
    db.commit()

    response = client.post("/auth/login", json={"username": "cashier", "password": "Cashier1234"})

    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"
    assert response.json()["access_token"]


def test_login_rejects_bad_password(client, db):
    db.add(
        User(
            username="cashier",
            full_name="Test Cashier",
            hashed_password=hash_password("Cashier1234"),
            role=UserRole.CAISSIER,
            is_active=True,
        )
    )
    db.commit()

    response = client.post("/auth/login", json={"username": "cashier", "password": "WrongPassword"})

    assert response.status_code == 401


def test_owner_can_create_user(client, owner_headers):
    response = client.post(
        "/users",
        headers=owner_headers,
        json={
            "username": "magasinier",
            "full_name": "Test Magasinier",
            "password": "Stock1234",
            "role": "magasinier",
        },
    )

    assert response.status_code == 201
    assert response.json()["role"] == "magasinier"


def test_cashier_cannot_create_user(client, db):
    db.add(
        User(
            username="cashier",
            full_name="Test Cashier",
            hashed_password=hash_password("Cashier1234"),
            role=UserRole.CAISSIER,
            is_active=True,
        )
    )
    db.commit()

    login = client.post("/auth/login", json={"username": "cashier", "password": "Cashier1234"})
    headers = {"Authorization": f"Bearer {login.json()['access_token']}"}
    response = client.post(
        "/users",
        headers=headers,
        json={
            "username": "other",
            "full_name": "Other User",
            "password": "Password123",
            "role": "comptable",
        },
    )

    assert response.status_code == 403