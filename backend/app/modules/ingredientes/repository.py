from sqlmodel import Session, select
from app.core.repository import BaseRepository
from app.modules.ingredientes.models import Ingrediente
from datetime import datetime, timezone

class IngredienteRepository(BaseRepository[Ingrediente]):
    def __init__(self, session: Session) -> None:
        super().__init__(session, Ingrediente)

    def get_by_nombre(self, nombre: str) -> Ingrediente | None:
        return self.session.exec(
            select(Ingrediente).where(
                Ingrediente.nombre == nombre,
                Ingrediente.is_active == True
            )
        ).first()

    def get_active(self, offset: int = 0, limit: int = 20) -> list[Ingrediente]:
        return list(
            self.session.exec(
                select(Ingrediente)
                .where(Ingrediente.is_active == True)
                .offset(offset)
                .limit(limit)
            ).all()
        )

    def count_active(self) -> int:
        statement = select(Ingrediente).where(Ingrediente.is_active == True)
        results = self.session.exec(statement).all()
        return len(results)

    def delete(self, db_obj: Ingrediente) -> None:
        db_obj.is_active = False
        db_obj.deleted_at = datetime.now(timezone.utc)
        self.session.add(db_obj)