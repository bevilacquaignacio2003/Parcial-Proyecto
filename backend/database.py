from sqlmodel import create_engine, Session, SQLModel

# Usamos 127.0.0.1 para evitar problemas de resolución de nombres en Windows
DATABASE_URL = "postgresql://postgres:nacho123@127.0.0.1:5432/parcial_db"

# El argumento 'client_encoding' ayuda a evitar el error de UTF-8 que te salió
engine = create_engine(
    DATABASE_URL, 
    connect_args={"options": "-c client_encoding=utf8"}
)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session