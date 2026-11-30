from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime

class CategoryCreate(BaseModel):
    name: str = Field(min_length=3, max_length=50)
    description: str | None = Field(default=None, min_length=4, max_length=255)

class CategoryUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=3 , max_length=50)
    description: str | None = Field(default=None, min_length=4 , max_length=255)

    def has_changes(self) -> bool:
        return any(value is not None for value in self.model_dump().values())


class CategoryOut(BaseModel):
    id:int
    name:str
    description:str | None = None
    created_at: datetime 
    updated_at: datetime 

    model_config=ConfigDict(from_attributes=True)