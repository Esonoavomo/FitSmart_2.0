from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List
from algorithms.optimizer import optimize_workout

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


class WorkoutRequest(BaseModel):
    goal: str = "fitness"
    level: str = "beginner"
    equipment: List[str] = ["none"]
    sessions_per_week: int = Field(default=3, ge=1, le=6)


@app.get("/")
def home():
    return {
        "application": "FITSMART 2.0",
        "status": "online"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "version": "2.0.0"
    }


@app.post("/optimize")
def create_optimized_workout(request: WorkoutRequest):
    return optimize_workout(
        goal=request.goal,
        level=request.level,
        equipment=request.equipment,
        sessions_per_week=request.sessions_per_week
    )
