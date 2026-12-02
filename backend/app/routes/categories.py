from fastapi import APIRouter, Depends, Query, Response, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.deps import STOCK_ROLES, require_roles
from app.models.category import Category
from app.models.user import UserRole
from app.schemas.category import CategoryCreate, CategoryOut, CategoryUpdate
from app.services import category_service


router = APIRouter(prefix="/categories", tags=["categories"])
read_access = require_roles(*UserRole)
write_access = require_roles(*STOCK_ROLES)


@router.get("", response_model=list[CategoryOut], dependencies=[Depends(read_access)])
def list_categories(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    db: Session = Depends(get_db),
) -> list[Category]:
    return category_service.list_categories(db, skip=skip, limit=limit)


@router.get("/{category_id}", response_model=CategoryOut, dependencies=[Depends(read_access)])
def get_category(category_id: int, db: Session = Depends(get_db)) -> Category:
    return category_service.get_category(db, category_id)


@router.post(
    "",
    response_model=CategoryOut,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(write_access)],
)
def create_category(payload: CategoryCreate, db: Session = Depends(get_db)) -> Category:
    return category_service.create_category(db, payload)


@router.patch("/{category_id}", response_model=CategoryOut, dependencies=[Depends(write_access)])
def update_category(
    category_id: int,
    payload: CategoryUpdate,
    db: Session = Depends(get_db),
) -> Category:
    return category_service.update_category(db, category_id, payload)


@router.delete(
    "/{category_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(write_access)],
)
def delete_category(category_id: int, db: Session = Depends(get_db)) -> Response:
    category_service.delete_category(db, category_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)