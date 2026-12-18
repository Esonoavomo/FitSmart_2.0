from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)


def test_home():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["application"] == "FITSMART 2.0"


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_exercises():
    response = client.get("/exercises")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_invalid_goal():
    response = client.post(
        "/optimize",
        json={
            "goal": "invalid",
            "level": "beginner",
            "equipment": ["none"],
            "sessions_per_week": 3
        }
    )

    assert response.status_code == 400
