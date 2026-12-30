import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC37, ADR 0111: the register of equipment inspections is off until an administrator switches it
// on under Company choices; then the Dossier links to it and the site's inspection dossier shows it.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('an administrator switches the register on and records an inspection', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/equipment-inspections');
  await expect(page.getByRole('note')).toContainText('does not keep this register');
  await page.getByRole('link', { name: 'Company choices' }).click();
  const card = page.getByRole('region', { name: 'Equipment inspections' });
  await card.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await card.getByRole('link', { name: 'Open the register' }).click();

  await page.getByLabel('Equipment', { exact: true }).fill('Tower crane 2');
  await page.getByLabel('Inspected by').fill('Example Inspections (demo)');
  await page.getByLabel('What the report says').selectOption({ label: 'Remarks to deal with' });
  await page.getByLabel('Site (optional)').selectOption(HARBOUR);
  await page.getByRole('button', { name: 'Record inspection' }).click();
  await expect(page.getByRole('status')).toContainText('Inspection recorded.');
  const list = page.getByRole('region', { name: 'Recorded inspections' });
  await expect(list.getByRole('listitem')).toContainText('Remarks to deal with');
  // The report itself, stored encrypted and only downloaded.
  await list.getByText('Add the report itself').click();
  await list.getByLabel(/^File for Tower crane 2/).setInputFiles({
    name: 'report.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic report'),
  });
  const report = list.getByRole('link', { name: /^Download PDF.* of Tower crane 2/ });
  await expect(report).toBeVisible();
  const download = page.waitForEvent('download');
  await report.click();
  expect((await download).suggestedFilename()).toMatch(/^Tower-crane-2-.*\.pdf$/);
  await expectNoAxeViolations(page);

  await page.goto(`/sites/${HARBOUR}/inspection`);
  await page.getByRole('button', { name: 'Make the dossier' }).click();
  await expect(page.getByRole('region', { name: 'Recorded', exact: true })).toContainText(
    'Tower crane 2',
  );

  // The site's supervisor reads what the report says, with the tools of the site.
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}/tools`);
  const reports = page.getByRole('region', { name: 'What the inspection reports say' });
  await expect(reports.getByRole('listitem')).toContainText('Remarks to deal with');
  await expectNoAxeViolations(page);
  await signInAs(page, /Alex Admin/);

  // From the tools list: the name is filled in, and the next day goes back to the tool.
  await page.goto('/tools');
  await page.getByLabel('Name', { exact: true }).fill('Chain hoist (demo)');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toBeVisible();
  await page.goto('/equipment-inspections');
  await page.getByLabel('From the tools list (optional)').selectOption('Chain hoist (demo)');
  await expect(page.getByLabel('Equipment', { exact: true })).toHaveValue('Chain hoist (demo)');
  await page.getByLabel('Inspected by').fill('Example Inspections (demo)');
  await page.locator('#equipment-next').fill('2099-04-01');
  await page.getByRole('button', { name: 'Record inspection' }).click();
  await expect(page.getByRole('status')).toContainText('The tools list has');
  await expectNoAxeViolations(page);
  await page.goto('/tools');
  await expect(page.getByRole('listitem').filter({ hasText: 'Chain hoist (demo)' })).toContainText(
    '2099',
  );

  // Placed on the site afterwards: its report goes along, though it names no site.
  const hoist = page.getByRole('listitem').filter({ hasText: 'Chain hoist (demo)' });
  await hoist.getByRole('button', { name: /^Change/ }).click();
  // The form starts again with the tool's own values: choose the site after that.
  await expect(page.locator('#tool-name')).toHaveValue('Chain hoist (demo)');
  await page.locator('#tool-worksiteId').selectOption(HARBOUR);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(hoist).toContainText('Harbour');
  await page.goto(`/sites/${HARBOUR}/tools`);
  await expect(reports.getByRole('listitem').filter({ hasText: 'Chain hoist' })).toBeVisible();

  // Off again: hidden, not deleted.
  await page.goto('/settings/choices');
  await card.getByLabel(/^No:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(card.getByRole('link')).toHaveCount(0);
});

test('a supervisor is refused', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  expect(
    await page.evaluate(async () => (await fetch('/api/v1/equipment-inspections')).status),
  ).toBe(403);
});
