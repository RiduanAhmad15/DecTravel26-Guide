import { CLUSTERS, CONFIDENCE, DESTINATIONS, EMERGENCY, AIRPORTS, RIDES, RIDES_NOTE, LAUNDRY, CROSS_BORDER, BORDER_TIPS, CONTACTS, PRACTICAL_TIPS, JAMAK, JAMAK_SOURCES } from './data/common.js';
import amsterdam from './data/amsterdam.js';
import cologne from './data/cologne.js';
import brussels from './data/brussels.js';
import vienna from './data/vienna.js';
import { prayerTimes, qibla, NAMES, fmt, cityToday, nextPrayer } from './prayer.js';
import { snowCheck, cue, describe } from './weather.js';
import { DECKS, RARITY, COLLECTOR } from './data/collector.js';
import { artSVG } from './collector-art.js';

const CITIES = { amsterdam, cologne, brussels, vienna };
const SNOW_CITIES = [amsterdam, vienna, cologne, brussels];
const FIELDS = ['cluster', 'title', 'body', 'tip', 'good', 'visual', 'location', 'srcLabel', 'srcUrl', 'confidence'];
const CARDS = Object.values(CITIES).flatMap(c => c.cards.map((a, i) => ({ ...Object.fromEntries(FIELDS.map((f, k) => [f, a[k]])), city: c.id, id: `${c.id}-${i}` })));
const clusterOf = id => CLUSTERS.find(c => c.id === id);

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('fec26.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('fec26.' + k, JSON.stringify(v)); } catch {} }
};
let state = { city: store.get('city', 'amsterdam'), asr: store.get('asr', 1), saved: new Set(store.get('saved', [])), collected: new Set(store.get('collected', [])), jamakStep: 0 };
const view = document.getElementById('view');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const go = h => { location.hash = h; };

// Gentle snow layer
document.querySelector('.snow').innerHTML = Array.from({ length: 22 }, (_, k) =>
  `<i style="left:${(k * 4.6) % 100}%;--s:${2 + (k % 3)}px;animation-duration:${14 + (k % 6) * 3}s;animation-delay:-${(k * 1.7) % 20}s"></i>`).join('');

function cardHTML(c, { showCity = false } = {}) {
  const cl = clusterOf(c.cluster), city = CITIES[c.city], on = state.saved.has(c.id);
  return `<article class="card" id="${c.id}">
    <div class="kicker"><span>${cl.icon} ${cl.name}${showCity ? ` · ${city.name}` : ''}</span><span class="badge b-${c.confidence}" title="${esc(CONFIDENCE[c.confidence])}">${c.confidence}</span></div>
    <button class="save" data-save="${c.id}" aria-pressed="${on}" aria-label="${on ? 'Remove from saved' : 'Save card'}">${on ? '★' : '☆'}</button>
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.body)}</p>
    <div class="tip">💡 ${esc(c.tip)}</div>
    <div class="gtk"><b>Good to know:</b> ${esc(c.good)}</div>
    <div class="meta"><span>📍 ${esc(c.location)}</span><span>Source: <a href="${esc(c.srcUrl)}" target="_blank" rel="noopener">${esc(c.srcLabel)}</a></span><span class="visual">Visual: ${esc(c.visual)}</span></div>
  </article>`;
}


