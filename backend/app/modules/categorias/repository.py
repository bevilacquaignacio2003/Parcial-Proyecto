from sqlmodel import Session, select
from app.core.repository import BaseRepository
from app.modules.categorias.models import Categoria
from datetime import datetime, timezone

class CategoriaRepository(BaseRepository[Categoria]):
    def __init__(self, session: Session) -> None:
        super().__init__(session, Categoria)

    def get_by_nombre(self, nombre: str) -> Categoria | None:
        return self.session.exec(
            select(Categoria).where(
                Categoria.nombre == nombre,
                Categoria.is_active == True
            )
        ).first()

    def get_active(self, offset: int = 0, limit: int = 20) -> list[Categoria]:
        return list(
            self.session.exec(
                select(Categoria)
                .where(Categoria.is_active == True)
                .offset(offset)
                .limit(limit)
            ).all()
        )

    def get_by_parent(self, parent_id: int) -> list[Categoria]:
        return list(
            self.session.exec(
                select(Categoria).where(
                    Categoria.parent_id == parent_id,
                    Categoria.is_active == True
                )
            ).all()
        )

    def count_active(self) -> int:
        statement = select(Categoria).where(Categoria.is_active == True)
        results = self.session.exec(statement).all()
        return len(results)

    def delete(self, db_obj: Categoria) -> None:
        db_obj.is_active = False
        db_obj.deleted_at = datetime.now(timezone.utc)
        self.session.add(db_obj)