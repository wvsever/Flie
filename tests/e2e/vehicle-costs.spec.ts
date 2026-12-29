import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC45, ADR 0215: what a vehicle costs. The van and the invoice are invented.
test('vehicle costs: two invoices, the total, the file and a removal', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicles');
  const van = 'Cost van (demo)';
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByText(van).first()).toBeVisible();
  await page.getByRole('link', { name: 'What vehicles cost' }).click();

  const form = page.getByRole('region', { name: 'Add a cost' });
  const add = async (kind: string, amount: string, reading: string): Promise<void> => {
    await form.getByLabel('Vehicle', { exact: true }).selectOption({ label: van });
    await form.getByLabel('Kind').selectOption({ label: kind });
    await form.getByLabel('Amount (€)').fill(amount);
    await form.getByLabel('Odometer reading (optional)').fill(reading);
    await form.getByLabel('Supplier or invoice number (optional)').fill('SYNTH-INV');
    await form.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.locator('[data-cost]').filter({ hasText: kind })).toBeVisible();
  };
  await add('Fuel or charging', '84,50', '41000');
  await add('Servicing and repairs', '320', '42500');
  const total = page.locator('[data-total]').filter({ hasText: van });
  await expect(total).toContainText('404.50');
  await expect(total).toContainText('1,500 km');
  await expectNoAxeViolations(page);

  const saved = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download this year as a file (CSV)' }).click();
  const file = await saved;
  expect(file.suggestedFilename()).toBe(`vehicle-costs-${belgianDay().slice(0, 4)}.csv`);
  expect(await readFile(await file.path(), 'utf8')).toContain('"service","320","EUR","42500","km"');

  page.on('dialog', (dialog) => void dialog.accept());
  await page
    .locator('[data-cost]')
    .filter({ hasText: 'Servicing and repairs' })
    .getByRole('button', { name: /^Remove/ })
    .click();
  await expect(total).toContainText('84.50');
  expect(problems).toEqual([]);
});
