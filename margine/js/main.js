import { TIDES, PROJECTS } from './data.js';
import { DRAWINGS } from './drawings.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) document.documentElement.classList.add('no-motion');

/* ── Header: theme, hide-on-scroll, mobile menu ─────────── */
const head = $('#siteHead');
let lastScroll = 0, ticking = false;
function onScroll() {
  ticking = false;
  const y = window.scrollY || 0;
  // theme by section under the header
  const probe = 86;
  let theme = 'dark';
  for (const sec of $$('main > section, main > footer')) {
    const r = sec.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) { theme = sec.dataset.theme || 'dark'; break; }
  }
  head.classList.toggle('is-light', theme === 'light');
  // gentle hide on scroll down
  if (!document.body.classList.contains('is-locked') && !$('#mobileMenu').classList.contains('is-open')) {
    if (y > 360 && y > lastScroll + 6) head.classList.add('is-hidden');
    else if (y < lastScroll - 6 || y < 200) head.classList.remove('is-hidden');
  }
  lastScroll = y;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
function closeMenu() { menuBtn.setAttribute('aria-expanded', 'false'); mobileMenu.classList.remove('is-open'); mobileMenu.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-locked'); }
menuBtn.addEventListener('click', () => {
  const open = !mobileMenu.classList.contains('is-open');
  menuBtn.setAttribute('aria-expanded', String(open)); mobileMenu.classList.toggle('is-open', open); mobileMenu.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('is-locked', open);
});
$$('#mobileMenu a').forEach(a => a.addEventListener('click', closeMenu));

/* ── Reveal on scroll ────────────────────────────────────── */
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
} else $$('.reveal').forEach(el => el.classList.add('is-in'));

/* ── Tide gauge ──────────────────────────────────────────── */
const tideImgs = $$('.hero__img');
const range = $('#tideRange'), knob = $('#gaugeKnob'), rail = $('#gaugeRail');
const tideLevel = $('#tideLevel'), tideName = $('#tideName'), tideTitle = $('#tideTitle'), tideNote = $('#tideNote'), heroDatum = $('#heroDatumText');
let tideIndex = 0;
function setTide(i, user = false) {
  i = Math.max(0, Math.min(3, Number(i) || 0)); tideIndex = i;
  const t = TIDES[i];
  tideImgs.forEach(img => img.classList.toggle('is-on', Number(img.dataset.tideImg) === i));
  tideLevel.textContent = t.level; tideName.textContent = t.name; tideTitle.textContent = t.title; tideNote.textContent = t.note; heroDatum.textContent = t.datum;
  knob.style.left = `${(i / 3) * 100}%`;
  range.value = String(i); range.setAttribute('aria-valuetext', `${t.name}, ${t.level}: ${t.title}`);
  $$('.gauge__stops button').forEach(b => b.classList.toggle('is-on', Number(b.dataset.stop) === i));
  $('#gauge').dataset.tide = t.cls;
}
range.addEventListener('input', () => setTide(range.value, true));
range.addEventListener('pointerdown', () => knob.classList.add('is-drag'));
window.addEventListener('pointerup', () => knob.classList.remove('is-drag'));
$$('.gauge__stops button').forEach(b => b.addEventListener('click', () => setTide(b.dataset.stop, true)));
// wheel over the rail cycles the four tides
rail.addEventListener('wheel', (e) => { e.preventDefault(); setTide(Math.max(0, Math.min(3, tideIndex + (e.deltaY > 0 ? 1 : -1))), true); }, { passive: false });
// preload other tide frames quietly after first paint
window.addEventListener('load', () => setTimeout(() => TIDES.forEach(t => { const im = new Image(); im.src = t.img; }), 700));
setTide(0);

