from app.core.security import hash_password
from app.models.user import User, UserRole


def test_owner_can_create_and_list_category_and_product(client, owner_headers):
    category_response = client.post(
        "/categories",
        headers=owner_headers,
        json={"name": "Boissons", "description": "Jus et boissons"},
    )
    assert category_response.status_code == 201
    category_id = category_response.json()["id"]

    product_response = client.post(
        "/products",
        headers=owner_headers,
        json={
            "name": "Jus",
            "description": "Jus de fruits",
            "price": "2.50",
            "category_id": category_id,
        },
    )
    assert product_response.status_code == 201
    assert product_response.json()["category_id"] == category_id
    assert product_response.json()["price"] == "2.50"

    assert client.get("/categories", headers=owner_headers).json()[0]["name"] == "Boissons"
    products = client.get(f"/products?category_id={category_id}", headers=owner_headers)
    assert products.status_code == 200
    assert [product["name"] for product in products.json()] == ["Jus"]


def test_category_with_products_cannot_be_deleted(client, owner_headers):
    category_response = client.post(
        "/categories",
        headers=owner_headers,
        json={"name": "Epicerie"},
    )
    category_id = category_response.json()["id"]
    client.post(
        "/products",
        headers=owner_headers,
        json={"name": "Riz", "price": "3.50", "category_id": category_id},
    )

    response = client.delete(f"/categories/{category_id}", headers=owner_headers)

    assert response.status_code == 409


def test_cashier_can_read_but_cannot_manage_catalog(client, db):
    db.add(
        User(
            username="caissier",
            full_name="Caissier",
            hashed_password=hash_password("Cashier1234"),
            role=UserRole.CAISSIER,
            is_active=True,
        )
    )
    db.commit()
    token_response = client.post(
        "/auth/login",
        json={"username": "caissier", "password": "Cashier1234"},
    )
    headers = {"Authorization": f"Bearer {token_response.json()['access_token']}"}

    assert client.get("/products", headers=headers).status_code == 200
    response = client.post("/categories", headers=headers, json={"name": "Interdit"})
    assert response.status_code == 403
