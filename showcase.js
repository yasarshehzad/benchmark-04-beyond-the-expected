(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* header + mobile nav */
  const head = $('#head'), mBtn = $('#menuBtn'), mNav = $('#mobileNav');
  addEventListener('scroll', () => head.classList.toggle('is-stuck', scrollY > 24), { passive: true });
  const closeM = () => { mBtn.setAttribute('aria-expanded', 'false'); mNav.classList.remove('is-open'); };
  mBtn.addEventListener('click', () => { const open = !mNav.classList.contains('is-open'); mNav.classList.toggle('is-open', open); mBtn.setAttribute('aria-expanded', String(open)); });
  $$('#mobileNav a').forEach(a => a.addEventListener('click', closeM));

  /* reveal */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.08 });
    $$('.reveal').forEach(e => io.observe(e));
  } else $$('.reveal').forEach(e => e.classList.add('is-in'));

  /* compare widgets */
  const PREV = {
    margine: {
      V1: { src: 'assets/prev/margine-v1.png', cap: 'V1 · oversized wordmark on a navy hero' },
      V2: { src: 'assets/prev/margine-v2.png', cap: 'V2 · Tide Atlas, teal overlay over the render' },
      V3: { src: 'assets/prev/margine-v3.png', cap: 'V3 · editorial split rail + full-height plate' },
    },
    cala: {
      V1: { src: 'assets/prev/cala-v1.png', cap: 'V1 · geometric blocks and placeholder props' },
      V2: { src: 'assets/prev/cala-v2.png', cap: 'V2 · Milo arrives; the world is unchanged' },
      V3: { src: 'assets/prev/cala-v3.png', cap: 'V3 · 34 Forma assets, harbour and golden hour' },
    },
    aube: {
      V1: { src: 'assets/prev/aube-v1.jpg', cap: 'V1 · lamp icon and poster type' },
      V2: { src: 'assets/prev/aube-v2.jpg', cap: 'V2 · golden-hour room, text over render' },
      V3: { src: 'assets/prev/aube-v3.png', cap: 'V3 · Ce qui reste: macro, paper and ring-as-O' },
    },
  };
  $$('.compare').forEach(cmp => {
    const proj = cmp.dataset.compare, range = $('input', cmp), oldImg = $('.compare__img--old', cmp), oldLabel = $('[data-old-label]', cmp), cap = $('[data-cap]', cmp);
    const wrap = cmp.closest('.proj');
    range.addEventListener('input', () => cmp.style.setProperty('--pos', range.value + '%'));
    $$('.vers button', wrap).forEach(btn => btn.addEventListener('click', () => {
      $$('.vers button', wrap).forEach(b => b.setAttribute('aria-pressed', 'false')); btn.setAttribute('aria-pressed', 'true');
      const v = btn.dataset.v;
      if (v === 'V4') { cmp.classList.add('is-solo'); cap.textContent = 'V4 · the new build (drag disabled)'; range.setAttribute('aria-disabled', 'true'); return; }
      cmp.classList.remove('is-solo'); range.removeAttribute('aria-disabled');
      const info = PREV[proj][v]; oldImg.src = info.src; oldImg.alt = previousAlt(proj, v); oldLabel.textContent = v; cap.textContent = info.cap + '  →  V4';
    }));
  });
  function previousAlt(proj, v) { return `${proj} ${v} hero frame`; }
  // add solo CSS once
  const st = document.createElement('style');
  st.textContent = '.compare.is-solo .compare__img--old,.compare.is-solo .compare__handle,.compare.is-solo .compare__badge--l{display:none}.compare.is-solo input{pointer-events:none}';
  document.head.appendChild(st);

  /* evidence tabs */
  const tabs = $$('.ev-tabs button'), panes = $$('.ev-pane');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', 'false')); t.setAttribute('aria-selected', 'true');
    panes.forEach(p => p.classList.toggle('is-on', p.dataset.pane === t.dataset.tab));
  }));

  /* lightbox */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  window.openLb = (img) => {
    lbImg.src = img.src; lbImg.alt = img.alt || ''; const fig = img.closest('figure'); lbCap.textContent = fig ? (fig.querySelector('figcaption')?.innerText || '').replace(/\n/g, ' · ').slice(0, 220) : (img.alt || '');
    lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); $('#lbClose').focus();
  };
  const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); };
  $('#lbClose').addEventListener('click', closeLb); lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); closeM(); } });

  /* scores injection */
  const CRIT_LABELS = {
    margine: ['Originality', 'Art direction', 'Composition & type', 'Craftsmanship', 'Interaction (inferred)', 'Technical execution', 'Production readiness'],
    cala: ['Originality', 'Art direction', 'World coherence', 'Inhabitants & animation', 'Composition & UI', 'Technical execution', 'Production readiness'],
    aube: ['Originality', 'Art direction', 'Composition & typography', 'Material craft', 'Motion (inferred)', 'Product consistency', 'Technical execution', 'Production readiness'],
  };
  fetch('assets/data/scores.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject()).then(data => {
    for (const [pid, p] of Object.entries(data.projects || {})) {
      const v4 = p.v4; if (!v4) continue;
      const row = $(`.score-row[data-proj="${pid}"]`);
      if (row) { const bar = $('[data-bar]', row), val = $('[data-val]', row), mean = v4.mean; bar.style.width = Math.max(0, Math.min(100, mean)) + '%'; val.innerHTML = `${fmt(mean)}<small>${fmt(v4.scores[0])} · ${fmt(v4.scores[1])}</small>`; }
      const tag = $(`[data-tag="${pid}"]`); if (tag) tag.textContent = `Blind V4: ${fmt(v4.mean)} (${fmt(v4.scores[0])} / ${fmt(v4.scores[1])})`;
      const grid = $(`[data-crit="${pid}"]`);
      if (grid && p.criteria) grid.innerHTML = p.criteria.map((c, i) => `<div><small>${c.name}</small><b>${fmt(c.avg)}</b><i style="--w:${Math.max(0, Math.min(100, c.avg))}%"></i></div>`).join('');
    }
  }).catch(() => {});
  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, ''); }
})();
