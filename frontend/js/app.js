const FITSMART = {
    version: "2.0",
    appName: "FITSMART",
    status: "running"
};

document.addEventListener("DOMContentLoaded", () => {
    console.log("FITSMART 2.0 iniciado");

    document.getElementById("profile-data").textContent =
        "Perfil pendiente de configuración.";

    document.getElementById("training-plan").textContent =
        "Sistema de planificación preparado.";
});
