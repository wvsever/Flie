import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC37, ADR 0084: the office records a reference to its global prevention plan.
test('the office records a prevention plan and removes it', async ({ page }, info) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  await page.getByRole('link', { name: /Prevention documents/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Prevention documents' })).toBeVisible();
  // The browser projects share one database, so each records its own period.
  const year = info.project.name.includes('mobile') ? 2010 : 2016;
  await page.getByLabel('First day').fill(`${String(year)}-01-01`);
  await expect(page.getByLabel('Last day')).toHaveValue(`${String(year + 4)}-12-31`);
  await page.getByLabel(/^Reference/).fill('SYNTH-GPP');
  await page.getByRole('button', { name: 'Record', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Global prevention plan recorded.');
  await expectNoAxeViolations(page);
  const row = page
    .getByRole('region', { name: 'Global prevention plan' })
    .getByRole('listitem')
    .filter({ hasText: `1 Jan ${String(year)}` });
  await row.getByRole('button').click();
  await expect(page.getByRole('status')).toContainText('removed');
  await expect(row).toHaveCount(0);
});
