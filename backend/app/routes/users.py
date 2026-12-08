from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import hash_password
from app.deps import require_roles
from app.models.user import User, UserRole
from app.schemas.user import UserCreate, UserOut, UserUpdate


router = APIRouter(prefix="/users", tags=["users"])

owner_only = require_roles(UserRole.PROPRIETAIRE)


def _has_other_active_owner(db: Session, user: User) -> bool:
    return db.scalar(
        select(User.id)
        .where(
            User.role == UserRole.PROPRIETAIRE,
            User.is_active.is_(True),
            User.id != user.id,
        )
        .limit(1)
    ) is not None


@router.get("", response_model=list[UserOut], dependencies=[Depends(owner_only)])
def list_users(db: Session = Depends(get_db)) -> list[User]:
    return list(db.scalars(select(User).order_by(User.username)))


@router.post("", response_model=UserOut, status_code=status.HTTP_201_CREATED, dependencies=[Depends(owner_only)])
def create_user(payload: UserCreate, db: Session = Depends(get_db)) -> User:
    if db.scalar(select(User).where(User.username == payload.username)) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Ce nom d’utilisateur existe déjà")

    user = User(
        username=payload.username,
        full_name=payload.full_name,
        hashed_password=hash_password(payload.password),
        role=payload.role,
        is_active=True,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.patch("/{user_id}", response_model=UserOut, dependencies=[Depends(owner_only)])
def update_user(user_id: int, payload: UserUpdate, db: Session = Depends(get_db)) -> User:
    if not payload.has_changes():
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Aucune modification fournie")

    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Utilisateur n'existe pas")

    next_role = payload.role if payload.role is not None else user.role
    next_is_active = payload.is_active if payload.is_active is not None else user.is_active
    if (
        user.role == UserRole.PROPRIETAIRE
        and user.is_active
        and (next_role != UserRole.PROPRIETAIRE or not next_is_active)
        and not _has_other_active_owner(db, user)
    ):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Le dernier propriétaire actif ne peut pas être désactivé ou rétrogradé",
        )

    if payload.username is not None:
        existing = db.scalar(select(User).where(User.username == payload.username, User.id != user_id))
        if existing is not None:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Ce nom d’utilisateur existe déjà")
        user.username = payload.username
    if payload.full_name is not None:
        user.full_name = payload.full_name
    if payload.password is not None:
        user.hashed_password = hash_password(payload.password)
    if payload.role is not None:
        user.role = payload.role
    if payload.is_active is not None:
        user.is_active = payload.is_active

    db.commit()
    db.refresh(user)
    return user


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(owner_only)])
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.PROPRIETAIRE)),
) -> None:
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Utilisateur introuvable")
    if user.id == current_user.id:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Vous ne pouvez pas supprimer votre propre compte")
    if (
        user.role == UserRole.PROPRIETAIRE
        and user.is_active
        and not _has_other_active_owner(db, user)
    ):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Le dernier propriétaire actif ne peut pas être désactivé",
        )
    user.is_active = False
    db.commit()