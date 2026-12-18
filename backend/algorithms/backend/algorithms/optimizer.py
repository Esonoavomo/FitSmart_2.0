
from typing import List, Dict


EXERCISES = [
    {
        "name": "Push-ups",
        "muscle": "chest",
        "level": "beginner",
        "equipment": "none",
        "type": "strength"
    },
    {
        "name": "Squats",
        "muscle": "legs",
        "level": "beginner",
        "equipment": "none",
        "type": "strength"
    },
    {
        "name": "Plank",
        "muscle": "core",
        "level": "beginner",
        "equipment": "none",
        "type": "core"
    },
    {
        "name": "Lunges",
        "muscle": "legs",
        "level": "intermediate",
        "equipment": "none",
        "type": "strength"
    },
    {
        "name": "Dumbbell Row",
        "muscle": "back",
        "level": "intermediate",
        "equipment": "dumbbells",
        "type": "strength"
    },
    {
        "name": "Jumping Jacks",
        "muscle": "full_body",
        "level": "beginner",
        "equipment": "none",
        "type": "cardio"
    },
    {
        "name": "Burpees",
        "muscle": "full_body",
        "level": "advanced",
        "equipment": "none",
        "type": "cardio"
    }
]


def calculate_score(
    exercise: Dict,
    goal: str,
    level: str,
    equipment: List[str]
) -> int:

    score = 0

    if exercise["equipment"] == "none":
        score += 2
    elif exercise["equipment"] in equipment:
        score += 2
    else:
        return -1

    if exercise["level"] == level:
        score += 3

    if goal == "muscle_gain" and exercise["type"] == "strength":
        score += 4

    elif goal == "weight_loss" and exercise["type"] == "cardio":
        score += 4

    elif goal == "fitness" and exercise["muscle"] == "full_body":
        score += 4

    return score


def optimize_workout(
    goal: str = "fitness",
    level: str = "beginner",
    equipment: List[str] = None,
    sessions_per_week: int = 3
) -> Dict:

    if equipment is None:
        equipment = ["none"]

    if goal not in ["fitness", "muscle_gain", "weight_loss"]:
        raise ValueError("Invalid training goal")

    if level not in ["beginner", "intermediate", "advanced"]:
        raise ValueError("Invalid fitness level")

    if not 1 <= sessions_per_week <= 6:
        raise ValueError("Sessions must be between 1 and 6")

    ranked = []

    for exercise in EXERCISES:
        score = calculate_score(
            exercise,
            goal,
            level,
            equipment
        )

        if score >= 0:
            ranked.append((score, exercise))

    ranked.sort(key=lambda item: item[0], reverse=True)

    selected = [
        exercise for score, exercise in ranked
    ]

    plan = []

    for index in range(sessions_per_week):
        plan.append({
            "session": index + 1,
            "exercises": selected[index::sessions_per_week][:3]
        })

    return {
        "goal": goal,
        "level": level,
        "sessions_per_week": sessions_per_week,
        "optimized_plan": plan
    }
