import AxeBuilder from '@axe-core/playwright';
import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('console', (message: ConsoleMessage) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  return problems;
}

test('the shell loads at a deep link without console or CSP errors', async ({ page }) => {
  const problems = collectProblems(page);
  await page.goto('/today');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('status')).toContainText('available');
  expect(problems).toEqual([]);
});

test('the layout fits the viewport without horizontal scrolling', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('main')).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('the page has no detectable accessibility violations', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('status')).toContainText('available');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([]);
});

test('unknown API paths return JSON problems, never the app shell', async ({ request }) => {
  const response = await request.get('/api/v1/does-not-exist');
  expect(response.status()).toBe(404);
  expect(response.headers()['content-type']).toContain('application/problem+json');
  expect(await response.text()).not.toContain('<flie-root>');
});

test('offline after install: the shell still opens and reports the service unavailable', async ({
  page,
  context,
}) => {
  await page.goto('/');
  await page.evaluate(async () => navigator.serviceWorker.ready);
  await page.reload(); // now controlled by the service worker
  await expect(page.getByRole('status')).toContainText('available');

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('status')).toContainText('unavailable');
  await context.setOffline(false);
});
