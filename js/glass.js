/* ==========================================================================
   GLASS PHYSICS — Optical Fresnel Rims, Caustics, Orb Parallax & Sliding Pills
   ========================================================================== */

function detectSvgBackdropSupport() {
  // Feature-gate SVG displacement backdrop to desktop Chromium engines
  // where backdrop-filter: url(#...) bends background light sharply at 60fps.
  const ua = navigator.userAgent || '';
  const isChromium = /Chrome|Chromium|Edg|OPR/i.test(ua) && !/CriOS|FxiOS/i.test(ua);
  const hasFilter = Boolean(document.getElementById('liquid-glass-lens'));
  const supported =
    isChromium &&
    hasFilter &&
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('backdrop-filter', 'blur(20px)');

  if (supported) {
    document.documentElement.classList.add('supports-svg-backdrop');
  }
  return supported;
}

/* Mount physical glass layers (rim, sheen, top studio softbox band) */
function mountGlassSurfaces() {
  const selectors = [
    '.instrument-panel',
    '.bento-card',
    '.gauge-monument',
    '.identity-mark',
    '.ctrl-pill',
    '.dynamic-island',
    '.mobile-index-fab',
    '.palette-dialog',
  ];
  const els = document.querySelectorAll(selectors.join(','));
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  els.forEach((el) => {
    if (el.dataset.glassMounted === 'true') return;
    el.dataset.glassMounted = 'true';
    el.classList.add('glass-fx');

    const frag = document.createDocumentFragment();
    const topband = document.createElement('span');
    topband.className = 'glass-topband';
    topband.setAttribute('aria-hidden', 'true');
    frag.appendChild(topband);

    const sheen = document.createElement('span');
    sheen.className = 'glass-sheen';
    sheen.setAttribute('aria-hidden', 'true');
    frag.appendChild(sheen);

    const rim = document.createElement('span');
    rim.className = 'glass-rim';
    rim.setAttribute('aria-hidden', 'true');
    frag.appendChild(rim);

    el.prepend(frag);

    if (!canHover) return;

    el.addEventListener(
      'pointermove',
      (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const pctX = (x / Math.max(1, r.width)) * 100;
        const pctY = (y / Math.max(1, r.height)) * 100;
        // Angle from center toward pointer (degrees, 0deg = top)
        const angleRad = Math.atan2(y - r.height / 2, x - r.width / 2);
        const angleDeg = (angleRad * 180) / Math.PI + 90;

        el.style.setProperty('--mx', `${pctX.toFixed(1)}%`);
        el.style.setProperty('--my', `${pctY.toFixed(1)}%`);
        el.style.setProperty('--rim-angle', `${angleDeg.toFixed(1)}deg`);
        el.style.setProperty('--glass-hover', '1');
      },
      { passive: true }
    );

    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--glass-hover', '0');
    });
  });
}

/* Scroll-linked atmospheric orb drift + Dynamic Island velocity squeeze */
function initOrbParallaxAndIslandPulse() {
  const layer = document.getElementById('orb-layer');
  const island = document.querySelector('.dynamic-island');
  const codeEl = document.getElementById('island-code');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  let lastY = window.scrollY;
  let scrollStopTimer = null;
  let lastCode = codeEl?.textContent || '';
  let ticking = false;

  const update = () => {
    ticking = false;
    const sy = window.scrollY;
    const vh = Math.max(1, window.innerHeight);
    const shift = Math.sin(sy / (vh * 1.45)) * 38;
    const sway = Math.cos(sy / (vh * 2.1)) * 22;
    if (layer) {
      layer.style.transform = `translate3d(${sway.toFixed(1)}px, ${shift.toFixed(1)}px, 0)`;
    }

    if (island) {
      const speed = Math.abs(sy - lastY);
      if (speed > 18) {
        island.classList.add('is-scrolling');
        clearTimeout(scrollStopTimer);
        scrollStopTimer = setTimeout(() => island.classList.remove('is-scrolling'), 160);
      }
      if (codeEl && codeEl.textContent !== lastCode) {
        lastCode = codeEl.textContent;
        island.classList.remove('is-chapter-pulse');
        void island.offsetWidth; // restart keyframe
        island.classList.add('is-chapter-pulse');
      }
    }
    lastY = sy;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

/* Spring-sliding Liquid Glass segmented thumb on Verdict & RAG controls */
function initSlidingGlassControls() {
  // 1. Verdict Toggle Pill
  const verdictGroup = document.querySelector('.verdict-toggle');
  if (verdictGroup) {
    const thumb = document.createElement('span');
    thumb.className = 'glass-seg-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    verdictGroup.prepend(thumb);

    const sync = () => {
      const active = verdictGroup.querySelector('button[aria-pressed="true"]');
      if (!active) return;
      thumb.style.width = `${active.offsetWidth}px`;
      thumb.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    };

    verdictGroup.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => requestAnimationFrame(sync));
    });
    window.addEventListener('resize', sync, { passive: true });
    requestAnimationFrame(sync);
  }

  // 2. NeuralDoc 6-Stage RAG Active Pill
  const ragWrap = document.getElementById('rag-steps');
  if (ragWrap) {
    const thumb = document.createElement('span');
    thumb.className = 'rag-active-thumb';
    thumb.setAttribute('aria-hidden', 'true');
    ragWrap.prepend(thumb);

    const syncRag = () => {
      const active = ragWrap.querySelector('.rag-step-btn[aria-selected="true"]');
      if (!active) return;
      thumb.style.width = `${active.offsetWidth}px`;
      thumb.style.height = `${active.offsetHeight}px`;
      thumb.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
    };

    ragWrap.addEventListener('click', () => requestAnimationFrame(syncRag));
    window.addEventListener('resize', syncRag, { passive: true });
    // Sync once buttons are mounted by initRagStepper
    setTimeout(syncRag, 40);
    setTimeout(syncRag, 250);
  }
}

export function initGlassPhysics() {
  detectSvgBackdropSupport();
  mountGlassSurfaces();
  initOrbParallaxAndIslandPulse();
  initSlidingGlassControls();
}
