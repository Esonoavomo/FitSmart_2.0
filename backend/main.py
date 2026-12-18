import sqlite3
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List

app = FastAPI(
    title="FITSMART API",
    description="Smart Fitness Optimization Platform",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

BASE_DIR = Path(__file__).resolve().parent.parent
DATABASE_DIR = BASE_DIR / "database"
DATABASE_PATH = DATABASE_DIR / "fitsmart.db"
SCHEMA_PATH = DATABASE_DIR / "schema.sql"


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    DATABASE_DIR.mkdir(exist_ok=True)

    with get_connection() as connection:
        schema = SCHEMA_PATH.read_text(encoding="utf-8")
        connection.executescript(schema)


class WorkoutRequest(BaseModel):
    goal: str = "fitness"
    level: str = "beginner"
    equipment: List[str] = ["none"]
    sessions_per_week: int = Field(default=3, ge=1, le=6)


@app.on_event("startup")
def startup():
    initialize_database()


@app.get("/")
def home():
    return {
        "application": "FITSMART 2.0",
        "status": "online"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/exercises")
def get_exercises():
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT * FROM exercises ORDER BY id"
        ).fetchall()

    return [dict(row) for row in rows]


@app.post("/optimize")
def create_workout(request: WorkoutRequest):

    if request.goal not in ["fitness", "muscle_gain", "weight_loss"]:
        raise HTTPException(status_code=400, detail="Invalid goal")

    if request.level not in ["beginner", "intermediate", "advanced"]:
        raise HTTPException(status_code=400, detail="Invalid level")

    with get_connection() as connection:
        exercises = connection.execute(
            "SELECT * FROM exercises"
        ).fetchall()

    ranked = []

    for exercise in exercises:
        item = dict(exercise)

        if item["equipment"] not in request.equipment:
            continue

        score = 2

        if item["difficulty"] == request.level:
            score += 3

        if request.goal == "muscle_gain" and item["exercise_type"] == "strength":
            score += 4

        elif request.goal == "weight_loss" and item["exercise_type"] == "cardio":
            score += 4

        elif request.goal == "fitness" and item["muscle_group"] == "full_body":
            score += 4

        ranked.append((score, item))

    ranked.sort(key=lambda item: item[0], reverse=True)

    selected = [item[1] for item in ranked]

    if not selected:
        raise HTTPException(
            status_code=404,
            detail="No exercises match the selected equipment"
        )

    plan = []

    for index in range(request.sessions_per_week):
        session_exercises = selected[index::request.sessions_per_week][:3]

        plan.append({
            "session": index + 1,
            "exercises": session_exercises
        })

    return {
        "goal": request.goal,
        "level": request.level,
        "sessions_per_week": request.sessions_per_week,
        "optimized_plan": plan
    }
