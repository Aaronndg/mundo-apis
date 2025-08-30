
import fetch from "node-fetch";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

// Cambia entre un nombre válido y uno inválido para probar el flujo de error.
const nombrePokemon = process.argv[2] || "pikachuuuu"; // usa CLI: `npm run e3 -- pikachuuuu`

async function buscaPokemon(nombre) {
  const url = `${BASE_URL}/${encodeURIComponent(nombre.toLowerCase())}`;

  try {
    const res = await fetch(url);

    // Manejo explícito: si no es ok, lanzo error con info útil
    if (!res.ok) {
      if (res.status === 404) {
        console.log(`Error: No se encontró el Pokémon '${nombre}'.`);
        return; // no tiramos excepción, ya mostramos mensaje amigable
      }
      // Para otros errores (429, 500, etc.)
      const bodyText = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status} - ${res.statusText} ${bodyText}`);
    }

    const data = await res.json();
    // Si llegó aquí, sí existía: imprime algo útil
    console.log(`¡Encontrado! Nombre: ${data.name}, ID: ${data.id}`);
    console.log(`Peso: ${data.weight}, Altura: ${data.height}`);
  } catch (err) {
    // Errores de red, parseo, etc.
    console.error("Ocurrió un problema al consultar la PokéAPI:", err.message);
  }
}

buscaPokemon(nombrePokemon);
