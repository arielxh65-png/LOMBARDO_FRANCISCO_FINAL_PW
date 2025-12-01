const buscarCriptoBtn = document.getElementById('buscarCripto');
const monedaSelect = document.getElementById('monedaSelect');
const criptoDetalle = document.getElementById('criptoDetalle');
const errorCripto = document.getElementById('error');

// Cargar la lista de criptomonedas
async function cargarMonedas() {
  try {
    monedaSelect.innerHTML = '<option>Cargando...</option>';
    const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1');
    if (!res.ok) throw new Error('No se pudo cargar la lista de monedas');
    const data = await res.json();

    monedaSelect.innerHTML = '<option value="">Selecciona una criptomoneda</option>';
    data.forEach(moneda => {
      const opt = document.createElement('option');
      opt.value = moneda.id;
      opt.textContent = moneda.name;
      monedaSelect.appendChild(opt);
    });
  } catch (err) {
    errorCripto.textContent = err.message;
  }
}

// Buscar información de la criptomoneda seleccionada
async function buscarCripto() {
  const monedaId = monedaSelect.value;
  criptoDetalle.innerHTML = '';
  errorCripto.textContent = '';

  if (!monedaId) {
    errorCripto.textContent = 'Selecciona una criptomoneda';
    return;
  }

  try {
    criptoDetalle.innerHTML = '<p class="small">Cargando...</p>';
    const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${encodeURIComponent(monedaId)}`);
    if (!res.ok) throw new Error('No se pudo obtener la información de la moneda');
    const data = await res.json();
    const moneda = data[0];

    criptoDetalle.innerHTML = `
      <div class="card" style="text-align:center">
        <h2>${moneda.name}</h2>
        <p><strong>Precio USD:</strong> $${moneda.current_price}</p>
        <p><strong>Cambio 24h:</strong> ${moneda.price_change_percentage_24h.toFixed(2)}%</p>
        <p><strong>Market Cap:</strong> $${moneda.market_cap.toLocaleString()}</p>
      </div>
    `;
  } catch (err) {
    criptoDetalle.innerHTML = '';
    errorCripto.textContent = err.message;
  }
}

// Eventos
if (buscarCriptoBtn) buscarCriptoBtn.addEventListener('click', buscarCripto);
document.addEventListener('DOMContentLoaded', cargarMonedas);
