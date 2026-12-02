from fastapi import APIRouter, Depends, Query, Response, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.deps import STOCK_ROLES, require_roles
from app.models.product import Product
from app.models.user import UserRole
from app.schemas.product import ProductCreate, ProductOut, ProductUpdate
from app.services import product_service


router = APIRouter(prefix="/products", tags=["products"])
read_access = require_roles(*UserRole)
write_access = require_roles(*STOCK_ROLES)


@router.get("", response_model=list[ProductOut], dependencies=[Depends(read_access)])
def list_products(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    category_id: int | None = Query(default=None, gt=0),
    search: str | None = Query(default=None, min_length=1, max_length=100),
    db: Session = Depends(get_db),
) -> list[Product]:
    return product_service.list_products(
        db,
        skip=skip,
        limit=limit,
        category_id=category_id,
        search=search,
    )


@router.get("/{product_id}", response_model=ProductOut, dependencies=[Depends(read_access)])
def get_product(product_id: int, db: Session = Depends(get_db)) -> Product:
    return product_service.get_product(db, product_id)


@router.post(
    "",
    response_model=ProductOut,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(write_access)],
)
def create_product(payload: ProductCreate, db: Session = Depends(get_db)) -> Product:
    return product_service.create_product(db, payload)


@router.patch("/{product_id}", response_model=ProductOut, dependencies=[Depends(write_access)])
def update_product(
    product_id: int,
    payload: ProductUpdate,
    db: Session = Depends(get_db),
) -> Product:
    return product_service.update_product(db, product_id, payload)


@router.delete(
    "/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(write_access)],
)
def delete_product(product_id: int, db: Session = Depends(get_db)) -> Response:
    product_service.delete_product(db, product_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)