// Winter-night postcard illustrations for the Collector Cards (pure SVG, no images).
const S = '#0f1b2d';            // silhouette
const S2 = '#1a2a44';           // second plane
const L = '#ffd76a';            // lit window
const SNOW = '#f4f8fc';

const win = (x, y, w = 4, h = 6, f = L) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${f}"/>`;
const wins = (x0, y0, cols, rows, dx, dy, w, h) => { let o = ''; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if ((r * 7 + c * 3) % 5) o += win(x0 + c * dx, y0 + r * dy, w, h); return o; };
const gable = (x, w, h, base = 160, fill = S, step = true) => {
  const top = base - h, mid = x + w / 2;
  const roof = step ? `M${x},${top + 14} L${x + 4},${top + 14} L${x + 4},${top + 8} L${x + 8},${top + 8} L${x + 8},${top + 2} L${mid},${top - 6} L${x + w - 8},${top + 2} L${x + w - 8},${top + 8} L${x + w - 4},${top + 8} L${x + w - 4},${top + 14} L${x + w},${top + 14}` : `M${x},${top + 10} L${mid},${top - 8} L${x + w},${top + 10}`;
  return `<path d="${roof} L${x + w},${base} L${x},${base} Z" fill="${fill}"/>` + wins(x + 4, top + 18, 2, Math.max(1, Math.floor((h - 26) / 14)), w / 2 - 2, 14, 5, 7);
};
const spire = (x, base, w, h, fill = S) => `<path d="M${x},${base} L${x},${base - h * 0.55} L${x + w / 2},${base - h} L${x + w},${base - h * 0.55} L${x + w},${base} Z" fill="${fill}"/>`;

