"""Optional service. Receives labels only: never video, landmarks or translated text."""
import json, os, pathlib, sqlite3
from contextlib import closing
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

DB = os.getenv("DB_PATH", "feedback.db")
MODELS = pathlib.Path(__file__).parents[2] / "public" / "models"
SIGNS = [*"ABCDEFGHIJKLMNOPQRSTUVWXYZ", *"0123456789", "Hello", "Goodbye", "Yes", "No", "Please",
         "Thank you", "Sorry", "Help", "Stop", "What", "Where", "Who", "Food", "Water", "Home", "Work"]

app = FastAPI(title="Sign to Text API")
app.add_middleware(CORSMiddleware, allow_origins=os.getenv("ORIGINS", "http://localhost:5173").split(","),
                   allow_methods=["GET", "POST"], allow_headers=["Content-Type", "X-API-Key"])

class Feedback(BaseModel):
    predicted: str = Field(max_length=20)
    corrected: str = Field(max_length=20)

def db():
    con = sqlite3.connect(DB)
    con.execute("CREATE TABLE IF NOT EXISTS feedback(predicted TEXT, corrected TEXT)")
    return con

@app.get("/api/v1/health")
def health():
    return {"status": "ok"}

@app.get("/api/v1/gestures")
def gestures():
    return SIGNS

@app.get("/api/v1/models")
def models():
    return {k: json.loads((MODELS / k / "labels.json").read_text())
            for k in ("static", "dynamic") if (MODELS / k / "labels.json").exists()}

@app.post("/api/v1/feedback", status_code=201)
def add_feedback(items: list[Feedback]):
    if len(items) > 100 or any(i.predicted not in SIGNS or i.corrected not in SIGNS for i in items):
        raise HTTPException(422, "Unknown sign or too many items")
    with closing(db()) as con, con:
        con.executemany("INSERT INTO feedback VALUES (?, ?)", [(i.predicted, i.corrected) for i in items])
    return {"saved": len(items)}

@app.get("/api/v1/analytics")
def analytics(x_api_key: str = Header(default="")):
    key = os.getenv("API_KEY")
    if not key or x_api_key != key:
        raise HTTPException(401, "API key required")
    with closing(db()) as con:
        rows = con.execute("SELECT predicted, corrected, COUNT(*) FROM feedback GROUP BY 1, 2 ORDER BY 3 DESC").fetchall()
    return [{"predicted": p, "corrected": c, "count": n} for p, c, n in rows]
