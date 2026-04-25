from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship
from .ingrediente import ProductoIngrediente

class Producto(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=100)
    precio: float = Field(gt=0)
    categoria_id: int = Field(foreign_key="categoria.id")

    categoria: "Categoria" = Relationship(back_populates="productos")
    ingredientes: List["Ingrediente"] = Relationship(
        back_populates="productos", link_model=ProductoIngrediente
    )