from typing import Optional, List
from sqlmodel import SQLModel, Field

class CategoriaCreate(SQLModel):
    nombre: str = Field(min_length=2, max_length=100)
    descripcion: Optional[str] = None
    imagen_url: Optional[str] = None
    parent_id: Optional[int] = None

class CategoriaUpdate(SQLModel):
    nombre: Optional[str] = Field(default=None, min_length=2, max_length=100)
    descripcion: Optional[str] = None
    imagen_url: Optional[str] = None
    parent_id: Optional[int] = None
    is_active: Optional[bool] = None

class CategoriaPublic(SQLModel):
    id: int
    nombre: str
    descripcion: Optional[str] = None
    imagen_url: Optional[str] = None
    parent_id: Optional[int] = None
    is_active: bool
    children: List["CategoriaPublic"] = []

class CategoriaList(SQLModel):
    data: List[CategoriaPublic]
    total: int

CategoriaPublic.model_rebuild()