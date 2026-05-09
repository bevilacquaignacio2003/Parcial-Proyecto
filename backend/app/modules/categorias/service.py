from datetime import datetime, timezone
from fastapi import HTTPException, status
from fastapi import HTTPException, status
from sqlmodel import Session
from app.modules.categorias.models import Categoria
from app.modules.categorias.repository import CategoriaRepository
from app.modules.categorias.schemas import CategoriaCreate, CategoriaUpdate, CategoriaList

class CategoriaService:
    def __init__(self, session: Session) -> None:
        self.repo = CategoriaRepository(session)

    def create(self, data: CategoriaCreate) -> Categoria:
        if self.repo.get_by_nombre(data.nombre):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ya existe una categoría con este nombre"
            )
        
        if data.parent_id:
            parent = self.repo.get_by_id(data.parent_id)
            if not parent:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="La categoría padre especificada no existe"
                )

        nueva_categoria = Categoria(**data.model_dump())
        return self.repo.add(nueva_categoria)

    def get_all(self, offset: int = 0, limit: int = 20) -> CategoriaList:
        categorias = self.repo.get_active(offset=offset, limit=limit)
        total = self.repo.count_active()
        return CategoriaList(data=categorias, total=total)

    def get_by_id(self, categoria_id: int) -> Categoria:
        categoria = self.repo.get_by_id(categoria_id)
        if not categoria or not categoria.is_active:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Categoría no encontrada"
            )
        return categoria

    def update(self, categoria_id: int, data: CategoriaUpdate) -> Categoria:
        categoria_db = self.get_by_id(categoria_id)
        
        update_data = data.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(categoria_db, key, value)
            
        return self.repo.add(categoria_db)

def soft_delete(self, categoria_id: int) -> None:
        """Borrado lógico de la categoría."""
        with CategoriaUnitOfWork(self._session) as uow:
            categoria = self._get_or_404(uow, categoria_id)
            categoria.is_active = False
            categoria.deleted_at = datetime.now(timezone.utc)
            uow.categorias.add(categoria)