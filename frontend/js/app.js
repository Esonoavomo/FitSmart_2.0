
"use strict";

// ======================================
// FITSMART 2.0 - APLICACIÓN PRINCIPAL
// ======================================

// 1. NAVEGACIÓN
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");

function showPage(id) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === id);
  });

  navButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.page === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  showPage("home");
});


// 2. CATÁLOGO DE EJERCICIOS
const exercises = [
  {
    id: "pushups",
    name: "Flexiones",
    muscle: "Pecho, hombros y tríceps",
    type: "strength",
    level: "beginner",
    equipment: "none",
    reps: 12,
    sets: 3,
    rest: 45,
    duration: 30,
    image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=900",
    steps: [
      "Coloca las manos en el suelo a la anchura de los hombros.",
      "Mantén el cuerpo alineado.",
      "Baja el pecho flexionando los codos.",
      "Empuja para volver a la posición inicial."
    ]
  },
  {
    id: "squats",
    name: "Sentadillas",
    muscle: "Piernas y glúteos",
    type: "strength",
    level: "beginner",
    equipment: "none",
    reps: 15,
    sets: 3,
    rest: 45,
    duration: 30,
    image: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=900",
    steps: [
      "Separa los pies al ancho de los hombros.",
      "Lleva la cadera hacia atrás.",
      "Flexiona las rodillas manteniendo el control.",
      "Empuja el suelo para volver a subir."
    ]
  },
  {
    id: "plank",
    name: "Plancha",
    muscle: "Abdomen y zona central",
    type: "core",
    level: "beginner",
    equipment: "none",
    reps: 1,
    sets: 3,
    rest: 45,
    duration: 30,
    image: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=900",
    steps: [
      "Apoya los antebrazos en el suelo.",
      "Extiende las piernas.",
      "Mantén cabeza, espalda y cadera alineadas.",
      "Contrae el abdomen y respira con normalidad."
    ]
  },
  {
    id: "lunges",
    name: "Zancadas",
    muscle: "Piernas y glúteos",
    type: "strength",
    level: "intermediate",
    equipment: "none",
    reps: 10,
    sets: 3,
    rest: 45,
    duration: 30,
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=900",
    steps: [
      "Colócate de pie con la espalda estable.",
      "Da un paso hacia delante.",
      "Flexiona ambas rodillas con control.",
      "Regresa y cambia de pierna."
    ]
  },
  {
    id: "rowing",
    name: "Remo con mancuernas",
    muscle: "Espalda y brazos",
    type: "strength",
    level: "intermediate",
    equipment: "dumbbells",
    reps: 12,
    sets: 3,
    rest: 60,
    duration: 30,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900",
    steps: [
      "Inclina ligeramente el tronco.",
      "Sujeta las mancuernas con los brazos extendidos.",
      "Lleva los codos hacia atrás.",
      "Baja lentamente las mancuernas."
    ]
  },
  {
    id: "jumping",
    name: "Jumping Jacks",
    muscle: "Cuerpo completo",
    type: "cardio",
    level: "beginner",
    equipment: "none",
    reps: 20,
    sets: 3,
    rest: 45,
    duration: 30,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
    steps: [
      "Comienza de pie con los pies juntos.",
      "Salta separando los pies.",
      "Eleva los brazos por encima de la cabeza.",
      "Vuelve a la posición inicial."
    ]
  },
  {
    id: "burpees",
    name: "Burpees",
    muscle: "Cuerpo completo",
    type: "cardio",
    level: "advanced",
    equipment: "none",
    reps: 8,
    sets: 3,
    rest: 60,
    duration: 30,
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=900",
    steps: [
      "Comienza de pie.",
      "Apoya las manos y lleva los pies hacia atrás.",
      "Vuelve a acercar los pies a las manos.",
      "Levántate con un salto controlado."
    ]
  }
];


// 3. GENERADOR DE RUTINAS
function scoreExercise(exercise, goal, level) {
  let score = 1;

  if (exercise.level === level) score += 3;

  if (goal === "muscle_gain" && exercise.type === "strength") {
    score += 5;
  }

  if (goal === "weight_loss" && exercise.type === "cardio") {
    score += 5;
  }

  if (goal === "fitness") score += 2;

  return score;
}

