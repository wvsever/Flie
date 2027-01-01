import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC35, ADR 0118 amendment: the days that give a meal voucher, per worker and quarter.
const AN = '11111111-1111-4111-8111-111111111111';

test('the office counts the days for meal vouchers and downloads the list', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.route('**/api/v1/payroll/worked-days*', async (route) => {
    const month = new URL(route.request().url()).searchParams.get('month') ?? '';
    await route.fulfill({
      json: {
        month,
        days: [
          { workerId: AN, date: `${month}-01`, minutes: 480, waiting: false },
          { workerId: AN, date: `${month}-02`, minutes: 240, waiting: false },
          { workerId: AN, date: `${month}-08`, minutes: 0, waiting: true },
        ],
        people: [
          {
            workerId: AN,
            workerName: 'An Example (demo)',
            employer: 'own',
            agency: null,
            startsOn: '2020-01-01',
            endsOn: null,
          },
        ],
      },
    });
  });
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Days for meal vouchers' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Days for meal vouchers');
  const row = page.locator(`[data-worker="${AN}"]`);
  await expect(row).toContainText('Days worked: 6');
  await expect(row.locator('[data-waiting]')).toContainText('3');
  await page.getByLabel('Normal hours a day of a full-time worker').fill('8');
  await page.getByLabel('Most days a full-time worker can work in the quarter').fill('65');
  await expect(row.locator('[data-by-hours]')).toHaveText('Vouchers by hours: 5');
  await page.getByLabel('Vouchers given per worker').fill('Example An (demo)\t4');
  await expect(row.locator('[data-given]')).toHaveText('Vouchers given: 4. That is 1 too few.');
  await expectNoAxeViolations(page);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download the list (CSV)' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^flie-meal-days-\d{4}-Q[1-4]\.csv$/);
  const text = await readFile(await file.path(), 'utf8');
  expect(text).toContain('An Example (demo)');
  expect(text).toContain('"vouchers given","difference"');
  await page.getByRole('button', { name: 'Previous quarter' }).click();
  await expect(row).toContainText('Days worked: 6');
  expect(problems).toEqual([]);
});
