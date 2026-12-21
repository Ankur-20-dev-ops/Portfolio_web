/* ==========================================================================
   SCROLL & PHYSICS ENGINE — Apple-Style Continuous Scrollytelling
   - Hero depth parallax & fade
   - Dynamic Island circular scroll-progress ring
   - Pinned word-by-word Manifesto illumination
   - 3D perspective flattening on interactive research plates
   - Specular pointer-tracking spotlight sheen + gentle card tilt
   - Animated metric count-ups & SVG arc gauge trigger
   ========================================================================== */

import { CHAPTERS } from './data.js';

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/* Split manifesto sentence into word spans for progressive illumination */
function prepareManifesto() {
  const el = document.getElementById('manifesto-scrub');
  if (!el) return [];

  const words = [];
  const raw = el.getAttribute('data-text') || el.textContent.trim();
  const accents = new Set(['messy', 'reality.', 'measure', 'uncertainty,', 'verify', 'first.']);
  el.textContent = '';

  raw.split(/\s+/).forEach((word, i, arr) => {
    const span = document.createElement('span');
    span.className = 'm-word';
    if (accents.has(word.toLowerCase())) {
      span.classList.add('is-accent');
    }
    span.textContent = word + (i < arr.length - 1 ? ' ' : '');
    el.appendChild(span);
    words.push(span);
  });

  return words;
}

/* Smooth numeric count-up when visible */
function initCounters() {
  const els = document.querySelectorAll('[data-count-to]');
  if (!els.length) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animate = (el) => {
    const target = parseFloat(el.dataset.countTo);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    const start = performance.now();
    const dur = 1150;
    const step = (now) => {
      const p = clamp((now - start) / dur);
      const val = target * easeOutCubic(p);
      el.textContent = val.toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  els.forEach((el) => io.observe(el));
}

/* Trigger SVG circular gauge when scrolled into view */
function initGauges() {
  const gauges = document.querySelectorAll('.gauge-ring');
  if (!gauges.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  gauges.forEach((g) => io.observe(g));
}

/* Subtle 3D tilt on Bento & Gauge cards (optical sheen owned by js/glass.js) */
function initCardTilts() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion) return;

  document.querySelectorAll('[data-tilt-card]').forEach((el) => {
    el.addEventListener(
      'pointermove',
      (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y / r.height) - 0.5) * -5;
        const ry = ((x / r.width) - 0.5) * 6;
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      },
      { passive: true }
    );
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

export function initScrollPhysics() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const entry = document.getElementById('entry');
  const manifestoTrack = document.getElementById('manifesto-track');
  const manifestoWords = prepareManifesto();
  const tiltPanels = [...document.querySelectorAll('.scrub-tilt')];
  const chapterTitles = [...document.querySelectorAll('.chapter-title')];
  const islandRing = document.getElementById('island-ring-fill');
  const islandPct = document.getElementById('island-pct');
  const islandCode = document.getElementById('island-code');
  const islandLabel = document.getElementById('island-label');
  const islandOpen = document.getElementById('island-index-btn');
  const chapterSections = CHAPTERS.map((c) => ({
    ...c,
    el: document.getElementById(c.id),
  })).filter((c) => c.el);

  const RING_CIRC = 69.115;

  // Wire Dynamic Island button to open Command Palette
  islandOpen?.addEventListener('click', () => {
    document.getElementById('palette-open')?.click();
  });

  initCounters();
  initGauges();
  initCardTilts();

  if (reduceMotion) {
    manifestoWords.forEach((w) => w.classList.add('is-lit'));
    return;
  }

  let ticking = false;

  function update() {
    ticking = false;
    const vh = window.innerHeight || 1;
    const sy = window.scrollY;

    // 1. Dynamic Island total scroll progress
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const totalP = clamp(sy / maxScroll);
    if (islandRing) {
      islandRing.style.strokeDashoffset = (RING_CIRC * (1 - totalP)).toFixed(2);
    }
    if (islandPct) {
      islandPct.textContent = `${Math.round(totalP * 100)}`;
    }

    // Active chapter label inside Dynamic Island
    let active = chapterSections[0];
    const probeY = sy + vh * 0.42;
    for (const c of chapterSections) {
      if (c.el.offsetTop <= probeY) active = c;
    }
    if (active) {
      if (islandCode) islandCode.textContent = active.code;
      if (islandLabel) islandLabel.textContent = active.label;
    }

    // 2. Hero scroll-scrubbed depth fade/scale
    if (entry) {
      const heroP = clamp(sy / Math.max(1, entry.offsetHeight * 0.92));
      entry.style.setProperty('--hero-p', heroP.toFixed(4));
    }

    // 3. Pinned Word-by-Word Manifesto reveal
    if (manifestoTrack && manifestoWords.length) {
      const rect = manifestoTrack.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - vh);
      const mp = clamp(-rect.top / scrollable);
      manifestoTrack.style.setProperty('--manifesto-p', mp.toFixed(4));
      const litCount = Math.floor(mp * (manifestoWords.length + 1.5));
      for (let i = 0; i < manifestoWords.length; i++) {
        manifestoWords[i].classList.toggle('is-lit', i < litCount);
      }
    }

    // 4. 3D perspective flattening as interactive labs rise into view
    for (const panel of tiltPanels) {
      const r = panel.getBoundingClientRect();
      const rawP = clamp((vh - r.top) / (vh * 0.62));
      panel.style.setProperty('--tilt-p', easeOutCubic(rawP).toFixed(4));
    }

    // 5. Gentle continuous parallax on chapter titles
    for (const title of chapterTitles) {
      const r = title.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      title.style.setProperty('--ch-p', p.toFixed(4));
    }
  }

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}
