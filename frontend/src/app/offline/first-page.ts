import { inject } from '@angular/core';
import { Router } from '@angular/router';

const KEY = 'reloaded';
/** A second failure within this time is not a passing one: stop reloading. */
const AGAIN_MS = 30_000;

/**
 * A browser sometimes drops one of the app's files while it opens, even one that is cached, and
 * the screen then stays blank. Whatever kept the first page from opening, this loads it once more.
 * Only before a first page showed: a later failure leaves the current page, and what is typed on
 * it, as it is.
 */
export function reopenBlankPage(
  _error: unknown,
  reload = (): void => {
    location.reload();
  },
): void {
  if (inject(Router).navigated) return;
  // Where the browser refuses storage this throws, before a reload that nothing would stop.
  if (Date.now() - Number(sessionStorage.getItem(KEY)) < AGAIN_MS) return;
  sessionStorage.setItem(KEY, String(Date.now()));
  reload();
}
