import { readFile } from 'node:fs/promises';
import { syntheticUbl } from '../../frontend/src/app/testing/synthetic-ubl';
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
  // A credit note of the garage comes off the total.
  await form.getByLabel('Cost or money back').selectOption({ label: 'Money back' });
  await form.getByLabel('Vehicle', { exact: true }).selectOption({ label: van });
  await form.getByLabel('Kind').selectOption({ label: 'Tyres' });
  await form.getByLabel('Amount (€)').fill('20');
  await form.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-cost]').filter({ hasText: 'Money back' })).toContainText(
    '-€20.00',
  );
  // ADR 0215 amendment of 2 January 2027: what was done to the van, on one paper.
  await page.evaluate(() => {
    window.print = () => undefined;
  });
  const history = page.getByRole('region', { name: 'Service history of a vehicle' });
  await history.getByLabel('Vehicle', { exact: true }).selectOption({ label: van });
  await expect(history.locator('[data-history]')).toHaveCount(1);
  await expect(history.locator('[data-history]')).toContainText('42,500 km');
  await history.getByRole('button', { name: 'Print this history' }).click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('heading', { name: `Service history of ${van}` })).toBeVisible();
  await expect(page.locator('.print-area')).not.toContainText('€');
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await expect(total).toContainText('384.50');
  await expect(form.getByLabel('Cost or money back')).toHaveValue('cost');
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
  await expect(total).toContainText('64.50');
  expect(problems).toEqual([]);
});

// ADR 0215 amendment of 30 December 2026: a supplier invoice already in Flie starts the line.
test('a vehicle cost taken over from a supplier invoice', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks/supplier-invoices');
  await page.getByLabel('Invoice file (optional)').setInputFiles({
    name: 'synthetic.xml',
    mimeType: 'application/xml',
    buffer: Buffer.from(
      syntheticUbl({ number: 'SYNTH-GARAGE-1', replace: [['2026-12-01', belgianDay()]] }),
    ),
  });
  await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('1000.00');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('SYNTH-GARAGE-1 saved.');

  await page.goto('/vehicles');
  const van = 'Cost van (demo)';
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByText(van).first()).toBeVisible();
  await page.getByRole('link', { name: 'What vehicles cost' }).click();
  const form = page.getByRole('region', { name: 'Add a cost' });
  await form.getByRole('button', { name: 'Start from an invoice or receipt in Flie' }).click();
  const list = form.getByLabel('Invoice or receipt', { exact: true });
  const line = list.locator('option', { hasText: 'SYNTH-GARAGE-1' });
  await expect(line).toHaveCount(1);
  await list.selectOption((await line.getAttribute('value')) ?? '');
  await expect(form.getByLabel('Amount (€)')).toHaveValue('1000.00');
  await expect(form.getByText(/^Filled in below: .*SYNTH-GARAGE-1/)).toBeVisible();
  await expectNoAxeViolations(page);

  // One van's share of the invoice.
  await form.getByLabel('Vehicle', { exact: true }).selectOption({ label: van });
  await form.getByLabel('Kind').selectOption({ label: 'Servicing and repairs' });
  await form.getByLabel('Amount (€)').fill('400');
  await form.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(line).toContainText('€400.00 of it recorded');
  await expect(page.locator('[data-cost]').filter({ hasText: 'SYNTH-GARAGE-1' })).toContainText(
    '400.00',
  );
  // The rest goes to the next vehicle.
  await expect(form.getByText(/^€600\.00 of .*SYNTH-GARAGE-1 is not with a vehicle/)).toBeVisible();
  await expectNoAxeViolations(page);
  await form.getByRole('button', { name: 'Fill in the rest for another vehicle' }).click();
  await expect(form.getByLabel('Amount (€)')).toHaveValue('600.00');
  await expect(form.getByLabel('Kind')).toHaveValue('service');
  await form.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(form.getByText(/^All of .*SYNTH-GARAGE-1 is with a vehicle now/)).toBeVisible();
  await expect(line).toContainText('looks recorded already');
  expect(problems).toEqual([]);
});

