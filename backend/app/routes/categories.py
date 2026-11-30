from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.database import get_db
from app.deps import get_current_user
from app import models,schemas

router = APIRouter(prefix="/categories", tags=["Categories"])

@router.get("/", response_model=list[schemas.CategoryOut])
def get_categories(db:Session = Depends(get_db), skip: int=0, limit: int=10, current_user: int = Depends(get_current_user)):
    return db.query(models.Category).offset(skip).limit(limit).all()

@router.get("/{category_id}", response_model=schemas.CategoryOut)
def get_cathegory(category_id: int,db: Session = Depends(get_db),current_user: int = Depends(get_current_user)):
    category = db.query(models.Category).filter(models.Category.id==category_id).first()
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    return category

@router.post("/", status_code=status.HTTP_201_CREATED, response_model=schemas.CategoryOut)
def create_category(category: schemas.CategoryCreate, db: Session = Depends(get_db), current_user: int = Depends(get_current_user)):
    new_category = models.Category(**category.model_dump())
    db.add(new_category)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Cet category existe deja"
        )
    db.refresh(new_category)

@router.put("/{category_id}", response_model=schemas.CategoryOut)
def put_category(
    category_id: int,
    category_update: schemas.CategoryUpdate,
    db: Session=Depends(get_db),
    current_user: int=Depends(get_current_user)
):
    category_query = db.query(models.Categroy).filter(models.Category.id == category_id)
    category = category_query.first()

    if category == None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"category with id:{id} does not exist"
        )

    category_query.update(category_update.model_dump(),
    synchronize_session=False)

    db.commit()

    return category_query.first()


@router.delete("/{category_id}", satus_code=status.HTTP_204_NO_CONTENT)
def delete_category(
    category_id: int,
    db: Session = Depends(get_db),
    current_user: int = Depends(get_current_user)
):
    category_query = db.query(models.Category).filter(models.Category.id == category_id)
    category = category_query

    if category == None:
        raise http