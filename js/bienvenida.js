// bienvenida.js

function solicitarDatosUsuario() {
    // Revisar si ya hay datos guardados en sessionStorage
    let nombre = sessionStorage.getItem("nombre");
    let apellido = sessionStorage.getItem("apellido");
    let edad = sessionStorage.getItem("edad");

    if (!nombre) {
        nombre = prompt("Ingrese su nombre:");
        while (!nombre || nombre.trim() === "") {
            nombre = prompt("Por favor ingrese un nombre válido:");
        }
        sessionStorage.setItem("nombre", nombre);
    }

    if (!apellido) {
        apellido = prompt("Ingrese su apellido:");
        while (!apellido || apellido.trim() === "") {
            apellido = prompt("Por favor ingrese un apellido válido:");
        }
        sessionStorage.setItem("apellido", apellido);
    }

    if (!edad) {
        edad = obtenerEdadUsuario();
        sessionStorage.setItem("edad", edad.valor);  // guardamos solo el número
    } else {
        // Si ya hay edad en sessionStorage, usamos el mensaje según edad
        edad = { valor: parseInt(edad), mensajeEdad: obtenerMensajeEdad(parseInt(edad)) };
    }

    // Mostrar saludo
    const saludo = document.getElementById("saludo");
    if (saludo) {
        saludo.innerHTML = `Bienvenido/a <strong>${nombre} ${apellido}</strong>. ${edad.mensajeEdad}`;
    }
}
document.addEventListener("DOMContentLoaded", solicitarDatosUsuario);
