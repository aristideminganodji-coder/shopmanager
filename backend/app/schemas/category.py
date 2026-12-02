from pydantic import BaseModel, ConfigDict, Field, model_validator


class CategoryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    description: str = Field(default="", max_length=255)


class CategoryUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    description: str | None = Field(default=None, max_length=255)

    @model_validator(mode="after")
    def validate_changes(self) -> "CategoryUpdate":
        if not self.model_fields_set:
            raise ValueError("Au moins un champ doit être fourni.")
        if any(value is None for value in self.model_dump(exclude_unset=True).values()):
            raise ValueError("Les champs fournis ne peuvent pas être null.")
        return self


class CategoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str