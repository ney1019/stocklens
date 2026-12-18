import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

load_dotenv()

DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_NAME = os.getenv("DB_NAME", "stocklens")

SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# Activa SSL automáticamente cuando nos conectamos a Aiven en la nube
connect_args = {"ssl": {"ssl": {}}} if "aivencloud.com" in DB_HOST else {}

# Un único engine por proceso: las conexiones (TCP + TLS + auth contra Aiven) se
# reutilizan entre peticiones; cada request solo toma y devuelve una del pool.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args=connect_args,
    pool_size=5,
    max_overflow=10,
    pool_timeout=30,
    pool_pre_ping=True,   # evita errores si Aiven cerró una conexión inactiva
    pool_recycle=1800,    # renueva antes de los timeouts de inactividad del servidor/red
    pool_use_lifo=True,   # reutiliza la conexión más reciente (la "caliente")
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def precalentar_pool(n: int = 2) -> None:
    """Abre n conexiones al arrancar para que la primera carga (Dashboard pide 2
    endpoints en paralelo) no pague el handshake TLS con la BD remota."""
    from sqlalchemy import text
    conexiones = []
    try:
        for _ in range(n):
            c = engine.connect()
            c.execute(text("SELECT 1"))
            conexiones.append(c)
    except Exception:
        pass
    finally:
        for c in conexiones:
            c.close()  # vuelve al pool, no se cierra el socket


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()