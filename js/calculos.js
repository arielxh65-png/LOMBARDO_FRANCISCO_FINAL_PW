function inicializarCalculadora() {

  document.getElementById("resultado").innerHTML = "";
}

function calcular(tipo) {
  const n1 = parseFloat(prompt("Ingresa el primer número:"));
  const n2 = parseFloat(prompt("Ingresa el segundo número:"));
  if (isNaN(n1) || isNaN(n2)) {
    alert("Por favor ingresa números válidos.");
    return;
  }

  let resultado;
  switch (tipo) {
    case "suma":
      resultado = n1 + n2;
      break;

    case "div":
      resultado = n2 === 0 ? "Error: división por cero" : (n1 / n2).toFixed(2);
      break;

    case "prom":
      resultado = ((n1 + n2) / 2).toFixed(2);
      break;
  }

  document.getElementById("resultado").innerHTML = `<p>Resultado: ${resultado}</p>`;
}
