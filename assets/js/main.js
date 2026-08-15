/* Aryan Raj — portfolio. No dependencies. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── loader ───────────────────────────────────────────── */
  const loader = $('#loader'), lNum = $('#loaderNum'), lBar = $('#loaderBar');
  let pct = 0;

  const finish = () => {
    loader.classList.add('is-done');
    document.body.classList.add('is-ready');
    setTimeout(() => loader.remove(), 1200);
  };

  if (reduced) {
    finish();
  } else {
    const tick = setInterval(() => {
      // ponytail: fake progress — a real byte-count bar isn't worth the wiring for a static page
      pct = Math.min(100, pct + Math.random() * 14 + 5);
      lNum.textContent = String(Math.floor(pct)).padStart(2, '0');
      lBar.style.transform = `scaleX(${pct / 100})`;
      if (pct >= 100) { clearInterval(tick); setTimeout(finish, 320); }
    }, 110);
  }

  /* ── scroll reveals ───────────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ── counters ─────────────────────────────────────────── */
  const countIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      countIO.unobserve(e.target);
      const end = +e.target.dataset.count;
      if (reduced) { e.target.textContent = end; continue; }
      const dur = 1100, t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.5 });
  $$('[data-count]').forEach((el) => countIO.observe(el));

  /* ── nav: stick + hide on scroll down ─────────────────── */
  const nav = $('#nav'), toTop = $('#totop');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('is-stuck', y > 40);
    nav.classList.toggle('is-hidden', y > 400 && y > lastY && !menuOpen);
    toTop.classList.toggle('is-on', y > 900);
    lastY = y;
  }, { passive: true });

  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  /* ── mobile menu ──────────────────────────────────────── */
  const burger = $('#burger'), menu = $('#menu');
  let menuOpen = false;
  const setMenu = (open) => {
    menuOpen = open;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
  };
  burger.addEventListener('click', () => setMenu(!menuOpen));
  $$('.menu__links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) setMenu(false); });

  /* ── project thumb accent (feeds the CSS fallback tint) ── */
  $$('.project[data-accent]').forEach((p) => {
    p.querySelector('.project__thumb')?.style.setProperty('--pa', p.dataset.accent);
  });

  $('#yr').textContent = new Date().getFullYear();

  /* Desktop-only flourishes below. Touch devices and reduced-motion skip them. */
  if (reduced || matchMedia('(hover: none)').matches) return;

  /* ── magnetic buttons ─────────────────────────────────── */
  $$('[data-magnet]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.28;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* ── cursor ───────────────────────────────────────────── */
  const cursor = $('#cursor'), label = $('#cursorLabel');
  let cx = 0, cy = 0, tx = 0, ty = 0, raf = 0;

  const loop = () => {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    raf = requestAnimationFrame(loop);
  };

  addEventListener('pointermove', (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!raf) { cursor.classList.add('is-on'); cx = tx; cy = ty; loop(); }
  }, { passive: true });

  // Elements with a non-empty data-cursor swell the dot and label it.
  $$('[data-cursor]').forEach((el) => {
    const text = el.dataset.cursor;
    if (!text) return;
    el.addEventListener('pointerenter', () => { label.textContent = text; cursor.classList.add('is-big'); });
    el.addEventListener('pointerleave', () => { cursor.classList.remove('is-big'); });
  });
})();
