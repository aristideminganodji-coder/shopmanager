from fastapi import APIRouter, HTTPException, status, Response, Depends
from sqlalchemy.orm import Session

from app import models,schemas
from app.core.database import get_db
from app.deps import get_current_user

from typing import List

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)

@router.get("/", response_model=List[schemas.ProductOut])
def get_products(
    db: Session=Depends(get_db),
    skip: int=0,
    limit: int=10,
    current_user: models.User=Depends(get_current_user)
):
    products = db.query(models.Product).offset(skip).limit(limit).all()
    return products 

@router.get("/{product_id}", response_model=schemas.ProductOut)
def get_product(
    product_id: int,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()

    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )

    return product

@router.post("/", status_code=status.HTTP_201_CREATED, response_model=schemas.ProductOut)
def create_product(
    product: schemas.ProductCreate,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    new_product = models.Product(**product.model_dump())
    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product

@router.put("/{product_id}", response_model=schemas.ProductOut)
def put_product(
    product_id: int,
    product_update: schemas.ProductUpdate,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    product_query = db.query(models.Product).filter(models.Product.id == product_id)
    product = product_query.first()

    if product == None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product with id:{product_id} does not exist"
        )

    update_data = product_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(product, key, value) # on met l'objet en memoire

    db.commit()
    db.refresh(product)

    return product

@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(
    product_id: int,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()

    if product == None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product with id{product_id} does not exist"
        )

    db.delete(product)
    db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)