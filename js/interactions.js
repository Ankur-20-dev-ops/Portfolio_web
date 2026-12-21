/* ==========================================================================
   INTERACTIONS — Clock, Reveals, RAG Stepper, Ledger, Transmission,
                  Reticle Cursor, Magnetic Pull, & Toast
   ========================================================================== */

import { RAG_STAGES, JOURNEY, PROFILE } from './data.js';
import { openDossier } from './dossiers.js';

let toastTimer = null;

export function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
}

/* Live IST Observatory Timestamp */
export function initClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;

  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const tick = () => {
    el.textContent = `IST ${fmt.format(new Date())} · VELLORE`;
  };
  tick();
  setInterval(tick, 1000);
}

/* Scroll-Triggered Reveals */
export function initScrollReveals() {
  const items = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => io.observe(el));
}

/* NeuralDoc Interactive 6-Stage RAG Pipeline Stepper */
export function initRagStepper() {
  const tabsWrap = document.getElementById('rag-steps');
  const panel = document.getElementById('rag-detail');
  const verdictOut = document.getElementById('verdict-output');
  if (!tabsWrap || !panel) return;

  function renderStage(idx) {
    const s = RAG_STAGES[idx];
    tabsWrap.querySelectorAll('.rag-step-btn').forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === idx));
    });
    panel.innerHTML = `
      <div class="rag-detail-head">
        <span class="mono" style="color:var(--accent-signal);">Stage ${s.num} · ${s.name}</span>
        <span class="status-tag is-telemetry">${s.tool}</span>
      </div>
      <h4 style="font-family:var(--font-display); font-size:1.18rem; margin-bottom:0.4rem;">${s.title}</h4>
      <p style="font-size:0.9rem; color:var(--ink-secondary); margin-bottom:0.5rem;">${s.desc}</p>
      <div class="mono" style="color:var(--ink-muted);">${s.meta}</div>
    `;
  }

  RAG_STAGES.forEach((s, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rag-step-btn';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    btn.innerHTML = `<span class="rag-step-num">${s.num}</span><span class="rag-step-name">${s.name}</span>`;
    btn.addEventListener('click', () => renderStage(idx));
    tabsWrap.appendChild(btn);
  });

  renderStage(0);

  // Illustrative Grounded / Not Grounded verdict toggle
  const MESSAGES = {
    grounded:
      '<strong style="color:var(--accent-ok);">VERDICT: GROUNDED</strong> — Illustrative example: claims trace directly to retrieved PDF excerpts, surfaced with confidence score.',
    'not-grounded':
      '<strong style="color:var(--accent-signal);">VERDICT: NOT GROUNDED</strong> — Illustrative example: insufficient supporting evidence found in indexed chunks; flagged instead of asserted.',
  };
  if (verdictOut) verdictOut.innerHTML = MESSAGES.grounded;

  document.querySelectorAll('[data-verdict]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.verdict;
      document.querySelectorAll('[data-verdict]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (verdictOut && MESSAGES[key]) verdictOut.innerHTML = MESSAGES[key];
    });
  });
}

/* Chapter 05 — Verified Journey Ledger */
export function initJourneyLedger() {
  const wrap = document.getElementById('journey-ledger');
  if (!wrap) return;

  wrap.innerHTML = JOURNEY.map((item) => {
    const action = item.dossier
      ? `<button type="button" class="btn-ghost" data-journey-dossier="${item.dossier}" style="margin-top:0.55rem;" data-cursor="OPEN">
           <span>Inspect ${item.dossier === 'davinci' ? 'daVinci' : ''} Dossier</span><span aria-hidden="true">→</span>
         </button>`
      : '';
    return `
      <article class="ledger-entry ${item.tone === 'is-signal' ? 'is-signal' : ''}">
        <div class="ledger-top">
          <span class="ledger-date mono">${item.date}</span>
          <span class="status-tag ${item.tone}">${item.status}</span>
        </div>
        <h3 class="ledger-role">${item.role}</h3>
        <div class="ledger-org">${item.org}</div>
        <p class="ledger-body">${item.body}</p>
        <p class="ledger-note">${item.note}</p>
        ${action}
      </article>
    `;
  }).join('');

  wrap.querySelectorAll('[data-journey-dossier]').forEach((btn) => {
    btn.addEventListener('click', () => openDossier(btn.dataset.journeyDossier));
  });
}

