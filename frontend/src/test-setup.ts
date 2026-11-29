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
