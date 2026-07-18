import pytest
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

from app.core.config import settings
from app.core.dependencies import get_db
from app.db.base import Base
from app.main import app


@pytest.fixture(scope="function")
def db_session():
    """
    Fixture that provides an isolated database session for tests.
    Ensures target tables are created, yields the session, and clears the table before and after test execution.
    """
    engine = create_engine(settings.DATABASE_URL)
    Base.metadata.create_all(bind=engine)
    
    Session = sessionmaker(bind=engine)
    
    # Pre-test cleanup to avoid pollution from prior manual database records
    pre_clean_session = Session()
    try:
        pre_clean_session.execute(text("DELETE FROM users;"))
        pre_clean_session.execute(text("DELETE FROM products;"))
        pre_clean_session.commit()
    except Exception:
        pre_clean_session.rollback()
    finally:
        pre_clean_session.close()
    
    session = Session()
    try:
        yield session
    finally:
        session.close()
        # Post-test cleanup
        clean_session = Session()
        try:
            clean_session.execute(text("DELETE FROM users;"))
            clean_session.execute(text("DELETE FROM products;"))
            clean_session.commit()
        except Exception:
            clean_session.rollback()
        finally:
            clean_session.close()


@pytest.fixture(scope="function")
def client(db_session):
    """
    Fixture that provides a FastAPI TestClient configured to use our test database session override.
    """
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    from fastapi.testclient import TestClient
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
