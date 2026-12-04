// Live weather from Open-Meteo (free, no key). One request covers all Snow Check cities.
const WMO = {
  0: ['Clear', '☀️'], 1: ['Mostly clear', '🌤️'], 2: ['Partly cloudy', '⛅'], 3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'], 48: ['Freezing fog', '🌫️'],
  51: ['Light drizzle', '🌦️'], 53: ['Drizzle', '🌦️'], 55: ['Heavy drizzle', '🌧️'],
  56: ['Freezing drizzle', '🧊'], 57: ['Freezing drizzle', '🧊'],
  61: ['Light rain', '🌧️'], 63: ['Rain', '🌧️'], 65: ['Heavy rain', '🌧️'],
  66: ['Freezing rain', '🧊'], 67: ['Freezing rain', '🧊'],
  71: ['Light snow', '🌨️'], 73: ['Snow', '🌨️'], 75: ['Heavy snow', '❄️'], 77: ['Snow grains', '🌨️'],
  80: ['Light showers', '🌦️'], 81: ['Showers', '🌧️'], 82: ['Heavy showers', '🌧️'],
  85: ['Snow showers', '🌨️'], 86: ['Heavy snow showers', '❄️'],
  95: ['Thunderstorm', '⛈️'], 96: ['Thunderstorm, hail', '⛈️'], 99: ['Thunderstorm, hail', '⛈️']
};

// Colour cue: icy > very cold > wet > cold > mild.
export function cue(w) {
  const code = w.weather_code, t = w.temperature_2m, feels = w.apparent_temperature;
  if ([48, 56, 57, 66, 67].includes(code) || (t <= 1 && (w.precipitation > 0 || code >= 51))) return ['icy', 'Icy: watch your step'];
  if (feels <= -3) return ['verycold', 'Very cold'];
  if (code >= 51 || w.precipitation > 0) return ['wet', 'Wet'];
  if (feels <= 4) return ['cold', 'Cold'];
  return ['mild', 'Mild for December'];
}

export function describe(w) {
  const [text, icon] = WMO[w.weather_code] || ['Mixed', '🌥️'];
  let line = text;
  if (w.temperature_2m <= 1 && [0, 1, 2].includes(w.weather_code)) line = 'Clear but icy';
  if (w.temperature_2m <= 6 && [51, 53, 61, 80].includes(w.weather_code)) line = 'Cold drizzle';
  return { line, icon };
}

export async function snowCheck(cities) {
  const q = new URLSearchParams({
    latitude: cities.map(c => c.lat).join(','), longitude: cities.map(c => c.lng).join(','),
    current: 'temperature_2m,apparent_temperature,weather_code,precipitation', timezone: 'auto'
  });
  const r = await fetch('https://api.open-meteo.com/v1/forecast?' + q, { cache: 'no-store' });
  if (!r.ok) throw new Error('Weather service unavailable (' + r.status + ')');
  const data = await r.json();
  return (Array.isArray(data) ? data : [data]).map((d, i) => ({ city: cities[i], now: d.current }));
}
