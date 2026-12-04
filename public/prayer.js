// Prayer time calculation (Muslim World League angles: Fajr 18°, Isha 17°), with Shafi'i or Hanafi Asr.
// Times are worked out in UTC and shown in each city's own time zone.
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const fix = (a, b) => ((a % b) + b) % b;

function sun(jd) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.020 * Math.sin(rad(2 * g)), 360);
  const e = 23.439 - 0.00000036 * D;
  const RA = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15, 24);
  return { decl: deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L)))), eqt: q / 15 - RA };
}
const julian = (y, m, d) => {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
};

// Returns Date objects (UTC instants) for one calendar date at a place.
export function prayerTimes(date, lat, lng, { asr = 1 } = {}) {
  const y = date.getUTCFullYear(), m = date.getUTCMonth() + 1, d = date.getUTCDate();
  const jd = julian(y, m, d) - lng / 360;
  const at = (h) => sun(jd + h / 24);
  const noon = (h) => fix(12 - at(h).eqt, 24);
  const span = (angle, h) => { // hours between noon and the sun reaching `angle` below/above horizon
    const { decl } = at(h);
    const v = (-Math.sin(rad(angle)) - Math.sin(rad(decl)) * Math.sin(rad(lat))) / (Math.cos(rad(decl)) * Math.cos(rad(lat)));
    return Math.abs(v) > 1 ? NaN : deg(Math.acos(v)) / 15;
  };
  const asrAngle = (h) => { const { decl } = at(h); return -deg(Math.atan(1 / (asr + Math.tan(rad(Math.abs(lat - decl)))))); };
  const dh = noon(12) - lng / 15;
  const t = {
    fajr: dh - span(18, 5), sunrise: dh - span(0.833, 6), dhuhr: dh + 1 / 60,
    asr: dh + span(asrAngle(15), 15), maghrib: dh + span(0.833, 18) + 1 / 60, isha: dh + span(17, 19)
  };
  const night = 24 - (t.maghrib - t.sunrise); // safety net for high latitudes: one-seventh rule
  if (isNaN(t.fajr)) t.fajr = t.sunrise - night / 7;
  if (isNaN(t.isha)) t.isha = t.maghrib + night / 7;
  const base = Date.UTC(y, m - 1, d);
  return Object.fromEntries(Object.entries(t).map(([k, h]) => [k, new Date(base + Math.round(h * 60) * 60000)]));
}

export function qibla(lat, lng) {
  const kLat = rad(21.4225), kLng = rad(39.8262), p = rad(lat), dl = kLng - rad(lng);
  return fix(deg(Math.atan2(Math.sin(dl), Math.cos(p) * Math.tan(kLat) - Math.sin(p) * Math.cos(dl))), 360);
}

export const NAMES = { fajr: 'Subuh', sunrise: 'Syuruk', dhuhr: 'Zuhur', asr: 'Asar', maghrib: 'Maghrib', isha: 'Isyak' };
export const fmt = (d, tz) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });

// Today's date as seen in the city's time zone, as a UTC-midnight Date.
export function cityToday(tz, now = new Date()) {
  const [y, m, d] = now.toLocaleDateString('en-CA', { timeZone: tz }).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function nextPrayer(city, opts, now = new Date()) {
  const today = cityToday(city.tz, now);
  for (const day of [today, new Date(today.getTime() + 864e5)]) {
    const t = prayerTimes(day, city.lat, city.lng, opts);
    for (const k of ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) if (t[k] > now) return { key: k, at: t[k] };
  }
  return null;
}
