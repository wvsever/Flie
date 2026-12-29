import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC35, ADR 0118: hours with a supplement and own tools are off until an administrator switches
// them on under Company choices.
test('an administrator switches the pay records on, records an hour and removes it', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings/choices');
  const card = page.getByRole('region', { name: 'Payroll office: extra records per worker' });
  await card.getByLabel('Hours of special, unhealthy or heavy work').check();
  await card.getByLabel('Whether the worker uses their own tools').check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.locator('[data-changed]')).toContainText('Alex Admin');

  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Hours with a supplement' }).click();
  const form = page.getByRole('region', { name: 'Record a day' });
  await form.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Kind of work').selectOption('breakers');
  await form.getByLabel('Time on that work').fill('1:30');
  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText('1:30');
  await expectNoAxeViolations(page);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download this month (CSV)' }).click();
  expect((await download).suggestedFilename()).toMatch(/^flie-supplements-\d{4}-\d{2}\.csv$/);
  await page.getByRole('button', { name: /^Remove for Robin Worker \(demo\): 1:30/ }).click();
  await expect(page.getByRole('status')).toContainText('Removed for Robin Worker (demo)');

  await page.goto('/payroll/own-tools');
  const tools = page.getByRole('region', { name: 'Record a worker’s tools' });
  await tools.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await tools.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText('Bricklayer');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: /^Remove for Robin Worker/ }).click();

  await page.goto('/settings/choices');
  await card.getByLabel('Hours of special, unhealthy or heavy work').uncheck();
  await card.getByLabel('Whether the worker uses their own tools').uncheck();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await page.goto('/payroll/supplement-hours');
  await expect(page.getByRole('note')).toContainText('does not record this');
});

test('a supervisor records hours for the crew from the site, and the office sees who did', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { paySpecialWork: true, siteSupplementEntry: true });
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/sites/8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01');
  await page.getByRole('link', { name: 'Hours with a supplement' }).click();
  const form = page.getByRole('region', { name: 'Record a day' });
  await form.getByLabel(/^Worker/).selectOption({ index: 1 });
  await form.getByLabel('Kind of work').selectOption('cutting-disc');
  await form.getByLabel('Time on that work').fill('2:15');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/site-supplement.png', fullPage: true });
  await form.getByRole('button', { name: 'Send to the office' }).click();
  await expect(page.getByRole('status')).toContainText('2:15');

  await page.context().clearCookies();
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll/supplement-hours');
  await expect(
    page.getByRole('listitem').filter({ hasText: 'Entered from the site by Sam' }).first(),
  ).toContainText('2:15');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: /^Remove for .*: 2:15/ }).click();
  await expect(page.getByRole('status')).toContainText('Removed for');
  await setCompanyChoices(baseURL, { paySpecialWork: false, siteSupplementEntry: false });
});

test('a worker reads their own hours on Today once the company shows them', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { paySpecialWork: true, workerOwnSupplements: true });
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll/supplement-hours');
  const form = page.getByRole('region', { name: 'Record a day' });
  await form.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Kind of work').selectOption('breakers');
  await form.getByLabel('Time on that work').fill('0:45');
  await form.getByRole('button', { name: 'Record' }).click();
  await expect(page.getByRole('status')).toContainText('0:45');

  await page.context().clearCookies();
  await signInAs(page, /Robin Worker/);
  await page.goto('/');
  const card = page.getByRole('region', { name: 'Your hours with a supplement' });
  await expect(card).toContainText('0:45 hours');
  await expectNoAxeViolations(page);
  await setCompanyChoices(baseURL, { paySpecialWork: false, workerOwnSupplements: false });
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(card).toHaveCount(0);
});
