import { expect, test } from '@playwright/test';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

test('a signed-out visitor is sent to sign-in without console errors', async ({ page }) => {
  const problems = collectProblems(page);
  await page.goto('/today-or-any-deep-link');
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByText('Example Construction (demo)')).toBeVisible();
  expect(problems).toEqual([]);
});

test('every screen fits the viewport and passes an automated accessibility scan', async ({
  page,
}) => {
  await page.goto('/sign-in');
  await expect(page.getByRole('button', { name: /Alex Admin/ })).toBeVisible();
  await expectNoAxeViolations(page);

  await signInAs(page, /Alex Admin/);
  for (const path of ['/', '/people', '/settings']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
    await expectNoAxeViolations(page);
  }
});

test('unknown API paths return JSON problems, never the app shell', async ({ request }) => {
  const response = await request.get('/api/v1/does-not-exist');
  expect(response.status()).toBe(404);
  expect(response.headers()['content-type']).toContain('application/problem+json');
  expect(await response.text()).not.toContain('<flie-root>');
});

test('offline after install: the app opens for the remembered member and says it is offline', async ({
  page,
  context,
}) => {
  await signInAs(page, /Robin Worker/);
  await page.evaluate(async () => navigator.serviceWorker.ready);
  await page.reload(); // now controlled by the service worker
  const connection = page.getByRole('region', { name: 'Connection' }).getByRole('status');
  await expect(connection).toContainText('available');

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible();
  await expect(connection).toContainText('unavailable');
  await context.setOffline(false);
});

test('offline without a remembered member: the sign-in page says it is offline', async ({
  page,
  context,
}) => {
  await page.goto('/sign-in');
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await page.evaluate(async () => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('You are offline');
  await context.setOffline(false);
});
