/* ===== Viña 2027 — comportamiento =====
   1. SVG del festival (inline): el escenario se arma, el público baila y las luces brillan.
   2. Cuenta regresiva, parrilla por noches, comparador antes/después, menú activo y aparición al scroll. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- 1. SVG animado ---------- */
  (function animateSvg() {
    const svg = $('.fest-svg');
    if (!svg) return;
    const objects = $('#OBJECTS', svg);
    let main = objects ? objects.children[0] : null;
    if (!main) return;
    const parts = [...main.children];          // [fondo, fondo, escenario, público, plantas]
    const put = (el, cls, i, d, t) => { el.classList.add('fx', cls); el.style.setProperty('--d', d + 's'); if (t) el.style.setProperty('--t', t + 's'); };
    parts.forEach((p, k) => {
      if (k < 2) put(p, 'fx-drift');                                              // nubes / fondo
      else if (k === 2) {                                                         // escenario: sus piezas suben en cadena
        [...p.children].forEach((c, i) => put(c, 'fx-rise', i, (0.15 + i * 0.16).toFixed(2)));
        p.classList.add('fx-glow');
      } else if (k === 3) [...p.children].forEach((c, i) => put(c, 'fx-dance', i, (1.1 + i * 0.18).toFixed(2), (0.62 + (i % 3) * 0.12).toFixed(2)));   // público bailando
      else put(p, 'fx-sway');                                                     // plantas
    });
  })();

  /* ---------- 2. Cuenta regresiva ---------- */
  const target = new Date('2027-02-22T00:00:00-03:00').getTime();
  const cd = $('#count');
  function tick() {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    Object.entries(v).forEach(([k, n]) => { $(`[data-u="${k}"]`, cd).textContent = String(n).padStart(2, '0'); });
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Parrilla por noches (datos del texto 6) ---------- */
  const NIGHTS = [
    { d: 'Lun 22', tema: 'Romanticismo y cierre bailable', a: [['Italia', 'Laura Pausini'], ['Colombia', 'Silvestre Dangond']] },
    { d: 'Mar 23', tema: 'Pop mexicano y ritmo urbano', a: [['México', 'Reik'], ['Urbano', 'Farruko']] },
    { d: 'Mié 24', tema: 'Artistas por confirmar', a: [['Por confirmar', 'Artista por confirmar'], ['Por confirmar', 'Artista por confirmar']], tbc: true },
    { d: 'Jue 25', tema: 'Noche de música chilena', a: [['Rock · Chile', 'La Ley'], ['Reggae · Chile', 'Gondwana & Quique Neira']] },
    { d: 'Vie 26', tema: 'Baladas y K-pop', a: [['España', 'Pablo Alborán'], ['K-pop', 'JIHYO']] },
    { d: 'Sáb 27', tema: 'Reggaetón y cumbia', a: [['Reggaetón', 'Arcángel'], ['Argentina', 'Damas Gratis']] },
  ];
  const tabs = $('.lineup__tabs'), panel = $('.lineup__panel');
  if (tabs) {
    NIGHTS.forEach((n, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.innerHTML = `${n.d}<small>Noche ${i + 1}</small>`;
      b.addEventListener('click', () => show(i)); tabs.appendChild(b);
    });
    const show = (i) => {
      const n = NIGHTS[i];
      $$('button', tabs).forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
      panel.innerHTML = '';
      panel.style.animation = 'none'; void panel.offsetWidth; panel.style.animation = '';
      panel.insertAdjacentHTML('beforeend', `<p class="lineup__tema">${n.d} · ${n.tema}</p><div class="lineup__artists">${n.a.map(([t, name]) => `<div class="artist${n.tbc ? ' artist--tbc' : ''}"><small>${t}</small><b>${name}</b></div>`).join('')}</div><p class="lineup__com">Comediantes: por confirmar.</p>`);
    };
    show(0);
  }

  /* ---------- Comparador ---------- */
  $$('.cmp').forEach((box) => {
    const range = $('.cmp__range', box);
    const set = () => box.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', set); set();
  });

  /* ---------- Menú activo + aparición ---------- */
  const links = $$('.nav a[data-n]');
  $$('.fest').forEach((s) => new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.dataset.n === s.dataset.n));
  }), { rootMargin: '-45% 0px -50% 0px' }).observe(s));
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rv.unobserve(e.target); } }), { threshold: 0.12 });
  $$('.reveal').forEach((el) => rv.observe(el));
})();
