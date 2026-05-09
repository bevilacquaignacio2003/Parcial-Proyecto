from typing import Optional, List
from sqlmodel import SQLModel, Field

class ProductoCreate(SQLModel):
    nombre: str = Field(min_length=2, max_length=150)
    descripcion: Optional[str] = None
    precio: float = Field(ge=0.0)
    stock: int = Field(default=0, ge=0)
    imagen_url: Optional[str] = None
    categoria_ids: List[int] = Field(default_factory=list)
    ingrediente_ids: List[int] = Field(default_factory=list)

class ProductoUpdate(SQLModel):
    nombre: Optional[str] = Field(default=None, min_length=2, max_length=150)
    descripcion: Optional[str] = None
    precio: Optional[float] = Field(default=None, ge=0.0)
    stock: Optional[int] = Field(default=None, ge=0)
    imagen_url: Optional[str] = None
    is_active: Optional[bool] = None
    categoria_ids: Optional[List[int]] = None
    ingrediente_ids: Optional[List[int]] = None

class IngredienteBasica(SQLModel):
    id: int
    nombre: str

class CategoriaBasica(SQLModel):
    id: int
    nombre: str

class ProductoPublic(SQLModel):
    id: int
    nombre: str
    descripcion: Optional[str] = None
    precio: float
    stock: int = 0
    imagen_url: Optional[str] = None
    is_active: bool
    categorias: List[CategoriaBasica] = Field(default_factory=list)
    ingrediente_ids: List[int] = Field(default_factory=list)

class ProductoList(SQLModel):
    data: List[ProductoPublic]
    total: int