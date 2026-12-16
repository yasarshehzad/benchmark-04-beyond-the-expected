// Hand-authored SVG drafting sheets for the four MARGINE dossiers.
const INK = '#23211d', FINE = '#8d8476', SALT = '#3e737c', OX = '#a2492e', PAPER = '#f8f3e8';

function defs(id) {
  return `<defs>
    <pattern id="hatch-${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="${FINE}" stroke-width="0.7"/></pattern>
    <pattern id="hatch2-${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width="0.8"/></pattern>
    <pattern id="water-${id}" width="14" height="8" patternUnits="userSpaceOnUse"><path d="M0 5c2.5-1.6 4.5-1.6 7 0s4.5 1.6 7 0" fill="none" stroke="${SALT}" stroke-width="0.9" opacity=".75"/></pattern>
    <pattern id="pave-${id}" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0v12" fill="none" stroke="${FINE}" stroke-width="0.5" opacity=".55"/></pattern>
    <marker id="arr-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1l7 4-7 4" fill="none" stroke="${INK}" stroke-width="1.2"/></marker>
  </defs>`;
}
function txt(x, y, s, o = {}) {
  const { size = 8, fill = INK, anchor = 'start', ls = 1.1, weight = 400, italic = false, opacity = 1, family = 'DM Mono, monospace' } = o;
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}" font-weight="${weight}" opacity="${opacity}"${italic ? ' font-style="italic"' : ''}>${s}</text>`;
}
function dimH(x1, x2, y, label, o = {}) {
  return `<g stroke="${INK}" stroke-width="0.8" opacity=".85"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y - 5}" x2="${x1}" y2="${y + 5}"/><line x1="${x2}" y1="${y - 5}" x2="${x2}" y2="${y + 5}"/><path d="M${x1 + 5} ${y - 3}L${x1} ${y}l5 3M${x2 - 5} ${y - 3}L${x2} ${y}l-5 3" fill="none"/></g>${txt((x1 + x2) / 2, y - 6, label, { size: 7.5, anchor: 'middle', fill: o.fill || INK })}`;
}
function dimV(x, y1, y2, label) {
  return `<g stroke="${INK}" stroke-width="0.8" opacity=".85"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x - 5}" y1="${y1}" x2="${x + 5}" y2="${y1}"/><line x1="${x - 5}" y1="${y2}" x2="${x + 5}" y2="${y2}"/></g><g transform="translate(${x - 7},${(y1 + y2) / 2}) rotate(-90)">${txt(0, 0, label, { size: 7.5, anchor: 'middle' })}</g>`;
}
function levelMark(x, y, label, right = true) {
  return `<g><path d="M${x} ${y}h18l-6 6v-6" fill="none" stroke="${INK}" stroke-width="0.9"/><line x1="${x + 18}" y1="${y}" x2="${x + 70}" y2="${y}" stroke="${INK}" stroke-width="0.5" opacity=".6"/>${txt(right ? x + 72 : x - 8, y + 3, label, { size: 7.5, anchor: right ? 'start' : 'end' })}</g>`;
}
function north(x, y) {
  return `<g transform="translate(${x},${y})"><circle r="17" fill="none" stroke="${INK}" stroke-width="0.9"/><path d="M0 -22L5 2L0 -2L-5 2Z" fill="${INK}"/><path d="M0 22L0 2" stroke="${INK}" stroke-width="0.8"/>${txt(0, -27, 'N', { size: 8, anchor: 'middle' })}</g>`;
}
function scaleBar(x, y, label = '0          2          5          10 m') {
  return `<g transform="translate(${x},${y})"><line x1="0" y1="0" x2="160" y2="0" stroke="${INK}" stroke-width="1"/><path d="M0 0v5M32 0v5M80 0v5M160 0v5" stroke="${INK}" stroke-width="1"/>${txt(0, 17, '0        2                     5                                      10 m', { size: 7, fill: FINE, ls: 0.2 })}</g>`;
}
function sheet(id, inner, title, sheetNo, subtitle) {
  return `<svg viewBox="0 0 860 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title} — ${subtitle}">
  ${defs(id)}
  <rect width="860" height="560" fill="${PAPER}"/>
  <rect x="18" y="18" width="824" height="524" fill="none" stroke="${INK}" stroke-width="1.1"/>
  <rect x="23" y="23" width="814" height="514" fill="none" stroke="${FINE}" stroke-width="0.5"/>
  <g opacity=".22" stroke="${FINE}" stroke-width="0.5">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<line x1="${80 + i * 90}" y1="24" x2="${80 + i * 90}" y2="500"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<line x1="24" y1="${80 + i * 85}" x2="836" y2="${80 + i * 85}"/>`).join('')}</g>
  ${inner}
  <line x1="24" y1="500" x2="836" y2="500" stroke="${INK}" stroke-width="0.9"/>
  <rect x="24" y="500" width="812" height="37" fill="${PAPER}"/>
  ${txt(38, 522, 'MARGINE — ' + title, { size: 10, ls: 1.6, weight: 500 })}
  ${txt(38, 533, subtitle, { size: 7, fill: FINE, ls: 1.2 })}
  ${txt(822, 517, 'TAVOLA ' + sheetNo, { size: 8, anchor: 'end', ls: 1.4, fill: OX })}
  ${txt(822, 530, 'SCALA GRAFICA · QUOTE IN METRI · REV. 04', { size: 6.5, anchor: 'end', fill: FINE, ls: 1 })}
  </svg>`;
}
function figure(x, y, h = 42, fill = 'none') {
  return `<g transform="translate(${x},${y})" fill="${fill}" stroke="${INK}" stroke-width="0.9"><circle cx="0" cy="${-h}" r="${h * 0.095}"/><path d="M${-h * 0.11} ${-h * 0.88} h${h * 0.22} l${h * 0.03} ${h * 0.4} h${-h * 0.09} l${-h * 0.03} ${h * 0.48} h${-h * 0.14} l${-h * 0.02} ${-h * 0.48} h${-h * 0.1} l${h * 0.02} ${-h * 0.4} Z"/></g>`;
}
function waves(x1, x2, y, n = 8, col = SALT) {
  let s = ''; for (let i = 0; i < n; i++) { const x = x1 + (x2 - x1) * i / n; s += `<path d="M${x} ${y}c4-2.5 7-2.5 11 0s7 2.5 11 0" fill="none" stroke="${col}" stroke-width="1"/>`; } return s;
}

/* ── CASA ANFORA ─────────────────────────────────────────── */
function planCasa() {
  let s = '';
  // sea + foam
  s += `<rect x="70" y="60" width="720" height="392" fill="none" stroke="${FINE}" stroke-width="0.7" stroke-dasharray="3 4"/>`;
  s += `<rect x="86" y="376" width="690" height="74" fill="url(#water-casa)" stroke="${SALT}" stroke-width="1"/>` + waves(92, 770, 392, 30) + txt(100, 446, 'MARE · CANALE DELL’ANFORA', { size: 7.5, fill: SALT, ls: 1.6 });
  // terrace and basin
  s += `<rect x="150" y="260" width="560" height="114" fill="url(#pave-casa)" stroke="${INK}" stroke-width="1.2"/>`;
  s += `<rect x="250" y="286" width="300" height="62" fill="url(#water-casa)" stroke="${SALT}" stroke-width="1.4"/>`;
  s += txt(400, 321, 'BACINO · −0.15', { size: 8, anchor: 'middle', fill: SALT, ls: 1.3 });
  for (let i = 0; i < 5; i++) s += `<rect x="${264 + i * 52}" y="352" width="48" height="9" fill="${INK}" opacity=".82"/>`;
  s += `<rect x="86" y="376" width="690" height="74" fill="url(#water-casa)" opacity=".55"/>`;
  // building walls (poché) x 220..640 y 100..260
  s += `<rect x="220" y="104" width="420" height="156" fill="url(#hatch2-casa)" stroke="${INK}" stroke-width="2.2"/>`;
  // loggia interior / back rooms
  s += `<rect x="238" y="122" width="384" height="120" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`;
  s += `<rect x="238" y="130" width="384" height="46" fill="url(#pave-casa)" stroke="${INK}" stroke-width="0.8"/>`;
  // inner pool
  s += `<rect x="262" y="190" width="252" height="36" fill="url(#water-casa)" stroke="${SALT}" stroke-width="1.1"/>`;
  s += txt(388, 211, 'VASCA INTERNA · +0.62', { size: 7.5, anchor: 'middle', fill: SALT, ls: 1.1 });
  // back rooms partitions
  [500, 560, 600].forEach((x, i) => { s += `<rect x="${x}" y="130" width="7" height="112" fill="${INK}"/>`; });
  s += txt(530, 166, 'SPOGLIATOI', { size: 7, anchor: 'middle', fill: FINE, ls: 1.1 });
  s += txt(580, 166, 'DOCCE', { size: 7, anchor: 'middle', fill: FINE, ls: 1.1 });
  // arcade columns & arch swings
  const cols = [246, 334, 422, 510, 598];
  cols.forEach((x, i) => { s += `<rect x="${x - 7}" y="250" width="14" height="14" fill="${INK}"/><circle cx="${x}" cy="257" r="2.4" fill="${PAPER}"/>`; });
  for (let i = 0; i < cols.length - 1; i++) { const cx = (cols[i] + cols[i + 1]) / 2, r = (cols[i + 1] - cols[i]) / 2 - 7; s += `<path d="M${cx - r} 264 A${r} ${r} 0 0 1 ${cx + r} 264" fill="none" stroke="${OX}" stroke-width="1.1" stroke-dasharray="4 3"/>`; }
  s += txt(246, 286, 'PORTICO · ARCHI A TUTTO SESTO', { size: 7.5, fill: OX, ls: 1.2 });
  // sea gate steps
  for (let i = 0; i < 4; i++) s += `<line x1="${300 + i * 6}" y1="${374 + i * 3}" x2="${500 - i * 6}" y2="${374 + i * 3}" stroke="${FINE}" stroke-width="0.8"/>`;
  s += txt(400, 365, 'GRADONI · +0.46 → +0.62', { size: 7, anchor: 'middle', fill: FINE, ls: 1 });
  // lime kiln? side stair
  s += `<rect x="84" y="150" width="94" height="130" fill="url(#pave-casa)" stroke="${INK}" stroke-width="1.1"/>`;
  for (let i = 0; i < 9; i++) s += `<line x1="88" y1="${166 + i * 12}" x2="170" y2="${166 + i * 12}" stroke="${INK}" stroke-width="0.8"/>`;
  s += `<path d="M98 280V160" stroke="${INK}" stroke-width="1" marker-end="url(#arr-casa)"/>` + txt(104, 142, 'DISCESA AL MARE', { size: 7, ls: 1.1 });
  // trees / planters
  [[214, 300], [630, 296], [640, 348]].forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="${16 - i * 2}" fill="none" stroke="#6f7952" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="3" fill="#6f7952"/><path d="M${x - 10} ${y}c4-4 8 4 12 0s6-3 8 0" stroke="#6f7952" stroke-width="0.8" fill="none"/>`; });
  // dims + levels + north + scale
  s += dimH(220, 640, 86, '24.00  ·  LOGGIA PUBBLICA');
  s += dimH(220, 308, 74, '4.80'); s += dimH(308, 492, 74, '9.60  ·  BACINO'); s += dimH(492, 640, 74, '6.40');
  s += dimV(190, 104, 376, '12.80'); s += dimV(680, 104, 260, '6.40');
  s += levelMark(670, 260, '+0.62 LOGGIA', false); s += levelMark(670, 318, '±0.00 BACINO', false); s += levelMark(670, 400, '−0.40 BASSA', false);
  s += north(740, 118) + scaleBar(600, 462);
  s += txt(86, 474, 'ACCESSO DALLA REEF · PIAZZA BASSA', { size: 7.5, fill: FINE, ls: 1.3 });
  return sheet('casa', s, 'CASA ANFORA', 'A-01', 'Pianta del piano loggia e del bacino · Favignana, Sicilia · 1:200');
}
function sectionCasa() {
  let s = '';
  // sky/sea backdrop and datum lines
  s += `<rect x="40" y="44" width="780" height="380" fill="none" stroke="${FINE}" stroke-width="0.5" stroke-dasharray="2 5"/>`;
  s += txt(52, 62, 'SEZIONE A–A · TAGLIO SUGLI ARCHI E SUL BACINO', { size: 8, ls: 1.4, fill: FINE });
  // datum grid lines
  [[108, '+1.00 ALTA'], [158, '±0.00 MARE'], [206, '−0.40 BASSA'], [246, '+2.10 EQUINOZIO']].forEach(([y, l], i) => { s += `<line x1="70" y1="${y}" x2="770" y2="${y}" stroke="${i === 3 ? OX : SALT}" stroke-width="${i === 3 ? 1 : 0.7}" stroke-dasharray="${i === 3 ? '7 4' : '2 5'}" opacity=".8"/>` + txt(774, y + 3, l, { size: 7, anchor: 'end', fill: i === 3 ? OX : SALT, ls: 1.1 }); });
  // sea at right & ground section
  s += `<rect x="660" y="158" width="150" height="66" fill="url(#water-casa)" opacity=".85"/>`;
  s += `<path d="M60 330 H250 V262 H548 V300 H790 V330 H60Z" fill="url(#hatch-casa)" stroke="${INK}" stroke-width="1.5"/>`;
  // terraces / floor slabs
  s += `<rect x="252" y="240" width="292" height="16" fill="${INK}"/>`; // loggia floor
  s += `<path d="M254 256 H544 L544 330 H560 V272 H240 V330 H254 Z" fill="url(#hatch2-casa)" stroke="${INK}" stroke-width="1.3"/>`;
  // back wall & roof
  s += `<rect x="530" y="92" width="22" height="150" fill="url(#hatch2-casa)" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<rect x="222" y="76" width="430" height="13" fill="${INK}"/>`;
  s += `<path d="M214 76h446l-14-13H228Z" fill="url(#hatch-casa)" stroke="${INK}" stroke-width="1.2"/>`;
  // columns & arches at x 270, 345, 420, 495 (4 piers, 3 arches)
  const px = [268, 352, 436, 520];
  px.forEach(x => { s += `<rect x="${x - 10}" y="84" width="20" height="158" fill="${INK}"/><rect x="${x - 16}" y="232" width="32" height="10" fill="${INK}"/><rect x="${x - 14}" y="88" width="28" height="8" fill="${INK}"/>`; });
  for (let i = 0; i < px.length - 1; i++) {
    const cx = (px[i] + px[i + 1]) / 2, r = (px[i + 1] - px[i]) / 2 - 10, sy = 138;
    s += `<path d="M${cx - r} ${sy} A${r} ${r} 0 0 1 ${cx + r} ${sy}" fill="none" stroke="${INK}" stroke-width="9"/>`;
    s += `<path d="M${cx - r - 4} ${sy} A${r + 4} ${r + 4} 0 0 1 ${cx + r + 4} ${sy}" fill="none" stroke="${INK}" stroke-width="1"/>`;
    s += `<path d="M${cx - r + 4} ${sy} A${r - 4} ${r - 4} 0 0 1 ${cx + r - 4} ${sy}" fill="none" stroke="${PAPER}" stroke-width="1.2"/>`;
  }
  // water in basin & under loggia (equinox)
  s += `<rect x="250" y="176" width="300" height="64" fill="url(#water-casa)" opacity=".9"/>`;
  s += waves(254, 540, 179, 12);
  // steps
  for (let i = 0; i < 4; i++) s += `<rect x="${262 + i * 8}" y="${232 + i * 8}" width="${262 - i * 16}" height="8" fill="none" stroke="${INK}" stroke-width="0.9"/>`;
  // pool basin
  s += `<rect x="600" y="200" width="150" height="46" fill="url(#water-casa)" stroke="${SALT}" stroke-width="1.2"/>`;
  s += txt(666, 226, 'BACINO ESTERNO', { size: 7.5, fill: SALT, anchor: 'middle', ls: 1.2 });
  // lanterns hanging
  [310, 394, 478].forEach(x => { s += `<line x1="${x}" y1="88" x2="${x}" y2="128" stroke="${INK}" stroke-width="0.8"/><rect x="${x - 7}" y="128" width="14" height="19" fill="none" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="138" r="3" fill="${OX}"/>`; });
  // figures
  s += figure(330, 240, 48) + figure(468, 240, 45) + figure(322, 272, 44, PAPER) + figure(606, 240, 46);
  // labels
  s += txt(284, 322, 'VANO INFERIORE · ALLAGABILE', { size: 7.5, ls: 1.2, fill: OX });
  s += txt(60, 302, 'TERRAZZA', { size: 7, fill: FINE, ls: 1.2 });
  s += `<path d="M292 314 L300 256" stroke="${INK}" stroke-width="0.7" marker-start="url(#arr-casa)"/>`;
  s += `<path d="M630 190 L640 160" stroke="${INK}" stroke-width="0.7" marker-start="url(#arr-casa)"/>` + txt(612, 152, 'PIANI D’ACQUA', { size: 7, fill: FINE, ls: 1.1 });
  s += dimV(196, 76, 330, '9.80'); s += dimH(222, 652, 358, '30.40  ·  SEZIONE TOTALE');
  s += levelMark(64, 240, '+0.62 LOGGIA', true); s += levelMark(64, 330, '−2.40 FONDALE', true);
  s += scaleBar(70, 448) + north(786, 426);
  return sheet('casaS', s, 'CASA ANFORA', 'A-02', 'Sezione A–A sull’asse degli archi · quota equinoziale +2.10 m · 1:100');
}