/* ── Works list ──────────────────────────────────────────── */
const worksList = $('#worksList');
worksList.innerHTML = PROJECTS.map((p, i) => `
  <button class="work-row reveal" type="button" data-index="${i}" aria-label="Open dossier ${p.num}: ${p.short}">
    <span class="work-row__num">${p.num} <span aria-hidden="true">/ 04</span></span>
    <span class="work-row__title">${p.title}<small>${p.place} · ${p.thumbYear}</small></span>
    <span class="work-row__thumb"><img src="${p.plate.src}" alt="" loading="lazy" width="640" height="400"></span>
    <span class="work-row__meta"><b>${p.tagline}</b>${p.thumbMeta} · ${p.facts.Area}<br>${p.place}</span>
    <span class="work-row__open" aria-hidden="true">↗</span>
  </button>`).join('');
worksList.addEventListener('click', (e) => { const b = e.target.closest('.work-row'); if (b) openDossier(Number(b.dataset.index), true, b); });
// re-observe injected reveals
if ('IntersectionObserver' in window && !reduced) {
  const io2 = new IntersectionObserver((ents) => { for (const e of ents) if (e.isIntersecting) { e.target.classList.add('is-in'); io2.unobserve(e.target); } }, { threshold: 0.08 });
  $$('#worksList .reveal').forEach(el => io2.observe(el));
} else $$('#worksList .reveal').forEach(el => el.classList.add('is-in'));

/* ── Dossier overlay ─────────────────────────────────────── */
const dossier = $('#dossier'), dText = $('#dossierText'), dVisual = $('#dossierVisual'), dIndex = $('#dossierIndex'), dTag = $('#dossierTag'), dScroll = $('#dossierScroll');
let current = 0, activeTab = 'plan', plateView = 'plate', lastFocused = null;

function matChip(chipClass) {
  const bg = { 'mat-stone': 'linear-gradient(135deg,#d8c1a0,#b49673 52%,#cdb28e)', 'mat-lime': 'linear-gradient(160deg,#e8dcc6,#cdbb9d 58%,#e2d3bb)', 'mat-brass': 'linear-gradient(112deg,#a37738,#e3bd80 42%,#7b5a2e 78%,#c4934f)', 'mat-terra': 'linear-gradient(150deg,#b9603d,#8f4129 50%,#c46e48)', 'mat-wood': 'linear-gradient(100deg,#d8bd96,#ae8760 38%,#c9a67e 64%,#93704d)' }[chipClass] || '#ccc';
  return `<span class="mat-chip" style="background:${bg}"></span>`;
}
function factsHtml(f) { return Object.entries(f).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); }

