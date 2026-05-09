from sqlmodel import Session, select
from app.core.repository import BaseRepository
from app.modules.productos.models import Producto
from datetime import datetime, timezone

class ProductoRepository(BaseRepository[Producto]):
    def __init__(self, session: Session) -> None:
        super().__init__(session, Producto)

    def get_by_nombre(self, nombre: str) -> Producto | None:
        return self.session.exec(
            select(Producto).where(
                Producto.nombre == nombre,
                Producto.is_active == True
            )
        ).first()

    def get_active(self, offset: int = 0, limit: int = 20) -> list[Producto]:
        return list(
            self.session.exec(
                select(Producto)
                .where(Producto.is_active == True)
                .offset(offset)
                .limit(limit)
            ).all()
        )

    def count_active(self) -> int:
        statement = select(Producto).where(Producto.is_active == True)
        results = self.session.exec(statement).all()
        return len(results)

    def delete(self, db_obj: Producto) -> None:
        db_obj.is_active = False
        db_obj.deleted_at = datetime.now(timezone.utc)
        self.session.add(db_obj)