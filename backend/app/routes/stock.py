from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.deps import require_roles
from app.models.stock_movement import StockMovement, StockMovementType
from app.models.user import User, UserRole
from app.schemas.stock_movement import StockMovementCreate, StockMovementOut
from app.services import stock_service


router = APIRouter(prefix="/stock/movements", tags=["stock"])
reader = require_roles(*UserRole)
writer = require_roles(UserRole.PROPRIETAIRE, UserRole.CAISSIER, UserRole.MAGASINIER)


@router.post(
    "",
    response_model=StockMovementOut,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(writer)],
)
def create_stock_movement(
    payload: StockMovementCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(writer),
) -> StockMovement:
    if (
        payload.movement_type is StockMovementType.ENTRY
        and current_user.role not in (UserRole.PROPRIETAIRE, UserRole.MAGASINIER)
    ):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Seul le propriétaire ou le magasinier peut enregistrer une entrée de stock",
        )
    return stock_service.create_stock_movement(db, payload, current_user)


@router.get("", response_model=list[StockMovementOut], dependencies=[Depends(reader)])
def list_stock_movements(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    product_id: int | None = Query(default=None, gt=0),
    movement_type: StockMovementType | None = None,
    db: Session = Depends(get_db),
) -> list[StockMovement]:
    return stock_service.list_stock_movements(
        db,
        skip=skip,
        limit=limit,
        product_id=product_id,
        movement_type=movement_type,
    )


@router.get(
    "/{movement_id}",
    response_model=StockMovementOut,
    dependencies=[Depends(reader)],
)
def get_stock_movement(movement_id: int, db: Session = Depends(get_db)) -> StockMovement:
    return stock_service.get_stock_movement(db, movement_id)