const MOTIFS = {
  cathedral: () => `${spire(96, 160, 34, 140)}${spire(190, 160, 34, 140)}<rect x="126" y="80" width="68" height="80" fill="${S}"/><path d="M126 80 L160 50 L194 80Z" fill="${S}"/>
    <circle cx="160" cy="98" r="11" fill="${L}" opacity=".9"/><circle cx="160" cy="98" r="11" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M150 160 v-26 a10 10 0 0 1 20 0 v26Z" fill="${L}" opacity=".75"/>${wins(101, 70, 2, 5, 13, 16, 5, 10)}${wins(195, 70, 2, 5, 13, 16, 5, 10)}`,
  bridge: () => `<rect x="0" y="118" width="320" height="8" fill="${S}"/>${[0, 1, 2].map(i => `<path d="M${20 + i * 100} 118 Q${70 + i * 100} 52 ${120 + i * 100} 118" fill="none" stroke="${S}" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${34 + i * 100 + k * 12}" y1="${118 - Math.sin((k + 1) / 8 * Math.PI) * 55}" x2="${34 + i * 100 + k * 12}" y2="118" stroke="${S}" stroke-width="2"/>`).join('')}`).join('')}
    <rect x="40" y="108" width="120" height="10" rx="3" fill="#c0392b"/>${wins(46, 110, 9, 1, 12, 0, 6, 4)}<rect x="0" y="126" width="320" height="34" fill="#22436b" opacity=".7"/>${spire(250, 126, 18, 80, S2)}${spire(272, 126, 18, 80, S2)}`,
  choco: () => `<path d="M100 92 h104 v44 a52 26 0 0 1 -104 0Z" fill="#6b3b1f"/><ellipse cx="152" cy="92" rx="52" ry="12" fill="#8a4d28"/><ellipse cx="152" cy="92" rx="44" ry="8" fill="#4a250f"/>
    <path d="M204 100 a18 16 0 1 1 0 30" fill="none" stroke="#6b3b1f" stroke-width="8"/>${[124, 150, 176].map((x, i) => `<path d="M${x} 74 q8 -12 0 -22 q-8 -10 0 -22" fill="none" stroke="${SNOW}" stroke-width="3" opacity=".6"><animate attributeName="opacity" values=".2;.7;.2" dur="${2 + i * .4}s" repeatCount="indefinite"/></path>`).join('')}
    <circle cx="136" cy="118" r="5" fill="${L}" opacity=".5"/>`,
  mosque: () => `<path d="M104 160 V112 A56 52 0 0 1 216 112 V160Z" fill="${S}"/><path d="M114 112 A46 42 0 0 1 206 112" fill="none" stroke="${L}" stroke-width="2" opacity=".55"/><rect x="157" y="52" width="6" height="10" fill="${S}"/>
    <rect x="88" y="52" width="9" height="108" fill="${S}"/><rect x="223" y="52" width="9" height="108" fill="${S}"/><path d="M86 52 L92.5 30 L99 52Z M221 52 L227.5 30 L234 52Z" fill="${S}"/>
    ${wins(126, 122, 4, 2, 18, 16, 8, 10)}<path d="M160 36 a7 7 0 1 0 6 10 a5.5 5.5 0 1 1 -6 -10Z" fill="${L}"/>`,
  market: () => `${[30, 120, 210].map((x, i) => `<rect x="${x}" y="116" width="80" height="44" fill="${S}"/><path d="M${x - 6} 118 L${x + 40} 92 L${x + 86} 118Z" fill="${['#b03a2e', '#1f6f50', '#b03a2e'][i]}"/><path d="M${x - 6} 118 L${x + 40} 92 L${x + 86} 118" fill="none" stroke="${SNOW}" stroke-width="3"/>${win(x + 10, 128, 60, 14)}`).join('')}
    <path d="M0 84 Q80 104 160 84 T320 84" fill="none" stroke="${S}" stroke-width="1"/>${Array.from({ length: 16 }, (_, k) => `<circle cx="${10 + k * 20}" cy="${88 + Math.sin(k / 2) * 6}" r="2.6" fill="${['#ffd76a', '#ff8a7a', '#8fd6ff'][k % 3]}"><animate attributeName="opacity" values="1;.3;1" dur="${1.2 + (k % 4) * .3}s" repeatCount="indefinite"/></circle>`).join('')}`,
  bottle: () => `<path d="M136 74 h48 v10 q22 12 22 44 v20 q0 12 -12 12 h-68 q-12 0 -12 -12 v-20 q0 -32 22 -44Z" fill="#9ed4ec" opacity=".85"/><rect x="146" y="50" width="28" height="24" rx="4" fill="${L}"/>
    <rect x="128" y="112" width="64" height="26" rx="4" fill="${SNOW}"/><text x="160" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="${S}" font-style="italic">Eau de Cologne</text>
    ${[[96, 70], [222, 84], [210, 50], [108, 120]].map(([x, y]) => `<path d="M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z" fill="${L}"><animate attributeName="opacity" values="1;.2;1" dur="1.8s" repeatCount="indefinite"/></path>`).join('')}`,
  tower: () => `<rect x="128" y="96" width="64" height="64" fill="${S}"/><rect x="134" y="58" width="52" height="40" fill="${S}"/><path d="M138 58 L160 30 L182 58Z" fill="${S}"/><rect x="146" y="36" width="28" height="22" fill="${S}"/>
    <path d="M150 36 L160 6 L170 36Z" fill="${S}"/><circle cx="160" cy="78" r="8" fill="${L}"/>${wins(138, 104, 3, 3, 16, 16, 6, 10)}${gable(36, 40, 40, 160, S2)}${gable(78, 36, 34, 160, S2)}${gable(214, 38, 38, 160, S2)}${gable(254, 40, 30, 160, S2)}`,
  tower2: () => `<rect x="126" y="110" width="68" height="50" fill="${S}"/><rect x="132" y="80" width="56" height="32" fill="${S}"/><rect x="138" y="56" width="44" height="26" fill="${S}"/>
    <rect x="144" y="36" width="32" height="22" fill="${S}"/><path d="M148 36 q12 -10 24 0Z" fill="#3c8a78"/><rect x="152" y="18" width="16" height="16" fill="#3c8a78"/><path d="M152 18 q8 -14 16 0Z" fill="#3c8a78"/><path d="M160 4 v12" stroke="#3c8a78" stroke-width="2"/>
    ${[132, 138, 144].map((x, i) => `<rect x="${x}" y="${[80, 56, 36][i] - 3}" width="${[56, 44, 32][i]}" height="3" fill="#e7c06b"/>`).join('')}<circle cx="160" cy="68" r="7" fill="${L}"/>${wins(140, 88, 3, 1, 14, 0, 6, 12)}${wins(134, 118, 4, 2, 15, 16, 6, 10)}
    ${gable(30, 42, 50, 160, S2)}${gable(74, 40, 42, 160, S2)}${gable(212, 40, 46, 160, S2)}${gable(254, 44, 38, 160, S2)}`,
  terrace: () => `${spire(232, 120, 16, 108, S2)}${gable(196, 32, 50, 120, S2)}${gable(252, 36, 44, 120, S2)}
    ${[0, 1, 2, 3].map(k => `<rect x="${30 + k * 18}" y="${120 + k * 10}" width="${260 - k * 36}" height="10" fill="${k % 2 ? '#2f6a45' : '#234d34'}"/><rect x="${30 + k * 18}" y="${120 + k * 10}" width="${260 - k * 36}" height="3" fill="${SNOW}" opacity=".85"/>`).join('')}
    <rect x="148" y="120" width="24" height="40" fill="#8e9aab"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<rect x="148" y="${122 + k * 5}" width="24" height="1.5" fill="${S}" opacity=".5"/>`).join('')}
    ${[44, 276].map(x => `<rect x="${x - 1.5}" y="96" width="3" height="24" fill="${S}"/><circle cx="${x}" cy="94" r="5" fill="${L}"/>`).join('')}`,
  canal: () => `${[[10, 38, 72], [50, 34, 82], [86, 40, 66], [128, 36, 88], [166, 40, 70], [208, 34, 80], [244, 38, 74], [284, 36, 62]].map(([x, w, h], i) => gable(x, w, h, 128, i % 2 ? S : S2)).join('')}
    <rect x="0" y="128" width="320" height="32" fill="#1f4e79"/><path d="M110 128 q50 -26 100 0" fill="none" stroke="${S}" stroke-width="7"/>${Array.from({ length: 12 }, (_, k) => `<rect x="${14 + k * 26}" y="${134 + (k % 3) * 6}" width="10" height="2" fill="${L}" opacity=".6"/>`).join('')}`,
  kidsmuseum: () => `<rect x="96" y="92" width="128" height="68" fill="#f2f6fa"/><path d="M88 94 L160 54 L232 94Z" fill="#e2574c"/><rect x="146" y="120" width="28" height="40" rx="3" fill="#3b7dd8"/>
    ${win(108, 104, 22, 18, '#ffd23f')}${win(190, 104, 22, 18, '#ffd23f')}<path d="M40 160 V128 q22 -10 44 0 q22 -10 44 0" fill="none"/>
    <path d="M30 150 q24 -16 48 0 q24 -16 48 0 v10 h-96Z" fill="#3fa34d"/><path d="M196 150 q24 -16 48 0 q24 -16 48 0 v10 h-96Z" fill="#3fa34d"/>
    <path d="M244 92 h30 v22 h-30Z M259 92 v22" fill="#ffd23f" stroke="${S}" stroke-width="2"/>`,
  stijl: () => `<rect x="92" y="70" width="136" height="90" fill="#eef1f4"/><rect x="92" y="70" width="136" height="6" fill="${S}"/><rect x="120" y="58" width="80" height="12" fill="#eef1f4"/>
    <rect x="104" y="88" width="40" height="28" fill="${S}"/><rect x="156" y="88" width="56" height="18" fill="#bfc8d1"/><rect x="104" y="124" width="26" height="36" fill="${S}"/>
    <rect x="212" y="76" width="5" height="84" fill="#d62f2f"/><rect x="86" y="118" width="70" height="5" fill="#2554c7"/><rect x="146" y="112" width="5" height="48" fill="#f2c200"/><rect x="160" y="128" width="40" height="5" fill="${S}"/>
    ${win(108, 92, 32, 20)}${win(160, 140, 24, 16)}`,
  castle: () => `<rect x="70" y="96" width="180" height="56" fill="${S}"/>${[[64, 60], [112, 44], [196, 50], [242, 66]].map(([x, t]) => `<rect x="${x}" y="${t}" width="20" height="${152 - t}" fill="${S}"/><path d="M${x - 4} ${t} L${x + 10} ${t - 26} L${x + 24} ${t}Z" fill="#2c4a73"/>${win(x + 7, t + 14, 6, 10)}`).join('')}
    <rect x="150" y="70" width="24" height="82" fill="${S}"/><path d="M146 70 L162 36 L178 70Z" fill="#2c4a73"/>${wins(84, 108, 7, 2, 22, 18, 7, 10)}<rect x="40" y="150" width="240" height="10" fill="#1f4e79"/>`,
  cheese: () => `${[[90, 132, 58], [150, 140, 50], [208, 132, 54], [120, 104, 50], [180, 106, 48], [150, 78, 44]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y + 12}" rx="${r / 1.6}" ry="10" fill="#c8961e"/><rect x="${x - r / 1.6}" y="${y}" width="${r / .8}" height="12" fill="#e9b52d"/><ellipse cx="${x}" cy="${y}" rx="${r / 1.6}" ry="10" fill="#f7cd52"/>`).join('')}
    <circle cx="262" cy="70" r="26" fill="#c98a3c"/><circle cx="262" cy="70" r="26" fill="none" stroke="#a5672a" stroke-width="2"/><path d="M244 58 L280 82 M244 70 L274 90 M252 52 L282 72 M240 76 h44 M262 46 v48" stroke="#a5672a" stroke-width="1.5"/>`,
  frame: () => `<rect x="104" y="34" width="112" height="128" rx="4" fill="#c8963e"/><rect x="112" y="42" width="96" height="112" fill="#a87a2a"/><rect x="118" y="48" width="84" height="100" fill="#141e2c"/>
    <path d="M140 148 q-2 -44 22 -62 q22 -8 26 18 q2 24 -8 44Z" fill="#2c3e5c"/><path d="M150 92 q14 -22 34 -6 q-6 -10 -20 -10 q-12 2 -14 16Z" fill="#2d5ea8"/><path d="M174 96 q8 -2 10 6" fill="none" stroke="#d6c17a" stroke-width="3"/>
    <circle cx="160" cy="118" r="4.5" fill="#f6f2e6"><animate attributeName="r" values="4;5.5;4" dur="2s" repeatCount="indefinite"/></circle>${[106, 214].map(x => `<rect x="${x - 2}" y="34" width="4" height="128" fill="#e7c06b" opacity=".6"/>`).join('')}`,
  palace: () => `<rect x="60" y="104" width="200" height="56" fill="${S}"/>${[60, 236].map(x => `<rect x="${x}" y="84" width="24" height="76" fill="${S}"/><path d="M${x - 2} 84 L${x + 12} 66 L${x + 26} 84Z" fill="#2c4a73"/>`).join('')}
    <rect x="204" y="34" width="22" height="126" fill="${S}"/><path d="M200 34 L215 6 L230 34Z" fill="#2c4a73"/><circle cx="215" cy="50" r="6" fill="${L}"/><path d="M96 104 L160 82 L180 88 V104Z" fill="#2c4a73"/>${wins(70, 114, 9, 2, 20, 20, 8, 12)}`,
  pier: () => `<rect x="0" y="120" width="320" height="40" fill="#1f4e79"/>${Array.from({ length: 6 }, (_, k) => `<path d="M${k * 60} ${130 + (k % 2) * 8} q15 -6 30 0 t30 0" fill="none" stroke="${SNOW}" stroke-width="2" opacity=".5"/>`).join('')}
    <rect x="20" y="104" width="260" height="8" fill="${S}"/>${[40, 90, 140, 190, 240].map(x => `<rect x="${x}" y="112" width="5" height="24" fill="${S}"/>`).join('')}
    <g transform="translate(232 58)"><circle r="44" fill="none" stroke="${S}" stroke-width="4"/>${Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<line x2="${Math.cos(a) * 44}" y2="${Math.sin(a) * 44}" stroke="${S}" stroke-width="1.5"/><circle cx="${Math.cos(a) * 44}" cy="${Math.sin(a) * 44}" r="4" fill="${L}"/>`; }).join('')}<animateTransform attributeName="transform" type="rotate" additive="sum" from="0" to="360" dur="40s" repeatCount="indefinite"/></g>
    <path d="M222 104 L232 58 L242 104Z" fill="${S}"/>`,
  mini: () => `${[[60, 22, 26], [84, 20, 32], [106, 22, 24], [196, 24, 30], [222, 20, 24]].map(([x, w, h]) => gable(x, w, h, 160, S, false)).join('')}<rect x="130" y="132" width="60" height="6" fill="${S}"/><path d="M136 132 l8 -20 l8 20 M160 132 v-28 M152 116 h16 M156 108 l8 8 M164 108 l-8 8" stroke="${S}" stroke-width="2" fill="none"/>
    <circle cx="214" cy="82" r="34" fill="#cfe8ff" opacity=".25" stroke="#c8963e" stroke-width="7"/><rect x="236" y="106" width="12" height="44" rx="5" fill="#8a5a2b" transform="rotate(-40 242 112)"/>`,
  delft: () => `<circle cx="160" cy="98" r="62" fill="#f4f7fb"/><circle cx="160" cy="98" r="62" fill="none" stroke="#1f4fa0" stroke-width="5"/><circle cx="160" cy="98" r="48" fill="none" stroke="#1f4fa0" stroke-width="1.5" stroke-dasharray="4 4"/>
    <g fill="#1f4fa0"><path d="M152 132 L156 92 h8 L168 132Z"/><g transform="translate(160 92)">${[0, 90, 180, 270].map(r => `<rect x="-2" y="-30" width="4" height="30" transform="rotate(${r + 20})"/>`).join('')}</g><path d="M118 132 q42 -12 84 0"/>
    ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${160 + Math.cos(a * Math.PI / 180) * 55}" cy="${98 + Math.sin(a * Math.PI / 180) * 55}" r="3"/>`).join('')}</g>`,
  windmill: () => `<path d="M138 160 L148 84 h24 L182 160Z" fill="${S}"/><path d="M144 84 L160 66 L176 84Z" fill="${S}"/>${win(154, 110, 12, 16)}
    <g transform="translate(160 78)"><g>${[0, 90, 180, 270].map(r => `<g transform="rotate(${r})"><rect x="-3" y="-66" width="6" height="66" fill="${S}"/><rect x="3" y="-62" width="14" height="50" fill="none" stroke="${S}" stroke-width="2"/></g>`).join('')}<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite"/></g></g>
    ${gable(30, 40, 46, 160, S2)}${gable(240, 46, 52, 160, S2)}`,
  windmills: () => `${[[70, .7], [160, 1], [250, .75]].map(([x, s]) => `<g transform="translate(${x} 160) scale(${s})"><path d="M-20 0 L-12 -70 h24 L20 0Z" fill="${S}"/><path d="M-16 -70 L0 -86 L16 -70Z" fill="#2c6e49"/><g transform="translate(0 -76)"><g>${[0, 90, 180, 270].map(r => `<g transform="rotate(${r})"><rect x="-2.5" y="-60" width="5" height="60" fill="${S}"/><rect x="2.5" y="-56" width="12" height="44" fill="none" stroke="${S}" stroke-width="2"/></g>`).join('')}<animateTransform attributeName="transform" type="rotate" from="${x}" to="${x + 360}" dur="${14 + x / 20}s" repeatCount="indefinite"/></g></g></g>`).join('')}
    <rect x="0" y="150" width="320" height="10" fill="#1f4e79"/>`,
  townhall: () => `<rect x="110" y="86" width="100" height="74" fill="${S}"/><rect x="148" y="40" width="24" height="46" fill="${S}"/><path d="M148 40 L160 2 L172 40Z" fill="${S}"/><circle cx="160" cy="4" r="3" fill="${L}"/>
    ${wins(116, 96, 6, 4, 16, 16, 6, 9)}${[[20, 40, 70], [62, 44, 80], [214, 44, 76], [260, 44, 68]].map(([x, w, h]) => gable(x, w, h, 160, S2)).join('')}
    ${[[22, 92], [64, 82], [216, 86], [262, 94]].map(([x, y]) => `<path d="M${x} ${y} h36" stroke="#e7c06b" stroke-width="2"/>`).join('')}<path d="M110 86 h100" stroke="#e7c06b" stroke-width="3"/>`,
  atomium: () => { const pts = [[160, 30], [110, 64], [210, 64], [160, 98], [110, 132], [210, 132], [160, 166], [160, 64], [160, 132]];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 6], [4, 6], [5, 6], [0, 7], [7, 3], [3, 8], [8, 6], [1, 2], [4, 5]];
    return `<g transform="translate(160 92) scale(.82) translate(-160 -98)">${edges.map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#aab7c4" stroke-width="5"/>`).join('')}${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="url(#steel)"/><circle cx="${x - 5}" cy="${y - 5}" r="4" fill="#fff" opacity=".7"/>`).join('')}</g>`; },
  fountain: () => `<rect x="118" y="132" width="84" height="28" fill="${S}"/><rect x="132" y="104" width="56" height="30" fill="${S2}"/><path d="M120 132 h80" stroke="#e7c06b" stroke-width="2"/>
    <circle cx="160" cy="80" r="6" fill="#b7863b"/><rect x="155" y="86" width="10" height="18" rx="4" fill="#b7863b"/><path d="M164 96 q16 6 18 34" fill="none" stroke="#8fd6ff" stroke-width="2"><animate attributeName="stroke-dasharray" values="0 60;60 0" dur="1.2s" repeatCount="indefinite"/></path>
    <g transform="translate(236 70)"><path d="M0 -14 q6 0 6 6 q0 4 -6 6 L-26 10 h52 L0 -2" fill="none" stroke="#e7c06b" stroke-width="3"/><path d="M-20 12 h40 l-6 40 h-28Z" fill="#c0392b"/><path d="M-6 12 l6 10 l6 -10" fill="${L}"/></g>`,
  arcade: () => `<path d="M40 160 V82 Q160 6 280 82 V160Z" fill="${S}"/><path d="M58 82 Q160 22 262 82" fill="none" stroke="#9ec9ee" stroke-width="2"/>${Array.from({ length: 9 }, (_, k) => `<line x1="${72 + k * 22}" y1="${74 - Math.sin((k + .5) / 9 * Math.PI) * 44}" x2="${72 + k * 22}" y2="84" stroke="#9ec9ee" stroke-width="1.5"/>`).join('')}
    <rect x="58" y="84" width="204" height="76" fill="#22324d"/>${[66, 132, 198].map(x => `<rect x="${x}" y="100" width="56" height="44" fill="${L}" opacity=".85"/><rect x="${x}" y="96" width="56" height="6" fill="#c8963e"/>${['🍫', '🎀', '🍬'].map((e, i) => `<text x="${x + 10 + i * 16}" y="128" font-size="12">${e}</text>`).join('')}`).join('')}`,
  comic: () => `<rect x="40" y="40" width="240" height="120" fill="#f2e3c6"/><rect x="40" y="40" width="240" height="120" fill="none" stroke="${S}" stroke-width="3"/><path d="M120 40 v120 M200 40 v60 M200 100 h80" stroke="${S}" stroke-width="3"/>
    <path d="M58 70 q0 -18 26 -18 h12 q24 0 24 18 q0 18 -24 18 h-14 l-14 12 v-12 q-10 -4 -10 -18Z" fill="#fff" stroke="${S}" stroke-width="2"/><text x="88" y="76" text-anchor="middle" font-family="Impact,sans-serif" font-size="14" fill="#d62f2f">WOW!</text>
    <path d="M232 52 l8 14 l14 -6 l-4 14 l14 8 l-14 6 l4 14 l-14 -6 l-8 14 l-6 -14 l-14 6 l4 -14 l-14 -6 l14 -8 l-4 -14 l14 6Z" fill="#f2c200" stroke="${S}" stroke-width="2"/><text x="240" y="84" text-anchor="middle" font-family="Impact,sans-serif" font-size="11" fill="${S}">POW</text>
    <circle cx="160" cy="112" r="18" fill="#9ed4ec"/><path d="M148 108 h6 M166 108 h6 M150 120 q10 8 20 0" stroke="${S}" stroke-width="2" fill="none"/><rect x="214" y="112" width="52" height="34" fill="#e2574c"/><circle cx="240" cy="129" r="9" fill="#fff"/>`,
  garden: () => `<rect x="20" y="118" width="280" height="42" fill="#234d34"/>${[30, 90, 150, 210, 270].map(x => `<ellipse cx="${x}" cy="118" rx="28" ry="14" fill="#2f6a45"/><ellipse cx="${x}" cy="114" rx="22" ry="6" fill="${SNOW}" opacity=".85"/>`).join('')}
    <rect x="122" y="44" width="76" height="74" fill="${S}"/><path d="M132 118 v-40 a28 28 0 0 1 56 0 v40Z" fill="#1d3550"/><circle cx="160" cy="60" r="12" fill="#e7c06b"/><line x1="160" y1="60" x2="168" y2="52" stroke="${S}" stroke-width="2"/>
    ${spire(60, 118, 14, 50, S2)}${spire(246, 118, 14, 50, S2)}`,
  rijks: () => `<rect x="60" y="86" width="200" height="74" fill="#5a2e22"/>${[100, 196].map(x => `<rect x="${x}" y="46" width="24" height="114" fill="#4a241a"/><path d="M${x - 4} 46 L${x + 12} 14 L${x + 28} 46Z" fill="#2c4a73"/>${win(x + 8, 60, 8, 14)}`).join('')}
    <path d="M124 86 L160 62 L196 86Z" fill="#4a241a"/>${wins(68, 96, 9, 3, 22, 18, 8, 11)}<path d="M138 160 v-22 a22 22 0 0 1 44 0 v22Z" fill="${L}" opacity=".7"/><rect x="60" y="84" width="200" height="3" fill="#e7c06b"/>`,
  housetree: () => `${gable(126, 52, 110, 150, '#3a2a24')}${gable(86, 40, 86, 150, S2)}${gable(180, 42, 92, 150, S2)}<rect x="0" y="150" width="320" height="10" fill="#1f4e79"/>
    <path d="M240 150 V104 M240 120 l-18 -20 M240 112 l20 -24 M240 104 l-6 -26 M222 100 l-10 -6 M260 88 l10 -8" stroke="${S}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 150 V112 M60 124 l-14 -14 M60 118 l12 -16" stroke="${S}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  nemo: () => `<rect x="0" y="132" width="320" height="28" fill="#1f4e79"/><path d="M70 132 L250 132 L260 46 L90 100Z" fill="#2f8a5a"/><path d="M90 100 L260 46" stroke="#5fc08a" stroke-width="3"/>${wins(110, 108, 7, 1, 20, 0, 10, 14)}
    ${[0, 1, 2, 3].map(k => `<rect x="${104 + k * 34}" y="${92 - k * 10}" width="22" height="4" fill="${SNOW}" opacity=".8"/>`).join('')}<path d="M252 46 l6 -14" stroke="${S}" stroke-width="2"/>`,
  lights: () => `<rect x="0" y="122" width="320" height="38" fill="#12324e"/>${gable(0, 40, 60, 122, S)}${gable(40, 36, 70, 122, S2)}${gable(244, 38, 66, 122, S2)}${gable(282, 38, 58, 122, S)}
    ${[['#ff5fa2', 90], ['#5fd3ff', 116], ['#ffd76a', 140]].map(([col, r], i) => `<path d="M${160 - r / 1.3} 122 A${r / 1.3} ${r / 2} 0 0 1 ${160 + r / 1.3} 122" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"><animate attributeName="opacity" values="1;.3;1" dur="${2 + i * .6}s" repeatCount="indefinite"/></path><path d="M${160 - r / 1.3} 124 A${r / 1.3} ${r / 3} 0 0 0 ${160 + r / 1.3} 124" fill="none" stroke="${col}" stroke-width="3" opacity=".25"/>`).join('')}
    <path d="M128 140 h60 l-8 8 h-44Z" fill="${S}"/>`,
  blocks: () => `<rect x="0" y="140" width="320" height="20" fill="#1f4e79"/><rect x="70" y="96" width="70" height="44" fill="#e2574c"/><rect x="140" y="104" width="64" height="36" fill="#9aa7b4"/><rect x="204" y="90" width="56" height="50" fill="#3b7dd8"/>
    <rect x="128" y="38" width="30" height="102" fill="#f2c200"/>${wins(132, 46, 2, 5, 12, 16, 6, 9)}<path d="M204 90 l28 -22 l28 22Z" fill="#2f8a5a"/><circle cx="104" cy="118" r="8" fill="${L}"/>`,
  forum: () => `<path d="M118 160 V64 L142 40 H196 L208 52 V160Z" fill="#2a3a52"/><path d="M142 40 L118 64 M196 40 L208 52" stroke="#8fb6dc" stroke-width="2"/>${wins(126, 70, 4, 6, 20, 14, 12, 7)}
    <rect x="140" y="34" width="58" height="6" fill="${L}"/>${spire(50, 160, 20, 96, S2)}${gable(230, 40, 50, 160, S2)}${gable(270, 44, 44, 160, S)}`,
  star: () => `<path d="M160 108 L232 120 L198 150 L240 178 L160 170 L80 178 L122 150 L88 120Z" fill="#1f4e79" transform="translate(0 -40)"/><path d="M160 116 L214 124 L190 146 L220 166 L160 160 L100 166 L130 146 L106 124Z" fill="#2f6a45" transform="translate(0 -40)"/>
    ${[[150, 92], [170, 94], [160, 106], [140, 108], [180, 108]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 10}" width="10" height="8" fill="${S}"/><path d="M${x - 6} ${y - 10} l6 -6 l6 6Z" fill="#b03a2e"/>`).join('')}
    <g transform="translate(232 70) scale(.5)"><path d="M-20 0 L-12 -70 h24 L20 0Z" fill="${S}"/><g transform="translate(0 -74)">${[0, 90, 180, 270].map(r => `<rect x="-2.5" y="-56" width="5" height="56" fill="${S}" transform="rotate(${r + 30})"/>`).join('')}</g></g>`,
};

export function artSVG(card, deck) {
  const [a, b] = deck.sky;
  const id = card.art + Math.random().toString(36).slice(2, 7);
  const flakes = Array.from({ length: 26 }, (_, k) => {
    const x = (k * 53) % 320, y = (k * 37) % 150, r = 0.8 + (k % 3) * 0.6;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".8"><animate attributeName="cy" values="${y - 10};${y + 40}" dur="${6 + (k % 5)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="${6 + (k % 5)}s" repeatCount="indefinite"/></circle>`;
  }).join('');
  const stars = Array.from({ length: 14 }, (_, k) => `<circle cx="${(k * 71 + 13) % 320}" cy="${(k * 29) % 70 + 6}" r="${k % 4 ? .7 : 1.2}" fill="#fff" opacity=".7"/>`).join('');
  return `<svg viewBox="0 0 320 200" class="art" role="img" aria-label="Illustration of ${card.name}" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="steel" cx=".35" cy=".35"><stop offset="0" stop-color="#f3f7fb"/><stop offset=".6" stop-color="#b8c6d4"/><stop offset="1" stop-color="#6f8296"/></radialGradient></defs>
    <rect width="320" height="200" fill="url(#sky${id})"/>${stars}
    <circle cx="276" cy="34" r="16" fill="#fff6d8" opacity=".9"/><circle cx="283" cy="29" r="14" fill="${a}" opacity=".9"/>
    ${(MOTIFS[card.art] || MOTIFS.tower)()}
    <path d="M0 160 Q80 150 160 158 T320 156 V200 H0Z" fill="${SNOW}"/><path d="M0 172 Q90 164 170 172 T320 168" fill="none" stroke="#d7e6f4" stroke-width="3"/>
    ${flakes}</svg>`;
}
