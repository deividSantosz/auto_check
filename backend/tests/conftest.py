import pytest, os
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlmodel import SQLModel, create_engine, Session

from app.models.car import Car
from app.routers import car_router
from app.database import get_session

DB_PATH = "/tmp/autocheck_test.db"

def get_test_engine():
    try:
        os.unlink(DB_PATH)
    except FileNotFoundError:
        pass
    return create_engine(f"sqlite:///{DB_PATH}", echo=False)

@pytest.fixture(scope="session")
def test_engine():
    engine = get_test_engine()
    SQLModel.metadata.create_all(engine)
    yield engine
    SQLModel.metadata.drop_all(engine)
    try:
        os.unlink(DB_PATH)
    except FileNotFoundError:
        pass

@pytest.fixture
def app(test_engine):
    _app = FastAPI()
    _app.include_router(car_router.router)
    def _override():
        with Session(test_engine) as s:
            yield s
    _app.dependency_overrides[get_session] = _override
    return _app

@pytest.fixture
def client(app):
    return TestClient(app)