const workoutForm = document.getElementById("workout-form");

workoutForm.addEventListener("submit", event => {
  event.preventDefault();

  const goal = document.getElementById("goal").value;
  const level = document.getElementById("level").value;
  const equipment = document.getElementById("equipment").value;
  const sessions = Number(document.getElementById("sessions").value);

  const available = exercises.filter(exercise =>
    equipment === "all" ||
    exercise.equipment === "none" ||
    exercise.equipment === equipment
  );

  const ranked = available
    .map(exercise => ({
      ...exercise,
      score: scoreExercise(exercise, goal, level)
    }))
    .sort((a, b) => b.score - a.score);

  const goalNames = {
    fitness: "Condición física",
    muscle_gain: "Ganar músculo",
    weight_loss: "Perder peso"
  };

  let html = `
    <div class="section-title">
      <p class="eyebrow">TU PLAN PERSONALIZADO</p>
      <h2>RUTINA <span>GENERADA</span></h2>
      <p>${goalNames[goal]} · ${level} · ${sessions} sesiones semanales</p>
    </div>
  `;

  for (let i = 0; i < sessions; i++) {
    const daily = ranked.filter((exercise, index) =>
      index % sessions === i
    );

    html += `
      <article class="session">
        <h3>SESIÓN ${i + 1}</h3>
        <p class="session-meta">
          ${daily.length} ejercicios ·
          ${daily.reduce((sum, item) => sum + item.sets, 0)} series totales
        </p>
    `;

    daily.forEach(exercise => {
      html += `
        <div class="workout-exercise">
          <img src="${exercise.image}" alt="${exercise.name}">
          <div>
            <h4>${exercise.name}</h4>
            <p>${exercise.muscle}</p>
            <p>${exercise.sets} series · ${exercise.reps} repeticiones · ${exercise.rest} s descanso</p>
          </div>
          <div class="exercise-stats">
            <button class="primary-btn start-exercise"
              data-exercise="${exercise.id}">
              COMENZAR
            </button>
          </div>
        </div>
      `;
    });

    html += `</article>`;
  }

  document.getElementById("result").innerHTML = html;
});


// 4. GUÍA DE EJERCICIOS
function renderGuide() {
  const container = document.getElementById("guide-grid");

  container.innerHTML = exercises.map(exercise => `
    <article class="exercise-card">
      <img src="${exercise.image}" alt="${exercise.name}" loading="lazy">

      <div class="exercise-card-content">
        <h3>${exercise.name}</h3>
        <p>${exercise.muscle}</p>

        <div class="exercise-details">
          <span>${exercise.sets} series</span>
          <span>${exercise.reps} repeticiones</span>
          <span>${exercise.rest} s descanso</span>
        </div>

        <ol>
          ${exercise.steps.map(step => `<li>${step}</li>`).join("")}
        </ol>

        <button class="primary-btn start-exercise"
          data-exercise="${exercise.id}">
          INICIAR EJERCICIO
        </button>
      </div>
    </article>
  `).join("");
}

renderGuide();


// 5. SISTEMA DE TEMPORIZADOR
let currentExercise = null;
let phase = "idle";
let remaining = 0;
let interval = null;
let currentSet = 1;

const display = document.getElementById("timer-display");
const phaseTitle = document.getElementById("timer-phase");
const statusText = document.getElementById("timer-detail");
const exerciseTitle = document.getElementById("timer-exercise");
const progress = document.getElementById("timer-progress");

const setCount = document.getElementById("set-count");
const repCount = document.getElementById("rep-count");
const restCount = document.getElementById("rest-count");

function updateDisplay() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  display.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function updateProgress() {
  let total = 3;

  if (phase === "exercise") total = currentExercise.duration;
  if (phase === "rest") total = currentExercise.rest;

  const percentage = total > 0
    ? ((total - remaining) / total) * 100
    : 0;

  progress.style.width = Math.max(0, Math.min(100, percentage)) + "%";
}

