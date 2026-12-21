/* ==========================================================================
   NAVIGATION — Floating Chapter Rail, Scroll Progress, & ⌘K Command Palette
   ========================================================================== */

import { CHAPTERS, DOSSIERS, PROFILE } from './data.js';
import { getTheme, setTheme } from './theme.js';
import { openDossier, isDossierOpen, closeDossier } from './dossiers.js';

export function initNavigation() {
  const rail = document.getElementById('chapter-rail');
  const progressFill = document.getElementById('scroll-progress-fill');
  const chromeLabel = document.getElementById('chrome-chapter-label');
  const kbdHint = document.getElementById('palette-kbd');

  // Show macOS shortcut label on Apple platforms
  if (kbdHint && /Mac|iPhone|iPad/i.test(navigator.platform || '')) {
    kbdHint.textContent = '⌘K';
  }

  // Build floating chapter rail
  const railLinks = new Map();
  if (rail) {
    CHAPTERS.forEach((ch) => {
      const a = document.createElement('a');
      a.href = `#${ch.id}`;
      a.className = 'rail-item';
      a.setAttribute('aria-label', `Chapter ${ch.code}: ${ch.label}`);
      a.innerHTML = `<span class="rail-label">${ch.code} · ${ch.label}</span><span class="rail-tick" aria-hidden="true"></span>`;
      rail.appendChild(a);
      railLinks.set(ch.id, a);
    });
  }

  // Scroll progress hairline + active chapter spy
  const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);

  function updateScrollProgress() {
    if (!progressFill) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        const ch = CHAPTERS.find((c) => c.id === id);
        if (!ch) return;
        railLinks.forEach((a, key) => a.classList.toggle('is-active', key === id));
        if (chromeLabel) chromeLabel.textContent = `${PROFILE.monogram} // CH.${ch.code}`;
      });
    },
    { rootMargin: '-40% 0px -48% 0px', threshold: 0 }
  );

  sections.forEach((s) => spy.observe(s));
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ----------------------------------------------------------------------
     COMMAND PALETTE (Ctrl+K / Cmd+K / '/')
     ---------------------------------------------------------------------- */
  const backdrop = document.getElementById('palette-backdrop');
  const input = document.getElementById('palette-input');
  const listEl = document.getElementById('palette-list');
  const openBtn = document.getElementById('palette-open');
  const mobileBtn = document.getElementById('mobile-index-open');
  const closeBtn = document.getElementById('palette-close');

  if (!backdrop || !input || !listEl) return;

  const COMMANDS = [
    ...CHAPTERS.map((c) => ({
      group: 'Chapters',
      code: `CH.${c.code}`,
      label: c.label,
      action: () => {
        if (isDossierOpen()) closeDossier();
        document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' });
      },
    })),
    ...Object.entries(DOSSIERS).map(([id, d]) => ({
      group: 'Research & Build Dossiers',
      code: d.code.split('·')[1].trim(),
      label: d.title.split('—')[0].split('for')[0].trim(),
      action: () => openDossier(id),
    })),
    {
      group: 'System',
      code: 'THEME',
      label: 'Toggle Dark / Light Appearance',
      action: () => setTheme(getTheme() === 'dark' ? 'light' : 'dark'),
    },
    {
      group: 'System',
      code: 'GH',
      label: `Open GitHub (${PROFILE.links.githubHandle})`,
      action: () => window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer'),
    },
  ];

  let filtered = [...COMMANDS];
  let selectedIdx = 0;

  function renderList(query = '') {
    const q = query.trim().toLowerCase();
    filtered = q
      ? COMMANDS.filter(
          (c) =>
            c.label.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q) ||
            c.group.toLowerCase().includes(q)
        )
      : [...COMMANDS];

    selectedIdx = 0;
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="mono" style="padding:1.25rem; color:var(--ink-muted); text-align:center;">No matching chapters or dossiers</div>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    filtered.forEach((cmd, idx) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        html += `<div class="palette-group mono">${cmd.group}</div>`;
      }
      html += `<button type="button" class="palette-item ${idx === 0 ? 'is-selected' : ''}" role="option" data-cmd-idx="${idx}">
        <span class="palette-item-left">
          <span class="palette-item-code">${cmd.code}</span>
          <span>${cmd.label}</span>
        </span>
        <span class="mono" style="color:var(--ink-muted);">↵</span>
      </button>`;
    });

    listEl.innerHTML = html;
    listEl.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => runCommand(Number(btn.dataset.cmdIdx)));
      btn.addEventListener('mouseenter', () => setSelection(Number(btn.dataset.cmdIdx)));
    });
  }

  function setSelection(idx) {
    selectedIdx = idx;
    listEl.querySelectorAll('.palette-item').forEach((btn, i) => {
      btn.classList.toggle('is-selected', i === idx);
      if (i === idx) btn.scrollIntoView({ block: 'nearest' });
    });
  }

  function runCommand(idx) {
    const cmd = filtered[idx];
    if (!cmd) return;
    closePalette();
    cmd.action();
  }

  function openPalette() {
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    input.value = '';
    renderList('');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => input.focus());
  }

  function closePalette() {
    if (!backdrop.classList.contains('is-open')) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!isDossierOpen()) document.body.classList.remove('modal-open');
  }

  openBtn?.addEventListener('click', openPalette);
  mobileBtn?.addEventListener('click', openPalette);
  closeBtn?.addEventListener('click', closePalette);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  input.addEventListener('input', () => renderList(input.value));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) setSelection((selectedIdx + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) setSelection((selectedIdx - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(selectedIdx);
    }
  });

  window.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.classList.contains('is-open') ? closePalette() : openPalette();
    } else if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closePalette();
    } else if (
      e.key === '/' &&
      !backdrop.classList.contains('is-open') &&
      !isDossierOpen() &&
      !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')
    ) {
      e.preventDefault();
      openPalette();
    }
  });
}
