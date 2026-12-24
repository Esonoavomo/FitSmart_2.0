import sqlite3
from pathlib import Path
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter(prefix="/training", tags=["Training"])

DB = Path(__file__).resolve().parent.parent / "fitsmart.db"


def connect():
    db = sqlite3.connect(DB)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def initialize():
    sql = (
        Path(__file__).resolve().parent.parent
        / "database"
        / "training_v2.sql"
    )

    db = connect()
    try:
        db.executescript(sql.read_text(encoding="utf-8"))
        db.commit()
    finally:
        db.close()


class TrainingRecord(BaseModel):
    user_id: int = Field(gt=0)
    exercise_id: int = Field(gt=0)
    weight_kg: float = Field(ge=0)
    sets_done: int = Field(gt=0)
    reps_done: int = Field(gt=0)


@router.get("/exercises")
def get_exercises(
    muscle: str = "",
    level: str = ""
):
    initialize()

    db = connect()

    try:
        query = "SELECT * FROM exercise_catalog_v2 WHERE 1=1"
        params = []

        if muscle:
            query += " AND muscle_group = ?"
            params.append(muscle)

        if level:
            query += " AND level = ?"
            params.append(level)

        rows = db.execute(query, params).fetchall()

        return [dict(row) for row in rows]

    finally:
        db.close()


@router.post("/log")
def save_training(record: TrainingRecord):
    initialize()

    db = connect()

    try:
        exercise = db.execute(
            "SELECT id FROM exercise_catalog_v2 WHERE id = ?",
            (record.exercise_id,)
        ).fetchone()

        if not exercise:
            raise HTTPException(
                status_code=404,
                detail="Ejercicio no encontrado"
            )

        db.execute("""
            INSERT INTO training_log_v2
            (user_id, exercise_id, weight_kg,
             sets_done, reps_done)
            VALUES (?, ?, ?, ?, ?)
        """, (
            record.user_id,
            record.exercise_id,
            record.weight_kg,
            record.sets_done,
            record.reps_done
        ))

        db.commit()

        return {"message": "Entrenamiento guardado"}

    finally:
        db.close()


@router.get("/history/{user_id}")
def get_history(user_id: int):
    initialize()

    db = connect()

    try:
        rows = db.execute("""
            SELECT
                l.*,
                e.name,
                e.muscle_group,
                e.level
            FROM training_log_v2 l
            JOIN exercise_catalog_v2 e
            ON l.exercise_id = e.id
            WHERE l.user_id = ?
            ORDER BY l.training_date DESC, l.id DESC
        """, (user_id,)).fetchall()

        return [dict(row) for row in rows]

    finally:
        db.close()
