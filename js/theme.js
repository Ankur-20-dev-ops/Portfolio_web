/* ==========================================================================
   THEME — Adaptive Dark (Obsidian Observatory) / Light (Archival Atlas)
   Supports system preference, manual persistence, & View Transition wipe.
   ========================================================================== */

const STORAGE_KEY = 'ak-atlas-theme';

function updateThemeUI(theme) {
  const label = document.getElementById('theme-label');
  const btn = document.getElementById('theme-toggle');
  if (label) {
    label.textContent = theme === 'dark' ? 'DARK · OBS' : 'LIGHT · ATL';
  }
  if (btn) {
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light Archival Atlas theme' : 'Switch to dark Obsidian Observatory theme'
    );
  }
}

export function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function setTheme(next, originEvent = null) {
  const apply = () => {
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage restrictions */
    }
    updateThemeUI(next);
    window.dispatchEvent(new CustomEvent('atlas:themechange', { detail: { theme: next } }));
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && document.startViewTransition && originEvent) {
    const x = originEvent.clientX ?? window.innerWidth - 60;
    const y = originEvent.clientY ?? 36;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 540,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    }).catch(() => {});
  } else {
    apply();
  }
}

export function initTheme() {
  const initial = getTheme();
  updateThemeUI(initial);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark', e);
    });
  }

  // Follow system theme changes only when user has not manually chosen one
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener('change', (e) => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          setTheme(e.matches ? 'light' : 'dark');
        }
      } catch {
        setTheme(e.matches ? 'light' : 'dark');
      }
    });
  }
}
