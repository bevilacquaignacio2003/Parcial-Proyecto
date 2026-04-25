from typing import Optional, List, Annotated
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Field, SQLModel, Session, create_engine, select, Relationship

sqlite_url = "postgresql://postgres:nacho123@localhost:5432/parcial_db"
engine = create_engine(sqlite_url, echo=True)


class ProductoIngrediente(SQLModel, table=True):
    producto_id: Optional[int] = Field(default=None, foreign_key="producto.id", primary_key=True)
    ingrediente_id: Optional[int] = Field(default=None, foreign_key="ingrediente.id", primary_key=True)

class Categoria(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True, min_length=3)
    productos: List["Producto"] = Relationship(back_populates="categoria")

class Ingrediente(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(min_length=2)
    productos: List["Producto"] = Relationship(back_populates="ingredientes", link_model=ProductoIngrediente)

class Producto(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(min_length=2)
    precio: float = Field(gt=0)
    categoria_id: int = Field(foreign_key="categoria.id")
    
    categoria: Optional[Categoria] = Relationship(back_populates="productos")
    ingredientes: List[Ingrediente] = Relationship(back_populates="productos", link_model=ProductoIngrediente)

app = FastAPI(title="Parcial Fullstack API")

app = FastAPI(title="Parcial Fullstack API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"], 
    allow_headers=["*"], 
)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

def get_db():
    with Session(engine) as session:
        yield session

@app.get("/categorias/", response_model=List[Categoria])
def leer_categorias(db: Session = Depends(get_db)):
    return db.exec(select(Categoria)).all()

@app.post("/categorias/", response_model=Categoria)
def crear_categoria(categoria: Categoria, db: Session = Depends(get_db)):
    db.add(categoria)
    db.commit()
    db.refresh(categoria)
    return categoria

@app.delete("/categorias/{id}")
def borrar_categoria(id: int, db: Session = Depends(get_db)):
    cat = db.get(Categoria, id)
    if not cat: raise HTTPException(status_code=404)
    db.delete(cat)
    db.commit()
    return {"ok": True}

@app.get("/ingredientes/", response_model=List[Ingrediente])
def leer_ingredientes(db: Session = Depends(get_db)):
    return db.exec(select(Ingrediente)).all()

@app.post("/ingredientes/", response_model=Ingrediente)
def crear_ingrediente(ingrediente: Ingrediente, db: Session = Depends(get_db)):
    db.add(ingrediente)
    db.commit()
    db.refresh(ingrediente)
    return ingrediente

@app.get("/productos/", response_model=List[Producto])
def leer_productos(
    db: Session = Depends(get_db),
    limit: Annotated[int, Query(le=100)] = 100
):
    return db.exec(select(Producto).limit(limit)).all()

@app.post("/productos/", response_model=Producto)
def crear_producto(producto: Producto, db: Session = Depends(get_db)):
    db.add(producto)
    db.commit()
    db.refresh(producto)
    return producto

@app.put("/productos/{id}", response_model=Producto)
def editar_producto(id: int, data: Producto, db: Session = Depends(get_db)):
    db_prod = db.get(Producto, id)
    if not db_prod: raise HTTPException(status_code=404)
    obj_data = data.dict(exclude_unset=True)
    for key, value in obj_data.items():
        setattr(db_prod, key, value)
    db.add(db_prod)
    db.commit()
    db.refresh(db_prod)
    return db_prod

@app.delete("/productos/{id}")
def borrar_producto(id: int, db: Session = Depends(get_db)):
    prod = db.get(Producto, id)
    if not prod: raise HTTPException(status_code=404)
    db.delete(prod)
    db.commit()
    return {"ok": True}