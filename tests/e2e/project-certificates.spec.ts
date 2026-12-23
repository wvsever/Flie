import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC40, ADR 0079: the office keeps a project's certificate checklist on the sites page.
test('the office records, marks and removes certificates of a project', async ({ page }, info) => {
  // Each browser project makes its own project, since they share one database.
  const label = `Certificates ${info.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  const projects = page.locator('section[aria-labelledby="projects-heading"]');
  await projects.locator('#project-label').fill(label);
  await projects.locator('form.form-row button[type=submit]').click();
  const row = projects.getByRole('listitem').filter({ hasText: label });
  await row.getByText('Certificates and warranties').click();
  await expect(row).toContainText('0 present, 0 not applicable, 7 not recorded');

  await row.getByRole('button', { name: 'Record: Electrical inspection report' }).click();
  await expect(row.getByLabel('Reference (optional)')).toBeFocused();
  await row.getByLabel('Reference (optional)').fill('SYNTH-EL-9');
  await row.getByLabel(/^Issued by/).fill('Inspection body (demo)');
  await row.getByLabel('Date (optional)').fill('2026-05-04');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Present · SYNTH-EL-9 · Inspection body (demo) · 4 May 2026');

  await row.getByRole('button', { name: 'Not applicable: Demolition certificate' }).click();
  await expect(row).toContainText('1 present, 1 not applicable, 5 not recorded');
  await row.getByRole('button', { name: 'Add a warranty' }).click();
  await row.getByLabel('Name of the warranty or document').fill('Roof');
  await row.getByRole('button', { name: 'Save' }).click();
  await expect(row).toContainText('Warranty: Roof');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  await row.getByRole('button', { name: 'Remove: Warranty: Roof' }).click();
  await expect(row.getByRole('status')).toContainText('Removed: Warranty: Roof.');
  await expect(row).toContainText('1 present, 1 not applicable, 5 not recorded');
});
