from fastapi import HTTPException, status
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.product import Product
from app.models.stock_movement import StockMovement, StockMovementType
from app.models.user import User
from app.schemas.stock_movement import StockMovementCreate


def create_stock_movement(
    db: Session,
    payload: StockMovementCreate,
    user: User,
) -> StockMovement:
    product = db.get(Product, payload.product_id)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Produit introuvable")

    quantity_change = (
        payload.quantity
        if payload.movement_type is StockMovementType.ENTRY
        else -payload.quantity
    )
    statement = update(Product).where(Product.id == payload.product_id)
    if payload.movement_type is StockMovementType.EXIT:
        statement = statement.where(Product.stock >= payload.quantity)
    result = db.execute(statement.values(stock=Product.stock + quantity_change))

    if result.rowcount != 1:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Stock insuffisant pour effectuer cette sortie",
        )

    movement = StockMovement(
        product_id=payload.product_id,
        user_id=user.id,
        movement_type=payload.movement_type,
        quantity=payload.quantity,
        note=payload.note,
    )
    db.add(movement)
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Le mouvement de stock n’a pas pu être enregistré",
        ) from exc

    db.refresh(movement)
    db.refresh(product, attribute_names=["stock"])
    return movement


def list_stock_movements(
    db: Session,
    *,
    skip: int = 0,
    limit: int = 100,
    product_id: int | None = None,
    movement_type: StockMovementType | None = None,
) -> list[StockMovement]:
    statement = select(StockMovement).order_by(StockMovement.created_at.desc(), StockMovement.id.desc())
    if product_id is not None:
        statement = statement.where(StockMovement.product_id == product_id)
    if movement_type is not None:
        statement = statement.where(StockMovement.movement_type == movement_type)
    statement = statement.offset(skip).limit(limit)
    return list(db.scalars(statement))


def get_stock_movement(db: Session, movement_id: int) -> StockMovement:
    movement = db.get(StockMovement, movement_id)
    if movement is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mouvement introuvable")
    return movement