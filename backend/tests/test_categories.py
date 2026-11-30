from app.main import app
from app.models.user import User, UserRole

from fastapi import status

def test_create_category(client, owner_headers):
    response = client.post(
        "/categories/",
        json={
            "name": "Boissons",
            "description": "Eau minerale, jus de fruits et sodas"
        },
        headers=owner_headers,
    )
    assert response.status_code in (status.HTTP_200_OK, status.HTTP_201_CREATED)
    data = response.json()
    assert data["name"] == "Boissons"
    assert "id" in data

def test_list_categories(client, owner_headers):
    client.post(
        "/categories/",
        json={
            "name": "Alimentation",
            "description": "Produits alimentaires de base",
        },
        headers=owner_headers,
    )

    response = client.get("/categories", headers=owner_headers)

    assert response.status_code == status.HTTP_200_OK
    items = response.json()
    assert isinstance(items, list)
    assert len(items) == 1
    assert items[0]["name"] == "Alimentation"

def test_get_update_delete_category(client, owner_headers):
    # Creation prealable d'une categorie
    create_res = client.post(
        "/categories/",
        json={
            "name": "Hygiene",
            "description": "Savons, dentifrices et shampoins",
        },
        headers=owner_headers,
    )
    assert create_res.status_code in (status.HTTP_200_OK, status.HTTP_201_CREATED)
    category_id = create_res.json()["id"]

    # Lecture par ID
    get_res = client.get(f"/categories/{category_id}", headers=owner_headers)
    assert get_res.status_code == status.HTTP_200_OK
    assert get_res.json()["name"] == "Hygiene"

    #Mise a jour (PUT)
    put_res = client.put(
        f"/categories/{category_id}",
        json={
            "name": "Hygiene & Beaute",
            "description": "Produits d'hygiene et de soin",
        },
        headers=owner_headers
    )
    assert put_res.status_code == status.HTTP_200_OK
    assert put_res.json()["name"] == "Hygiene & Beaute"

    # Suppression (DELETE)
    del_res = client.delete(f"/categories/{category_id}", headers=owner_headers)
    assert del_res.status_code in (status.HTTP_200_OK, status.HTTP_204_NO_CONTENT)

    #verifier qu'elle n'existe plus
    after_delete = client.get(f"/categories/{category_id}", headers=owner_headers)
    assert after_delete.status_code == status.HTTP_404_NOT_FOUND

def test_create_category_without_token_rejected(client):
    response = client.post(
        "/categories/",
        json={
            "name": "Boissons",
            "description": "Eau minerale et sodas",
        },
    )
    assert response.status_code == status.HTTP_401_UNAUTHORIZED