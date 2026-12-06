import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// ADR 0045 amendment: the invoices for a period, for an inspector's request, built and checked
// in the browser. Synthetic data only.

/** A real 1×1 PNG. */
const PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

test('an administrator downloads the invoices of a period, each file checked against its hash', async ({
  browser,
  page,
}) => {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(),
  );

  // A worker sends a receipt today and their supervisor approves it, through the API.
  const workerContext = await browser.newContext();
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  const receipt = await worker.evaluate(
    async ({ png, day }) => {
      const sites = (await (await fetch('/api/v1/expense-receipts/sites')).json()) as {
        periods: { worksiteId: string; from: string; to: string }[];
      };
      const site = sites.periods.find((period) => period.from <= day && day <= period.to);
      if (site === undefined) throw new Error('no site today');
      const id = crypto.randomUUID();
      const bytes = Uint8Array.from(atob(png), (char) => char.charCodeAt(0));
      const form = new FormData();
      form.set(
        'receipt',
        JSON.stringify({
          id,
          worksiteId: site.worksiteId,
          spentOn: day,
          amountCents: 1234,
          category: 'parking',
          note: 'Inspector export (demo)',
        }),
      );
      form.set('image', new Blob([bytes], { type: 'image/png' }), 'receipt.png');
      const response = await fetch('/api/v1/expense-receipts', { method: 'POST', body: form });
      if (response.status !== 201) throw new Error(await response.text());
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
      return { id, sha256: [...digest].map((b) => b.toString(16).padStart(2, '0')).join('') };
    },
    { png: PNG_BASE64, day: today },
  );
  await workerContext.close();

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  const approved = await supervisor.evaluate(async (id) => {
    const response = await fetch(`/api/v1/expense-receipts/${id}/decision`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // The approver fills in the supplier and invoice number (ADR 0037 amendment).
      body: JSON.stringify({
        decision: 'approve',
        version: 1,
        supplierName: 'Quayside Parking (demo)',
        invoiceNumber: 'QP-E2E-1',
      }),
    });
    return response.status;
  }, receipt.id);
  expect(approved).toBe(200);
  // A supervisor cannot open the export.
  await supervisor.goto('/settings/invoices');
  await expect(
    supervisor.getByRole('heading', { level: 1, name: 'Invoices for a period' }),
  ).toHaveCount(0);
  await supervisorContext.close();

  // The administrator finds it from the receipts page, where the accountant's file is.
  await signInAs(page, /Alex Admin/);
  await page.goto('/expense-receipts');
  await page.getByRole('link', { name: /Invoices for a period, for an inspector/ }).click();
  await expect(page).toHaveURL(/\/settings\/invoices$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Invoices for a period' }),
  ).toBeVisible();
  await expect(page.getByRole('region', { name: 'The invoice archive' })).toContainText(
    'The export holds what Flie has, either way.',
  );
  await page.getByLabel('Paid from').fill(today);
  await page.getByLabel('Paid until').fill(today);
  await expectNoAxeViolations(page);

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Build the export' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe(`flie-invoices-${today}-${today}.zip`);
  const zip = await readFile(await file.path());
  // Stored without compression: the original PNG and the index are in the zip as they are.
  expect(zip.subarray(0, 4).toString('latin1')).toBe('PK\u0003\u0004');
  expect(zip.includes(Buffer.from(PNG_BASE64, 'base64'))).toBe(true);
  const text = zip.toString('utf8');
  expect(text).toContain('index.csv');
  expect(text).toContain(`invoices/${today}_${receipt.id}.png`);
  expect(text).toContain(`"${receipt.sha256}","${receipt.sha256}","yes"`);
  expect(text).toContain('"Quayside Parking (demo)","QP-E2E-1"');
  await expect(
    page.locator('[data-invoice-list] tr').filter({ hasText: 'QP-E2E-1' }),
  ).toContainText('Quayside Parking (demo)');
  await expect(
    page.getByText(/Downloaded flie-invoices-.*Invoices listed: \d+; files in the zip: \d+/),
  ).toBeVisible();
  await expectNoAxeViolations(page);

  // Also reachable from the invoice archive card on Company choices.
  await page.goto('/settings/choices');
  await expect(
    page
      .getByRole('region', { name: /Flie as the company’s archive/ })
      .getByRole('link', { name: 'Invoices for a period' }),
  ).toHaveAttribute('href', '/settings/invoices');
});