function renderDossier(p) {
  activeTab = 'plan'; plateView = 'plate';
  dIndex.textContent = p.num;
  dText.innerHTML = `
    <div class="dossier__eyebrow"><span class="num">${p.num}</span><span class="line"></span><span class="loc">${p.place} · ${p.coords}</span></div>
    <h2 id="dossierTitle">${p.title}</h2>
    <p class="dossier__sub">${p.tagline}</p>
    <dl class="dossier__facts">${factsHtml(p.facts)}</dl>
    <div class="dossier__copy">
      <p>${p.lede} ${p.body[0].replace(/^[^.]*\.\s*/, '')}</p>
      ${p.body.slice(1).map(t => `<p>${t}</p>`).join('')}
    </div>
    <blockquote class="dossier__quote">${p.quote}</blockquote>
    <div class="dossier__section">
      <h3>Drafted sheets</h3>
      <div class="dossier__tabs" role="tablist" aria-label="Drawing sheets">
        <button type="button" role="tab" id="tabPlan" aria-selected="true" aria-controls="drawingHost" data-tab="plan">Pianta · Plan</button>
        <button type="button" role="tab" id="tabSection" aria-selected="false" aria-controls="drawingHost" data-tab="section">Sezione · Section</button>
      </div>
    </div>
    <div class="drawing" id="drawingHost" role="tabpanel" aria-labelledby="tabPlan">
      <div class="drawing__scroll" id="drawingScroll">${DRAWINGS[p.id].plan}</div>
      <div class="drawing__cap"><span id="drawingCap">${p.planCaption}</span><span>Scroll sideways to pan →</span></div>
    </div>
    <div class="dossier__section"><h3>Material palette</h3><span class="kicker" style="font-size:8px">4 specimens</span></div>
    <div class="materials-list">${p.materials.map(m => `<div class="mat-item">${matChip(m.chip)}<div><b>${m.name}</b><small>${m.spec}</small></div></div>`).join('')}</div>
    <div class="dossier__section"><h3>Field notes</h3><span class="kicker" style="font-size:8px">From the workshop</span></div>
    <ul class="field-notes">${p.notes.map(([t, x]) => `<li><b>${t}</b>${x}</li>`).join('')}</ul>
    <p style="font-family:var(--f-mono);font-size:8.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-top:26px">MARGINE · Dossier ${p.num} / 04 · All buildings and clients are fictional. Visualisation and drawings original to this benchmark.</p>`;

  dVisual.className = 'dossier__visual';
  dVisual.innerHTML = `
    <div class="dossier__plate-wrap" id="plateWrap" role="button" tabindex="0" aria-label="Enlarge plate">
      <img id="plateImg" src="${p.plate.src}" alt="${p.plate.alt}">
    </div>
    <div class="dossier__plate-cap"><div><b id="plateTag">${p.plate.tag}</b><span id="plateCap">${p.plate.caption}</span></div><span id="plateNum" style="font-family:var(--f-mono);font-size:9px;letter-spacing:.08em;color:rgba(246,237,224,.5);white-space:nowrap">VIEW 01 / 02</span></div>
    <div class="dossier__thumbs" role="group" aria-label="Plate views">
      <button class="dossier__thumb" type="button" data-view="plate" aria-pressed="true"><img src="${p.plate.src}" alt=""><span>Plate · full view</span></button>
      <button class="dossier__thumb" type="button" data-view="detail" aria-pressed="false"><img src="${p.plate.src}" alt="" style="transform:scale(1.55);transform-origin:62% 52%"><span>Particolare · detail</span></button>
    </div>
    <p class="dossier__note">Field record · 1280 × 800 · photographed from the working model, June. Use ← → to turn to the next folder.</p>`;

  dTag.textContent = 'PLATE ' + p.num + ' / 04';
  dScroll.scrollTop = 0;
  bindDossierContent(p);
}

function setPlateView(view, p) {
  plateView = view; const detail = view === 'detail';
  dVisual.classList.toggle('is-detail', detail);
  const wrap = $('#plateWrap'), img = $('#plateImg');
  wrap.classList.toggle('is-detail', detail);
  $('#plateTag').textContent = detail ? 'Particolare · ' + p.plate.tag : p.plate.tag;
  $('#plateCap').textContent = detail ? 'Detail crop of the field plate: material edge, water line and the figure at the threshold.' : p.plate.caption;
  $('#plateNum').textContent = detail ? 'VIEW 02 / 02' : 'VIEW 01 / 02';
  $$('.dossier__thumb', dVisual).forEach(t => t.setAttribute('aria-pressed', String(t.dataset.view === view)));
}
function setDrawingTab(tab, p) {
  activeTab = tab;
  $('#tabPlan').setAttribute('aria-selected', String(tab === 'plan'));
  $('#tabSection').setAttribute('aria-selected', String(tab === 'section'));
  const host = $('#drawingHost'); if (!host) return;
  host.setAttribute('aria-labelledby', tab === 'plan' ? 'tabPlan' : 'tabSection');
  $('#drawingScroll').innerHTML = DRAWINGS[p.id][tab];
  $('#drawingScroll').scrollLeft = 0;
  $('#drawingCap').textContent = tab === 'plan' ? p.planCaption : p.sectionCaption;
}
function bindDossierContent(p) {
  $$('.dossier__tabs button', dText).forEach(b => b.addEventListener('click', () => setDrawingTab(b.dataset.tab, p)));
  $$('.dossier__thumb', dVisual).forEach(t => t.addEventListener('click', () => setPlateView(t.dataset.view, p)));
  const wrap = $('#plateWrap');
  const openLb = () => openLightbox(p.plate.src, (plateView === 'detail' ? 'Particolare — ' + p.short + '. ' : p.plate.tag + ' — ' + p.short + '. ') + (plateView === 'detail' ? 'Detail crop of the field plate.' : p.plate.caption), plateView === 'detail');
  wrap.addEventListener('click', openLb);
  wrap.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });
}

