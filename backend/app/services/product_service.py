from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.product import Product
from app.models.stock_movement import StockMovement
from app.schemas.product import ProductCreate, ProductUpdate


def list_products(
    db: Session,
    *,
    skip: int = 0,
    limit: int = 100,
    category_id: int | None = None,
    search: str | None = None,
) -> list[Product]:
    statement = select(Product).order_by(Product.name).offset(skip).limit(limit)
    if category_id is not None:
        statement = statement.where(Product.category_id == category_id)
    if search:
        statement = statement.where(Product.name.ilike(f"%{search}%"))
    return list(db.scalars(statement))


def get_product(db: Session, product_id: int) -> Product:
    product = db.get(Product, product_id)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Produit introuvable")
    return product


def create_product(db: Session, payload: ProductCreate) -> Product:
    _ensure_category_exists(db, payload.category_id)
    if db.scalar(select(Product.id).where(Product.name == payload.name)) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Un produit porte déjà ce nom")

    product = Product(**payload.model_dump())
    db.add(product)
    _commit(db, "Un produit porte déjà ce nom")
    db.refresh(product)
    return product


def update_product(db: Session, product_id: int, payload: ProductUpdate) -> Product:
    product = get_product(db, product_id)
    changes = payload.model_dump(exclude_unset=True)

    if "name" in changes and db.scalar(
        select(Product.id).where(Product.name == changes["name"], Product.id != product_id)
    ) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Un produit porte déjà ce nom")
    if "category_id" in changes:
        _ensure_category_exists(db, changes["category_id"])

    for field, value in changes.items():
        setattr(product, field, value)
    _commit(db, "Un produit porte déjà ce nom")
    db.refresh(product)
    return product


def delete_product(db: Session, product_id: int) -> None:
    product = get_product(db, product_id)
    has_movements = db.scalar(
        select(StockMovement.id).where(StockMovement.product_id == product_id).limit(1)
    )
    if has_movements is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Impossible de supprimer un produit qui possède des mouvements de stock",
        )
    db.delete(product)
    _commit(db)


def _ensure_category_exists(db: Session, category_id: int) -> None:
    if db.get(Category, category_id) is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Catégorie introuvable")


def _commit(db: Session, conflict_detail: str | None = None) -> None:
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        if conflict_detail is not None:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=conflict_detail) from exc
        raise