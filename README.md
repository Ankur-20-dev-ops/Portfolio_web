# Ankur Kumar — Neural Observatory × Engineer's Atlas

An experimental, interactive personal website built with **HTML5, CSS3, and Vanilla JavaScript** for zero-build GitHub Pages deployment.

## Architecture

- **7 Continuous Chapters:** `00 Entry` → `01 Person` → `02 Research Lab` → `03 Builds` → `04 Technical Atlas` → `05 Journey` → `06 Transmission`
- **Adaptive Dual Themes:** Independently crafted **Obsidian Observatory** (dark) and **Archival Atlas** (light) themes with system-preference detection, persistence, and circular View Transition wipe
- **Interactive Engineering Visuals:**
  - **Entry Observatory Field:** Pointer-reactive orbital grid and drifting node constellation (pauses automatically when scrolled off-screen)
  - **Flood Intelligence Lab:** Layer toggles (`SAR`, `Optical + Cloud`, `Temporal Δ`, `Exposure`, `Route`) plus a live **Dijkstra path solver** computing `C(e) = L(e) + λ · H(e)` on an illustrative grid
  - **Vector DB Drift Simulator:** Fixed 2D vector space where **global selectivity stays locked at 20.0%** while dragging metadata drift redistributes matching records into local clusters
  - **NeuralDoc RAG Pipeline Stepper:** 6-stage architecture inspector with illustrative Grounded / Not Grounded verdict toggle
  - **Technical Atlas Graph:** Interactive Domain ↔ Project SVG ecosystem map synced with keyboard-accessible chips
- **In-Page Dossiers:** Full-screen `#dossier/...` overlays with `Esc` close, focus trapping, and next/prev navigation
- **Command Palette:** Press `Ctrl+K` (or `Cmd+K` / `/`) to jump across chapters, dossiers, and themes

## Local Preview

```powershell
python -m http.server 8000
```

Open `http://localhost:8000`.

## Updating Pending Links & Content

All editable content lives in **`js/data.js`**:
- Set `PROFILE.links.email` and `PROFILE.links.linkedin` when ready to publish
- Add repository URLs for **NeuralDoc**, **Stroke Risk Prediction**, **Flood Intelligence**, and **Vector DB**
- Update **daVinci** `#379` / `#436` PR numbers and live merge statuses once verified
- Update **India Space Lab** with actual project deliverables after `04 Jan – 17 Feb 2027`

## Deployment (GitHub Pages)

Copy these files into your existing GitHub Pages repository (preserving your branch/Pages configuration), commit, push, and verify live rendering on desktop and mobile.
