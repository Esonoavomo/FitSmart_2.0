
import sqlite3
from pathlib import Path
from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from analytics.metrics import (
    calculate_training_stats,
    calculate_progress
)

from ml.ml_model import WorkoutMLModel


# APPLICATION
app = FastAPI(
    title="FITSMART 2.0",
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


# DATABASE
BASE_DIR = Path(__file__).resolve().parent.parent
DATABASE_DIR = BASE_DIR / "database"
DATABASE_PATH = DATABASE_DIR / "fitsmart.db"
SCHEMA_PATH = DATABASE_DIR / "schema.sql"
SEED_PATH = DATABASE_DIR / "seed.sql"


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    DATABASE_DIR.mkdir(exist_ok=True)

    with get_connection() as connection:
        connection.executescript(
            SCHEMA_PATH.read_text(encoding="utf-8")
        )

        exercise_count = connection.execute(
            "SELECT COUNT(*) FROM exercises"
        ).fetchone()[0]

        if exercise_count == 0 and SEED_PATH.exists():
            connection.executescript(
                SEED_PATH.read_text(encoding="utf-8")
            )


@app.on_event("startup")
def startup():
    initialize_database()


# MACHINE LEARNING
ml_model = WorkoutMLModel()


# REQUEST MODELS
class WorkoutRequest(BaseModel):
    goal: str = "fitness"
    level: str = "beginner"
    equipment: List[str] = Field(default_factory=lambda: ["none"])
    sessions_per_week: int = Field(default=3, ge=1, le=6)


class ProgressRequest(BaseModel):
    previous: float = Field(ge=0)
    current: float = Field(ge=0)


# HOME
@app.get("/")
def home():
    return {
        "application": "FITSMART 2.0",
        "status": "online",
        "version": "2.0.0"
    }


# HEALTH
@app.get("/health")
def health():
    return {"status": "healthy"}


# EXERCISES
@app.get("/exercises")
def get_exercises():
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT * FROM exercises ORDER BY id"
        ).fetchall()

    return [dict(row) for row in rows]


# WORKOUT OPTIMIZER
@app.post("/optimize")
def create_workout(request: WorkoutRequest):

    if request.goal not in [
        "fitness", "muscle_gain", "weight_loss"
    ]:
        raise HTTPException(400, "Invalid goal")

    if request.level not in [
        "beginner", "intermediate", "advanced"
    ]:
        raise HTTPException(400, "Invalid level")

    with get_connection() as connection:
        exercises = connection.execute(
            "SELECT * FROM exercises"
        ).fetchall()

    ranked = []

    for row in exercises:
        exercise = dict(row)

        if exercise["equipment"] not in request.equipment:
            continue

        score = 2

        if exercise["difficulty"] == request.level:
            score += 3

        if (
            request.goal == "muscle_gain"
            and exercise["exercise_type"] == "strength"
        ):
            score += 4

        elif (
            request.goal == "weight_loss"
            and exercise["exercise_type"] == "cardio"
        ):
            score += 4

        elif (
            request.goal == "fitness"
            and exercise["muscle_group"] == "full_body"
        ):
            score += 4

        ranked.append((score, exercise))

    ranked.sort(key=lambda item: item[0], reverse=True)

    selected = [item[1] for item in ranked]

    if not selected:
        raise HTTPException(
            404,
            "No exercises match the selected equipment"
        )

    plan = []

    for index in range(request.sessions_per_week):
        session_exercises = selected[
            index::request.sessions_per_week
        ][:3]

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


# ANALYTICS
@app.post("/analytics")
def training_analytics(data: list):
    return calculate_training_stats(data)


@app.post("/analytics/progress")
def progress_analysis(data: ProgressRequest):
    return {
        "progress_percentage": calculate_progress(
            data.previous,
            data.current
        )
    }


# MACHINE LEARNING STATUS
@app.get("/ml/status")
def machine_learning_status():
    return ml_model.get_status()
