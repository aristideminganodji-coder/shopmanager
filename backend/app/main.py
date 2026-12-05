from fastapi import FastAPI
from contextlib import asynccontextmanager

from app.core.database import Base, engine
from app.models import user as user_model
from app.routes.auth import router as auth_router
from app.routes.users import router as users_router
from app.routes.categories import router as categories_router
from app.routes.products import router as products_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="ShopManager", version="1.0.0", lifespan=lifespan)


app.include_router(auth_router)
app.include_router(users_router)
app.include_router(categories_router)
app.include_router(products_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}