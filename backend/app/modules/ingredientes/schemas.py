from typing import Optional, List
from sqlmodel import SQLModel, Field

class IngredienteCreate(SQLModel):
    nombre: str = Field(min_length=2, max_length=150)

class IngredienteUpdate(SQLModel):
    nombre: Optional[str] = Field(default=None, min_length=2, max_length=150)
    is_active: Optional[bool] = None

class IngredientePublic(SQLModel):
    id: int
    nombre: str
    is_active: bool

class IngredienteList(SQLModel):
    data: List[IngredientePublic]
    total: int