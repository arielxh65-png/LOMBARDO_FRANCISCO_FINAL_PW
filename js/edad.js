// edad.js

function obtenerEdadUsuario() {
    let edad = parseInt(prompt("Ingrese su edad:"), 10);
    while (isNaN(edad) || edad <= 0) {
        edad = parseInt(prompt("Edad no válida. Ingrese un número mayor a 0:"), 10);
    }

    return { valor: edad, mensajeEdad: obtenerMensajeEdad(edad) };
}

// Función para devolver el mensaje según la edad
function obtenerMensajeEdad(edad) {
    if (edad > 20) return "Es mayor de edad.";
    else if (edad < 20) return "Es menor de edad.";
    else return "Tiene 20 años.";
}