function updateTimerInfo() {
  if (!currentExercise) return;

  setCount.textContent = currentSet + "/" + currentExercise.sets;
  repCount.textContent = currentExercise.reps;
  restCount.textContent = currentExercise.rest + "s";
}

function stopInterval() {
  if (interval !== null) {
    clearInterval(interval);
    interval = null;
  }
}

function showTimer() {
  updateDisplay();
  updateProgress();
  updateTimerInfo();
}

function beginPhase(nextPhase, seconds, title, detail) {
  stopInterval();

  phase = nextPhase;
  remaining = seconds;

  phaseTitle.textContent = title;
  statusText.textContent = detail;

  showTimer();
}

function startExercise(exerciseId) {
  const exercise = exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  stopInterval();

  currentExercise = exercise;
  currentSet = 1;

  document.getElementById("timer-image").src = exercise.image;
  exerciseTitle.textContent = exercise.name.toUpperCase();

  showPage("timer");

  beginPhase(
    "prep",
    3,
    "PREPÁRATE",
    "El ejercicio comienza en 3 segundos."
  );
}

function finishWorkout() {
  stopInterval();

  phase = "done";
  remaining = 0;

  phaseTitle.textContent = "¡COMPLETADO!";
  statusText.textContent =
    "Has terminado todas las series de " + currentExercise.name + ".";

  display.textContent = "00:00";
  progress.style.width = "100%";
}

function advancePhase() {
  if (phase === "prep") {
    beginPhase(
      "exercise",
      currentExercise.duration,
      "¡ENTRENA!",
      currentExercise.reps + " repeticiones · Serie " + currentSet
    );
    return;
  }

  if (phase === "exercise") {
    if (currentSet < currentExercise.sets) {
      beginPhase(
        "rest",
        currentExercise.rest,
        "DESCANSO",
        "Recupera energía para la siguiente serie."
      );
    } else {
      finishWorkout();
    }
    return;
  }

  if (phase === "rest") {
    currentSet++;

    beginPhase(
      "prep",
      3,
      "PREPÁRATE",
      "Siguiente serie: " + currentSet
    );
  }
}

function startTimer() {
  if (!currentExercise) {
    phaseTitle.textContent = "SELECCIONA UN EJERCICIO";
    statusText.textContent = "Entra en Mi Plan o en la Guía.";
    return;
  }

  if (interval !== null || phase === "done") return;

  if (phase === "idle") {
    beginPhase("prep", 3, "PREPÁRATE", "Comenzamos en 3 segundos.");
  }

  interval = setInterval(() => {
    remaining--;

    if (remaining <= 0) {
      advancePhase();
    } else {
      showTimer();
    }
  }, 1000);
}


// 6. CONTROLES DEL TEMPORIZADOR
document.getElementById("start-timer").addEventListener("click", () => {
  startTimer();
});

document.getElementById("pause-timer").addEventListener("click", () => {
  if (interval === null) return;

  stopInterval();
  statusText.textContent = "TEMPORIZADOR EN PAUSA";
});

document.getElementById("reset-timer").addEventListener("click", () => {
  stopInterval();

  if (!currentExercise) {
    phase = "idle";
    remaining = 0;
    phaseTitle.textContent = "PREPARACIÓN";
    statusText.textContent = "Selecciona un ejercicio para comenzar.";
    display.textContent = "00:03";
    progress.style.width = "0%";
    setCount.textContent = "0/3";
    repCount.textContent = "0";
    return;
  }

  currentSet = 1;

  beginPhase(
    "prep",
    3,
    "PREPÁRATE",
    "Temporizador reiniciado. Pulsa iniciar."
  );
});


// 7. INICIAR DESDE MI PLAN O LA GUÍA
document.addEventListener("click", event => {
  const button = event.target.closest(".start-exercise");
  if (!button) return;

  startExercise(button.dataset.exercise);
});


// 8. ESTADO INICIAL
phaseTitle.textContent = "PREPARACIÓN";
statusText.textContent = "Selecciona un ejercicio para comenzar.";
display.textContent = "00:03";
setCount.textContent = "0/3";
repCount.textContent = "0";
restCount.textContent = "45s";
progress.style.width = "0%";

console.log("FITSMART 2.0 listo.");
