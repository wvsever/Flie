import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import {
  belgianDay,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

// BC99, BC113 and BC125 (ADRs 0242 to 0244): three sheets around a pay slip. Nothing is stored.
const HOUR = 3_600_000;

const sheet = (page: Page) => page.locator('.print-sheet');

test.describe('statement of hours', () => {
  test('is closed until the company chooses to make it', async ({ page, baseURL }) => {
    await setCompanyChoices(baseURL, { hoursStatement: false });
    await signInAs(page, /Alex Admin/);
    await page.goto('/payroll/hours-statement');
    await expect(page.locator('[data-off]')).toContainText('does not make statements of hours');
  });

  test('the office prints one page per worker, and a worker reads only their own', async ({
    page,
    baseURL,
  }) => {
    await setCompanyChoices(baseURL, { hoursStatement: true });
    const problems = collectProblems(page);
    await signInAs(page, /Alex Admin/);
    await page.goto('/payroll');
    await page.getByRole('link', { name: 'Statement of hours', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Statement of hours');
    await page.getByRole('button', { name: 'Make the statement' }).click();
    await expect(
      sheet(page).getByRole('heading', { name: 'Statement of hours' }).first(),
    ).toBeVisible();
    await expect(sheet(page)).toContainText('Robin Worker');
    await expectNoAxeViolations(page);

    // The figures of the ticket: 44, 44, 36 and 36 hours with a normal week of 40.
    await page.route('**/api/v1/payroll/hours-statement?*', async (route) => {
      const workerId = new URL(route.request().url()).searchParams.get('workerId') ?? '';
      await route.fulfill({
        json: {
          enabled: true,
          statement: {
            workerId,
            workerName: 'An Example (demo)',
            today: '2026-07-02',
            from: '2026-06-01',
            to: '2026-06-28',
            yearFrom: '2026-04-01',
            employments: [{ startsOn: '2020-01-01', endsOn: null, partTime: false }],
            approved: [12, 12, 4, 4].map((last, week) => ({
              monday: `2026-06-${String(1 + 7 * week).padStart(2, '0')}`,
              dailyMs: [8, 8, 8, 8, last, 0, 0].map((hours) => hours * HOUR),
            })),
            weather: [],
            waiting: [],
            off: [],
            normalWeeks: [],
            workRules: [],
          },
        },
      });
    });
    await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
    await page.getByRole('button', { name: 'Make the statement' }).click();
    const balance = page.locator('[data-balance]');
    await expect(balance).toContainText('At the start of the period: 0:00');
    await expect(balance).toContainText('At the end of the period: 0:00');
    await expect(balance).toContainText('+8:00');
    expect(problems).toEqual([]);
  });

  test('a worker opens their own from Today', async ({ page, baseURL }) => {
    await setCompanyChoices(baseURL, { hoursStatement: true });
    const problems = collectProblems(page);
    // The plan pushes the cards below it down, so they wait for it: a tap would miss otherwise.
    let answer = (): void => undefined;
    const plan = new Promise<void>((resolve) => (answer = resolve));
    await page.route('**/api/v1/me/schedule', async (route) => {
      await plan;
      await route.continue();
    });
    await signInAs(page, /Robin Worker/);
    const link = page.locator('a[href="/my-hours"]');
    await expect(link).toBeAttached();
    await expect(link).toBeHidden();
    answer();
    await page.getByRole('link', { name: 'See or print your hours of a pay period' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('My statement of hours');
    await expect(page.getByLabel('Worker', { exact: true })).toHaveCount(0);
    await page.getByRole('button', { name: 'Make the statement' }).click();
    await expect(sheet(page)).toContainText('Robin Worker');
    await expectNoAxeViolations(page);
    expect(problems).toEqual([]);
    await page.goto('/payroll/hours-statement');
    await expect(page.getByRole('button', { name: 'Make the statement' })).toHaveCount(0);
  });
});

test('the office plans agreed damage over payments and prints an agreement', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Taking something off a wage' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Taking something off a wage');
  await page.getByLabel('Reason').selectOption({ label: 'Damage' });
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await page.getByLabel('Sum in euro').fill('450');
  await page.getByLabel('Net wage of the payment in euro').fill('1000');
  await page.getByLabel('Day it happened').fill('2026-06-02');
  await expect(sheet(page)).toHaveCount(0);
  await page.getByLabel('How did it happen?').selectOption({ label: 'Serious fault' });
  const cells = page.locator('[data-payments] tbody td:last-child');
  await expect(cells).toHaveText(['€200.00', '€200.00', '€50.00']);
  await expect(sheet(page)).toContainText('Robin Worker');
  await expectNoAxeViolations(page);
  await page.getByLabel('Day of the agreement').fill('2026-06-01');
  await expect(page.locator('[data-refusal]')).toContainText('must come after the facts');
  await expect(sheet(page)).toHaveCount(0);
  await page.getByLabel('Reason').selectOption({ label: 'Traffic fine' });
  await expect(sheet(page)).toContainText('Question for the payroll office');
  expect(problems).toEqual([]);
});

test('the office sees what a breakdown asks', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'The crew cannot work' }).click();
  await expect(page.getByLabel('First day')).toHaveValue(belgianDay());
  await page.getByLabel('First day').fill('2027-03-02');
  await page.getByLabel('Site', { exact: true }).selectOption({ index: 1 });
  await expect(page.locator('[data-last-paid]')).toContainText('8 Mar 2027');
  await expect(page.locator('[data-notice]')).toContainText('3 Mar 2027');
  await expect(sheet(page)).toContainText('No own worker was planned');
  await expectNoAxeViolations(page);
  await page.getByLabel('Why can the crew not work?').selectOption({ label: 'Strike elsewhere' });
  await expect(page.locator('[data-last-paid]')).toHaveCount(0);
  await expect(sheet(page)).toContainText('There is no fixed term');
  await page.getByLabel('Why can the crew not work?').selectOption({ label: 'The weather' });
  await expect(page.locator('[data-weather]').getByRole('link')).toHaveAttribute(
    'href',
    '/payroll/weather-stops',
  );
  expect(problems).toEqual([]);
});

test('a supervisor opens neither sheet', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  for (const path of ['/payroll/no-work', '/payroll/wage-deduction']) {
    await page.goto(path);
    await expect(page).not.toHaveURL(/\/payroll/);
  }
});