// ───── Collector Cards (v1.0.1) ─────
const DECK = Object.fromEntries(DECKS.map(d => [d.id, d]));
const CC = COLLECTOR.map((c, i) => {
  const deck = DECK[c.deck], n = COLLECTOR.filter((x, k) => x.deck === c.deck && k <= i).length;
  return { ...c, id: `${deck.code}-${String(n).padStart(2, '0')}`, no: n, of: COLLECTOR.filter(x => x.deck === c.deck).length };
});
const statBar = (label, v, icon) => `<div class="st"><span>${icon} ${label}</span><i><b style="width:${v * 10}%"></b></i><em>${v}</em></div>`;
function ccHTML(c) {
  const deck = DECK[c.deck], r = RARITY[c.rarity], got = state.collected.has(c.id);
  return `<article class="cc r-${c.rarity}${got ? ' got' : ''}" data-cc="${c.id}" tabindex="0" aria-label="${esc(c.name)} collector card, ${r.label}. Tap to flip.">
    <div class="cc-inner">
      <div class="cc-face cc-front">
        <div class="cc-top"><b>${esc(c.name)}</b><span class="cc-stars" aria-label="${r.label}">${r.stars}</span></div>
        <div class="cc-art">${artSVG(c, deck)}<span class="cc-type">${esc(c.type)}</span><span class="cc-flag">${deck.flag}</span>${got ? '<span class="cc-got">✓ Collected</span>' : ''}</div>
        <p class="cc-what">${esc(c.what)}</p>
        <div class="cc-stats">${statBar('Wow', c.stats[0], '🤩')}${statBar('Kids', c.stats[1], '🧒')}${statBar('Cosy', c.stats[2], '🔥')}</div>
        <div class="cc-foot"><span>${deck.code} · ${String(c.no).padStart(2, '0')}/${String(c.of).padStart(2, '0')}</span><span class="cc-rar">${r.label}</span><span>Flip ↻</span></div>
        <div class="cc-holo" aria-hidden="true"></div>
      </div>
      <div class="cc-face cc-back">
        <div class="cc-top"><b>${esc(c.name)}</b><span class="cc-stars">${r.stars}</span></div>
        <h4>✨ Did you know?</h4><p>${esc(c.fact)}</p>
        <h4>💙 Why visit</h4><p>${esc(c.why)}</p>
        <div class="dish"><div class="plate" aria-hidden="true"><span>${c.dish.emoji}</span></div>
          <div><small>Taste card</small><b>${esc(c.dish.name)}</b><p>${esc(c.dish.line)}</p><span class="diet">${esc(c.dish.diet)}</span></div></div>
        <div class="cc-foot back"><span>📍 ${esc(c.where)}</span><button class="collect" data-collect="${c.id}" aria-pressed="${got}">${got ? '✓ Collected' : '＋ Collect'}</button></div>
      </div>
    </div>
  </article>`;
}
function renderCards(deckId) {
  const deck = DECK[deckId] ? deckId : '';
  const list = CC.filter(c => !deck || c.deck === deck);
  const got = CC.filter(c => state.collected.has(c.id)).length, gold = CC.filter(c => c.rarity === 'gold');
  const goldGot = gold.filter(c => state.collected.has(c.id)).length;
  view.innerHTML = `<section class="cc-hero"><h1>🃏 Collector Cards</h1><p>Tap a card to flip it. Mark each place you visit to fill your album.</p>
      <div class="cc-prog"><div><b>${got}</b>/${CC.length} collected</div><div class="bar"><i style="width:${(got / CC.length * 100).toFixed(1)}%"></i></div><div>✨ ${goldGot}/${gold.length} legendary</div></div>
      <div class="cc-legend"><span class="lg gold">★★★ Legendary</span><span class="lg silver">★★ Rare</span><span class="lg classic">★ Classic</span></div></section>
    <div class="chips"><button class="chip ${deck ? '' : 'on'}" data-go="#cards">All decks</button>${DECKS.map(d =>
      `<button class="chip ${deck === d.id ? 'on' : ''}" data-go="#cards/${d.id}">${d.flag} ${d.name} <small>${CC.filter(c => c.deck === d.id && state.collected.has(c.id)).length}/${CC.filter(c => c.deck === d.id).length}</small></button>`).join('')}</div>
    ${DECKS.filter(d => !deck || d.id === deck).map(d => `<div class="sec"><h2>${d.flag} ${d.name}</h2><span class="legend">${list.filter(c => c.deck === d.id).length} cards</span></div>
      <div class="cc-grid">${list.filter(c => c.deck === d.id).map(ccHTML).join('')}</div>`).join('')}
    <p class="legend" style="margin-top:16px">Facts are history and trivia; opening hours, tickets and events change, so check the official site before you go. 🟢 = usually fine · 🟡 = ask first.</p>`;
}
const ccBanner = () => `<button class="ccbanner" data-go="#cards"><span class="cb-fan"><i></i><i></i><i></i></span><span><b>Collector Cards</b><small>${CC.length} cards · 6 decks · ✨ ${CC.filter(c => c.rarity === 'gold').length} legendary · ${CC.filter(c => state.collected.has(c.id)).length} collected</small></span><span class="cb-go">→</span></button>`;

