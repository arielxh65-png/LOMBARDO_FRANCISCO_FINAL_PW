document.addEventListener("DOMContentLoaded", function() {
    emailjs.init("2gNifaOAhHQ-k8yX9"); // Inicializa EmailJS con tu userID

    const form = document.getElementById("formInscripcion");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const apellido = document.getElementById("apellido").value.trim();
        const email = document.getElementById("email").value.trim();
        const cursos = Array.from(document.querySelectorAll('input[name="curso"]:checked'))
                            .map(input => input.value)
                            .join(", ");

        if(!nombre || !apellido || !email || !cursos) {
            alert("Por favor completa todos los campos y selecciona al menos un curso.");
            return;
        }

        const templateParams = { nombre, apellido, email, cursos };

        emailjs.send('service_upn7bkm', 'template_c3ins3d', templateParams)
            .then(function(response) {
                alert("¡Formulario enviado con éxito!");
                form.reset();
            }, function(error) {
                console.error(error);
                alert("Error al enviar el formulario. Intenta nuevamente.");
            });
    });
});
