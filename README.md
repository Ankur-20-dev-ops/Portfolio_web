# Ankur Kumar — Neural Observatory × Engineer's Atlas

An experimental, interactive personal website and digital publication built with **HTML5, CSS3, and Vanilla JavaScript** — designed for zero-build hosting on **GitHub Pages**.

> **Core philosophy:** *Don't just show what has been built. Make visitors experience the thinking, curiosity, and engineering behind it.*

---

## Creative Direction

This site blends two identities:

- **The Neural Observatory** — atmospheric light fields, coordinate grids, orbital visuals, interactive simulations, and technical telemetry.
- **The Engineer's Atlas** — oversized editorial typography, asymmetric chapter layouts, disciplined storytelling, and honest research framing.

### Visual & Interaction Highlights

- **Adaptive Dual Themes** — Independently crafted **Obsidian Observatory** (dark) and **Archival Atlas** (light) themes respecting system preference, persisted in `localStorage`, with a circular View Transition wipe.
- **Optical Liquid Glass UI** — Multi-layer translucent surfaces (`css/glass.css`, `js/glass.js`) featuring a drifting chromatic light field (`#orb-layer`), pointer-angle Fresnel rim highlights, dual specular/caustic sheen, subtle Chromium-gated SVG refraction (`#liquid-glass-lens`), and spring-sliding segmented pills.
- **Continuous Scroll-Driven Motion** — Hero depth parallax, a sticky **word-by-word scroll manifesto**, 3D perspective flattening on interactive research plates, animated counters/arc gauges, and a floating **Dynamic Island** scroll-progress capsule (`css/apple.css`, `js/scroll.js`).
- **Interactive Navigation** — Minimal top chrome, floating desktop chapter rail (`00–06`), scroll-progress hairline, and a keyboard-navigable **`Ctrl+K` / `Cmd+K` / `/`** command palette.
- **Desktop Reticle Cursor & Magnetics** — Context-sensitive pointer ring (`OPEN`, `DRAG`, `PLAY`, `COPY`, `NODE`, `CLOSE`) enabled only on desktop fine-pointer devices.
- **Accessibility First** — Semantic HTML, visible keyboard focus states, `Esc` modal closing, focus restoration, and full `prefers-reduced-motion` / `prefers-reduced-transparency` fallbacks.

---

## Chapters & Interactive Labs

| Chapter | Title | Interactive Feature |
| :--- | :--- | :--- |
| `00` | **The Entry** | Pointer-reactive orbital constellation Canvas2D (auto-pauses off-screen) + live IST clock + scroll depth stage |
| `01` | **The Person** | Sticky verified profile sheet, word-by-word scroll manifesto, and specular Bento highlights strip (`9.15` CGPA) |
| `02` | **Research Lab** | **Flood Intelligence (R-01):** Layer toggles (`SAR`, `Optical + Cloud`, `Temporal Δ`, `Exposure`, `Route`), live cell hover inspector, animated route pulse, `▶ Play λ Sweep`, and real in-browser **Dijkstra solver** for `C(e) = L(e) + λ · H(e)`<br>**Vector DB Query Optimization (R-02):** Fixed 2D vector space where **global selectivity stays locked at `20.0%`** while dragging drift (or playing the loop) redistributes matching clusters |
| `03` | **The Builds** | **NeuralDoc (B-01):** 6-stage interactive RAG pipeline stepper with illustrative *Grounded / Not Grounded* verdict toggle<br>**Stroke Risk Prediction (B-02):** Animated circular `87%+ ROC-AUC` SVG gauge with non-clinical interpretation boundary |
| `04` | **Technical Atlas** | Interactive **Domain ↔ Project** SVG ecosystem map (13 nodes, 22 edges) synced with keyboard-accessible chips and inspector |
| `05` | **The Journey** | Chronological ledger covering India Space Lab (upcoming Jan–Feb 2027), daVinci open-source contributions, Navodita Infotech, Suvidha Foundation × Code Karo Yaaro, and VIT Vellore |
| `06` | **Transmission** | Direct links to GitHub, LinkedIn, Email, and one-click handle copy with toast feedback |

Each major project opens inside a full-screen **`#dossier/...`** overlay (`flood-intelligence`, `vector-db`, `neuraldoc`, `stroke-risk`, `davinci`).

---

## Project Structure

```text
ankur-atlas/
├── index.html             # Semantic 7-chapter structure, overlays, SVG lens filter
├── css/
│   ├── tokens.css         # Dual-theme color palettes, fluid type scale, motion curves
│   ├── base.css           # Reset, typography defaults, focus states, reduced motion
│   ├── layout.css         # Grids, chapter framing, top chrome, floating rail
│   ├── components.css     # Buttons, labs, RAG stepper, atlas, ledger, dossiers, palette
│   ├── animations.css     # Keyframes, scroll reveals, theme View Transition wipe
│   ├── apple.css          # Scroll-scrubbed manifesto, Dynamic Island, Bento & arc gauge
│   └── glass.css          # Multi-layer optical Liquid Glass, orbs, Fresnel rims, thumbs
├── js/
│   ├── data.js            # Single source of truth for verified profile, projects & links
│   ├── theme.js           # System-aware dark/light toggle + circular wipe transition
│   ├── canvas.js          # Entry constellation, Flood Dijkstra lab, Vector Drift sim
│   ├── atlas.js           # Interactive Technical Atlas SVG knowledge graph
│   ├── dossiers.js        # Hash-routed #dossier/... overlay engine
│   ├── navigation.js      # Chapter rail, scroll spy, Ctrl+K / Cmd+K command palette
│   ├── interactions.js    # Clock, reveals, RAG stepper, ledger, contact, reticle cursor
│   ├── scroll.js          # Continuous scroll physics, manifesto scrub, counters, tilts
│   ├── glass.js           # Optical rim angles, orb parallax, SVG lens gating, pill thumbs
│   └── main.js            # ES-module bootstrap
└── README.md
```

---

## Local Preview

Because the site uses ES modules (`<script type="module">`), serve it over a local HTTP server instead of opening `index.html` directly via `file://`:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` (or use the **Live Server** extension in VS Code). No backend or build step is required.

---

## Updating Content

Most editable text, links, and project entries live in **`js/data.js`**:

- **Profile & links:** `PROFILE` (`name`, `cgpa`, `email`, `linkedin`, `github`)
- **Dossiers:** `DOSSIERS` (add public repo URLs, live demo links, or verified PR statuses)
- **Timeline:** `JOURNEY` (update **India Space Lab** once the Jan–Feb 2027 program progresses)
- **Static highlights:** If you change headline values like `9.15`, also update the matching static display values in `index.html` (`Entry`, `The Person` field sheet, Bento strip `data-count-to`, and `The Journey` card).

---

## Hosting on GitHub Pages

This site is 100% static — no server needs to stay running.

1. Push all files (`index.html`, `README.md`, `css/`, `js/`) to your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait ~1–2 minutes for GitHub Pages to publish and open the live URL shown at the top of the **Pages** settings page.

---

## Content Integrity Note

Every project status on this site distinguishes clearly between **completed work**, **work in progress**, **planned architecture**, and **unmeasured research targets**. Personal reference/enrollment IDs are intentionally excluded from public display.
