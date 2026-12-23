/**
 * Application bootstrap for BM Officers Academy multi-page website.
 * Every module initializes null-safely on any route.
 */
import { initVisibilityPause } from './accessibility.js';
import { initAgeCalculator } from './age-calculator.js';
import { initAnimations } from './animations.js';
import { initFilters } from './filters.js';
import { initForms } from './forms.js';
import { initInteractions } from './interactions.js';
import { initMediaViewer } from './media.js';
import { initNavigation } from './navigation.js';
import { initNotifications } from './notifications.js';
import { initTeamCarousel } from './team-carousel.js';

initNavigation();
const viewerApi = initMediaViewer();
initInteractions(viewerApi);
initTeamCarousel();
initFilters();
initAgeCalculator();
initNotifications();
initAnimations();
initForms();
initVisibilityPause();
