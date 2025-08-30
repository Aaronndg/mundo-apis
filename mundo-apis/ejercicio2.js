
import 'dotenv/config';

const API_KEY = process.env.OPENWEATHER_API_KEY;
const CIUDAD = process.env.CIUDAD || "Guatemala City";

if (!API_KEY) {
  console.error("Falta OPENWEATHER_API_KEY en el .env");
  process.exit(1);
}

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

async function climaActual(ciudad) {
  // Construimos la URL con query params
  const url = new URL(BASE_URL);
  url.searchParams.set("q", ciudad);
  url.searchParams.set("appid", API_KEY);
  url.searchParams.set("lang", "es");     // descripción en español (opcional)
  url.searchParams.set("units", "metric"); // °C directo

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);

    const data = await res.json();
    // data.main.temp (°C), data.main.humidity (%), data.weather[0].description
    const tempC = data?.main?.temp;
    const humedad = data?.main?.humidity;
    const descripcion = data?.weather?.[0]?.description;

    console.log(`Ciudad: ${ciudad}`);
    console.log(`Temperatura: ${tempC} °C`);
    console.log(`Humedad: ${humedad}%`);
    console.log(`Clima: ${descripcion}`);
  } catch (err) {
    console.error("Error consultando el clima:", err.message);
  }
}

climaActual(CIUDAD);
