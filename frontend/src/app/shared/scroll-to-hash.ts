/**
 * Brings the item the address names into view, once its list was read: when the page opens, the item
 * is not there yet for the router to find.
 */
export function scrollToHash(prefix: string): void {
  const target = window.location.hash.slice(1);
  if (target.startsWith(prefix))
    requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
}
