
# FITSMART 2.0
### Smart Fitness Optimization Platform

FITSMART 2.0 is a fitness platform designed to generate personalized workout plans through exercise optimization, database management and data analytics.

## Main Features

- User fitness goals and experience levels.
- Exercise database using SQLite.
- Workout optimization algorithm.
- Training progress analytics.
- Machine Learning model architecture.
- REST API developed with FastAPI.
- Automated testing with Pytest.

## System Architecture

```text
FITSMART 2.0
│
├── frontend/
│   ├── index.html
│   ├── css/
│   └── js/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── analytics/
│   ├── __init__.py
│   └── metrics.py
│
├── ml/
│   └── ml_model.py
│
└── tests/
    └── test_api.py
```

## Technologies

- Python
- FastAPI
- SQLite
- Scikit-learn
- NumPy
- Pandas
- JavaScript
- HTML5
- CSS3
- Pytest

## API Endpoints

| Method | Endpoint | Function |
|---|---|---|
| GET | / | Application status |
| GET | /health | Health check |
| GET | /exercises | Exercise database |
| POST | /optimize | Workout optimization |
| POST | /analytics | Training statistics |
| POST | /analytics/progress | Progress calculation |
| GET | /ml/status | ML model status |

## Installation

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Run the API from the repository root:

```bash
uvicorn backend.main:app --reload
```

Open API documentation:

```text
http://127.0.0.1:8000/docs
```

## Project Status

FITSMART 2.0 is under development.

The optimization algorithm, database integration and analytics modules have been implemented in code. The ML model architecture is prepared but requires training data and validation.

Automated tests and deployment still need to be executed and verified.

## Objective

To develop an intelligent fitness management platform that combines workout optimization, data analysis and machine learning.
