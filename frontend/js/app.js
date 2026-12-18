
const exercises = [
  {name: "Flexiones", muscle: "Pecho", type: "strength", level: "beginner", equipment: "none"},
  {name: "Sentadillas", muscle: "Piernas", type: "strength", level: "beginner", equipment: "none"},
  {name: "Plancha", muscle: "Abdomen", type: "core", level: "beginner", equipment: "none"},
  {name: "Zancadas", muscle: "Piernas", type: "strength", level: "intermediate", equipment: "none"},
  {name: "Remo con mancuernas", muscle: "Espalda", type: "strength", level: "intermediate", equipment: "dumbbells"},
  {name: "Jumping Jacks", muscle: "Cuerpo completo", type: "cardio", level: "beginner", equipment: "none"},
  {name: "Burpees", muscle: "Cuerpo completo", type: "cardio", level: "advanced", equipment: "none"}
];

function scoreExercise(exercise, goal, level) {
  let score = 2;

  if (exercise.level === level) score += 3;

  if (goal === "muscle_gain" && exercise.type === "strength") score += 4;
  if (goal === "weight_loss" && exercise.type === "cardio") score += 4;
  if (goal === "fitness" && exercise.muscle === "Cuerpo completo") score += 4;

  return score;
}

document.getElementById("workout-form").addEventListener("submit", function(event) {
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

  const result = document.getElementById("result");

  let html = `
    <p class="eyebrow">YOUR OPTIMIZED WORKOUT</p>
    <h2>Tu plan de entrenamiento</h2>
    <p class="subtitle">Objetivo: ${goal.replace("_", " ")} · Nivel: ${level}</p>
  `;

  for (let i = 0; i < sessions; i++) {
    const sessionExercises = ranked
      .filter((exercise, index) => index % sessions === i)
      .slice(0, 3);

    html += `<article class="session">
      <h3>SESIÓN ${i + 1}</h3>`;

    if (sessionExercises.length === 0) {
      html += `<p>No hay ejercicios disponibles para esta sesión.</p>`;
    }

    sessionExercises.forEach(exercise => {
      html += `
        <div class="exercise">
          <span>${exercise.name}<br><small>${exercise.muscle}</small></span>
          <small>3 series · 10 repeticiones</small>
        </div>
      `;
    });

    html += `</article>`;
  }

  html += `<p class="subtitle">Plan generado mediante el algoritmo de puntuación de FITSMART.</p>`;

  result.innerHTML = html;
});
