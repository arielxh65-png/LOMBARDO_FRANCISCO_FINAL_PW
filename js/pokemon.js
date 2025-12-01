const buscarPokemonBtn = document.getElementById('buscarPokemon');
const pokemonInput = document.getElementById('pokemonInput');
const pokemonDetalle = document.getElementById('pokemonDetalle');
const errorPokemon = document.getElementById('error');

async function mostrarPokemon() {
  const nombre = pokemonInput.value.trim().toLowerCase();
  pokemonDetalle.innerHTML = '';
  errorPokemon.textContent = '';

  if (!nombre) {
    errorPokemon.textContent = 'Ingresa un nombre o ID';
    return;
  }

  try {
    pokemonDetalle.innerHTML = `<p class="small">Cargando...</p>`;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nombre)}`);

    if (!res.ok) throw new Error('Pokémon no encontrado');

    const p = await res.json();
    const tipos = p.types.map(t => t.type.name).join(', ');

    pokemonDetalle.innerHTML = `
      <div class="card" style="text-align:center;">
        <img src="${p.sprites.front_default}" alt="${p.name}" style="max-width:120px; border-radius:6px;">
        <h2>${p.name.charAt(0).toUpperCase() + p.name.slice(1)} (#${p.id})</h2>
        <p><strong>Tipo(s):</strong> ${tipos}</p>
        <p><strong>Peso:</strong> ${p.weight / 10} kg</p>
        <p><strong>Altura:</strong> ${p.height / 10} m</p>
      </div>
    `;
  } catch (err) {
    pokemonDetalle.innerHTML = '';
    errorPokemon.textContent = err.message;
  }
}

if (buscarPokemonBtn) buscarPokemonBtn.addEventListener('click', mostrarPokemon);
if (pokemonInput) 
  pokemonInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') mostrarPokemon();
  });
