window.onload = function () {
    // === MODO DE PRUEBA ===
    // Si quieres que la alerta salga SIEMPRE mientras pruebas, 
    // quita las dos barras // de la siguiente línea:
    
    // localStorage.removeItem("edadAceptada"); 

    // ======================

    const aceptado = localStorage.getItem("edadAceptada");

    // Si el usuario YA aceptó antes, ocultamos la alerta
    if (aceptado === "true") {
        document.getElementById("pantalla-edad").style.display = "none";
    }
    // Si NO ha aceptado, la alerta se muestra por defecto (gracias al CSS display:flex)
};

function verificarEdad(esMayor) {
    if (esMayor) {
        // Guardamos en la memoria del navegador que ya aceptó
        localStorage.setItem("edadAceptada", "true");
        // Ocultamos la alerta
        document.getElementById("pantalla-edad").style.display = "none";
    } else {
        alert("Lo sentimos, debes ser mayor de edad para ingresar a este sitio.");
        // Redirigimos a Google
        window.location.href = "https://www.google.com";
    }
}