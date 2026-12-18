// NAVEGACIÓN ENTRE APARTADOS
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");

function showPage(pageId) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageId
    );
  });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

// BASE DE DATOS LOCAL DE EJERCICIOS
const exercises = [
  {name:"Flexiones", muscle:"Pecho", type:"strength", level:"beginner", equipment:"none"},
  {name:"Sentadillas", muscle:"Piernas", type:"strength", level:"beginner", equipment:"none"},
  {name:"Plancha", muscle:"Abdomen", type:"core", level:"beginner", equipment:"none"},
  {name:"Zancadas", muscle:"Piernas", type:"strength", level:"intermediate", equipment:"none"},
  {name:"Remo con mancuernas", muscle:"Espalda", type:"strength", level:"intermediate", equipment:"dumbbells"},
  {name:"Jumping Jacks", muscle:"Cardio", type:"cardio", level:"beginner", equipment:"none"},
  {name:"Burpees", muscle:"Cuerpo completo", type:"cardio", level:"advanced", equipment:"none"}
];

function scoreExercise(exercise, goal, level) {
  let score = 2;

  if (exercise.level === level) score += 3;
  if (goal === "muscle_gain" && exercise.type === "strength") score += 4;
  if (goal === "weight_loss" && exercise.type === "cardio") score += 4;
  if (goal === "fitness" && exercise.muscle === "Cuerpo completo") score += 4;

  return score;
}

// GENERADOR DE ENTRENAMIENTO
document.getElementById("workout-form").addEventListener("submit", event => {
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

  let html = `
    <h2>PLAN GENERADO</h2>
    <p>Objetivo: ${goal.replace("_", " ")} · Nivel: ${level}</p>
  `;

  for (let i = 0; i < sessions; i++) {
    const sessionExercises = ranked
      .filter((exercise, index) => index % sessions === i)
      .slice(0, 3);

    html += `<article class="session">
      <h3>SESIÓN ${i + 1}</h3>`;

    sessionExercises.forEach(exercise => {
      html += `
        <div class="exercise">
          <span>${exercise.name}<br><small>${exercise.muscle}</small></span>
          <small>3 series · 10 repeticiones</small>
        </div>`;
    });

    html += `</article>`;
  }

  html += `<p>Rutina organizada mediante el algoritmo de puntuación de FITSMART.</p>`;

  document.getElementById("result").innerHTML = html;
});

// TEMPORIZADOR
let remaining = 30;
let interval = null;

const display = document.getElementById("timer-display");
const status = document.getElementById("timer-status");
const timerInput = document.getElementById("timer-input");

function updateDisplay() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  display.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
}

function startTimer() {
  if (interval !== null) return;

  if (remaining <= 0) {
    status.textContent = "TIEMPO FINALIZADO";
    return;
  }

  status.textContent = "ENTRENAMIENTO EN CURSO";

  interval = setInterval(() => {
    remaining--;
    updateDisplay();

    if (remaining <= 0) {
      stopTimer();
      status.textContent = "¡TIEMPO FINALIZADO!";
    }
  }, 1000);
}

document.getElementById("start-timer").addEventListener("click", startTimer);

document.getElementById("pause-timer").addEventListener("click", () => {
  stopTimer();
  status.textContent = "TEMPORIZADOR EN PAUSA";
});

document.getElementById("reset-timer").addEventListener("click", () => {
  stopTimer();
  remaining = Math.max(1, Math.min(3600, Number(timerInput.value) || 30));
  timerInput.value = remaining;
  status.textContent = "LISTO PARA ENTRENAR";
  updateDisplay();
});

timerInput.addEventListener("change", () => {
  stopTimer();
  remaining = Math.max(1, Math.min(3600, Number(timerInput.value) || 30));
  timerInput.value = remaining;
  status.textContent = "LISTO PARA ENTRENAR";
  updateDisplay();
});

// ACCESO AL TEMPORIZADOR DESDE LA GUÍA
document.querySelectorAll("[data-timer]").forEach(button => {
  button.addEventListener("click", () => {
    stopTimer();
    remaining = Number(button.dataset.timer);
    timerInput.value = remaining;
    updateDisplay();
    status.textContent = "LISTO PARA ENTRENAR";
    showPage("timer");
  });
});

updateDisplay();
