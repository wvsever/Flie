import { expect, test } from '@playwright/test';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

test('a signed-out visitor is sent to sign-in without console errors', async ({ page }) => {
  const problems = collectProblems(page);
  await page.goto('/today-or-any-deep-link');
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  // Wide screens show the name beside the form, phones inside the card.
  await expect(page.getByText('Flie Demo').locator('visible=true')).toBeVisible();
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

test('an administrator reaches every destination from the tab bar and its More menu', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const name of ['Today', 'Plan', 'Hours', 'Sites']) {
    await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
  }
  const more = nav.getByRole('button', { name: 'More' });
  await more.click();
  for (const name of [
    'Workers',
    'People',
    'Payroll export',
    'Vehicles',
    'Official attendance',
    'Settings',
  ]) {
    await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await expectNoAxeViolations(page);
  await nav.getByRole('link', { name: 'Official attendance' }).click();
  await expect(page).toHaveURL(/\/official-attendance$/);
  // The menu closes after navigating, and "More" shows where the user is.
  await expect(nav.getByRole('link', { name: 'Settings', exact: true })).toBeHidden();
  await expect(more).toHaveClass(/active/);
  await more.click();
  await page.keyboard.press('Escape');
  await expect(nav.getByRole('link', { name: 'Settings', exact: true })).toBeHidden();
});

test('signing out lands on sign-in even when the server cannot end the session', async ({
  page,
}) => {
  await signInAs(page, /Robin Worker/);
  // The service worker sends this request, so route it for the whole context.
  await page.context().route('**/api/v1/session', (route) =>
    route.request().method() === 'DELETE'
      ? route.fulfill({
          status: 503,
          contentType: 'application/problem+json',
          body: JSON.stringify({ status: 503, title: 'Service Unavailable' }),
        })
      : route.continue(),
  );
  await page.getByLabel('Account menu').click();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('could not confirm it with the server');
});

test('signing out without a connection says it needs one and stays signed in', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  // The service worker sends this request, so route it for the whole context.
  await page
    .context()
    .route('**/api/v1/session', (route) =>
      route.request().method() === 'DELETE'
        ? route.abort('internetdisconnected')
        : route.continue(),
    );
  await page.getByLabel('Account menu').click();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('alert')).toContainText('Signing out needs a connection');
  await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible();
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

test("a worker's Today on a laptop shows the day in three columns side by side", async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const columns = page.locator('.today-grid > .col');
  await expect(columns).toHaveCount(3);
  const boxes = await columns.evaluateAll((elements) =>
    elements.map((element) => element.getBoundingClientRect().toJSON() as DOMRect),
  );
  // Side by side, left to right: working time and duties, the work, then the plan and time off.
  const [now, work, plan] = boxes;
  if (now === undefined || work === undefined || plan === undefined) throw new Error('No columns.');
  expect(Math.round(work.top)).toBe(Math.round(now.top));
  expect(Math.round(plan.top)).toBe(Math.round(now.top));
  expect(now.right).toBeLessThan(work.left);
  expect(work.right).toBeLessThan(plan.left);
  await expect(columns.nth(0).getByRole('region', { name: 'Working time' })).toBeVisible();
  await expect(columns.nth(1).getByRole('region', { name: 'Work orders' })).toBeVisible();
  await expect(columns.nth(2).getByRole('region', { name: 'Time off' })).toBeVisible();
  // The connection status sits in the page header, not in a column.
  await expect(
    page.locator('.today-header').getByRole('region', { name: 'Connection' }),
  ).toBeVisible();
  // The page ends with its tallest column and the footer line: nothing else is stacked below
  // (the other tests share Robin's data, so the height itself depends on what they recorded).
  const tallest = Math.max(now.bottom, work.bottom, plan.bottom);
  const [height, screen] = await page.evaluate(() => [
    document.documentElement.scrollHeight,
    window.innerHeight,
  ]);
  expect(height).toBeLessThanOrEqual(Math.max(tallest + 112, screen));
  await context.close();
});

test("a supervisor's Today on a laptop puts what needs attention beside their own day", async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await signInAs(page, /Sam Supervisor/);
  const overview = page.getByRole('region', { name: 'Overview' });
  const time = page.getByRole('region', { name: 'Working time' });
  await expect(overview).toBeVisible();
  await expect(time).toBeVisible();
  const [timeBox, overviewBox] = await Promise.all([time.boundingBox(), overview.boundingBox()]);
  if (timeBox === null || overviewBox === null) throw new Error('No boxes.');
  expect(overviewBox.x).toBeGreaterThan(timeBox.x + timeBox.width);
  await context.close();
});
