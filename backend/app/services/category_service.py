from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.product import Product
from app.schemas.category import CategoryCreate, CategoryUpdate


def list_categories(db: Session, *, skip: int = 0, limit: int = 100) -> list[Category]:
    statement = select(Category).order_by(Category.name).offset(skip).limit(limit)
    return list(db.scalars(statement))


def get_category(db: Session, category_id: int) -> Category:
    category = db.get(Category, category_id)
    if category is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Catégorie introuvable")
    return category


def create_category(db: Session, payload: CategoryCreate) -> Category:
    if db.scalar(select(Category.id).where(Category.name == payload.name)) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Une catégorie porte déjà ce nom")

    category = Category(**payload.model_dump())
    db.add(category)
    _commit(db)
    db.refresh(category)
    return category


def update_category(db: Session, category_id: int, payload: CategoryUpdate) -> Category:
    category = get_category(db, category_id)
    changes = payload.model_dump(exclude_unset=True)
    if "name" in changes and db.scalar(
        select(Category.id).where(Category.name == changes["name"], Category.id != category_id)
    ) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Une catégorie porte déjà ce nom")

    for field, value in changes.items():
        setattr(category, field, value)
    _commit(db)
    db.refresh(category)
    return category


def delete_category(db: Session, category_id: int) -> None:
    category = get_category(db, category_id)
    has_products = db.scalar(select(Product.id).where(Product.category_id == category_id).limit(1))
    if has_products is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Impossible de supprimer une catégorie contenant des produits",
        )
    db.delete(category)
    _commit(db)


def _commit(db: Session) -> None:
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Une ressource avec cette valeur existe déjà ou est encore utilisée",
        ) from exc
