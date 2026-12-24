PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS exercise_catalog_v2 (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    muscle_group TEXT NOT NULL,
    level TEXT NOT NULL,
    sets INTEGER NOT NULL,
    reps INTEGER NOT NULL,
    rest_seconds INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS training_log_v2 (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    exercise_id INTEGER NOT NULL,
    weight_kg REAL DEFAULT 0,
    sets_done INTEGER NOT NULL,
    reps_done INTEGER NOT NULL,
    training_date TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (exercise_id)
    REFERENCES exercise_catalog_v2(id)
);

INSERT OR IGNORE INTO exercise_catalog_v2
(name, muscle_group, level, sets, reps, rest_seconds)
VALUES
('Flexiones inclinadas','Pecho','Principiante',3,10,60),
('Press banca','Pecho','Intermedio',4,8,90),
('Fondos en paralelas','Pecho','Avanzado',3,10,90),

('Jalon al pecho','Espalda','Principiante',3,12,60),
('Remo con mancuerna','Espalda','Intermedio',3,10,75),
('Dominadas lastradas','Espalda','Avanzado',4,6,120),

('Curl con mancuernas','Brazos','Principiante',3,12,60),
('Curl con barra','Brazos','Intermedio',3,10,75),
('Curl concentrado','Brazos','Intermedio',3,12,60),

('Sentadilla corporal','Piernas','Principiante',3,12,60),
('Prensa de piernas','Piernas','Intermedio',4,10,90),
('Sentadilla con barra','Piernas','Avanzado',4,8,120),

('Elevaciones laterales','Hombros','Principiante',3,12,60),
('Press militar','Hombros','Intermedio',3,10,90),
('Press con barra','Hombros','Avanzado',4,8,120),

('Crunch abdominal','Abdomen','Principiante',3,15,45),
('Elevacion de piernas','Abdomen','Intermedio',3,12,60),
('Rueda abdominal','Abdomen','Avanzado',3,8,90),

('Gemelos de pie','Gemelos','Principiante',3,15,60),
('Gemelos sentado','Gemelos','Intermedio',4,15,60),
('Gemelos con carga','Gemelos','Avanzado',4,12,90);