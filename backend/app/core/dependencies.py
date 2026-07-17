from typing import Generator
from app.db.session import SessionLocal


def get_db() -> Generator:
    """
    FastAPI dependency that provides a database session.
    Ensures the session is closed after the request is finished.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
