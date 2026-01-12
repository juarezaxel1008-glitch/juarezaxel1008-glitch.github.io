// ======================
// CREAR CUENTA
// ======================
function crearCuenta() {
    const usuario = document.getElementById("registro-usuario").value;
    const password = document.getElementById("registro-password").value;

    if (usuario === "" || password === "") {
        alert("Completa todos los campos");
        return;
    }

    localStorage.setItem("usuario", usuario);
    localStorage.setItem("password", password);

    alert("Cuenta creada correctamente");
}

// ======================
// INICIAR SESIÓN
// ======================
function iniciarSesion() {
    const usuarioLogin = document.getElementById("login-usuario").value;
    const passwordLogin = document.getElementById("login-password").value;

    const usuarioGuardado = localStorage.getItem("usuario");
    const passwordGuardado = localStorage.getItem("password");

    if (usuarioLogin === usuarioGuardado && passwordLogin === passwordGuardado) {
        localStorage.setItem("sesionIniciada", "true");
        alert("Bienvenido " + usuarioLogin);
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}

// ======================
// CERRAR SESIÓN (OPCIONAL)
// ======================
function cerrarSesion() {
    localStorage.removeItem("sesionIniciada");
}