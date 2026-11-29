import { preloadEnglishPages } from './app/i18n/messages';
import { pagesEn } from './app/i18n/messages.pages.en';

// Specs render pages without the route that loads their messages.
preloadEnglishPages(pagesEn);

// Runs before every spec. Spec files share one browser-like environment, so
// reset the state that application code persists between tests.
beforeEach(() => {
  try {
    localStorage.clear();
  } catch {
    // Storage may be unavailable; nothing to reset then.
  }
  history.replaceState(null, '', '/');
  document.documentElement.lang = 'en';
});
