from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from database import get_session
from models.producto import Producto
from typing import List

router = APIRouter(prefix="/productos", tags=["Productos"])

@router.post("/", response_model=Producto)
def crear_producto(producto: Producto, session: Session = Depends(get_session)):
    session.add(producto)
    session.commit()
    session.refresh(producto)
    return producto

@router.get("/", response_model=List[Producto])
def listar_productos(session: Session = Depends(get_session)):
    return session.exec(select(Producto)).all()

@router.delete("/{producto_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_producto(producto_id: int, session: Session = Depends(get_session)):
    db_prod = session.get(Producto, producto_id)
    if not db_prod:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    session.delete(db_prod)
    session.commit()
    return None