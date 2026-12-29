import { syntheticUbl } from '../../frontend/src/app/testing/synthetic-ubl';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

function companyNumber(): string {
  const body = `0${String(Date.now() % 10_000_000).padStart(7, '0')}`;
  return `${body}${String(97 - (Number(body) % 97)).padStart(2, '0')}`;
}

// BC38, ADR 0080: a received invoice file, read in the browser, recorded once, linked to a project
// and taken to Before a payment. Both projects may share one database, so each has its own number.
test('the office records a received invoice once and starts its payment', async ({
  page,
}, testInfo) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks');
  await page.getByRole('link', { name: 'Invoices you received from suppliers' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Supplier invoices' })).toBeVisible();

  const number = `SYNTH-${testInfo.project.name}-${String(Date.now()).slice(-6)}`;
  const company = companyNumber();
  const sent: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') sent.push(request.url());
  });
  const open = () =>
    page.getByLabel('Invoice file (optional)').setInputFiles({
      name: 'synthetic.xml',
      mimeType: 'application/xml',
      buffer: Buffer.from(
        syntheticUbl({
          number,
          replace: [
            ['BE0876543270', `BE${company}`],
            ['>0876543270<', `>${company}<`],
          ],
        }),
      ),
    });
  await open();
  await expect(page.locator('[data-addressed]')).toContainText('Builders Example (synthetic)');
  await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('1000.00');
  expect(sent).toEqual([]);
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText(`${number} saved.`);

  // The same file again is refused.
  await open();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('This document is already recorded');

  const project = page.getByLabel(`Project of ${number}`);
  await project.selectOption({ index: 1 });
  await expect(page.getByRole('status')).toContainText(`Project of ${number} saved.`);
  await expectNoAxeViolations(page);

  // The PDF the supplier sent, stored encrypted and only downloaded.
  const line = page.locator(`[data-invoice="${number}"]`);
  await line.getByText(/^\s*Add the invoice as a PDF or scan/).click();
  await line.getByLabel(/^File for Roofing Example/).setInputFiles({
    name: 'invoice.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic invoice'),
  });
  const paper = line.getByRole('link', { name: /^Download PDF/ });
  await expect(paper).toBeVisible();
  const saved = page.waitForEvent('download');
  await paper.click();
  expect((await saved).suggestedFilename()).toMatch(/\.pdf$/);
  await expectNoAxeViolations(page);

  // The supplier is in no chain and was never checked: record a check first.
  await page.getByRole('link', { name: /^Record a check for Roofing Example/ }).click();
  const check = page.getByRole('form', { name: 'Record a check' });
  await check.getByLabel('What the service reported').selectOption('obligation');
  await check.getByRole('button', { name: 'Save the check' }).click();
  await expect(check.getByRole('status')).toContainText('Check recorded.');

  await page.goto('/withholding-checks/supplier-invoices');
  await page.getByRole('button', { name: `Before you pay ${number}` }).click();
  await expect(page).toHaveURL(new RegExp(`/before-payment\\?number=${company}$`));
  const proposal = page.getByRole('form', { name: 'Proposed withholding' });
  await expect(proposal.getByLabel('Invoice number (optional)')).toHaveValue(number);
  await expect(proposal.getByLabel('This payment, without VAT')).toHaveValue('1000.00');

  await page.goto('/withholding-checks/supplier-invoices');
  page.once('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: `Remove ${number}` }).click();
  await expect(page.getByRole('status')).toContainText(`${number} removed.`);
});

// BC38, ADR 0185: the tests' server has a mock provider with three invented documents, the first
// two the same invoice.
test('the office records an invoice from the Peppol provider and sets the double one aside', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks/supplier-invoices');
  const inbox = page.getByRole('region', { name: 'From your Peppol provider' });
  await inbox.getByRole('button', { name: 'Look for new invoices' }).click();
  const waiting = inbox.getByRole('listitem');
  await expect(waiting).toHaveCount(3);
  await expectNoAxeViolations(page);
  await inbox.getByRole('button', { name: 'Open mock-in-1' }).click();
  await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('400.00');
  await expect(page.locator('[data-missing]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('MOCK-2026-1 saved.');
  await expect(waiting).toHaveCount(2);

  await inbox.getByRole('button', { name: 'Open mock-in-2' }).click();
  await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('400.00');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('This document is already recorded');
  page.once('dialog', (dialog) => void dialog.accept());
  await inbox.getByRole('button', { name: 'Set mock-in-2 aside' }).click();
  await expect(waiting).toHaveCount(1);
});

test('a supervisor cannot open supplier invoices', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/withholding-checks/supplier-invoices');
  await expect(page.getByRole('heading', { name: 'Supplier invoices' })).toHaveCount(0);
});