function openDossier(i, push, trigger) {
  current = ((i % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[current];
  if (!dossier.classList.contains('is-open')) lastFocused = trigger || document.activeElement;
  renderDossier(p);
  dossier.classList.add('is-open'); dossier.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked'); closeMenu();
  if (push) history.pushState({ dossier: p.id }, '', '#work-' + p.id);
  setTimeout(() => $('#dossierClose').focus({ preventScroll: true }), 60);
}
function closeDossier(push = true) {
  if (!dossier.classList.contains('is-open')) return;
  dossier.classList.remove('is-open'); dossier.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-locked');
  if (push && location.hash.startsWith('#work-')) history.pushState({}, '', location.pathname + location.search);
  if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}
function stepDossier(dir) {
  const next = (current + dir + PROJECTS.length) % PROJECTS.length;
  openDossier(next, false, lastFocused);
  history.replaceState({ dossier: PROJECTS[next].id }, '', '#work-' + PROJECTS[next].id);
}
$('#dossierClose').addEventListener('click', () => closeDossier(true));
$('#dossierPrev').addEventListener('click', () => stepDossier(-1));
$('#dossierNext').addEventListener('click', () => stepDossier(1));
dossier.addEventListener('click', (e) => { if (e.target === dossier) closeDossier(true); });

/* focus trap for dossier */
dossier.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusables = $$('button, [href], input, [tabindex]:not([tabindex="-1"])', dossier).filter(el => el.offsetParent !== null && !el.disabled);
  if (!focusables.length) return;
  const first = focusables[0], last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ── Lightbox ────────────────────────────────────────────── */
const lightbox = $('#lightbox'), lbImg = $('#lightboxImg'), lbCap = $('#lightboxCap');
function openLightbox(src, cap, detail = false) {
  lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap; lbImg.style.transform = detail ? 'scale(1.5)' : 'none'; lbImg.style.objectPosition = detail ? '62% 52%' : 'center';
  lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); lastFocusedLb = document.activeElement; $('#lightboxClose').focus();
}
let lastFocusedLb = null;
function closeLightbox() { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); if (lastFocusedLb) lastFocusedLb.focus({ preventScroll: true }); }
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

/* ── Keyboard ────────────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('is-open')) { if (e.key === 'Escape') closeLightbox(); return; }
  if (dossier.classList.contains('is-open')) {
    if (e.key === 'Escape') closeDossier(true);
    else if (e.key === 'ArrowRight') stepDossier(1);
    else if (e.key === 'ArrowLeft') stepDossier(-1);
    return;
  }
  if (e.key === 'Escape') closeMenu();
});

/* ── Deep links & browser back ───────────────────────────── */
function syncFromHash() {
  const m = /^#work-([a-z-]+)$/.exec(location.hash || '');
  if (m) {
    const i = PROJECTS.findIndex(p => p.id === m[1]);
    if (i >= 0) { if (!dossier.classList.contains('is-open') || PROJECTS[current].id !== m[1]) openDossier(i, false); return; }
  }
  if (dossier.classList.contains('is-open')) closeDossier(false);
}
window.addEventListener('popstate', syncFromHash);
window.addEventListener('hashchange', syncFromHash);
// wait for layout then open deep-linked dossier
if (location.hash.startsWith('#work-')) setTimeout(syncFromHash, 80);

/* ── Small niceties: copy email toast ────────────────────── */
const toast = $('#toast');
function showToast(msg) { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(showToast._t); showToast._t = setTimeout(() => toast.classList.remove('is-on'), 2400); }
$$('a[href^="mailto:"]').forEach(a => a.addEventListener('click', () => showToast('Opening your mail app · studio@margine.archi (fictional studio)')));
$$('a[href^="#"]').forEach(a => a.addEventListener('click', () => { if (a.getAttribute('href').length > 1) closeMenu(); }));
