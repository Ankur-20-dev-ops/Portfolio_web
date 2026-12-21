/* ==========================================================================
   DOSSIERS — Full-Screen In-Page Case Study Overlay (#dossier/<id>)
   Supports hash routing, Esc close, backdrop close, & focus restoration.
   ========================================================================== */

import { DOSSIERS } from './data.js';

const DOSSIER_ORDER = Object.keys(DOSSIERS);
let lastFocused = null;

function renderDossierHTML(id) {
  const d = DOSSIERS[id];
  const idx = DOSSIER_ORDER.indexOf(id);
  const prevId = DOSSIER_ORDER[(idx - 1 + DOSSIER_ORDER.length) % DOSSIER_ORDER.length];
  const nextId = DOSSIER_ORDER[(idx + 1) % DOSSIER_ORDER.length];

  const metaRows = d.meta
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join('');

  const sectionsHtml = d.sections
    .map((sec) => {
      let body = '';
      if (sec.paragraphs) {
        body += sec.paragraphs.map((p) => `<p>${p}</p>`).join('');
      }
      if (sec.ascii) {
        body += `<pre class="dossier-ascii" aria-label="Architecture diagram"><code>${sec.ascii}</code></pre>`;
      }
      if (sec.table) {
        const rows = sec.table
          .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
          .join('');
        body += `<table class="dossier-table"><tbody>${rows}</tbody></table>`;
      }
      if (sec.tags) {
        body += `<div class="tag-cloud" style="margin-top:0.65rem; margin-bottom:0.85rem;">${sec.tags
          .map((t) => `<span class="tech-tag">${t}</span>`)
          .join('')}</div>`;
      }
      return `<section class="dossier-section"><h3>${sec.heading}</h3>${body}</section>`;
    })
    .join('');

  const linksHtml =
    d.links && d.links.length > 0
      ? `<section class="dossier-section">
          <h3>References &amp; Verified Links</h3>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem 1.5rem;">
            ${d.links
              .map(
                (l) => `<a class="btn-ghost" href="${l.href}" target="_blank" rel="noopener noreferrer">
                  <span>${l.label}</span><span aria-hidden="true">↗</span>
                </a>`
              )
              .join('')}
          </div>
        </section>`
      : '';

  const noteHtml = d.affiliationNote
    ? `<p class="plate-boundary" style="margin-top:1.25rem; margin-bottom:0;">${d.affiliationNote}</p>`
    : '';

  return `
    <div style="display:flex; flex-wrap:wrap; gap:0.55rem; align-items:center;">
      <span class="status-tag ${d.statusTone}">${d.status}</span>
    </div>
    <h2 class="dossier-title" id="dossier-title">${d.title}</h2>
    <p style="font-family:var(--font-display); font-style:italic; font-size:1.18rem; color:var(--accent-telemetry); margin-bottom:1.15rem;">
      ${d.subtitle}
    </p>
    <p style="color:var(--ink-secondary); font-size:1.03rem; max-width:66ch;">${d.summary}</p>
    ${noteHtml}

    <section class="dossier-section">
      <h3>Record Metadata</h3>
      <table class="dossier-table"><tbody>${metaRows}</tbody></table>
    </section>

    ${sectionsHtml}
    ${linksHtml}

    <div class="dossier-pager">
      <button type="button" class="btn-ghost" data-pager="${prevId}">
        <span aria-hidden="true">←</span><span>${DOSSIERS[prevId].code.split('·')[1].trim()}</span>
      </button>
      <button type="button" class="btn-ghost" data-pager="${nextId}">
        <span>Next: ${DOSSIERS[nextId].code.split('·')[1].trim()}</span><span aria-hidden="true">→</span>
      </button>
    </div>
  `;
}

export function openDossier(id, pushHash = true) {
  if (!DOSSIERS[id]) return;
  const backdrop = document.getElementById('dossier-backdrop');
  const content = document.getElementById('dossier-content');
  const code = document.getElementById('dossier-code');
  const sheet = document.getElementById('dossier-sheet');
  const closeBtn = document.getElementById('dossier-close');
  if (!backdrop || !content || !sheet) return;

  if (!backdrop.classList.contains('is-open')) {
    lastFocused = document.activeElement;
  }

  code.textContent = DOSSIERS[id].code;
  content.innerHTML = renderDossierHTML(id);
  sheet.scrollTop = 0;

  content.querySelectorAll('[data-pager]').forEach((btn) => {
    btn.addEventListener('click', () => openDossier(btn.dataset.pager));
  });

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  if (pushHash && window.location.hash !== `#dossier/${id}`) {
    history.pushState(null, '', `#dossier/${id}`);
  }

  requestAnimationFrame(() => closeBtn?.focus());
}

export function closeDossier(pushHash = true) {
  const backdrop = document.getElementById('dossier-backdrop');
  if (!backdrop || !backdrop.classList.contains('is-open')) return;

  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  if (pushHash && window.location.hash.startsWith('#dossier/')) {
    history.pushState(null, '', window.location.pathname + window.location.search);
  }

  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
    lastFocused = null;
  }
}

export function isDossierOpen() {
  const backdrop = document.getElementById('dossier-backdrop');
  return Boolean(backdrop && backdrop.classList.contains('is-open'));
}

export function initDossiers() {
  const backdrop = document.getElementById('dossier-backdrop');
  const closeBtn = document.getElementById('dossier-close');
  if (!backdrop) return;

  document.querySelectorAll('[data-open-dossier]').forEach((btn) => {
    btn.addEventListener('click', () => openDossier(btn.dataset.openDossier));
  });

  closeBtn?.addEventListener('click', () => closeDossier());
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDossier();
  });

  const handleHash = () => {
    const match = window.location.hash.match(/^#dossier\/([a-z0-9-]+)$/);
    if (match && DOSSIERS[match[1]]) {
      openDossier(match[1], false);
    } else if (isDossierOpen()) {
      closeDossier(false);
    }
  };

  window.addEventListener('hashchange', handleHash);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isDossierOpen()) {
      closeDossier();
    }
  });

  // Open automatically if user loads a direct #dossier/... URL
  if (window.location.hash.startsWith('#dossier/')) {
    handleHash();
  }
}