/* ── SOGLIA CIVICA ───────────────────────────────────────── */
function planSoglia() {
  let s = '';
  // largo cobble field
  s += `<rect x="64" y="250" width="732" height="206" fill="url(#pave-soglia)" stroke="${INK}" stroke-width="0.9"/>`;
  s += txt(80, 442, 'LARGO DEL MERCADO · QUOTA ±0.00', { size: 7.5, fill: FINE, ls: 1.4 });
  // street approach lines
  s += `<path d="M640 456 L860 520 M640 456 L560 520" stroke="${FINE}" stroke-width="0.8" stroke-dasharray="5 4" fill="none"/>`;
  // building rectangle x 150..650 y 92..250
  s += `<rect x="150" y="92" width="500" height="158" fill="url(#hatch2-soglia)" stroke="${INK}" stroke-width="2.2"/>`;
  s += `<rect x="168" y="110" width="464" height="122" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`;
  // upper floor chamber dashed
  s += `<rect x="180" y="122" width="440" height="98" fill="url(#pave-soglia)" stroke="${FINE}" stroke-width="0.7" stroke-dasharray="4 3"/>`;
  s += txt(400, 172, 'CAMERA SUPERIORE · SVUOTATA', { size: 8, anchor: 'middle', fill: FINE, ls: 1.5 });
  // arcade piers & arches (3 bays)
  const px = [222, 352, 482, 612];
  px.forEach(x => { s += `<rect x="${x - 13}" y="236" width="26" height="32" fill="${INK}"/>`; });
  for (let i = 0; i < 3; i++) { const cx = (px[i] + px[i + 1]) / 2, r = (px[i + 1] - px[i]) / 2 - 13; s += `<path d="M${cx - r} 250 A${r} ${r} 0 0 1 ${cx + r} 250" fill="none" stroke="${OX}" stroke-width="1.3" stroke-dasharray="5 3"/>` + txt(cx, 190, 'ARCO ' + (i + 1), { size: 7, anchor: 'middle', fill: OX, ls: 1.2 }); }
  // communal table in the largo
  s += `<rect x="252" y="318" width="304" height="30" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>` + txt(404, 337, 'TAVOLA COMUNE · 6.80 × 1.05', { size: 7.5, anchor: 'middle', ls: 1.2 });
  for (let i = 0; i < 9; i++) { s += `<circle cx="${272 + i * 34}" cy="311" r="6" fill="none" stroke="${INK}" stroke-width="1"/><circle cx="${272 + i * 34}" cy="355" r="6" fill="none" stroke="${INK}" stroke-width="1"/>`; }
  // market stalls / awnings left & right
  s += `<rect x="74" y="272" width="120" height="64" fill="none" stroke="${OX}" stroke-width="1.2"/><path d="M74 272l120 64M194 272L74 336" stroke="${OX}" stroke-width="0.8"/><rect x="84" y="286" width="30" height="20" fill="${INK}" opacity=".8"/><rect x="122" y="286" width="30" height="20" fill="${INK}" opacity=".8"/><rect x="84" y="314" width="30" height="14" fill="${INK}" opacity=".8"/>` + txt(134, 354, 'BANCO ORTOFRUTTA', { size: 7, anchor: 'middle', fill: OX, ls: 1.1 });
  s += `<rect x="666" y="276" width="118" height="58" fill="none" stroke="${SALT}" stroke-width="1.2"/><path d="M666 276l118 58M784 276l-118 58" stroke="${SALT}" stroke-width="0.8"/><rect x="678" y="288" width="38" height="18" fill="${INK}" opacity=".7"/><rect x="724" y="288" width="38" height="18" fill="${INK}" opacity=".7"/>` + txt(724, 352, 'BANCO PESCE', { size: 7, anchor: 'middle', fill: SALT, ls: 1.1 });
  // crates
  [[586, 300], [600, 300], [614, 300], [586, 314]].forEach(([x, y]) => s += `<rect x="${x}" y="${y}" width="16" height="10" fill="none" stroke="${INK}" stroke-width="0.9"/>`);
  // trees
  [[102, 392, 22], [742, 398, 20], [418, 264, 15]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6f7952" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="3" fill="#6f7952"/>`);
  // dimensions + captions
  s += dimH(150, 650, 74, '25.00  ·  CORPO DI FABBRICA');
  s += dimH(222, 352, 284 + 6, '') + dimH(352, 482, 290, '') + dimH(482, 612, 290, '');
  s += dimV(126, 92, 250, '7.90'); s += dimV(694, 250, 456, '10.30 LARGO');
  s += levelMark(676, 250, '±0.00 LARGO', false);
  s += north(762, 112) + scaleBar(600, 466);
  s += txt(76, 290, 'AWning 01 · OXIDE', { size: 6.8, fill: OX, ls: 1 }); s += txt(692, 266, 'AWNING 02 · TEAL', { size: 6.8, fill: SALT, ls: 1 });
  return sheet('soglia', s, 'SOGLIA CIVICA', 'B-01', 'Pianta del largo, del portico e della tavola comune · Lisbona · 1:250');
}
function sectionSoglia() {
  let s = '';
  s += txt(52, 62, 'SEZIONE B–B · ATTRAVERSO IL PORTICO E LA CAMERA SUPERIORE', { size: 8, ls: 1.4, fill: FINE });
  // ground
  s += `<path d="M50 354 H810 V382 H50Z" fill="url(#hatch-sogliaS)" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<rect x="50" y="344" width="760" height="10" fill="${INK}" opacity=".82"/>`;
  // upper facade wall + roof
  s += `<rect x="176" y="82" width="520" height="262" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<rect x="180" y="92" width="512" height="46" fill="url(#hatch2-sogliaS)" stroke="${INK}" stroke-width="1"/>`;
  s += `<path d="M156 70 H716 L702 54 H170Z" fill="url(#hatch-sogliaS)" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<rect x="160" y="70" width="558" height="12" fill="${INK}"/>`;
  // upper windows w shutters
  [236, 332, 428, 524, 620].forEach(x => { s += `<rect x="${x - 28}" y="104" width="56" height="52" fill="none" stroke="${INK}" stroke-width="1.2"/><line x1="${x}" y1="104" x2="${x}" y2="156" stroke="${INK}" stroke-width="0.8"/><rect x="${x - 44}" y="104" width="12" height="52" fill="url(#hatch2-sogliaS)" stroke="${INK}" stroke-width="1"/><rect x="${x + 32}" y="104" width="12" height="52" fill="url(#hatch2-sogliaS)" stroke="${INK}" stroke-width="1"/>`; });
  // clock
  s += `<circle cx="436" cy="72" r="15" fill="${PAPER}" stroke="${INK}" stroke-width="1.3"/><circle cx="436" cy="72" r="11" fill="none" stroke="${OX}" stroke-width="1"/><path d="M436 72V64M436 72l6 3" stroke="${INK}" stroke-width="1.2"/>`;
  // ground floor arcade: 3 arches
  const px = [236, 372, 508, 644];
  px.forEach(x => { s += `<rect x="${x - 16}" y="196" width="32" height="148" fill="${INK}"/><rect x="${x - 24}" y="332" width="48" height="12" fill="${INK}"/><rect x="${x - 22}" y="200" width="44" height="9" fill="${INK}"/><rect x="${x - 20}" y="184" width="40" height="12" fill="${INK}"/>`; });
  for (let i = 0; i < 3; i++) { const cx = (px[i] + px[i + 1]) / 2, r = (px[i + 1] - px[i]) / 2 - 16, sy = 248; s += `<path d="M${cx - r} ${sy} A${r} ${r} 0 0 1 ${cx + r} ${sy}" fill="none" stroke="${INK}" stroke-width="13"/><path d="M${cx - r - 5} ${sy} A${r + 5} ${r + 5} 0 0 1 ${cx + r + 5} ${sy}" fill="none" stroke="${INK}" stroke-width="1"/><path d="M${cx - r + 6} ${sy} A${r - 6} ${r - 6} 0 0 1 ${cx + r - 6} ${sy}" fill="none" stroke="${PAPER}" stroke-width="1.4"/>`; }
  // back wall of arcade with doorway + bulbs
  s += `<rect x="196" y="196" width="70" height="148" fill="url(#hatch2-sogliaS)" stroke="${INK}" stroke-width="1.1"/>`;
  s += `<rect x="660" y="196" width="72" height="148" fill="url(#hatch2-sogliaS)" stroke="${INK}" stroke-width="1.1"/>`;
  s += `<rect x="252" y="260" width="46" height="84" fill="${OX}" opacity=".22" stroke="${INK}" stroke-width="1"/>`;
  // string lights
  s += `<path d="M170 170 Q420 236 700 170" fill="none" stroke="${INK}" stroke-width="0.9"/>`;
  [250, 330, 420, 510, 590].forEach((x, i) => { const y = 170 + [28, 32, 31, 28, 21][i]; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 10}" stroke="${INK}" stroke-width="0.8"/><circle cx="${x}" cy="${y + 16}" r="6" fill="none" stroke="${INK}" stroke-width="1"/><circle cx="${x}" cy="${y + 16}" r="2" fill="${OX}"/>`; });
  // awnings
  s += `<path d="M70 230 L212 214 L212 228 L70 250Z" fill="none" stroke="${OX}" stroke-width="1.2"/><path d="M70 250l14 10 14-12 14 10 14-12 14 10 14-12 14 10 14-12 14 10 14-12" fill="none" stroke="${OX}" stroke-width="1"/>`;
  s += `<line x1="82" y1="250" x2="82" y2="344" stroke="${INK}" stroke-width="1.4"/><line x1="204" y1="228" x2="204" y2="344" stroke="${INK}" stroke-width="1.4"/>`;
  // long table & people
  s += `<rect x="256" y="302" width="320" height="8" fill="${INK}"/><rect x="272" y="310" width="10" height="34" fill="${INK}"/><rect x="550" y="310" width="10" height="34" fill="${INK}"/>`;
  [292, 404, 516].forEach((x, i) => { s += figure(x, 344, 48, PAPER); s += `<rect x="${x + 16}" y="316" width="22" height="4" fill="${INK}"/><rect x="${x + 18}" y="320" width="4" height="24" fill="${INK}"/><rect x="${x + 32}" y="320" width="4" height="24" fill="${INK}"/>`; });
  s += figure(178, 344, 50, PAPER);
  // crates at edge
  for (let i = 0; i < 3; i++) s += `<rect x="${64 + i * 28}" y="${322 - (i === 1 ? 18 : 0)}" width="24" height="22" fill="none" stroke="${INK}" stroke-width="1"/>`;
  // labels
  s += dimH(160, 718, 438, '27.90  ·  PROSPETTO SUL LARGO');
  s += dimV(136, 70, 344, '12.90'); s += dimV(746, 196, 344, '6.20 PORTICO');
  s += levelMark(60, 344, '±0.00 LARGO', true); s += levelMark(726, 184, '+7.90 CORNICE', false);
  s += txt(240, 404, 'TAVOLA COMUNE 6.80 m · SEDUTE 18', { size: 7.5, fill: OX, ls: 1.2 });
  s += txt(590, 404, 'OMBRA · CANOPY · VENTO', { size: 7.5, fill: FINE, ls: 1.2 });
  s += scaleBar(600, 444) + north(776, 430);
  return sheet('sogliaS', s, 'SOGLIA CIVICA', 'B-02', 'Sezione B–B sul portico e sulla camera superiore · 1:125');
}

/* ── STANZA DEL VENTO ────────────────────────────────────── */
function planStanza() {
  let s = '';
  // landscape contours
  for (let i = 0; i < 6; i++) s += `<path d="M90 ${150 + i * 44} C220 ${90 + i * 46} 560 ${180 + i * 40} 790 ${120 + i * 44}" fill="none" stroke="${FINE}" stroke-width="0.7" opacity=".65"/>`;
  // sea edge left/bottom
  s += `<path d="M64 424 C200 392 360 430 500 408 S700 428 810 392 L810 470 L64 470Z" fill="url(#water-stanza)" stroke="${SALT}" stroke-width="1"/>` + txt(86, 456, 'MARE · VERSO LE EGADI', { size: 7.5, fill: SALT, ls: 1.5 });
  // platform / paving polygon
  s += `<path d="M190 190 L648 160 L712 340 L258 402Z" fill="url(#pave-stanza)" stroke="${INK}" stroke-width="1.2"/>`;
  // thick walls: left wall, back wall with oculus, right wall
  s += `<path d="M202 194 L250 176 L296 378 L256 392Z" fill="url(#hatch2-stanza)" stroke="${INK}" stroke-width="2"/>`; // left
  s += `<path d="M250 176 L648 164 L662 206 L286 222Z" fill="url(#hatch2-stanza)" stroke="${INK}" stroke-width="2"/>`; // back wall
  s += `<path d="M620 166 L648 164 L708 334 L672 344Z" fill="url(#hatch2-stanza)" stroke="${INK}" stroke-width="2"/>`; // right
  // oculus circle in back wall (ellipse due perspective? keep circular centered)
  s += `<circle cx="454" cy="190" r="35" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><circle cx="454" cy="190" r="41" fill="none" stroke="${OX}" stroke-width="1.1" stroke-dasharray="3 3"/>`;
  s += `<path d="M454 190 L590 190" stroke="${SALT}" stroke-width="0.9" stroke-dasharray="4 3" marker-end="url(#arr-stanza)"/>` + txt(512, 182, 'VISTA MARE', { size: 7, fill: SALT, ls: 1.2, anchor: 'middle' });
  // sight cone from bench
  s += `<path d="M246 300 L398 160 M246 300 L514 222" stroke="${FINE}" stroke-width="0.8" stroke-dasharray="3 4"/>`;
  s += `<rect x="222" y="252" width="26" height="92" fill="none" stroke="${INK}" stroke-width="1.4"/><rect x="226" y="256" width="18" height="84" fill="url(#hatch-stanza)" stroke="${INK}" stroke-width="0.8"/>` + txt(214, 310, 'PANCA', { size: 7, anchor: 'end', ls: 1.2 });
  // linen curtains
  s += `<path d="M612 236 C650 244 672 280 668 336" fill="none" stroke="${SALT}" stroke-width="1.6" stroke-dasharray="6 3"/><path d="M600 226 C642 236 660 270 656 322" fill="none" stroke="${SALT}" stroke-width="0.8" stroke-dasharray="4 3"/>`;
  s += txt(676, 290, 'TENDE IN LINO', { size: 7, fill: SALT, ls: 1.2 });
  // north arrow + scale + dims
  s += dimH(250, 648, 136, '12.80  ·  PARETE DELL’OCULO');
  s += dimV(160, 176, 368, '8.70');
  s += txt(400, 430, 'PIANO DEL BELVEDERE · +6.15', { size: 8, fill: FINE, ls: 1.4, anchor: 'middle' });
  s += txt(454, 194, 'OCULO Ø 2.56', { size: 7.5, anchor: 'middle', fill: OX, ls: 1.1 });
  s += levelMark(556, 402, '+6.15 BELVEDERE', true);
  s += north(750, 108) + scaleBar(86, 110);
  // trees / olive crowns
  [[150, 280, 26], [716, 250, 24], [320, 110, 18]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6f7952" stroke-width="1.3" stroke-dasharray="1 3"/><circle cx="${x}" cy="${y}" r="3" fill="#6f7952"/>`);
  return sheet('stanza', s, 'STANZA DEL VENTO', 'C-01', 'Pianta del belvedere e della parete dell’oculo · Favignana · 1:150');
}
function sectionStanza() {
  let s = '';
  s += txt(52, 62, 'SEZIONE C–C · ATTRAVERSO L’OCULO E LA PANCA', { size: 8, ls: 1.4, fill: FINE });
  // horizon / sea
  s += `<rect x="40" y="212" width="780" height="16" fill="url(#water-stanzaS)" opacity=".7"/>`;
  s += `<line x1="40" y1="212" x2="820" y2="212" stroke="${SALT}" stroke-width="1"/>` + txt(52, 204, 'ORIZZONTE · QUOTA +0.00', { size: 7, fill: SALT, ls: 1.2 });
  // ground mound
  s += `<path d="M40 388 C180 340 300 332 440 334 S690 344 820 386 L820 462 L40 462Z" fill="url(#hatch-stanzaS)" stroke="${INK}" stroke-width="1.6"/>`;
  // floor slab
  s += `<path d="M196 322 L650 322 L650 340 L196 340Z" fill="${INK}"/>`;
  // back wall x 392..436, y 98..322, with circular oculus r=38 at cy=190
  s += `<rect x="392" y="98" width="46" height="224" fill="url(#hatch2-stanzaS)" stroke="${INK}" stroke-width="1.8"/>`;
  s += `<circle cx="415" cy="190" r="40" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; const x1 = 415 + Math.cos(a) * 40, y1 = 190 + Math.sin(a) * 40, x2 = 415 + Math.cos(a) * 49, y2 = 190 + Math.sin(a) * 49; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="0.8"/>`; }
  s += `<circle cx="415" cy="190" r="49" fill="none" stroke="${OX}" stroke-width="1.1" stroke-dasharray="4 3"/>`;
  // view through oculus: horizon line inside circle
  s += `<line x1="378" y1="200" x2="452" y2="200" stroke="${SALT}" stroke-width="1"/><path d="M382 206c6-3 10 3 16 0s10-3 16 0 10 3 16 0 10-3 20 0" fill="none" stroke="${SALT}" stroke-width="0.8"/>`;
  // left & right walls
  s += `<rect x="194" y="130" width="40" height="192" fill="url(#hatch2-stanzaS)" stroke="${INK}" stroke-width="1.8"/>`; // left wall
  s += `<rect x="626" y="140" width="36" height="182" fill="url(#hatch2-stanzaS)" stroke="${INK}" stroke-width="1.8"/>`; // right wall
  // roof beams (open in middle)
  s += `<rect x="180" y="112" width="236" height="18" fill="${INK}"/><rect x="450" y="112" width="232" height="18" fill="${INK}"/>`;
  [190, 240, 290, 340, 386].forEach((x, i) => s += `<rect x="${x}" y="88" width="14" height="24" fill="${INK}"/>`); [500, 550, 600, 650].forEach((x, i) => s += `<rect x="${x}" y="88" width="14" height="24" fill="${INK}"/>`);
  // bench along left wall + sitting figure
  s += `<rect x="232" y="294" width="104" height="14" fill="${INK}"/><rect x="240" y="308" width="14" height="14" fill="${INK}"/><rect x="312" y="308" width="14" height="14" fill="${INK}"/>`;
  // sitting figure
  s += `<g transform="translate(282,332)" fill="${PAPER}" stroke="${INK}" stroke-width="1"><circle cx="0" cy="-62" r="8"/><path d="M-10 -54 h20 l4 30 h-8 l2 24 h-10 l-2 -24 h-8Z"/><path d="M2 -26 h26 l2 10 h-12 l-4 16 h-9Z" fill="${INK}"/></g>`;
  // walking figure with hat near oculus
  s += figure(506, 322, 60, PAPER); s += `<ellipse cx="506" cy="256" rx="15" ry="4" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`;
  // linen curtain blowing from right wall
  s += `<path d="M626 150 C570 156 540 196 552 250 C560 286 590 300 626 302" fill="none" stroke="${SALT}" stroke-width="1.4" stroke-dasharray="7 3"/><path d="M626 166 C582 172 562 202 570 246 C576 272 598 286 626 288" fill="none" stroke="${SALT}" stroke-width="0.8" stroke-dasharray="4 3"/>`;
  s += txt(540, 142, 'VELA DI LINO', { size: 7, fill: SALT, ls: 1.2 });
  // birds
  s += `<path d="M560 116c4-5 8-5 11 0c4-5 8-5 11 0M610 130c3-4 6-4 9 0c3-4 6-4 9 0" fill="none" stroke="${INK}" stroke-width="0.9"/>`;
  // labels & dims
  s += dimV(148, 98, 394, '9.10'); s += dimH(194, 662, 418, '15.60  ·  PIANO DEL PADIGLIONE');
  s += txt(470, 246, 'OCULO Ø 2.56 · CENTRO +3.25', { size: 7.5, fill: OX, ls: 1.2 });
  s += `<path d="M470 236 L458 212" stroke="${OX}" stroke-width="0.8" marker-start="url(#arr-stanzaS)"/>`;
  s += txt(92, 322, 'PRATO NATURALE', { size: 7, fill: FINE, ls: 1.2 }) + txt(650, 372, 'SEDUTA · +0.42', { size: 7, fill: FINE, ls: 1.1, anchor: 'end' });
  s += levelMark(64, 112, '+9.10 TRAVE', true); s += levelMark(700, 322, '+6.15 PAVIMENTO', true);
  s += scaleBar(78, 440) + north(778, 424);
  return sheet('stanzaS', s, 'STANZA DEL VENTO', 'C-02', 'Sezione C–C sull’oculo e sulla panca · orizzonte inquadrato a 6° · 1:75');
}

/* ── CORTE SALINA ────────────────────────────────────────── */
function planCorte() {
  let s = '';
  // sea & horizon on left
  s += `<rect x="64" y="78" width="120" height="388" fill="url(#water-corte)" stroke="${SALT}" stroke-width="1"/>` + txt(78, 456, 'MARE · TRAMONTO', { size: 7, fill: SALT, ls: 1.2 });
  // courtyard paving polygon
  s += `<path d="M184 114 L748 94 L790 432 L184 452Z" fill="url(#pave-corte)" stroke="${INK}" stroke-width="1.3"/>`;
  // low walls left/bottom
  s += `<path d="M184 114 L200 114 L200 452 L184 452Z" fill="url(#hatch2-corte)" stroke="${INK}" stroke-width="1.4"/>`;
  s += `<path d="M184 436 L790 416 L790 432 L184 452Z" fill="url(#hatch2-corte)" stroke="${INK}" stroke-width="1.4"/>`;
  // salt pan 7.6x3.8
  s += `<rect x="228" y="292" width="304" height="118" fill="url(#water-corte)" stroke="${SALT}" stroke-width="1.6"/>`;
  s += txt(380, 356, 'VASCA SALINA · 7.60 × 3.80 · h 0.20', { size: 8, anchor: 'middle', fill: SALT, ls: 1.2 });
  // salt heaps
  [[244, 270, 17], [302, 266, 15], [556, 414, 14]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.1"/><circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`);
  s += txt(252, 242, 'CUMULI DI SALE', { size: 7, fill: FINE, ls: 1.2 });
  // arcade along north (top) edge x 232..756 y 110..170
  s += `<rect x="232" y="102" width="524" height="34" fill="url(#hatch2-corte)" stroke="${INK}" stroke-width="2.1"/>`;
  const cols = [262, 338, 414, 490, 566, 642, 718];
  cols.forEach(x => { s += `<rect x="${x - 7}" y="136" width="14" height="14" fill="${INK}"/><circle cx="${x}" cy="143" r="2.3" fill="${PAPER}"/>`; });
  for (let i = 0; i < cols.length - 1; i++) { const cx = (cols[i] + cols[i + 1]) / 2, r = (cols[i + 1] - cols[i]) / 2 - 7; s += `<path d="M${cx - r} 150 A${r} ${r} 0 0 1 ${cx + r} 150" fill="none" stroke="${OX}" stroke-width="1.1" stroke-dasharray="4 3"/>`; }
  s += txt(250, 188, 'PORTICO · SEI COLONNE', { size: 7.5, fill: OX, ls: 1.2 });
  // doorways into wall
  [338, 490, 642].forEach(x => s += `<rect x="${x - 16}" y="104" width="32" height="30" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`);
  // pergola & long table on right
  s += `<rect x="566" y="214" width="204" height="126" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 3"/>`;
  for (let i = 0; i <= 5; i++) s += `<line x1="${566 + i * 40}" y1="214" x2="${566 + i * 40}" y2="340" stroke="${FINE}" stroke-width="0.7"/>`;
  s += `<rect x="594" y="258" width="158" height="34" fill="${PAPER}" stroke="${INK}" stroke-width="1.6"/>` + txt(673, 279, 'TAVOLA · 12', { size: 7.5, anchor: 'middle', ls: 1.2 });
  for (let i = 0; i < 6; i++) { s += `<circle cx="${606 + i * 27}" cy="250" r="6" fill="none" stroke="${INK}" stroke-width="1"/><circle cx="${606 + i * 27}" cy="300" r="6" fill="none" stroke="${INK}" stroke-width="1"/>`; }
  s += `<rect x="602" y="236" width="142" height="78" fill="none" stroke="${OX}" stroke-width="0.9" stroke-dasharray="2 4"/>` + txt(760, 228, 'PERGOLA · GLICINE', { size: 7, fill: OX, ls: 1.1, anchor: 'end' });
  // trees
  [[740, 388, 20], [268, 224, 16]].forEach(([x, y, r]) => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6f7952" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="3" fill="#6f7952"/>`);
  // west arrow for sunset
  s += `<path d="M150 244 L86 244" stroke="${OX}" stroke-width="1.2" marker-end="url(#arr-corte)"/>` + txt(92, 234, 'TRAMONTO', { size: 7, fill: OX, ls: 1.2 });
  // dims/levels
  s += dimH(232, 756, 84, '26.20  ·  MURO NORD');
  s += dimV(208, 114, 436, '16.80'); s += dimH(228, 532, 426, '7.60  ·  VASCA SALINA');
  s += dimV(816, 214, 340, '6.30');
  s += levelMark(236, 414, '±0.00 CORTILE', true); s += levelMark(600, 342, '+0.20 VASCA', false);
  s += north(788, 120) + scaleBar(590, 450);
  return sheet('corte', s, 'CORTE SALINA', 'D-01', 'Pianta del cortile, della vasca salina e della tavola sotto il pergolato · Trapani · 1:200');
}
function sectionCorte() {
  let s = '';
  s += txt(52, 62, 'SEZIONE D–D · TRAMONTO SULLA VASCA SALINA E SULLA TAVOLA', { size: 8, ls: 1.4, fill: FINE });
  // horizon / sea left
  s += `<rect x="40" y="190" width="250" height="270" fill="url(#water-corteS)" opacity=".5"/><line x1="40" y1="190" x2="290" y2="190" stroke="${SALT}" stroke-width="1"/>`;
  s += `<circle cx="120" cy="190" r="26" fill="none" stroke="${OX}" stroke-width="1.1" stroke-dasharray="3 4" opacity=".8"/>` + txt(120, 156, 'TRAMONTO · 18:40', { size: 7, anchor: 'middle', fill: OX, ls: 1.2 });
  // ground section
  s += `<path d="M40 410 H820 V460 H40Z" fill="url(#hatch-corteS)" stroke="${INK}" stroke-width="1.5"/>`;
  // low wall left
  s += `<rect x="216" y="340" width="26" height="72" fill="url(#hatch2-corteS)" stroke="${INK}" stroke-width="1.6"/>`;
  // salt pan recess
  s += `<path d="M258 410 H512 V390 H258Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.3"/><rect x="272" y="392" width="226" height="16" fill="url(#water-corteS)" stroke="${SALT}" stroke-width="1.1"/>`;
  s += `<rect x="258" y="402" width="254" height="9" fill="url(#hatch2-corteS)" stroke="${INK}" stroke-width="1.2"/>`;
  // salt heaps
  s += `<path d="M300 392 l22-24 l26 24Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><path d="M342 392 l16-17 l20 17Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/>`;
  // arcade wall + roof at back
  s += `<rect x="530" y="180" width="290" height="230" fill="${PAPER}" stroke="${INK}" stroke-width="1.3"/>`;
  s += `<rect x="530" y="190" width="290" height="42" fill="url(#hatch2-corteS)" stroke="${INK}" stroke-width="1.1"/>`;
  s += `<path d="M548 150 H830 L812 130 H562Z" fill="url(#hatch-corteS)" stroke="${INK}" stroke-width="1.4"/><rect x="552" y="150" width="274" height="12" fill="${INK}"/>`;
  // arcade columns & arches
  const px = [566, 648, 730, 812];
  px.forEach(x => { s += `<rect x="${x - 9}" y="268" width="18" height="142" fill="${INK}"/><rect x="${x - 14}" y="260" width="28" height="9" fill="${INK}"/><rect x="${x - 14}" y="402" width="28" height="8" fill="${INK}"/>`; });
  for (let i = 0; i < 3; i++) { const cx = (px[i] + px[i + 1]) / 2, r = (px[i + 1] - px[i]) / 2 - 9, sy = 310; s += `<path d="M${cx - r} ${sy} A${r} ${r} 0 0 1 ${cx + r} ${sy}" fill="none" stroke="${INK}" stroke-width="8"/><path d="M${cx - r - 4} ${sy} A${r + 4} ${r + 4} 0 0 1 ${cx + r + 4} ${sy}" fill="none" stroke="${INK}" stroke-width="1"/>`; if (i === 1) { s += `<rect x="${cx - 16}" y="${sy + 20}" width="32" height="72" fill="${OX}" opacity=".2" stroke="${INK}" stroke-width="1"/>`; } }
  // hanging lanterns
  [606, 690, 772].forEach(x => { s += `<line x1="${x}" y1="162" x2="${x}" y2="222" stroke="${INK}" stroke-width="0.8"/><rect x="${x - 9}" y="222" width="18" height="25" fill="none" stroke="${INK}" stroke-width="1.3"/><circle cx="${x}" cy="235" r="4" fill="${OX}"/><path d="M${x - 18} 250 l18 -12 l18 12" fill="none" stroke="${OX}" stroke-width="0.6" opacity=".6"/>`; });
  // pergola posts & beams
  s += `<rect x="470" y="164" width="10" height="246" fill="${INK}"/><rect x="350" y="164" width="10" height="246" fill="${INK}"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${336 + i * 28}" y="156" width="8" height="14" fill="${INK}" transform="rotate(-2 336 156)"/>`;
  s += `<rect x="324" y="170" width="300" height="12" fill="url(#hatch-corteS)" stroke="${INK}" stroke-width="1.2"/>`;
  // vines
  for (let i = 0; i < 7; i++) s += `<circle cx="${360 + i * 38}" cy="${168 + Math.sin(i) * 4}" r="${11 + (i % 3) * 3}" fill="none" stroke="#6f7952" stroke-width="1.3"/>`;
  // table + diners
  s += `<rect x="358" y="320" width="276" height="9" fill="${INK}"/><rect x="376" y="329" width="10" height="81" fill="${INK}"/><rect x="606" y="329" width="10" height="81" fill="${INK}"/>`;
  [396, 502, 596].forEach(x => { s += figure(x, 410, 56, PAPER); s += `<rect x="${x + 22}" y="338" width="28" height="5" fill="${INK}"/><rect x="${x + 24}" y="343" width="5" height="32" fill="${INK}"/><rect x="${x + 42}" y="343" width="5" height="32" fill="${INK}"/>`; });
  // lanterns on table
  [456, 552].forEach(x => { s += `<rect x="${x - 8}" y="298" width="16" height="22" fill="none" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="309" r="3.5" fill="${OX}"/><path d="M${x - 16} 324 l16 -10 l16 10" fill="none" stroke="${OX}" stroke-width="0.6" opacity=".6"/>`; });
  // cypress silhouette left
  s += `<path d="M196 410 C176 360 180 300 198 250 C216 300 220 360 204 410Z" fill="url(#hatch2-corteS)" stroke="${INK}" stroke-width="1.2"/>`;
  // dims + labels
  s += dimH(216, 820, 448, '30.20  ·  SEZIONE SUL CORTILE');
  s += dimV(166, 130, 410, '14.00'); s += dimV(820, 162, 410, '11.20');
  s += levelMark(64, 410, '±0.00 CORTILE', true); s += levelMark(266, 372, '+0.20 VASCA', true); s += levelMark(690, 142, '+9.40 TRAVE', false);
  s += txt(330, 430, 'TAVOLA 12 · PERGOLA · 18 LANTERNE', { size: 7.5, fill: OX, ls: 1.2 });
  s += txt(78, 440, 'SALE · 0.20 m', { size: 7.5, fill: FINE, ls: 1.2 });
  s += scaleBar(72, 468) + north(780, 470);
  return sheet('corteS', s, 'CORTE SALINA', 'D-02', 'Sezione D–D sulla vasca salina, la tavola e il pergolato · luce del tramonto · 1:100');
}

export const DRAWINGS = {
  'casa-anfora': { plan: planCasa(), section: sectionCasa() },
  'soglia-civica': { plan: planSoglia(), section: sectionSoglia() },
  'stanza-del-vento': { plan: planStanza(), section: sectionStanza() },
  'corte-salina': { plan: planCorte(), section: sectionCorte() },
};
