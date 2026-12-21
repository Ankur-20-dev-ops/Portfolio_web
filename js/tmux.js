/* ==========================================================================
   TMUX CONTROLLER — Status Bar Windows, Pane Headers & ^B Prefix Shortcuts
   Keyboard:
     Ctrl+b then 0-6   -> switch window (chapter)
     Ctrl+b then t     -> toggle CRT Dark / Print Light theme
     Ctrl+b then c / : -> open command index (Ctrl+K)
     Ctrl+b then x     -> close active dossier
   ========================================================================== */

import { CHAPTERS, PROFILE } from './data.js';
import { getTheme, setTheme } from './theme.js';
import { isDossierOpen, closeDossier } from './dossiers.js';

const SHORT_NAMES = {
  entry: 'entry',
  person: 'person',
  research: 'research',
  builds: 'builds',
  atlas: 'atlas',
  journey: 'journey',
  transmission: 'tx',
};

/* Prepend authentic tmux pane title bars inside .instrument-panel elements */
function mountPaneBars() {
  const labels = [
    ['0:profile', 'ro'],
    ['1:flood-lab', 'dijkstra'],
    ['2:drift-sim', 'locked 20%'],
    ['3:rag-pipe', '6 stages'],
    ['4:atlas-net', 'interactive'],
    ['5:inspector', 'sync'],
    ['6:vit-edu', '9.15'],
  ];

  document.querySelectorAll('.instrument-panel').forEach((panel, i) => {
    if (panel.querySelector('.tmux-pane-bar')) return;
    const [name, mode] = labels[i] || [`pane-${i}`, 'active'];
    const bar = document.createElement('div');
    bar.className = 'tmux-pane-bar';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = `<span class="pane-name">[${name}]</span><span class="pane-mode">${mode}</span>`;
    panel.prepend(bar);
  });
}

/* Sync clickable bottom tmux status bar with scroll spy & IST clock */
function initStatusBar() {
  const winWrap = document.getElementById('tmux-windows');
  const clockEl = document.getElementById('tmux-clock');
  const pctEl = document.getElementById('tmux-pct');
  const prefixEl = document.getElementById('tmux-prefix');
  if (!winWrap) return;

  const btns = new Map();
  CHAPTERS.forEach((ch, idx) => {
    const a = document.createElement('a');
    a.href = `#${ch.id}`;
    a.className = 'tmux-win' + (idx === 0 ? ' is-active' : '');
    a.setAttribute('aria-label', `Window ${idx}: ${ch.label}`);
    a.innerHTML = `<span>${idx}:${SHORT_NAMES[ch.id] || ch.label.toLowerCase()}</span><span class="tmux-flag">${idx === 0 ? '*' : ''}</span>`;
    winWrap.appendChild(a);
    btns.set(ch.id, a);
  });

  // Scroll spy + progress percentage
  const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
  const update = () => {
    const vh = window.innerHeight || 1;
    const sy = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    if (pctEl) pctEl.textContent = `${Math.round((Math.min(max, Math.max(0, sy)) / max) * 100)}%`;

    let activeId = sections[0]?.id;
    const probe = sy + vh * 0.42;
    for (const s of sections) {
      if (s.offsetTop <= probe) activeId = s.id;
    }

    btns.forEach((el, id) => {
      const active = id === activeId;
      el.classList.toggle('is-active', active);
      const flag = el.querySelector('.tmux-flag');
      if (flag) flag.textContent = active ? '*' : '';
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();

  // Live IST clock in tmux status right
  if (clockEl) {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = `${fmt.format(new Date())} IST`;
    };
    tick();
    setInterval(tick, 15000);
  }

  // Real Ctrl+b prefix keybindings
  let armed = false;
  let disarmTimer = null;

  const disarm = () => {
    armed = false;
    prefixEl?.classList.remove('is-armed');
    clearTimeout(disarmTimer);
  };

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')) return;

    if (e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      armed = true;
      prefixEl?.classList.add('is-armed');
      clearTimeout(disarmTimer);
      disarmTimer = setTimeout(disarm, 2500);
      return;
    }

    if (!armed) return;
    const k = e.key.toLowerCase();
    if (/^[0-6]$/.test(k)) {
      e.preventDefault();
      const ch = CHAPTERS[Number(k)];
      if (ch) {
        if (isDossierOpen()) closeDossier();
        document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
      }
      disarm();
    } else if (k === 't') {
      e.preventDefault();
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      disarm();
    } else if (k === 'c' || k === ':') {
      e.preventDefault();
      document.getElementById('palette-open')?.click();
      disarm();
    } else if (k === 'x') {
      if (isDossierOpen()) {
        e.preventDefault();
        closeDossier();
      }
      disarm();
    } else if (e.key !== 'Control') {
      disarm();
    }
  });

  // Populate CGPA pill on right side straight from PROFILE (stays synced with data.js!)
  const cgpaEl = document.getElementById('tmux-cgpa');
  if (cgpaEl) cgpaEl.textContent = `CGPA ${PROFILE.cgpa.split('/')[0].trim()}`;
}

export function initTmux() {
  mountPaneBars();
  initStatusBar();
}