function greeting(tz) {
  const h = +new Date().toLocaleString('en-GB', { hour: '2-digit', hour12: false, timeZone: tz });
  return h < 5 ? 'Still awake? Rest well' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}
const cityChips = (active, act = 'city') => `<div class="chips" role="tablist">${Object.values(CITIES).map(c =>
  `<button class="chip ${c.id === active ? 'on' : ''}" data-${act}="${c.id}" role="tab" aria-selected="${c.id === active}">${c.flag} ${c.name}</button>`).join('')}</div>`;

function countdown(ms) { const m = Math.max(0, Math.round(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m} min`; }

function prayerStrip(city) {
  const n = nextPrayer(city, { asr: state.asr });
  if (!n) return '';
  return `<button class="strip" data-go="#prayer"><div><small>Next prayer in ${city.name}</small><b>${NAMES[n.key]} · ${fmt(n.at, city.tz)}</b></div><div class="cd" data-countdown="${n.at.getTime()}">in ${countdown(n.at - Date.now())}</div></button>`;
}

function renderToday() {
  const city = CITIES[state.city];
  const local = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: city.tz });
  const picks = ['december', 'winter', 'eat'].map(k => CARDS.find(c => c.city === city.id && c.cluster === k));
  view.innerHTML = `
    <section class="hello"><h1>${greeting(city.tz)}, family</h1><p>You are in <b>${city.flag} ${city.name}</b> · local time ${local}</p></section>
    ${cityChips(city.id)}
    <button class="snowbtn" data-act="snow"><span class="flake">❄️</span><span><b>Snow Check</b><small>Live winter weather · Amsterdam, Vienna, Cologne, Brussels</small></span></button>
    ${prayerStrip(city)}
    ${ccBanner()}
    <div class="quick">
      <button data-go="#practical/tips"><span>🚻</span>Toilets</button>
      <button data-go="#practical/transport"><span>🚋</span>Transport</button>
      <button data-go="#practical/tips"><span>💊</span>Pharmacy</button>
      <button data-go="#practical/laundry"><span>🧺</span>Laundry</button>
    </div>
    <div class="sec"><h2>${city.name} by theme</h2><button class="linkbtn" data-go="#city/${city.id}">All cards →</button></div>
    <div class="rail">${CLUSTERS.map(cl => {
      const n = CARDS.filter(c => c.city === city.id && c.cluster === cl.id).length;
      return `<button class="tile" data-go="#city/${city.id}/${cl.id}"><span class="ic">${cl.icon}</span><span><b>${cl.name}</b><br><small>${n} cards</small></span></button>`;
    }).join('')}</div>
    <div class="sec"><h2>Today’s picks</h2></div>
    ${picks.filter(Boolean).map(c => cardHTML(c)).join('')}`;
}

function renderExplore() {
  view.innerHTML = `<h1>Explore</h1>${ccBanner()}<p class="legend">Four cities are fully researched in this release. The rest of your trip arrives in later rounds.</p>
    ${DESTINATIONS.map(d => `<div class="country">${d.flag} ${d.country}</div><div class="cities">${d.cities.map(id => {
      const c = CITIES[id];
      return c ? `<button class="city" data-go="#city/${c.id}"><b>${c.name}</b><small>${c.cards.length} cards · city guide</small></button>`
        : `<div class="city soon" aria-disabled="true"><b>${id}</b><small>Coming next</small></div>`;
    }).join('')}</div>`).join('')}`;
}

function renderCity(id, sub) {
  const city = CITIES[id]; if (!city) return renderExplore();
  const guide = sub === 'guide';
  const cluster = !guide && sub ? sub : '';
  const cards = CARDS.filter(c => c.city === id && (!cluster || c.cluster === cluster));
  view.innerHTML = `
    <button class="linkbtn" data-go="#explore">← All destinations</button>
    <section class="cityhead"><h1>${city.flag} ${city.name}</h1><p>${esc(city.tagline)}</p></section>
    <div class="seg"><button class="${guide ? '' : 'on'}" data-go="#city/${id}">Cards</button><button class="${guide ? 'on' : ''}" data-go="#city/${id}/guide">City guide</button></div>
    ${guide ? guideHTML(city) : `
      <div class="chips"><button class="chip ${cluster ? '' : 'on'}" data-go="#city/${id}">All</button>${CLUSTERS.map(cl =>
        `<button class="chip ${cluster === cl.id ? 'on' : ''}" data-go="#city/${id}/${cl.id}">${cl.icon} ${cl.name}</button>`).join('')}</div>
      ${cards.map(c => cardHTML(c)).join('')}`}`;
}

function srcLink([label, url]) { return `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`; }
function guideHTML(c) {
  const g = c.guide;
  return `<div class="guide">
    <h2>Snapshot</h2><p>${esc(g.snapshot)}</p>
    <h2>History and Story</h2><ul class="tl">${g.timeline.map(([y, t]) => `<li><b>${esc(y)}</b> · ${esc(t)}</li>`).join('')}</ul>
    <div class="card" style="margin-top:12px"><div class="kicker"><span>📜 Story card</span></div><p style="margin-top:8px">${esc(g.legend)}</p></div>
    <h2>Culture and Local Words</h2><ul>${g.etiquette.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
    <table style="margin-top:10px"><tr><th>English</th><th>Local</th><th>Say it</th></tr>${g.phrases.map(([e, l, p]) => `<tr><td>${esc(e)}</td><td><b>${esc(l)}</b></td><td>${esc(p)}</td></tr>`).join('')}</table>
    <h2>Must-See and New Attractions</h2><ul>${g.mustSee.map(([n, w, t]) => `<li><b>${esc(n)}</b> · ${esc(w)} <i>Allow ${esc(t)}.</i></li>`).join('')}</ul>
    <h2>Hidden Gems</h2><ul>${g.hidden.map(([n, w]) => `<li><b>${esc(n)}</b> · ${esc(w)}</li>`).join('')}</ul>
    <h2>December Events</h2><ul>${g.events.map(([n, w, conf, s]) => `<li><b>${esc(n)}</b> <span class="badge b-${conf}">${conf}</span><br>${esc(w)} <small>(${srcLink(s)})</small></li>`).join('')}</ul>
    <h2>Food to Try</h2><ul>${g.foods.map(([n, w]) => `<li><b>${esc(n)}</b> · ${esc(w)}</li>`).join('')}</ul>
    <h2>Where to Eat and Cafe Picks</h2><ul>${g.eat.map(([n, w, s]) => `<li><b>${esc(n)}</b> · ${esc(w)} <small>(${srcLink(s)})</small></li>`).join('')}${g.cafes.map(([n, w]) => `<li><b>☕ ${esc(n)}</b> · ${esc(w)}</li>`).join('')}</ul>
    <h2>Photo Spots</h2><ul>${g.photo.map(([n, w]) => `<li><b>${esc(n)}</b> · ${esc(w)}</li>`).join('')}</ul>
    <h2>Winter Watch-Outs</h2><p>${esc(g.winter)}</p>
    <h2>Best Time to Visit</h2><p>${esc(g.bestTime)}</p>
    <h2>Getting Around</h2><dl class="kv"><dt>Basics</dt><dd>${esc(c.around.basics)}</dd><dt>Apps</dt><dd>${esc(c.around.apps)}</dd><dt>Access</dt><dd>${esc(c.around.access)}</dd></dl>
  </div>`;
}

function renderPrayer() {
  const city = CITIES[state.city], t = prayerTimes(cityToday(city.tz), city.lat, city.lng, { asr: state.asr });
  const n = nextPrayer(city, { asr: state.asr }), q = qibla(city.lat, city.lng);
  const step = JAMAK[state.jamakStep];
  const dateStr = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: city.tz });
  view.innerHTML = `<h1>Prayer and Pause</h1>
    ${cityChips(city.id)}
    <div class="card"><div class="kicker"><span>🕌 ${city.name} · ${dateStr}</span></div>
      <table class="times" style="margin-top:8px">${Object.keys(NAMES).map(k => `<tr class="${n && n.key === k && cityToday(city.tz).getTime() === cityToday(city.tz, n.at).getTime() ? 'next' : ''}"><td>${NAMES[k]}</td><td>${fmt(t[k], city.tz)}</td></tr>`).join('')}</table>
      <div class="toggle"><span class="legend">Asar:</span><button class="chip ${state.asr === 1 ? 'on' : ''}" data-asr="1">Syafi’i / standard</button><button class="chip ${state.asr === 2 ? 'on' : ''}" data-asr="2">Hanafi</button></div>
      <p class="legend">Calculated with Muslim World League angles (Subuh 18°, Isyak 17°). Local mosques may publish slightly different times: always prefer the mosque timetable for jemaah.</p>
    </div>
    <div class="card"><div class="qibla"><div class="dial"><i style="transform:rotate(${q + 180}deg)"></i></div><div><h3>Qibla from ${city.name}</h3><p style="margin:4px 0">About <b>${Math.round(q)}°</b> from true north (south-east). Use a compass app set to true north and turn to ${Math.round(q)}°.</p></div></div></div>
    <div class="card"><h3>Winter timing</h3><p style="margin:6px 0 0">December days are short: Maghrib in ${city.name} is around ${fmt(t.maghrib, city.tz)} and Asar only about ${Math.round((t.asr - t.dhuhr) / 60000)} minutes after Zuhur. Plan indoor sights so you are near a clean space between Asar and Maghrib.</p></div>
    <div class="sec"><h2>Places to pray in ${city.name}</h2></div>
    ${CARDS.filter(c => c.city === city.id && c.cluster === 'prayer').map(c => cardHTML(c)).join('')}
    <div class="sec"><h2>Jamak and Qasar</h2></div>
    <div class="card" aria-live="polite"><div class="kicker"><span>📿 ${state.jamakStep + 1} of ${JAMAK.length}</span></div>
      <h3>${step.label}</h3>
      ${step.body ? `<p>${step.body}</p>` : ''}
      ${(step.niat || []).map(([lbl, ar, tr, en]) => `<div class="niat"><b>${lbl}</b><div class="ar" lang="ar">${ar}</div><div class="tr">${tr}</div><div>${en}</div></div>`).join('')}
      <div class="stepper">${JAMAK.map((_, i) => `<i class="${i === state.jamakStep ? 'on' : ''}"></i>`).join('')}</div>
      <div class="navrow"><button class="btn ghost" data-jamak="-1" ${state.jamakStep ? '' : 'disabled'}>← Back</button><button class="btn" data-jamak="1" ${state.jamakStep < JAMAK.length - 1 ? '' : 'disabled'}>Next →</button></div>
      <div class="meta">Sources: ${JAMAK_SOURCES.map(srcLink).join(' · ')}</div>
    </div>
    <div class="sec"><h2>Airport prayer rooms</h2></div>
    ${AIRPORTS.map(a => `<div class="card"><h3>${a.name}</h3><p>${esc(a.prayer)}</p></div>`).join('')}`;
}

function renderPractical(section) {
  view.innerHTML = `<h1>Practical</h1>
    <div class="chips">${[['tips', 'Essentials'], ['emergency', 'Emergency'], ['airports', 'Airports'], ['transport', 'Transport'], ['laundry', 'Laundry'], ['rail', 'Cross-border'], ['contacts', 'Contacts']]
      .map(([k, n]) => `<button class="chip" data-jump="${k}">${n}</button>`).join('')}</div>
    <h2 id="p-tips" class="sec">Essentials</h2>${PRACTICAL_TIPS.map(([h, t]) => `<div class="card"><h3>${h}</h3><p>${esc(t)}</p></div>`).join('')}
    <h2 id="p-emergency" class="sec">Emergency numbers</h2><div class="card"><table>${EMERGENCY.map(e => `<tr><td><b>${e.country}</b></td><td>${e.lines.join('<br>')}</td></tr>`).join('')}</table><p class="legend">112 works from any phone in all four countries, free of charge.</p></div>
    <h2 id="p-airports" class="sec">Airports</h2>${AIRPORTS.map(a => `<div class="card"><div class="kicker"><span>✈️ ${a.city}</span><span class="badge b-${a.confidence}">${a.confidence}</span></div><h3>${a.name}</h3>
      <dl class="kv"><dt>To the city</dt><dd>${a.transfer.map(esc).join('<br>')}</dd><dt>Tickets</dt><dd>${esc(a.tickets)}</dd><dt>Family</dt><dd>${esc(a.family)}</dd><dt>Prayer</dt><dd>${esc(a.prayer)}</dd><dt>Late arrival</dt><dd>${esc(a.late)}</dd></dl>
      <div class="meta">Sources: ${a.sources.map(srcLink).join(' · ')}</div></div>`).join('')}
    <h2 id="p-transport" class="sec">Getting around each city</h2>${Object.values(CITIES).map(c => `<div class="card"><h3>${c.flag} ${c.name}</h3><dl class="kv"><dt>Basics</dt><dd>${esc(c.around.basics)}</dd><dt>Apps</dt><dd>${esc(c.around.apps)}</dd><dt>Access</dt><dd>${esc(c.around.access)}</dd></dl></div>`).join('')}
    <div class="card"><h3>🚕 Ride-hailing</h3>${RIDES.map(r => `<p><b>${r.city}:</b> ${esc(r.text)}</p>`).join('')}<p class="legend">${RIDES_NOTE}</p></div>
    <h2 id="p-laundry" class="sec">Laundry</h2>${LAUNDRY.map(l => `<div class="card"><h3>🧺 ${l.city}</h3>${l.items.map(([n, w, h, u]) => `<p><b>${esc(n)}</b><br>${esc(w)}${h ? `<br><small>${esc(h)}</small>` : ''}${u ? ` <small>(<a href="${esc(u)}" target="_blank" rel="noopener">source</a>)</small>` : ''}</p>`).join('')}</div>`).join('')}
    <h2 id="p-rail" class="sec">Cross-border travel</h2><div class="card"><table>${CROSS_BORDER.map(([r, t, c]) => `<tr><td><b>${r}</b></td><td>${esc(t)} <span class="badge b-${c}">${c}</span></td></tr>`).join('')}</table><ul>${BORDER_TIPS.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <h2 id="p-contacts" class="sec">Useful websites</h2><div class="card"><ul>${CONTACTS.map(srcLink).map(l => `<li>${l}</li>`).join('')}</ul></div>
    <div class="card"><h3>Confidence labels</h3>${Object.entries(CONFIDENCE).map(([k, v]) => `<p><span class="badge b-${k}">${k}</span> ${v}</p>`).join('')}</div>`;
  if (section) requestAnimationFrame(() => document.getElementById('p-' + section)?.scrollIntoView({ block: 'start' }));
}

function renderSaved() {
  const list = CARDS.filter(c => state.saved.has(c.id));
  view.innerHTML = `<h1>Saved</h1>${list.length ? list.map(c => cardHTML(c, { showCity: true })).join('') : `<div class="empty"><p style="font-size:2rem">☆</p><p>Tap the star on any card to keep it here for the day.<br>Saved cards stay on this phone.</p></div>`}`;
}

async function openSnow() {
  const sheet = document.getElementById('sheet'), box = sheet.querySelector('.sheet-card');
  sheet.hidden = false;
  const paint = (body, status) => { box.innerHTML = `<div class="sec" style="margin-top:0"><h2 id="sheet-title">❄️ Snow Check</h2><button class="linkbtn" data-close>Close</button></div><div>${status}</div>${body}<button class="btn" style="width:100%" data-act="snow">Refresh</button>`; };
  paint(`<div class="wx">${SNOW_CITIES.map(c => `<div class="wt"><b>${c.name}</b><div class="t">–</div><small>Loading…</small></div>`).join('')}</div>`, '<span class="spin">❄️</span> Checking the skies…');
  try {
    const res = await snowCheck(SNOW_CITIES);
    paint(`<div class="wx">${res.map(({ city, now }) => {
      const [cls, label] = cue(now), d = describe(now);
      const at = String(now.time || '').slice(11, 16); // observation time, already in the city's local time
      return `<div class="wt ${cls}"><b>${d.icon} ${city.name}</b><div class="t">${Math.round(now.temperature_2m)}°</div><small>Feels like ${Math.round(now.apparent_temperature)}°</small><small>${d.line}</small><small><b>${label}</b> · ${at} local</small></div>`;
    }).join('')}</div>`, '<span class="updated">✓ Updated just now</span>');
  } catch (e) {
    paint('', `<p>Could not reach the weather service. Check your connection and try again.<br><small>${esc(e.message)}</small></p>`);
  }
}
function closeSheet() { document.getElementById('sheet').hidden = true; }

function route() {
  const [tab, a, b] = (location.hash.slice(1) || 'today').split('/');
  const main = tab === 'city' ? 'explore' : tab;
  document.querySelectorAll('.tabs button').forEach(btn => btn.classList.toggle('on', btn.dataset.tab === main));
  ({ today: renderToday, explore: renderExplore, city: () => renderCity(a, b), prayer: renderPrayer, practical: () => renderPractical(a), saved: renderSaved, cards: () => renderCards(a) }[tab] || renderToday)();
  if (tab !== 'practical') window.scrollTo(0, 0);
}

document.addEventListener('click', e => {
  const col = e.target.closest('[data-collect]');
  if (col) {
    const id = col.dataset.collect; state.collected.has(id) ? state.collected.delete(id) : state.collected.add(id);
    store.set('collected', [...state.collected]);
    const card = col.closest('.cc'), on = state.collected.has(id);
    card.classList.toggle('got', on); col.textContent = on ? '✓ Collected' : '＋ Collect'; col.setAttribute('aria-pressed', on);
    if (on) { card.classList.add('burst'); setTimeout(() => card.classList.remove('burst'), 900); }
    const art = card.querySelector('.cc-art'); art.querySelector('.cc-got')?.remove(); if (on) art.insertAdjacentHTML('beforeend', '<span class="cc-got">✓ Collected</span>');
    const prog = document.querySelector('.cc-prog b'); if (prog) prog.textContent = state.collected.size;
    return;
  }
  const flip = e.target.closest('.cc');
  if (flip && !e.target.closest('a,button')) { flip.classList.toggle('flipped'); return; }
  const t = e.target.closest('button,[data-go]'); if (!t) return;
  const d = t.dataset;
  if (d.tab) go('#' + d.tab);
  else if (d.go) go(d.go);
  else if (d.city) { state.city = d.city; store.set('city', d.city); route(); }
  else if (d.asr) { state.asr = +d.asr; store.set('asr', state.asr); route(); }
  else if (d.jamak) { state.jamakStep = Math.min(JAMAK.length - 1, Math.max(0, state.jamakStep + +d.jamak)); renderPrayer(); document.querySelector('.stepper')?.scrollIntoView({ block: 'center' }); }
  else if (d.save) {
    state.saved.has(d.save) ? state.saved.delete(d.save) : state.saved.add(d.save);
    store.set('saved', [...state.saved]);
    const on = state.saved.has(d.save); t.textContent = on ? '★' : '☆'; t.setAttribute('aria-pressed', on);
    if (location.hash === '#saved') renderSaved();
  }
  else if (d.jump) document.getElementById('p-' + d.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else if (d.act === 'snow') openSnow();
  else if ('close' in d) closeSheet();
});
document.getElementById('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('cc')) { e.preventDefault(); e.target.classList.toggle('flipped'); }
});
// Holographic tilt: the foil follows the finger / mouse.
document.addEventListener('pointermove', e => {
  const card = e.target.closest?.('.cc'); if (!card || card.classList.contains('flipped')) return;
  const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  card.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  if (e.pointerType === 'mouse') { card.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg'); card.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg'); }
});
document.addEventListener('pointerout', e => { const card = e.target.closest?.('.cc'); if (card && !card.contains(e.relatedTarget)) { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); } });
setInterval(() => document.querySelectorAll('[data-countdown]').forEach(el => {
  const ms = +el.dataset.countdown - Date.now(); if (ms < 0) return route(); el.textContent = 'in ' + countdown(ms);
}), 30000);
window.addEventListener('hashchange', route);
route();
