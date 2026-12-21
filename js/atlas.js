/* ==========================================================================
   ATLAS — Interactive Domain ↔ Project Knowledge Graph
   SVG + synced keyboard-accessible chip bar + rich Inspector panel
   ========================================================================== */

import { ATLAS_NODES, ATLAS_EDGES } from './data.js';
import { openDossier } from './dossiers.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
  return node;
}

export function initAtlas() {
  const svg = document.getElementById('atlas-svg');
  const chipsWrap = document.getElementById('atlas-chips');
  const inspector = document.getElementById('atlas-inspector');
  if (!svg || !chipsWrap || !inspector) return;

  const nodeById = new Map(ATLAS_NODES.map((n) => [n.id, n]));
  let activeId = 'p-flood';

  // Decorative background coordinate rings inside SVG
  const bgGroup = el('g', { 'aria-hidden': 'true' });
  [120, 210, 305].forEach((r) => {
    bgGroup.appendChild(
      el('circle', {
        cx: 385,
        cy: 230,
        r,
        fill: 'none',
        stroke: 'var(--rule-subtle)',
        'stroke-dasharray': r === 210 ? '4 7' : 'none',
      })
    );
  });
  svg.appendChild(bgGroup);

  // Render edges
  const edgeGroup = el('g');
  const edgeEls = ATLAS_EDGES.map(([fromId, toId]) => {
    const a = nodeById.get(fromId);
    const b = nodeById.get(toId);
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 - 14;
    const path = el('path', {
      class: 'atlas-edge',
      d: `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`,
      'data-from': fromId,
      'data-to': toId,
    });
    edgeGroup.appendChild(path);
    return { path, fromId, toId };
  });
  svg.appendChild(edgeGroup);

  // Render nodes
  const nodeGroup = el('g');
  const nodeEls = new Map();

  ATLAS_NODES.forEach((n) => {
    const g = el('g', {
      class: `atlas-node ${n.type === 'project' ? 'node-project' : 'node-domain'}`,
      transform: `translate(${n.x}, ${n.y})`,
      tabindex: '0',
      role: 'button',
      'aria-label': `${n.label} (${n.sub})`,
      'data-cursor': 'NODE',
    });

    const radius = n.type === 'project' ? 28 : 22;
    g.appendChild(el('circle', { class: 'node-ring', r: radius }));
    g.appendChild(
      el('circle', {
        r: n.type === 'project' ? 4 : 3,
        cy: -radius + 7,
        fill: n.type === 'project' ? 'var(--accent-telemetry)' : 'var(--accent-signal)',
      })
    );

    const lbl = el('text', { class: 'node-label', y: 2 });
    lbl.textContent = n.label;
    g.appendChild(lbl);

    const sub = el('text', { class: 'node-sub', y: radius + 14 });
    sub.textContent = n.sub;
    g.appendChild(sub);

    g.addEventListener('click', () => selectNode(n.id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectNode(n.id);
      }
    });

    nodeGroup.appendChild(g);
    nodeEls.set(n.id, g);
  });
  svg.appendChild(nodeGroup);

  // Render accessible chip filter strip
  const chipEls = new Map();
  ATLAS_NODES.forEach((n) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'atlas-chip';
    btn.textContent = n.label;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => selectNode(n.id));
    chipsWrap.appendChild(btn);
    chipEls.set(n.id, btn);
  });

  function renderInspector(node, connectedIds) {
    const connected = [...connectedIds]
      .filter((id) => id !== node.id)
      .map((id) => nodeById.get(id))
      .filter(Boolean);

    const tagsHtml = node.skills
      .map((s) => `<span class="tech-tag">${s}</span>`)
      .join('');

    const linksHtml = connected
      .map((c) => {
        const badge = c.type === 'project' ? 'Project' : 'Domain';
        return `<button type="button" class="inspector-link-row" data-jump-node="${c.id}">
          <span>${c.label}</span>
          <span class="mono" style="color:var(--accent-telemetry);">${badge} →</span>
        </button>`;
      })
      .join('');

    const dossierBtn = node.dossier
      ? `<button type="button" class="btn-ghost" data-atlas-dossier="${node.dossier}" data-cursor="OPEN">
           <span>Open Dossier</span><span aria-hidden="true">→</span>
         </button>`
      : `<span class="mono" style="color:var(--ink-muted);">Click connected nodes to explore</span>`;

    inspector.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span class="mono" style="color:var(--accent-signal);">${node.type === 'project' ? 'Project Node' : 'Domain Node'}</span>
          <span class="status-tag ${node.type === 'project' ? 'is-telemetry' : ''}">${node.sub}</span>
        </div>
        <h3 class="inspector-title">${node.label}</h3>
        <p style="font-size:0.92rem; color:var(--ink-secondary); margin-bottom:1.1rem;">${node.note}</p>

        <div class="mono" style="color:var(--ink-muted); margin-bottom:0.45rem;">Verified Technologies &amp; Focus</div>
        <div class="tag-cloud" style="margin-bottom:1.25rem;">${tagsHtml}</div>

        <div class="mono" style="color:var(--ink-muted); margin-bottom:0.4rem;">Connected Nodes (${connected.length})</div>
        <div class="inspector-links">${linksHtml}</div>
      </div>

      <div style="padding-top:1rem; border-top:1px solid var(--rule-subtle);">${dossierBtn}</div>
    `;

    inspector.querySelectorAll('[data-jump-node]').forEach((btn) => {
      btn.addEventListener('click', () => selectNode(btn.dataset.jumpNode));
    });
    const dBtn = inspector.querySelector('[data-atlas-dossier]');
    if (dBtn) {
      dBtn.addEventListener('click', () => openDossier(dBtn.dataset.atlasDossier));
    }
  }

  function selectNode(id) {
    activeId = id;
    const node = nodeById.get(id);
    if (!node) return;

    const connected = new Set([id]);
    edgeEls.forEach(({ path, fromId, toId }) => {
      const hit = fromId === id || toId === id;
      path.classList.toggle('is-highlighted', hit);
      path.classList.toggle('is-dimmed', !hit);
      if (hit) {
        connected.add(fromId);
        connected.add(toId);
      }
    });

    nodeEls.forEach((g, nid) => {
      g.classList.toggle('is-active', nid === id);
      g.classList.toggle('is-dimmed', !connected.has(nid));
    });

    chipEls.forEach((btn, nid) => {
      btn.setAttribute('aria-pressed', String(nid === id));
    });

    renderInspector(node, connected);
  }

  selectNode(activeId);
}
