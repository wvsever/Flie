import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC35, ADR 0077 amendment: the office records a worker's daily travel from the payroll export and
// downloads the month. The projects share one database, so each records in its own month.
test('the office records a day of travel, downloads the month and corrects it', async ({
  page,
}, info) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Daily travel per worker' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Daily travel' })).toBeVisible();
  const mobile = info.project.name.includes('mobile');
  const form = page.getByRole('region', { name: 'Record a day' });
  await form.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Day', { exact: true }).fill(mobile ? '2025-02-03' : '2025-03-03');
  await form
    .getByLabel('How they travelled')
    .selectOption({ label: 'Drove staff in a company vehicle' });
  await form.getByLabel('Kilometres that day').fill('74,5');
  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText('Drove staff in a company vehicle, 74.5 km');
  await expect(page.getByLabel('Month')).toHaveValue(mobile ? '2025-02' : '2025-03');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download this month (CSV)' }).click();
  expect((await download).suggestedFilename()).toBe(
    `flie-travel-${mobile ? '2025-02' : '2025-03'}.csv`,
  );

  await page
    .getByRole('button', { name: /^Remove for Robin Worker \(demo\): Drove staff/ })
    .click();
  await expect(page.getByRole('status')).toContainText('Removed for Robin Worker (demo)');
  await expect(page.getByText('No travel recorded for this month.')).toBeVisible();

  // The same trip for a second person of the crew, in one go.
  await form.getByText('Same for others of the crew (0 chosen)').click();
  const other = form.getByRole('checkbox').first();
  await other.check();
  await expect(form.getByText('Same for others of the crew (1 chosen)')).toBeVisible();
  await expectNoAxeViolations(page);
  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText(/Recorded for Robin Worker \(demo\) and /);
  const remove = page.getByRole('button', { name: /^Remove for / });
  await expect(remove).toHaveCount(2);
  await page.screenshot({ path: 'test-results/travel-crew.png', fullPage: true });
  await remove.first().click();
  await expect(remove).toHaveCount(1);
  await remove.first().click();
  await expect(page.getByText('No travel recorded for this month.')).toBeVisible();
});

// The choice is one row for the whole company, which other tests save at the same time, so the
// switched-on answer is a stub; the backend tests cover the real one.
test('the year’s count fits the page once the company switched it on', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const { workers } = await page.evaluate(
    async () => (await (await fetch('/api/v1/workers')).json()) as { workers: { id: string }[] },
  );
  await page.route('**/api/v1/payroll/travel-year?year=2026', (route) =>
    route.fulfill({
      json: {
        year: 2026,
        thresholdKilometres: 28_500,
        enabled: true,
        workers: workers.slice(0, 2).map(({ id }, i) => ({
          workerId: id,
          kilometres: i === 0 ? 28_612.5 : 9_120,
        })),
      },
    }),
  );
  await page.goto('/payroll/travel-days');
  await page.getByLabel('Month').fill('2026-06');
  const year = page.getByRole('region', { name: 'Kilometres in 2026' });
  await expect(year).toContainText('28,612.5 of 28,500 km');
  await expect(year.getByText('has a right to a mobility day')).toHaveCount(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
});

test('supervisors and workers are refused', async ({ browser }) => {
  for (const who of [/Sam Supervisor/, /Robin Worker/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, who);
    expect(
      await page.evaluate(
        async () => (await fetch('/api/v1/payroll/travel-days?month=2025-02')).status,
      ),
    ).toBe(403);
    await page.goto('/payroll/travel-days');
    await expect(page).not.toHaveURL(/travel-days/);
    await context.close();
  }
});

test('a supervisor records travel for the crew from the site, and the office sees who did', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { siteTravelEntry: true });
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/sites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01');
  await page.getByRole('link', { name: 'Daily travel of the crew' }).click();
  const form = page.getByRole('region', { name: 'Record a day' });
  await form.getByLabel(/^Worker/).selectOption({ index: 1 });
  await form.getByLabel('How they travelled').selectOption('driver-other');
  await form.getByLabel('Kilometres that day').fill('37.5');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/site-travel.png', fullPage: true });
  await form.getByRole('button', { name: 'Send to the office' }).click();
  await expect(page.getByRole('status')).toContainText('37.5 km');

  await page.context().clearCookies();
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll/travel-days');
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Entered from the site by Sam' }).first(),
  ).toContainText('37.5 km');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: /^Remove for .*37\.5 km/ }).click();
  await expect(page.getByRole('status')).toContainText('Removed for');
});

test('a worker reads their own travel once the company shows it', async ({ page, baseURL }) => {
  await setCompanyChoices(baseURL, { workerOwnTravel: true });
  // Recorded days of this month would depend on the day the test runs, so they are simulated;
  // travel-days-api.test.ts covers what the server answers.
  await page.route('**/api/v1/me/travel', async (route) => {
    const answer = (await (await route.fetch()).json()) as { enabled: boolean };
    expect(answer.enabled).toBe(true);
    await route.fulfill({
      json: {
        enabled: true,
        days: [
          { date: '2026-11-03', role: 'driver-staff', kilometres: 74 },
          { date: '2026-10-30', role: 'train', kilometres: 58 },
        ],
        year: { year: 2026, kilometres: 9_120, thresholdKilometres: 28_500 },
      },
    });
  });
  await signInAs(page, /Robin Worker/);
  const own = page.getByRole('region', { name: 'Your travel kilometres' });
  await expect(own).toContainText('9,120 of 28,500 km');
  await own.getByText('November 2026: 74 km').click();
  await expect(own.getByText('Drove staff in a company vehicle, 74 km')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
  await setCompanyChoices(baseURL, { workerOwnTravel: false });
});
