
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List

app = FastAPI(
    title="FITSMART API",
    description="Intelligent Fitness Optimization Platform",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

EXERCISES = [
    {"name": "Push-ups", "muscle": "chest", "type": "strength", "equipment": "none", "level": "beginner"},
    {"name": "Squats", "muscle": "legs", "type": "strength", "equipment": "none", "level": "beginner"},
    {"name": "Plank", "muscle": "core", "type": "core", "equipment": "none", "level": "beginner"},
    {"name": "Lunges", "muscle": "legs", "type": "strength", "equipment": "none", "level": "intermediate"},
    {"name": "Dumbbell Row", "muscle": "back", "type": "strength", "equipment": "dumbbells", "level": "intermediate"},
    {"name": "Jumping Jacks", "muscle": "full_body", "type": "cardio", "equipment": "none", "level": "beginner"},
    {"name": "Burpees", "muscle": "full_body", "type": "cardio", "equipment": "none", "level": "advanced"}
]


class WorkoutRequest(BaseModel):
    goal: str = "fitness"
    level: str = "beginner"
    equipment: List[str] = ["none"]
    sessions_per_week: int = Field(default=3, ge=1, le=6)


def calculate_score(exercise, goal, level, equipment):
    score = 0

    if exercise["equipment"] not in equipment:
        return -1

    score += 2

    if exercise["level"] == level:
        score += 3

    if goal == "muscle_gain" and exercise["type"] == "strength":
        score += 4
    elif goal == "weight_loss" and exercise["type"] == "cardio":
        score += 4
    elif goal == "fitness" and exercise["muscle"] == "full_body":
        score += 4

    return score


def optimize_workout(request):
    ranked = []

    for exercise in EXERCISES:
        score = calculate_score(
            exercise,
            request.goal,
            request.level,
            request.equipment
        )

        if score >= 0:
            ranked.append((score, exercise))

    ranked.sort(key=lambda item: item[0], reverse=True)

    selected = [item[1] for item in ranked]

    plan = []

    for index in range(request.sessions_per_week):
        exercises = selected[index::request.sessions_per_week][:3]

        plan.append({
            "session": index + 1,
            "exercises": exercises
        })

    return {
        "goal": request.goal,
        "level": request.level,
        "sessions_per_week": request.sessions_per_week,
        "optimized_plan": plan
    }


@app.get("/")
def home():
    return {
        "application": "FITSMART 2.0",
        "status": "online"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/optimize")
def create_workout(request: WorkoutRequest):
    if request.goal not in ["fitness", "muscle_gain", "weight_loss"]:
        raise HTTPException(status_code=400, detail="Invalid goal")

    if request.level not in ["beginner", "intermediate", "advanced"]:
        raise HTTPException(status_code=400, detail="Invalid level")

    return optimize_workout(request)
