import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// Work away from home (BC35, ADR 0214) against the real server, which has a test key. Synthetic data.
test.use({ freshDataPerTest: true });

test('days away from home: recorded, downloaded and removed', async ({ page, baseURL }) => {
  await setCompanyChoices(baseURL, { awayStays: true });
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Work away from home' }).click();
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await page.getByLabel('First day').fill('2026-01-12');
  await page.getByLabel('Last day').fill('2026-01-16');
  await page.getByLabel('Working days').fill('5');
  await page.getByLabel('Lodging', { exact: true }).selectOption('We provided it');
  await page.getByLabel('Meals', { exact: true }).selectOption('We pay the amount per working day');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  // The page moved to the month that was filled in.
  await expect(page.locator('#stay-month')).toHaveValue('2026-01');
  const row = page.locator('[data-stay]');
  await expect(row).toContainText('Robin Worker (demo)');
  await expect(row).toContainText('working days: 5');
  await expect(row.locator('[data-worked]')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download the month (CSV)' }).click();
  expect((await downloaded).suggestedFilename()).toBe('flie-away-from-home-2026-01.csv');

  await page.getByRole('button', { name: /^Remove Robin Worker/ }).click();
  await page.getByRole('button', { name: /^Yes, remove Robin Worker/ }).click();
  await expect(page.locator('#register-notice')).toHaveText('Removed.');
  await expect(row).toHaveCount(0);
});
