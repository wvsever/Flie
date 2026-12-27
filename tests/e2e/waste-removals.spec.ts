import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC52, ADR 0115: waste removals per site are off until an administrator switches them on; then the
// site's supervisor records a load, and the receipt when it comes.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('a supervisor records a load without its receipt, then adds the receipt', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  await expect(page.getByRole('region', { name: 'Hazardous products here' })).toBeVisible();
  const card = page.getByRole('region', { name: 'Waste removals' });
  await expect(card).toHaveCount(0);
  await page.goto('/settings/choices');
  const choice = page.getByRole('region', { name: 'Waste removals per site' });
  await choice.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  await expect(page.getByRole('status').first()).toBeVisible();

  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  await card.getByText('Record a removal').click();
  await card.getByLabel('Kind of waste').selectOption({ label: 'Rubble' });
  await card.getByLabel('Weight in kilograms').fill('1250');
  await card.getByLabel('Name of the collector').fill('Example Containers');
  await expectNoAxeViolations(page);
  await card.getByRole('button', { name: 'Record removal' }).click();
  await expect(card.getByRole('status')).toContainText('Removal saved.');
  await expect(card.getByRole('note')).toContainText('Lines without a receipt recorded: 1.');

  await card.getByRole('button', { name: /^Change Rubble/ }).click();
  await card.getByLabel('Paper received').selectOption({ label: 'Receipt' });
  await card.getByLabel('Number on the paper').fill('SYNTH-1');
  await card.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(card.getByRole('note')).toHaveCount(0);
  await expect(card.getByRole('listitem').first()).toContainText('Receipt SYNTH-1');
  await expect(card.getByRole('button', { name: /^Remove/ })).toHaveCount(0);

  await card.getByText('Download the register').click();
  const download = page.waitForEvent('download');
  await card.getByRole('button', { name: 'Download (1)' }).click();
  const csv = await readFile(await (await download).path(), 'utf8');
  expect(csv).toContain('"1.25"');
  expect(csv).toContain('"Not recorded"');
  await expectNoAxeViolations(page);

  // The office adds the PDF the collector sent, stored encrypted and only downloaded.
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  const line = card.locator('[data-removal]').first();
  await line.getByText(/^\s*Add the receipt as a PDF or scan/).click();
  await line.getByLabel(/^File for Rubble/).setInputFiles({
    name: 'receipt.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic receipt'),
  });
  const receipt = line.getByRole('link', { name: /^Download PDF.* of Rubble/ });
  await expect(receipt).toBeVisible();
  const saved = page.waitForEvent('download');
  await receipt.click();
  expect((await saved).suggestedFilename()).toMatch(/^waste-rubble-.*\.pdf$/);
  await expectNoAxeViolations(page);
});
