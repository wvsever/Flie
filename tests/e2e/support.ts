import { expect, type ConsoleMessage, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('console', (message: ConsoleMessage) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  return problems;
}

/** Signs in with a synthetic demo account through the local development sign-in. */
export async function signInAs(page: Page, name: RegExp): Promise<void> {
  await page.goto('/sign-in');
  await page.getByRole('button', { name }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hello');
}

export async function expectNoAxeViolations(page: Page): Promise<void> {
  // Content scrolls under the sticky top bar and the fixed tab bar, which is expected. Axe would
  // count a button half under a bar as too small, depending only on where the page was scrolled
  // and on the fonts installed, so the bars join the normal flow while it scans.
  const unpin = await page.addStyleTag({
    content: '.topbar, .tabbar { position: static !important; }',
  });
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  await unpin.evaluate((element) => {
    (element as Element).remove();
  });
  expect(
    results.violations.map(
      (violation) =>
        `${violation.id}: ${violation.help} (${violation.nodes.length}): ${violation.nodes
          .map((node) => node.target.join(' '))
          .join(', ')}`,
    ),
  ).toEqual([]);
}

/** Opens a destination that sits behind the tab bar's "More" menu. */
export async function openFromMore(page: Page, name: string): Promise<void> {
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('button', { name: 'More' }).click();
  await nav.getByRole('link', { name }).click();
}
