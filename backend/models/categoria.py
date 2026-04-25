from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship

class Categoria(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True, max_length=50)
    
    # Relación 1:N con Producto
    productos: List["Producto"] = Relationship(back_populates="categoria")