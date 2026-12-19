/**
 * Application bootstrap for BM Officers Academy.
 */
import { initVisibilityPause } from './accessibility.js';
import { initAnimations } from './animations.js';
import { initForms } from './forms.js';
import { initInteractions } from './interactions.js';
import { initMediaViewer } from './media.js';
import { initNavigation } from './navigation.js';

initNavigation();
const viewerApi = initMediaViewer();
initInteractions(viewerApi);
initAnimations();
initForms();
initVisibilityPause();
