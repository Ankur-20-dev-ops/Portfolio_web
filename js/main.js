/* ==========================================================================
   MAIN — Bootstrap All Observatory Modules
   ========================================================================== */

import { initTheme } from './theme.js';
import { initEntryCanvas, initFloodSimulator, initDriftSimulator } from './canvas.js';
import { initAtlas } from './atlas.js';
import { initDossiers } from './dossiers.js';
import { initNavigation } from './navigation.js';
import {
  initClock,
  initScrollReveals,
  initRagStepper,
  initJourneyLedger,
  initTransmission,
  initCursorAndMagnetics,
} from './interactions.js';
import { initScrollPhysics } from './scroll.js';
import { initGlassPhysics } from './glass.js';

function boot() {
  initTheme();
  initClock();
  initScrollReveals();
  initEntryCanvas();
  initFloodSimulator();
  initDriftSimulator();
  initRagStepper();
  initAtlas();
  initJourneyLedger();
  initTransmission();
  initDossiers();
  initNavigation();
  initCursorAndMagnetics();
  initScrollPhysics();
  initGlassPhysics();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
