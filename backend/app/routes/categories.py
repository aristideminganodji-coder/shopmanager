from fastapi import APIRouter, HTTPException, Depends, status, Response
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db
from app.deps import get_current_user

from typing import List

router = APIRouter(
    prefix="/categories",
    tags=['Category']
)

@router.get("/", response_model=List[schemas.CategoryOut])
def get_categories(
    db: Session = Depends(get_db),
    skip: int=0,
    limit: int=10,
    current_user: models.User=Depends(get_current_user)
):
    categories = db.query(models.Category).offset(skip).limit(limit).all()
    return categories

@router.get("/{category_id}", response_model=schemas.CategoryOut)
def get_category(
    category_id: int,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    category = db.query(models.Category).filter(models.Category.id==category_id).first()
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    return category

@router.post("/", status_code=status.HTTP_201_CREATED,response_model=schemas.CategoryOut)
def create_category(
    category: schemas.CategoryCreate,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    new_category = models.Category(**category.model_dump())
    db.add(new_category)
    db.commit()
    db.refresh(new_category)

    return new_category

@router.put("/{category_id}", response_model=schemas.CategoryOut)
def put_category(
    category_id: int,
    category_update: schemas.CategoryUpdate,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    category_query = db.query(models.Category).filter(models.Category.id == category_id)
    category = category_query.first()

    if category == None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"category with id:{category_id} does not exist"
        )

    update_data = category_update.model_dump(exclude_unset=True)
    category_query.update(update_data, synchronize_session=False)

    db.commit()

    return category_query.first()

@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(
    category_id: int,
    db: Session=Depends(get_db),
    current_user: models.User=Depends(get_current_user)
):
    category_query = db.query(models.Category).filter(models.Category.id == category_id)
    category = category_query.first()

    if category ==  None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"category with id:{category_id} does not exist"
        )

    category_query.delete(synchronize_session=False)
    db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)
