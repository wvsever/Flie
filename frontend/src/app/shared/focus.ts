/**
 * Runs after the next frame has rendered. Angular's zoneless change detection
 * renders on the next animation frame, so two frames later the view shows the
 * new state. (Angular's afterNextRender does the same but adds about 2 kB to
 * the first download.)
 */
export function afterPaint(callback: () => void): void {
  requestAnimationFrame(() => {
    requestAnimationFrame(callback);
  });
}

/**
 * Keeps keyboard focus through an action that disables or re-renders the control
 * that started it. Browsers drop focus to the page body when a focused button is
 * disabled or removed, which strands keyboard and screen-reader users at the top.
 *
 * Call before the action; call the returned function after it. Once the view has
 * re-rendered, and only if focus was lost, focus returns to the starting control
 * when it is still there and enabled, otherwise to the fallback.
 */
export function holdFocus(fallback: () => HTMLElement | null = () => null): () => void {
  const started = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  return () => {
    afterPaint(() => {
      const active = document.activeElement;
      if (active !== null && active !== document.body) return;
      const usable =
        started !== null &&
        started.isConnected &&
        !(started as HTMLButtonElement).disabled &&
        started !== document.body;
      (usable ? started : fallback())?.focus();
    });
  };
}
