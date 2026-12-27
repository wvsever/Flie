import { expect, test } from './fixtures';
import {
  collectProblems,
  expectNoAxeViolations,
  FIRST_SCREEN_TIMEOUT_MS,
  setWorkerScreens,
  signInAs,
} from './support';

// Goes offline: the app must come from the service worker, as on a phone.
test.use({ serviceWorkers: 'allow' });

test('a signed-out visitor is sent to sign-in without console errors', async ({ page }) => {
  const problems = collectProblems(page);
  await page.goto('/today-or-any-deep-link');
  await expect(page).toHaveURL(/\/sign-in$/, { timeout: FIRST_SCREEN_TIMEOUT_MS });
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  // Wide screens show the name beside the form, phones inside the card.
  await expect(page.getByText('Flie Demo').locator('visible=true')).toBeVisible();
  expect(problems).toEqual([]);
});

test('every screen fits the viewport and passes an automated accessibility scan', async ({
  page,
}) => {
  await page.goto('/sign-in');
  await expect(page.getByRole('button', { name: /Alex Admin/ })).toBeVisible({
    timeout: FIRST_SCREEN_TIMEOUT_MS,
  });
  await expectNoAxeViolations(page);

  await signInAs(page, /Alex Admin/);
  for (const path of ['/', '/people', '/settings', '/settings/choices']) {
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
    'Obligations',
    'Workers',
    'People',
    'Dossier',
    'To review',
    'Customers',
    'Quotations',
    'Invoices',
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

test('an administrator reaches the withholding checks from the Dossier in More', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('button', { name: 'More' }).click();
  await nav.getByRole('link', { name: 'Dossier', exact: true }).click();
  await page.getByRole('link', { name: 'Withholding checks' }).click();
  await expect(page).toHaveURL(/\/withholding-checks$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Withholding checks' })).toBeVisible();
});

test('an administrator reaches the quotations from More', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('button', { name: 'More' }).click();
  await nav.getByRole('link', { name: 'Quotations', exact: true }).click();
  await expect(page).toHaveURL(/\/quotations$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Quotations' })).toBeVisible();
});

test('an administrator reaches the company choices from Settings in More', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const nav = page.getByRole('navigation', { name: 'Main' });
  await nav.getByRole('button', { name: 'More' }).click();
  await nav.getByRole('link', { name: 'Settings', exact: true }).click();
  await page.getByRole('link', { name: 'Company choices' }).click();
  await expect(page).toHaveURL(/\/settings\/choices$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Company choices' })).toBeVisible();
});

test('a supervisor finds Obligations in the tab bar, a worker does not', async ({ browser }) => {
  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  const nav = supervisor.getByRole('navigation', { name: 'Main' });
  for (const name of ['Today', 'Hours', 'Sites', 'Obligations']) {
    await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await expect(nav.getByRole('button', { name: 'More' })).toHaveCount(0);
  await nav.getByRole('link', { name: 'Obligations', exact: true }).click();
  await expect(supervisor.getByRole('heading', { level: 1, name: 'Obligations' })).toBeVisible();
  await supervisorContext.close();

  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await worker.goto('/obligations');
  await expect(worker.getByRole('heading', { level: 1, name: 'Obligations' })).toHaveCount(0);
  await workerContext.close();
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
  // The connection line shows only when something is wrong (6 December 2026).
  const connection = page.getByRole('region', { name: 'Connection' });
  await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible();
  await expect(connection).toHaveCount(0);

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible();
  await expect(connection.getByRole('status')).toContainText('offline');
  await context.setOffline(false);
});

test.describe('a file of the app that fails to load', () => {
  // Routed below, so the service worker must not answer it from its cache.
  test.use({ serviceWorkers: 'block' });

  test('the pages keep their texts when the browser drops the messages file once', async ({
    page,
  }) => {
    await signInAs(page, /Robin Worker/);
    let dropped = 0;
    await page.route('**/chunk-*.js', async (route) => {
      if (dropped > 0) return route.continue();
      const response = await route.fetch();
      if (dropped > 0 || !(await response.text()).includes('"today.greeting":'))
        return route.fulfill({ response });
      dropped += 1;
      return route.abort('aborted');
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible({
      timeout: FIRST_SCREEN_TIMEOUT_MS,
    });
    expect(dropped).toBe(1);
  });

  test('the app opens by itself when the browser drops a file of the first page once', async ({
    page,
  }) => {
    await signInAs(page, /Robin Worker/);
    // The files the start page names itself load before any page; drop one of the page's own.
    // Without its messages file a page still opens, so that one does not count.
    let dropped = 0;
    let started = false;
    await page.route('**/api/v1/session', async (route) => {
      started = true;
      await route.continue();
    });
    await page.route('**/chunk-*.js', async (route) => {
      if (!started || dropped > 0) return route.continue();
      const response = await route.fetch();
      if (dropped > 0 || (await response.text()).includes('"today.greeting":'))
        return route.fulfill({ response });
      dropped += 1;
      return route.abort('aborted');
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: /Hello, Robin/ })).toBeVisible({
      timeout: FIRST_SCREEN_TIMEOUT_MS,
    });
    expect(dropped).toBe(1);
  });
});

test('offline without a remembered member: the sign-in page says it is offline', async ({
  page,
  context,
}) => {
  await page.goto('/sign-in');
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible({
    timeout: FIRST_SCREEN_TIMEOUT_MS,
  });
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
  baseURL,
}) => {
  // The worker's cards follow the company's choices (ADR 0045, 6 December 2026): switch them on
  // for this test only, so each column has a card to show.
  await setWorkerScreens(baseURL, true);
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await signInAs(page, /Robin Worker/);
  await page.waitForLoadState('networkidle');
  const columns = page.locator('.today-own > .col');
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
  await expect(columns.nth(1).getByRole('region', { name: 'Snag list' })).toBeVisible();
  await expect(columns.nth(2).getByRole('region', { name: 'Time off' })).toBeVisible();
  // The connection line is hidden while the service answers.
  await expect(page.getByRole('region', { name: 'Connection' })).toHaveCount(0);
  // The page ends with its tallest column and the footer line: nothing else is stacked below
  // (the other tests share Robin's data, so the height itself depends on what they recorded).
  // Measured together and retried, since a card that finishes loading late grows its column.
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const bottoms = [...document.querySelectorAll('.today-own > .col')].map(
          (column) => column.getBoundingClientRect().bottom + window.scrollY,
        );
        const allowed = Math.max(Math.max(...bottoms) + 112, window.innerHeight);
        return document.documentElement.scrollHeight - allowed;
      }),
    )
    .toBeLessThanOrEqual(0);
  await context.close();
  await setWorkerScreens(baseURL, false);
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

test('on a laptop, administration pages use the width: settings and identifiers side by side', async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await signInAs(page, /Alex Admin/);

  /** The second box starts to the right of the first, on the same band of the page. */
  async function beside(first: string, second: string): Promise<void> {
    const a = page.getByRole('heading', { name: first, exact: true });
    const b = page.getByRole('heading', { name: second, exact: true });
    await expect(a).toBeVisible();
    await expect(b).toBeVisible();
    const [boxA, boxB] = await Promise.all([a.boundingBox(), b.boundingBox()]);
    if (boxA === null || boxB === null) throw new Error('No boxes.');
    expect(boxB.x).toBeGreaterThan(boxA.x + boxA.width);
    expect(Math.abs(boxB.y - boxA.y)).toBeLessThan(600);
  }

  await page.goto('/settings');
  await beside('Photo storage', 'Record retention');
  await page.goto('/official-identifiers');
  await beside('National numbers', 'Employer numbers');
  await context.close();
});
