/* ==========================================================================
   CANVAS — Entry Observatory Field, Flood Dijkstra Lab, Vector Drift Sim
   Pure Vanilla JS + Canvas2D · DPR-capped · Auto-pauses off-screen
   ========================================================================== */

function readPalette() {
  const s = getComputedStyle(document.documentElement);
  return {
    void: s.getPropertyValue('--bg-void').trim(),
    surface: s.getPropertyValue('--bg-surface').trim(),
    ink: s.getPropertyValue('--ink-primary').trim(),
    inkSec: s.getPropertyValue('--ink-secondary').trim(),
    inkMuted: s.getPropertyValue('--ink-muted').trim(),
    signal: s.getPropertyValue('--accent-signal').trim(),
    telemetry: s.getPropertyValue('--accent-telemetry').trim(),
    ok: s.getPropertyValue('--accent-ok').trim(),
    warn: s.getPropertyValue('--accent-warn').trim(),
    ruleSub: s.getPropertyValue('--rule-subtle').trim(),
    ruleMid: s.getPropertyValue('--rule-mid').trim(),
    ruleStrong: s.getPropertyValue('--rule-strong').trim(),
    water: s.getPropertyValue('--sim-water').trim(),
    waterStrong: s.getPropertyValue('--sim-water-strong').trim(),
    hazard: s.getPropertyValue('--sim-hazard').trim(),
    cloud: s.getPropertyValue('--sim-cloud').trim(),
    land: s.getPropertyValue('--sim-land').trim(),
    road: s.getPropertyValue('--sim-road').trim(),
  };
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fitCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

/* --------------------------------------------------------------------------
   1. CHAPTER 00 — ENTRY OBSERVATORY FIELD
   -------------------------------------------------------------------------- */
export function initEntryCanvas() {
  const canvas = document.getElementById('entry-canvas');
  if (!canvas) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rng = mulberry32(20261221);
  const NODE_COUNT = 46;
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
    x: rng(),
    y: rng(),
    vx: (rng() - 0.5) * 0.00028,
    vy: (rng() - 0.5) * 0.00028,
    r: i % 7 === 0 ? 2.8 : 1.5 + rng() * 1.1,
    accent: i % 9 === 0 ? 'signal' : i % 4 === 0 ? 'telemetry' : 'ink',
  }));

  const pointer = { x: 0.68, y: 0.42, active: false };
  let palette = readPalette();
  let angle = 0;
  let visible = true;
  let rafId = null;

  const section = document.getElementById('entry');
  const onPointerMove = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / Math.max(1, r.width);
    pointer.y = (e.clientY - r.top) / Math.max(1, r.height);
    pointer.active = true;
  };
  if (section) {
    section.addEventListener('pointermove', onPointerMove, { passive: true });
  }

  function draw() {
    const { ctx, w, h } = fitCanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    // Offset observatory orbital focal center
    const cx = w * (0.72 + (pointer.x - 0.5) * 0.04);
    const cy = h * (0.44 + (pointer.y - 0.5) * 0.04);
    const baseR = Math.min(w, h) * 0.34;

    // Subtle concentric orbital arcs
    ctx.save();
    ctx.translate(cx, cy);
    [0.52, 0.88, 1.28].forEach((mult, idx) => {
      ctx.beginPath();
      const rad = baseR * mult;
      ctx.strokeStyle = idx === 1 ? palette.ruleMid : palette.ruleSub;
      ctx.lineWidth = idx === 1 ? 1.1 : 0.8;
      if (idx === 1) ctx.setLineDash([4, 9]);
      else ctx.setLineDash([]);
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.stroke();

      // Orbital tick marker
      const a = angle * (idx === 1 ? -0.6 : 0.42) + idx * 2.1;
      ctx.beginPath();
      ctx.setLineDash([]);
      ctx.fillStyle = idx === 0 ? palette.signal : palette.telemetry;
      ctx.arc(Math.cos(a) * rad, Math.sin(a) * rad, idx === 0 ? 3.2 : 2.3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Crosshair lines through focal point
    ctx.beginPath();
    ctx.strokeStyle = palette.ruleSub;
    ctx.lineWidth = 0.8;
    ctx.moveTo(-baseR * 1.45, 0);
    ctx.lineTo(baseR * 1.45, 0);
    ctx.moveTo(0, -baseR * 1.45);
    ctx.lineTo(0, baseR * 1.45);
    ctx.stroke();
    ctx.restore();

    // Update & draw constellation
    const linkDist = Math.min(w, h) * 0.21;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduceMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -0.05 || n.x > 1.05) n.vx *= -1;
        if (n.y < -0.05 || n.y > 1.05) n.vy *= -1;
      }
    }

    ctx.lineWidth = 0.7;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const ax = a.x * w;
      const ay = a.y * h;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const bx = b.x * w;
        const by = b.y * h;
        const d = Math.hypot(ax - bx, ay - by);
        if (d < linkDist) {
          ctx.strokeStyle = palette.ruleSub;
          ctx.globalAlpha = (1 - d / linkDist) * 0.85;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }

      // Soft pointer link
      if (pointer.active) {
        const px = pointer.x * w;
        const py = pointer.y * h;
        const pd = Math.hypot(ax - px, ay - py);
        if (pd < linkDist * 0.9) {
          ctx.strokeStyle = palette.telemetry;
          ctx.globalAlpha = (1 - pd / (linkDist * 0.9)) * 0.45;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(px, py);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    for (const n of nodes) {
      const nx = n.x * w;
      const ny = n.y * h;
      ctx.beginPath();
      ctx.fillStyle =
        n.accent === 'signal'
          ? palette.signal
          : n.accent === 'telemetry'
          ? palette.telemetry
          : palette.inkMuted;
      ctx.globalAlpha = n.accent === 'ink' ? 0.55 : 0.9;
      ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (!reduceMotion && visible) {
      angle += 0.004;
      rafId = requestAnimationFrame(draw);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !reduceMotion && !rafId) {
        rafId = requestAnimationFrame(draw);
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    { threshold: 0.01 }
  );
  if (section) io.observe(section);

  window.addEventListener('atlas:themechange', () => {
    palette = readPalette();
    if (reduceMotion || !visible) draw();
  });
  window.addEventListener('resize', () => {
    if (reduceMotion) draw();
  }, { passive: true });

  draw();
}

/* --------------------------------------------------------------------------
   2. CHAPTER 02 — FLOOD INTELLIGENCE LIVE DIJKSTRA & LAYER SIMULATOR
   -------------------------------------------------------------------------- */
export function initFloodSimulator() {
  const canvas = document.getElementById('flood-canvas');
  if (!canvas) return;

  const COLS = 12;
  const ROWS = 8;
  // River valley hazard field (0 = dry, 0.5 = shallow/fringe, 1 = deep flood)
  // Temporal status: 0 = dry, 1 = persistent, 2 = new expansion, 3 = receding
  const HAZARD = [
    [0.0, 0.0, 0.0, 0.2, 0.3, 0.1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.2, 0.6, 0.7, 0.2, 0.0, 0.0, 0.0, 0.1, 0.0, 0.0],
    [0.0, 0.0, 0.4, 1.0, 1.0, 0.6, 0.1, 0.0, 0.0, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.3, 0.9, 1.0, 1.0, 0.6, 0.2, 0.0, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.1, 0.6, 1.0, 1.0, 0.9, 0.4, 0.1, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.0, 0.2, 0.7, 1.0, 0.8, 0.5, 0.2, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.0, 0.0, 0.3, 0.8, 0.6, 0.3, 0.0, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.0, 0.0, 0.1, 0.4, 0.2, 0.0, 0.0, 0.0, 0.0, 0.0],
  ];

  const TEMPORAL = [
    [0, 0, 0, 3, 2, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 2, 1, 2, 0, 0, 0, 0, 0, 0],
    [0, 0, 2, 1, 1, 2, 0, 0, 0, 0, 0, 0],
    [0, 0, 2, 1, 1, 1, 2, 3, 0, 0, 0, 0],
    [0, 0, 0, 2, 1, 1, 1, 2, 0, 0, 0, 0],
    [0, 0, 0, 3, 2, 1, 2, 2, 3, 0, 0, 0],
    [0, 0, 0, 0, 2, 1, 2, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 2, 3, 0, 0, 0, 0, 0],
  ];

  // Illustrative buildings & agriculture assets
  const ASSETS = [
    { c: 1, r: 4, kind: 'bldg' }, { c: 2, r: 3, kind: 'bldg' },
    { c: 4, r: 4, kind: 'bldg' }, { c: 5, r: 3, kind: 'bldg' },
    { c: 6, r: 5, kind: 'agri' }, { c: 7, r: 4, kind: 'agri' },
    { c: 5, r: 6, kind: 'agri' }, { c: 9, r: 2, kind: 'bldg' },
    { c: 8, r: 5, kind: 'bldg' }, { c: 3, r: 2, kind: 'agri' },
  ];

  // Cloud bank covering center-north (shows optical occlusion)
  const CLOUD_CELLS = new Set(['2,1', '3,1', '4,1', '5,1', '3,2', '4,2', '5,2', '6,2', '4,3', '5,3']);

  const START = [1, 4]; // [col, row]
  const GOAL = [10, 3];

  const layers = { sar: true, optical: false, temporal: true, exposure: true, route: true };
  let lambda = 3.0;
  let palette = readPalette();
  let hoverCell = null;
  let isPlaying = false;
  let playDir = 1;
  let playRaf = null;
  let pulsePhase = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastPath = [];

  // Genuine Dijkstra shortest-path solver over 4-connected grid
  function solveRoute(lam) {
    const key = (c, r) => `${c},${r}`;
    const dist = new Map();
    const prev = new Map();
    const visited = new Set();
    const queue = [{ c: START[0], r: START[1], d: 0 }];
    dist.set(key(START[0], START[1]), 0);

    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (queue.length > 0) {
      queue.sort((a, b) => a.d - b.d);
      const cur = queue.shift();
      const ck = key(cur.c, cur.r);
      if (visited.has(ck)) continue;
      visited.add(ck);
      if (cur.c === GOAL[0] && cur.r === GOAL[1]) break;

      for (const [dc, dr] of dirs) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
        const nk = key(nc, nr);
        if (visited.has(nk)) continue;
        const edgeCost = 1.0 + lam * HAZARD[nr][nc];
        const nd = cur.d + edgeCost;
        if (nd < (dist.get(nk) ?? Infinity)) {
          dist.set(nk, nd);
          prev.set(nk, ck);
          queue.push({ c: nc, r: nr, d: nd });
        }
      }
    }

    const path = [];
    let cur = key(GOAL[0], GOAL[1]);
    while (cur) {
      const [c, r] = cur.split(',').map(Number);
      path.unshift([c, r]);
      cur = prev.get(cur);
    }

    const steps = Math.max(0, path.length - 1);
    const exposed = path.filter(([c, r]) => HAZARD[r][c] >= 0.4).length;
    const overlapPct = path.length > 0 ? Math.round((exposed / path.length) * 100) : 0;
    return { path, steps, overlapPct };
  }

  function render() {
    const { ctx, w, h } = fitCanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    const pad = 16;
    const gw = w - pad * 2;
    const gh = h - pad * 2;
    const cw = gw / COLS;
    const ch = gh / ROWS;

    // 1. Base land cells
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = pad + c * cw;
        const y = pad + r * ch;
        ctx.fillStyle = palette.land;
        ctx.fillRect(x + 1, y + 1, cw - 2, ch - 2);

        const haz = HAZARD[r][c];
        // SAR water backscatter layer
        if (layers.sar && haz > 0.05) {
          ctx.fillStyle = haz >= 0.8 ? palette.waterStrong : palette.water;
          ctx.globalAlpha = 0.25 + haz * 0.72;
          ctx.fillRect(x + 1, y + 1, cw - 2, ch - 2);
          ctx.globalAlpha = 1;
        }

        // Temporal change overlay (hatching/dot markers)
        if (layers.temporal) {
          const t = TEMPORAL[r][c];
          if (t === 2) {
            // New expansion — orange corner border
            ctx.strokeStyle = palette.signal;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(x + 3, y + 3, cw - 6, ch - 6);
          } else if (t === 3) {
            // Receding — dashed cyan inner border
            ctx.save();
            ctx.setLineDash([3, 3]);
            ctx.strokeStyle = palette.ok;
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 4, y + 4, cw - 8, ch - 8);
            ctx.restore();
          }
        }

        // Optical cloud occlusion mask
        if (layers.optical && CLOUD_CELLS.has(`${c},${r}`)) {
          ctx.fillStyle = palette.cloud;
          ctx.fillRect(x + 1, y + 1, cw - 2, ch - 2);
          ctx.strokeStyle = palette.ruleStrong;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x + 3, y + ch - 3);
          ctx.lineTo(x + cw - 3, y + 3);
          ctx.stroke();
        }
      }
    }

    // Subtle road grid network
    ctx.strokeStyle = palette.road;
    ctx.lineWidth = 1;
    for (let r = 0; r < ROWS; r++) {
      const y = pad + r * ch + ch / 2;
      ctx.beginPath();
      ctx.moveTo(pad + cw / 2, y);
      ctx.lineTo(pad + gw - cw / 2, y);
      ctx.stroke();
    }
    for (let c = 0; c < COLS; c++) {
      const x = pad + c * cw + cw / 2;
      ctx.beginPath();
      ctx.moveTo(x, pad + ch / 2);
      ctx.lineTo(x, pad + gh - ch / 2);
      ctx.stroke();
    }

    // 2. Exposure assets
    if (layers.exposure) {
      for (const a of ASSETS) {
        const cx = pad + a.c * cw + cw / 2;
        const cy = pad + a.r * ch + ch / 2;
        const exposed = HAZARD[a.r][a.c] >= 0.4;
        ctx.fillStyle = exposed ? palette.signal : palette.inkMuted;
        if (a.kind === 'bldg') {
          ctx.fillRect(cx - 4.5, cy - 4.5, 9, 9);
        } else {
          ctx.beginPath();
          ctx.moveTo(cx, cy - 5.5);
          ctx.lineTo(cx + 5.5, cy + 4.5);
          ctx.lineTo(cx - 5.5, cy + 4.5);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    // 3. Dijkstra Candidate Route
    const { path, steps, overlapPct } = solveRoute(lambda);
    lastPath = path;
    const distEl = document.getElementById('flood-dist-val');
    const hazEl = document.getElementById('flood-haz-val');
    if (distEl) distEl.textContent = `${steps} steps`;
    if (hazEl) hazEl.textContent = `${overlapPct}%`;

    // Hover cell highlight ring
    if (hoverCell) {
      const hx = pad + hoverCell.c * cw;
      const hy = pad + hoverCell.r * ch;
      ctx.strokeStyle = palette.ink;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(hx + 1.5, hy + 1.5, cw - 3, ch - 3);
    }

    if (layers.route && path.length > 1) {
      ctx.save();
      ctx.strokeStyle = palette.signal;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      path.forEach(([c, r], idx) => {
        const px = pad + c * cw + cw / 2;
        const py = pad + r * ch + ch / 2;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Animated tracer pulse along route when playing or subtle idle flow
      if (!reduceMotion && path.length > 1) {
        const segFloat = (pulsePhase % 1) * (path.length - 1);
        const i0 = Math.floor(segFloat);
        const i1 = Math.min(path.length - 1, i0 + 1);
        const f = segFloat - i0;
        const px0 = pad + path[i0][0] * cw + cw / 2;
        const py0 = pad + path[i0][1] * ch + ch / 2;
        const px1 = pad + path[i1][0] * cw + cw / 2;
        const py1 = pad + path[i1][1] * ch + ch / 2;
        const tx = px0 + (px1 - px0) * f;
        const ty = py0 + (py1 - py0) * f;
        ctx.beginPath();
        ctx.fillStyle = palette.ink;
        ctx.arc(tx, ty, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Origin A & Destination B markers
    const drawPin = ([c, r], label, fill) => {
      const px = pad + c * cw + cw / 2;
      const py = pad + r * ch + ch / 2;
      ctx.beginPath();
      ctx.fillStyle = palette.void;
      ctx.strokeStyle = fill;
      ctx.lineWidth = 2;
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.ink;
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, px, py + 0.5);
    };
    drawPin(START, 'A', palette.telemetry);
    drawPin(GOAL, 'B', palette.signal);

    // Compact legend strip inside bottom-left corner
    if (layers.optical) {
      ctx.fillStyle = palette.ink;
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CLOUD MASK ACTIVE (OPTICAL OCCLUDED · SAR VISIBLE)', pad + 4, h - 5);
    } else if (layers.temporal) {
      ctx.fillStyle = palette.inkMuted;
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('□ NEW FLOOD   ┄ RECEDING   ■ ASSET   ▲ AGRI', pad + 4, h - 5);
    }
  }

  document.querySelectorAll('[data-flood-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.floodLayer;
      layers[key] = !layers[key];
      btn.setAttribute('aria-pressed', String(layers[key]));
      render();
    });
  });

  const slider = document.getElementById('flood-lambda');
  const valEl = document.getElementById('flood-lambda-val');
  const playBtn = document.getElementById('flood-play-btn');
  const hoverInfo = document.getElementById('flood-hover-info');

  const TEMP_LABELS = ['Dry', 'Persistent', 'New Flood', 'Receding'];
  function updateHoverText(cell) {
    if (!hoverInfo) return;
    if (!cell) {
      hoverInfo.textContent = 'Hover any grid cell to inspect hazard & temporal state';
      return;
    }
    const haz = HAZARD[cell.r][cell.c];
    const tmp = TEMP_LABELS[TEMPORAL[cell.r][cell.c]];
    const cloud = CLOUD_CELLS.has(`${cell.c},${cell.r}`) ? ' · Cloud' : '';
    const asset = ASSETS.find((a) => a.c === cell.c && a.r === cell.r);
    const assetTxt = asset ? ` · ${asset.kind === 'bldg' ? 'Building' : 'Agri'}` : '';
    hoverInfo.textContent = `CELL [${cell.c},${cell.r}] · H=${haz.toFixed(1)} · ${tmp}${cloud}${assetTxt}`;
  }

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    const pad = 16;
    const c = Math.floor(((e.clientX - r.left - pad) / Math.max(1, r.width - pad * 2)) * COLS);
    const row = Math.floor(((e.clientY - r.top - pad) / Math.max(1, r.height - pad * 2)) * ROWS);
    if (c >= 0 && c < COLS && row >= 0 && row < ROWS) {
      if (!hoverCell || hoverCell.c !== c || hoverCell.r !== row) {
        hoverCell = { c, r: row };
        updateHoverText(hoverCell);
        render();
      }
    }
  });
  canvas.addEventListener('pointerleave', () => {
    hoverCell = null;
    updateHoverText(null);
    render();
  });

  function stopPlay() {
    isPlaying = false;
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.textContent = '▶ Play λ Sweep';
    }
    if (playRaf) {
      cancelAnimationFrame(playRaf);
      playRaf = null;
    }
  }

  function tickPlay() {
    if (!isPlaying) return;
    lambda += 0.055 * playDir;
    if (lambda >= 6.5) { lambda = 6.5; playDir = -1; }
    if (lambda <= 0.0) { lambda = 0.0; playDir = 1; }
    if (slider) slider.value = lambda.toFixed(1);
    if (valEl) valEl.textContent = lambda.toFixed(1);
    pulsePhase += 0.012;
    render();
    playRaf = requestAnimationFrame(tickPlay);
  }

  playBtn?.addEventListener('click', () => {
    if (isPlaying) {
      stopPlay();
    } else {
      isPlaying = true;
      playBtn.setAttribute('aria-pressed', 'true');
      playBtn.textContent = '❚❚ Pause';
      tickPlay();
    }
  });

  if (slider) {
    slider.addEventListener('input', () => {
      if (isPlaying) stopPlay();
      lambda = parseFloat(slider.value);
      if (valEl) valEl.textContent = lambda.toFixed(1);
      render();
    });
  }

  // Gentle route tracer pulse while visible
  if (!reduceMotion) {
    let floodVisible = false;
    const io = new IntersectionObserver((entries) => {
      floodVisible = entries[0]?.isIntersecting ?? false;
    }, { threshold: 0.15 });
    io.observe(canvas);
    setInterval(() => {
      if (floodVisible && !isPlaying && layers.route && lastPath.length > 1) {
        pulsePhase += 0.018;
        render();
      }
    }, 50);
  }

  window.addEventListener('atlas:themechange', () => {
    palette = readPalette();
    render();
  });
  window.addEventListener('resize', render, { passive: true });

  render();
}

