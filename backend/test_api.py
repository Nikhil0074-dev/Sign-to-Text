import os, tempfile
os.environ["DB_PATH"] = os.path.join(tempfile.mkdtemp(), "t.db")
os.environ["API_KEY"] = "test"
from fastapi.testclient import TestClient
from app.main import app
c = TestClient(app)

def test_api():
    assert c.get("/api/v1/health").json() == {"status": "ok"}
    assert len(c.get("/api/v1/gestures").json()) == 52
    assert c.post("/api/v1/feedback", json=[{"predicted": "A", "corrected": "S"}]).status_code == 201
    assert c.post("/api/v1/feedback", json=[{"predicted": "x", "corrected": "S"}]).status_code == 422
    assert c.get("/api/v1/analytics").status_code == 401
    assert c.get("/api/v1/analytics", headers={"x-api-key": "test"}).json()[0]["count"] == 1
    preflight = c.options("/api/v1/analytics", headers={
        "Origin": "http://localhost:5173",
        "Access-Control-Request-Method": "GET",
        "Access-Control-Request-Headers": "x-api-key",
    })
    assert preflight.status_code == 200
    assert "x-api-key" in preflight.headers["access-control-allow-headers"].lower()