// ADR 0215, second amendment of 1 January 2027: the file's total against the recorded invoice.
test('a fuel card file beside its supplier invoice', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks/supplier-invoices');
  await page.getByLabel('Invoice file (optional)').setInputFiles({
    name: 'synthetic.xml',
    mimeType: 'application/xml',
    buffer: Buffer.from(
      syntheticUbl({ number: 'SYNTH-FUEL-1', replace: [['2026-12-01', belgianDay()]] }),
    ),
  });
  await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('1000.00');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('SYNTH-FUEL-1 saved.');

  await page.goto('/vehicle-costs/file');
  const day = belgianDay().split('-').reverse().join('/');
  await page.getByLabel('File of the card company (CSV)').setInputFiles({
    name: 'synthetic-card.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(
      ['Datum;Kaart;Netto;Bruto', `${day};SYNTH-CARD-8;990,00;1210,00`].join('\r\n'),
    ),
  });
  await page.getByRole('button', { name: 'Compare with the supplier invoice in Flie' }).click();
  const list = page.getByLabel('Supplier invoice', { exact: true });
  const option = list.locator('option', { hasText: 'SYNTH-FUEL-1' });
  await expect(option).toHaveCount(1);
  await list.selectOption((await option.getAttribute('value')) ?? '');
  const answer = page.locator('[data-invoice-answer]');
  await expect(answer).toContainText('The invoice is €10.00 higher than the file');
  await expect(page.getByLabel('Supplier or invoice number (optional)')).toHaveValue(
    /SYNTH-FUEL-1$/,
  );
  await page.getByLabel('Amount without VAT').selectOption({ label: 'Bruto' });
  await expect(answer).toContainText('that is the invoice with VAT');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});

// ADR 0215 amendment of 31 December 2026: the file beside a fuel card's invoice, invented here.
test('a fuel card file becomes one line per vehicle and month', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicles');
  const van = 'Cost van (demo)';
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByText(van).first()).toBeVisible();
  await page.getByRole('link', { name: 'What vehicles cost' }).click();
  await page.getByRole('link', { name: 'Costs from a fuel card file' }).click();
  const day = belgianDay().split('-').reverse().join('/');
  const file = {
    name: 'synthetic-card.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(
      [
        'Transactiedatum;Nummerplaat;Bedrag excl. btw;Kilometerstand;Bestuurder',
        `${day} 08:12;Cost van (demo);50,25;41.200;Synthetic Driver`,
        `${day} 17:40;SYNTH-CARD-7;30,00;;Synthetic Driver`,
        ';;80,25;;',
      ].join('\r\n'),
    ),
  };
  await page.getByLabel('File of the card company (CSV)').setInputFiles(file);
  const line = page.locator('[data-fuel]').filter({ hasText: van });
  await expect(line).toContainText('50.25');
  await page.getByLabel(/^SYNTH-CARD-7/).selectOption({ label: van });
  await expect(line).toContainText('80.25');
  await expect(line).toContainText('41,200 km');
  await expect(page.getByText('Synthetic Driver')).toHaveCount(0);
  await page.getByLabel('Remember the vehicles I chose for the next file').check();
  await page.getByLabel('Supplier or invoice number (optional)').fill('SYNTH-CARD-INV');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/fuel-file.png', fullPage: true });
  await page.getByRole('button', { name: 'Save the chosen lines' }).click();
  await expect(page.getByRole('status')).toContainText('Lines saved.');
  await expect(line).toContainText('Recorded already');
  await expect(page.locator('[data-card]').filter({ hasText: van })).toBeVisible();
  await expectNoAxeViolations(page);
  // The next file: the card's vehicle is filled in.
  await page.reload();
  await page.getByLabel('File of the card company (CSV)').setInputFiles(file);
  await expect(page.getByLabel(/^SYNTH-CARD-7/).locator('option:checked')).toHaveText(van);
  await expect(line).toContainText('80.25');
  page.once('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: `Remove the card of ${van}` }).click();
  await expect(page.locator('[data-card]').filter({ hasText: van })).toHaveCount(0);
  await page.getByRole('link', { name: 'What vehicles cost' }).click();
  await expect(page.locator('[data-cost]').filter({ hasText: 'SYNTH-CARD-INV' })).toContainText(
    '80.25',
  );
  expect(problems).toEqual([]);
});