/* --------------------------------------------------------------------------
   3. CHAPTER 02 — VECTOR DB METADATA-DRIFT SIMULATOR (LOCKED 20.0%)
   -------------------------------------------------------------------------- */
export function initDriftSimulator() {
  const canvas = document.getElementById('drift-canvas');
  if (!canvas) return;

  const rng = mulberry32(990421);
  const TOTAL = 180;
  const MATCH_COUNT = 36; // Exactly 20.0%
  const QUERY = { x: 0.22, y: 0.72 };
  const CLUSTER = { x: 0.78, y: 0.26 };
  const GRID = 6; // 6x6 = 36 spatial cells

  // Vectors are FIXED for the entire simulation
  const points = Array.from({ length: TOTAL }, () => {
    const x = 0.05 + rng() * 0.90;
    const y = 0.06 + rng() * 0.88;
    const uniformScore = rng();
    const clusterDist = Math.hypot(x - CLUSTER.x, y - CLUSTER.y);
    const queryDist = Math.hypot(x - QUERY.x, y - QUERY.y);
    return { x, y, uniformScore, clusterDist, queryDist };
  });

  // Pre-normalize uniformScore & clusterDist to [0,1] for smooth drift interpolation
  const maxCD = Math.max(...points.map((p) => p.clusterDist));
  points.forEach((p) => {
    p.normCD = p.clusterDist / maxCD;
  });

  let drift = 0; // 0..1
  let palette = readPalette();

  function render() {
    const { ctx, w, h } = fitCanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    const pad = 16;
    const gw = w - pad * 2;
    const gh = h - pad * 2;

    // Determine exact 36 matching records (global selectivity ALWAYS 20.0%)
    const ranked = points
      .map((p, idx) => ({
        idx,
        score: (1 - drift) * p.uniformScore + drift * p.normCD,
      }))
      .sort((a, b) => a.score - b.score);

    const matchSet = new Set(ranked.slice(0, MATCH_COUNT).map((r) => r.idx));

    // Find distance in pixel space to the 5th nearest matching point (simulated k=5 probe)
    const qx = pad + QUERY.x * gw;
    const qy = pad + QUERY.y * gh;
    const matchingPts = points
      .filter((_, idx) => matchSet.has(idx))
      .map((p) => {
        const px = pad + p.x * gw;
        const py = pad + p.y * gh;
        return { ...p, px, py, distPx: Math.hypot(px - qx, py - qy) };
      })
      .sort((a, b) => a.distPx - b.distPx);
    const effR = matchingPts[4]?.distPx ?? Math.min(gw, gh) * 0.25;

    // Highlight grid cells intersected by the probe circle
    let probedCells = 0;
    const cw = gw / GRID;
    const ch = gh / GRID;
    for (let r = 0; r < GRID; r++) {
      for (let c = 0; c < GRID; c++) {
        const cx0 = pad + c * cw;
        const cy0 = pad + r * ch;
        const nearX = Math.max(cx0, Math.min(qx, cx0 + cw));
        const nearY = Math.max(cy0, Math.min(qy, cy0 + ch));
        const distPx = Math.hypot(nearX - qx, nearY - qy);
        if (distPx <= effR) {
          probedCells++;
          ctx.fillStyle = palette.signal;
          ctx.globalAlpha = 0.085;
          ctx.fillRect(cx0, cy0, cw, ch);
          ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = palette.ruleSub;
        ctx.lineWidth = 0.7;
        ctx.strokeRect(cx0, cy0, cw, ch);
      }
    }

    // Update readouts
    const cellsEl = document.getElementById('drift-cells-val');
    if (cellsEl) cellsEl.textContent = `${probedCells} / 36`;

    // Probe expansion ring
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = palette.signal;
    ctx.lineWidth = 1.25;
    ctx.arc(qx, qy, effR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Draw lines from Q to k=5 nearest matching points
    ctx.strokeStyle = palette.telemetry;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.55;
    matchingPts.slice(0, 5).forEach((p) => {
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.lineTo(p.px, p.py);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Draw all 180 fixed vector points
    points.forEach((p, idx) => {
      const px = pad + p.x * gw;
      const py = pad + p.y * gh;
      const isMatch = matchSet.has(idx);
      ctx.beginPath();
      ctx.arc(px, py, isMatch ? 3.8 : 2.1, 0, Math.PI * 2);
      if (isMatch) {
        ctx.fillStyle = palette.telemetry;
        ctx.fill();
      } else {
        ctx.fillStyle = palette.inkMuted;
        ctx.globalAlpha = 0.34;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    });

    // Query vector marker
    ctx.beginPath();
    ctx.fillStyle = palette.void;
    ctx.strokeStyle = palette.signal;
    ctx.lineWidth = 2.4;
    ctx.arc(qx, qy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.ink;
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Q', qx, qy + 0.5);

    // Compact annotation
    ctx.fillStyle = palette.inkMuted;
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('● FILTER MATCH (36/180 = 20.0%)   ● NON-MATCH (144)', pad + 4, h - 5);
  }

  const slider = document.getElementById('drift-slider');
  const valEl = document.getElementById('drift-val');
  const playBtn = document.getElementById('drift-play-btn');
  let isPlaying = false;
  let dir = 1;
  let rafId = null;

  function stopDriftPlay() {
    isPlaying = false;
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.textContent = '▶ Play Drift Loop';
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tickDrift() {
    if (!isPlaying) return;
    let pct = drift * 100 + 0.55 * dir;
    if (pct >= 100) { pct = 100; dir = -1; }
    if (pct <= 0) { pct = 0; dir = 1; }
    drift = pct / 100;
    const rounded = Math.round(pct);
    if (slider) slider.value = String(rounded);
    if (valEl) valEl.textContent = `${rounded}%`;
    render();
    rafId = requestAnimationFrame(tickDrift);
  }

  playBtn?.addEventListener('click', () => {
    if (isPlaying) stopDriftPlay();
    else {
      isPlaying = true;
      playBtn.setAttribute('aria-pressed', 'true');
      playBtn.textContent = '❚❚ Pause';
      tickDrift();
    }
  });

  if (slider) {
    slider.addEventListener('input', () => {
      if (isPlaying) stopDriftPlay();
      const pct = Number(slider.value);
      drift = pct / 100;
      if (valEl) valEl.textContent = `${pct}%`;
      render();
    });
  }

  window.addEventListener('atlas:themechange', () => {
    palette = readPalette();
    render();
  });
  window.addEventListener('resize', render, { passive: true });

  render();
}
