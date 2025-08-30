
const ENDPOINT = "https://api.funtranslations.com/translate/yoda.json";

// Texto de ejemplo (puedes cambiarlo)
const textoOriginal = "You must learn the ways of the force";

// Formato del body: application/x-www-form-urlencoded
// También puedes usar JSON, pero esta API acepta 'text=' en el body.
const body = new URLSearchParams({ text: textoOriginal });

async function traducirYoda() {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body
    });

    // Manejo de status no-OK (rate limit, etc.)
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status} - ${res.statusText} ${errText}`);
    }

    const data = await res.json();
    // Estructura típica: { contents: { translated, text, translation } }
    const traduccion = data?.contents?.translated;
    console.log("Texto original:", textoOriginal);
    console.log("Traducción (Yoda):", traduccion ?? "(sin traducción)");
  } catch (err) {
    console.error("Ocurrió un error al traducir:", err.message);
  }
}

traducirYoda();