/* Chapter 06 — Verified Transmission Channels */
export function initTransmission() {
  const wrap = document.getElementById('transmission-channels');
  if (!wrap) return;

  const { github, githubHandle, email, linkedin, davinciFork } = PROFILE.links;
  const rows = [];

  rows.push(`
    <a class="channel-row" href="${github}" target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
      <div class="channel-meta">
        <span class="channel-label mono">GitHub · Verified</span>
        <span class="channel-val">github.com/${githubHandle}</span>
      </div>
      <span class="mono">↗</span>
    </a>
  `);

  rows.push(`
    <button type="button" class="channel-row" id="copy-gh-handle" data-cursor="COPY">
      <div class="channel-meta">
        <span class="channel-label mono">Copy Handle</span>
        <span class="channel-val">${githubHandle}</span>
      </div>
      <span class="mono">COPY</span>
    </button>
  `);

  rows.push(`
    <a class="channel-row" href="${davinciFork}" target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
      <div class="channel-meta">
        <span class="channel-label mono">Open Source · daVinci Fork</span>
        <span class="channel-val">${githubHandle}/daVinci</span>
      </div>
      <span class="mono">↗</span>
    </a>
  `);

  if (email) {
    rows.push(`
      <a class="channel-row" href="mailto:${email}" data-cursor="MAIL">
        <div class="channel-meta">
          <span class="channel-label mono">Email · Direct</span>
          <span class="channel-val">${email}</span>
        </div>
        <span class="mono">↗</span>
      </a>
    `);
  }

  if (linkedin) {
    rows.push(`
      <a class="channel-row" href="${linkedin}" target="_blank" rel="noopener noreferrer" data-cursor="OPEN">
        <div class="channel-meta">
          <span class="channel-label mono">LinkedIn</span>
          <span class="channel-val">Connect on LinkedIn</span>
        </div>
        <span class="mono">↗</span>
      </a>
    `);
  }

  if (!email || !linkedin) {
    rows.push(`
      <div class="channel-row" style="opacity:0.7;">
        <div class="channel-meta">
          <span class="channel-label mono">Email &amp; LinkedIn</span>
          <span style="font-size:0.9rem; color:var(--ink-secondary);">Pending verification — add in <code class="mono-plain">js/data.js</code></span>
        </div>
        <span class="status-tag">Pending</span>
      </div>
    `);
  }

  wrap.innerHTML = rows.join('');

  document.getElementById('copy-gh-handle')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(githubHandle);
      showToast(`Copied: ${githubHandle}`);
    } catch {
      showToast(`Handle: ${githubHandle}`);
    }
  });
}

/* Desktop Fine-Pointer Context-Sensitive Reticle Cursor + Magnetic Elements */
export function initCursorAndMagnetics() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion) return;

  const dot = document.getElementById('reticle-dot');
  const ring = document.getElementById('reticle-ring');
  const label = document.getElementById('reticle-label');
  const wrap = document.getElementById('reticle-cursor');
  if (!dot || !ring || !label || !wrap) return;

  document.body.classList.add('has-custom-cursor');

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let rx = tx;
  let ry = ty;

  window.addEventListener(
    'pointermove',
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;

      const target = e.target.closest('[data-cursor], a, button, input[type="range"]');
      const customText = e.target.closest('[data-cursor]')?.getAttribute('data-cursor');
      if (customText) {
        label.textContent = customText;
        wrap.classList.add('is-labeled');
        wrap.classList.remove('is-hover');
      } else if (target) {
        label.textContent = '';
        wrap.classList.remove('is-labeled');
        wrap.classList.add('is-hover');
      } else {
        label.textContent = '';
        wrap.classList.remove('is-labeled', 'is-hover');
      }
    },
    { passive: true }
  );

  const follow = () => {
    rx += (tx - rx) * 0.16;
    ry += (ty - ry) * 0.16;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);

  // Subtle magnetic pull on selected controls
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}
