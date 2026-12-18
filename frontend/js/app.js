
// ==========================================
// FITSMART 2.0
// ==========================================

// 1. NAVEGACIÓN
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

  window.scrollTo({ top: 0, behavior: "smooth" });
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


// 2. BASE DE DATOS DE EJERCICIOS
const exercises = [
  {
    name: "Flexiones",
    muscle: "Pecho y brazos",
    type: "strength",
    level: "beginner",
    equipment: "none"
  },
  {
    name: "Sentadillas",
    muscle: "Piernas y glúteos",
    type: "strength",
    level: "beginner",
    equipment: "none"
  },
  {
    name: "Plancha",
    muscle: "Abdomen",
    type: "core",
    level: "beginner",
    equipment: "none"
  },
  {
    name: "Zancadas",
    muscle: "Piernas",
    type: "strength",
    level: "intermediate",
    equipment: "none"
  },
  {
    name: "Remo con mancuernas",
    muscle: "Espalda",
    type: "strength",
    level: "intermediate",
    equipment: "dumbbells"
  },
  {
    name: "Jumping Jacks",
    muscle: "Cardio",
    type: "cardio",
    level: "beginner",
    equipment: "none"
  },
  {
    name: "Burpees",
    muscle: "Cuerpo completo",
    type: "cardio",
    level: "advanced",
    equipment: "none"
  }
];


// 3. ALGORITMO DE PUNTUACIÓN
function scoreExercise(exercise, goal, level) {
  let score = 2;

  if (exercise.level === level) score += 3;

  if (
    goal === "muscle_gain" &&
    exercise.type === "strength"
  ) score += 4;

  if (
    goal === "weight_loss" &&
    exercise.type === "cardio"
  ) score += 4;

  if (
    goal === "fitness" &&
    exercise.muscle === "Cuerpo completo"
  ) score += 4;

  return score;
}


// 4. GENERADOR DE ENTRENAMIENTO
const workoutForm = document.getElementById("workout-form");

workoutForm.addEventListener("submit", event => {
  event.preventDefault();

  const goal = document.getElementById("goal").value;
  const level = document.getElementById("level").value;
  const equipment = document.getElementById("equipment").value;
  const sessions = Number(
    document.getElementById("sessions").value
  );

  const goalNames = {
    fitness: "Mejorar condición física",
    muscle_gain: "Ganar músculo",
    weight_loss: "Perder peso"
  };

  const levelNames = {
    beginner: "Principiante",
    intermediate: "Intermedio",
    advanced: "Avanzado"
  };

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

  const result = document.getElementById("result");

  let html = `
    <h2>PLAN DE ENTRENAMIENTO</h2>
    <p>
      Objetivo: ${goalNames[goal]} |
      Nivel: ${levelNames[level]}
    </p>
    <p>Sesiones semanales: ${sessions}</p>
  `;

  for (let i = 0; i < sessions; i++) {
    const sessionExercises = ranked
      .filter((exercise, index) => index % sessions === i)
      .slice(0, 3);

    html += `
      <article class="session">
        <h3>SESIÓN ${i + 1}</h3>
    `;

    sessionExercises.forEach(exercise => {
      html += `
        <div class="exercise">
          <span>
            ${exercise.name}
            <br>
            <small>${exercise.muscle}</small>
          </span>

          <div>
            <small>3 series · 10 repeticiones</small>
            <br>
            <button
              class="secondary-btn"
              data-timer="30"
              data-exercise="${exercise.name}">
              INICIAR EJERCICIO
            </button>
          </div>
        </div>
      `;
    });

    html += `</article>`;
  }

  html += `
    <p>
      Rutina organizada mediante el algoritmo
      de puntuación de FITSMART 2.0.
    </p>
  `;

  result.innerHTML = html;
});


// 5. TEMPORIZADOR
let remaining = 30;
let countdownRemaining = 3;
let interval = null;
let phase = "idle";

const display = document.getElementById("timer-display");
const status = document.getElementById("timer-status");
const timerInput = document.getElementById("timer-input");

function updateDisplay() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  display.textContent =
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0");
}

function stopTimer() {
  if (interval !== null) {
    clearInterval(interval);
    interval = null;
  }
}


// 6. CUENTA ATRÁS Y EJERCICIO
function startTimer() {
  if (interval !== null) return;

  if (phase === "idle" || phase === "done") {
    remaining = Math.max(
      1,
      Math.min(3600, Number(timerInput.value) || 30)
    );

    countdownRemaining = 3;
    phase = "prep";
  }

  if (phase === "prep") {
    display.textContent = "00:0" + countdownRemaining;
    status.textContent = "PREPÁRATE PARA COMENZAR";
  }

  if (phase === "work") {
    status.textContent = "EJERCICIO EN CURSO";
    updateDisplay();
  }

  interval = setInterval(() => {

    if (phase === "prep") {
      countdownRemaining--;

      if (countdownRemaining > 0) {
        display.textContent = "00:0" + countdownRemaining;
      } else {
        phase = "work";
        status.textContent = "¡EJERCICIO EN CURSO!";
        updateDisplay();
      }

    } else if (phase === "work") {
      remaining--;
      updateDisplay();

      if (remaining <= 0) {
        stopTimer();
        phase = "done";
        status.textContent = "¡EJERCICIO COMPLETADO!";
        display.textContent = "00:00";
      }
    }

  }, 1000);
}


// 7. BOTÓN INICIAR
document
  .getElementById("start-timer")
  .addEventListener("click", startTimer);


// 8. BOTÓN PAUSAR
document
  .getElementById("pause-timer")
  .addEventListener("click", () => {

    if (interval === null) return;

    stopTimer();

    if (phase === "prep") {
      status.textContent = "PREPARACIÓN EN PAUSA";
    } else {
      status.textContent = "ENTRENAMIENTO EN PAUSA";
    }
  });


// 9. BOTÓN REINICIAR
document
  .getElementById("reset-timer")
  .addEventListener("click", () => {

    stopTimer();

    remaining = Math.max(
      1,
      Math.min(3600, Number(timerInput.value) || 30)
    );

    countdownRemaining = 3;
    phase = "idle";

    updateDisplay();
    status.textContent = "LISTO PARA ENTRENAR";
  });


// 10. CAMBIAR DURACIÓN
timerInput.addEventListener("change", () => {

  stopTimer();

  remaining = Math.max(
    1,
    Math.min(3600, Number(timerInput.value) || 30)
  );

  timerInput.value = remaining;
  countdownRemaining = 3;
  phase = "idle";

  updateDisplay();
  status.textContent = "LISTO PARA ENTRENAR";
});


// 11. INICIAR EJERCICIOS DESDE LA GUÍA O EL PLAN
document.addEventListener("click", event => {

  const button = event.target.closest("[data-timer]");

  if (!button) return;

  stopTimer();

  remaining = Number(button.dataset.timer) || 30;
  timerInput.value = remaining;

  countdownRemaining = 3;
  phase = "idle";

  updateDisplay();
  status.textContent = "LISTO PARA ENTRENAR";

  showPage("timer");

});


// 12. INICIALIZAR APLICACIÓN
updateDisplay();
status.textContent = "LISTO PARA ENTRENAR";

console.log("FITSMART 2.0 iniciado correctamente");
