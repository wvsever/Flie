import type { Router } from '@angular/router';

const KEY = 'reloaded';
/** A second failure within this time is not a passing one: stop reloading. */
const AGAIN_MS = 30_000;

/**
 * A browser sometimes drops one of the app's files while it opens, even one that is cached, and
 * the screen then stays blank. Whatever kept the first page from opening, this loads it once more.
 * Also called when the pages' messages were dropped, which leaves the page without its texts.
 * Only before a first page showed: a later failure leaves the current page, and what is typed on
 * it, as it is.
 */
export function reopenBlankPage(
  router: Pick<Router, 'navigated'>,
  reload = (): void => {
    location.reload();
  },
): void {
  if (router.navigated) return;
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY)) < AGAIN_MS) return;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    // The browser refuses storage: nothing would stop a second reload.
    return;
  }
  reload();
}
