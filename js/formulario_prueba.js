document.addEventListener("DOMContentLoaded", function() {
    emailjs.init("2gNifaOAhHQ-k8yX9"); // Inicializa EmailJS con tu userID

    const form = document.getElementById("formExamen");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const p1 = form.pregunta1.value;
        const p2 = form.pregunta2.value;
        const p3 = form.pregunta3.value.trim();
        const p4 = form.pregunta4.value;
        const p5 = form.pregunta5.value;

        if(!p1 || !p2 || !p3 || !p4 || !p5) {
            alert("Por favor completa todas las preguntas.");
            return;
        }

        const templateParams = { p1, p2, p3, p4, p5 };

        emailjs.send('service_ib7z77r', 'template_trt8v07', templateParams)
            .then(function(response) {
                alert("¡Examen enviado con éxito!");
                form.reset();
            }, function(error) {
                console.error(error);
                alert("Error al enviar el examen. Intenta nuevamente.");
            });
    });
});
