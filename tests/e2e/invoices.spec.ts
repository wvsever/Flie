import { readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// B3, ADR 0068: two progress claims and a correcting credit note, each approved hour billed once
// and each number given once. Synthetic data only; nothing is sent anywhere.
const HARBOUR_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

/** A contract value on the project, a worker with eight approved hours there last week. */
async function approveHours(page: Page, workerName: string): Promise<void> {
  await page.evaluate(
    async ([project, site, worker]) => {
      const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
        const response = await fetch(`/api/v1${path}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
        return response.json();
      };
      const { projects } = (await (await fetch('/api/v1/projects')).json()) as {
        projects: { id: string; version: number }[];
      };
      const version = projects.find((p) => p.id === project)?.version;
      await send('PATCH', `/projects/${project}`, { version, contractValueExclVatEur: 120000 });
      const { id: employerId } = (await send('POST', '/employers', {
        displayName: `Own crew ${worker}`,
      })) as { id: string };
      const { id: workerId } = (await send('POST', '/workers', {
        displayName: worker,
        employerId,
        startsOn: '2026-01-05',
      })) as { id: string };
      const now = new Date();
      now.setUTCDate(now.getUTCDate() - 7 - ((now.getUTCDay() + 6) % 7));
      const week = now.toISOString().slice(0, 10);
      const tuesday = new Date(Date.parse(week) + 86_400_000).toISOString().slice(0, 10);
      for (const [type, time] of [
        ['start', '07:00'],
        ['stop', '15:00'],
      ] as const)
        await send('POST', '/timesheets/corrections', {
          id: crypto.randomUUID(),
          workerId,
          kind: 'add',
          type,
          occurredAt: `${tuesday}T${time}:00.000Z`,
          worksiteId: type === 'start' ? site : null,
          reason: 'Paper week sheet (demo)',
        });
      const { timesheets } = (await (await fetch(`/api/v1/timesheets?week=${week}`)).json()) as {
        timesheets: { workerId: string; revision: string }[];
      };
      const revision = timesheets.find((row) => row.workerId === workerId)?.revision;
      await send('POST', '/timesheets/approve', { workerId, week, revision });
    },
    [HARBOUR_PROJECT, HARBOUR_SITE, workerName] as const,
  );
}

test('an administrator bills two progress claims and corrects one with a credit note', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const workerName = `Jo ${tag} (demo)`;
  await approveHours(page, workerName);

  // The page is in the administrator's menu.
  await page.goto('/invoices');
  await expect(page.getByRole('heading', { level: 1, name: 'Invoices' })).toBeVisible();
  await expect(page.getByText('Add your seller details and at least one tax code')).toBeVisible();
  await page.getByLabel('Company name').fill('Flie Demo Builders');
  await page.getByLabel('Your VAT number').fill('BE 0999.999.922');
  await page.getByRole('button', { name: 'Save your details' }).click();
  await expect(page.getByLabel('Company name')).toHaveValue('Flie Demo Builders');
  await page.getByLabel('Label').fill('21% (demo)');
  await page.getByLabel('Rate (%)').fill('21');
  await page.getByRole('button', { name: 'Add tax code' }).click();
  await expect(page.getByText('21% (demo) ·')).toBeVisible();
  await expectNoAxeViolations(page);

  /** Starts a draft for Harbour Lane and opens it. */
  const startDraft = async (vatNumber = ''): Promise<void> => {
    await page.goto('/invoices');
    await page.getByLabel('Project').selectOption({ label: 'Harbour Lane renovation (demo)' });
    await page.getByLabel('Customer', { exact: true }).fill('Example Client NV (demo)');
    await page.getByLabel('Address').first().fill('2 Client Road\n9999 Exampletown');
    await page.getByLabel('Customer VAT number (if any)').fill(vatNumber);
    await page.getByLabel('Payment term in days').fill('30');
    await page.getByRole('button', { name: 'Start the draft' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Invoice (draft, no number yet)' }),
    ).toBeVisible();
  };
  const addProgress = async (share: string): Promise<void> => {
    await page.getByLabel('What to bill').selectOption('progress');
    await page.getByLabel('Share of the contract value').fill(share);
    await page.getByRole('button', { name: 'Add line' }).click();
  };
  const issue = async (): Promise<string> => {
    page.once('dialog', (dialog) => void dialog.accept());
    await page.getByRole('button', { name: 'Issue with the next number' }).click();
    await expect(page.getByRole('status')).toContainText('Flie has not sent it to anyone');
    return (await page.getByRole('heading', { level: 1 }).textContent()) ?? '';
  };

  // Claim 1: 30% and five of the eight approved hours.
  await startDraft();
  await addProgress('30%');
  await expect(page.getByText('Progress claim: 30% · €36,000.00')).toBeVisible();
  await page.getByLabel('What to bill').selectOption('labour');
  const weekOption = page.getByLabel('Worker and week').locator('option', { hasText: workerName });
  await page
    .getByLabel('Worker and week')
    .selectOption((await weekOption.getAttribute('value')) ?? '');
  await page.getByLabel('Hours to bill').fill('5');
  await page.getByLabel('Hourly rate in euro').fill('45');
  await page.getByRole('button', { name: 'Add line' }).click();
  await expect(page.getByText(/· €225\.00$/)).toBeVisible();
  const sheet = page.locator('.invoice-doc');
  await expect(sheet).toContainText('Total including tax€43,832.25');
  // What the VAT rules ask an invoice to state: the seller's address was left empty, which does
  // not stop the office from issuing it (BC38).
  const particulars = page.getByRole('region', { name: 'What the invoice must state' });
  await expect(particulars).toContainText('Missing: 1.');
  await expect(particulars).toContainText('Your name and address (art. 5, § 1, 2°)');
  await particulars.getByText('Show the rest of the list').click();
  await expect(particulars).toContainText('if the customer has one (art. 5, § 1, 3°)');
  await expectNoAxeViolations(page);
  const eInvoice = page.getByRole('region', { name: 'Structured e-invoice' });
  await expect(eInvoice).toContainText('no VAT number on the invoice');
  const first = await issue();
  expect(first).toMatch(/^Invoice \d{4}-0001$/);

  // The seller's address is added now; the first invoice keeps what it was issued with. The saved
  // details arrive late: the form waits for them, so nobody types into fields they then replace.
  await page.route('**/api/v1/invoices', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  await page.goto('/invoices');
  await page.locator('[name="sellerAddress"]').fill('1 Example Street\n9999 Exampletown');
  const saved = page.waitForResponse((response) => response.url().endsWith('/invoice-settings'));
  await page.getByRole('button', { name: 'Save your details' }).click();
  expect((await saved).ok()).toBe(true);
  await page.unroute('**/api/v1/invoices');

  // Claim 2: 25%; only three hours are left to bill.
  await startDraft('BE 0888.888.895');
  await addProgress('25%');
  await expect(sheet).toContainText('Claimed on earlier invoices€36,000.00');
  await page.getByLabel('What to bill').selectOption('labour');
  const week = page.getByLabel('Worker and week');
  await expect(week.locator('option', { hasText: workerName })).toContainText('3:00 not billed');
  await page.getByLabel('Hours to bill').fill('4');
  await page.getByLabel('Hourly rate in euro').fill('45');
  await page.getByRole('button', { name: 'Add line' }).click();
  await expect(page.getByRole('alert')).toContainText('more than is left to bill');
  await page.getByLabel('Hours to bill').fill('3');
  await page.getByLabel('Hourly rate in euro').fill('45');
  await page.getByRole('button', { name: 'Add line' }).click();
  await expect(page.getByText(/· €135\.00$/)).toBeVisible();
  const second = await issue();
  expect(second).toMatch(/^Invoice \d{4}-0002$/);
  // A later progress claim refers to the earlier one (royal decree no. 1, art. 5, § 1, 11°), and
  // with the company's invoice archive off (the default) the page says Flie is not the archive.
  await expect(sheet).toContainText(/Earlier invoices for this contract: \d{4}-0001\./);
  await expect(page.getByText('Flie is not your invoice archive')).toBeVisible();
  // Between Belgian businesses the page offers the structured file, once nothing is missing
  // (BC38, ADR 0092). The browser makes it.
  await expect(eInvoice.getByRole('listitem')).toHaveText('The customer’s reference');
  const makeFile = eInvoice.getByRole('button', { name: 'Download the e-invoice file' });
  await expect(makeFile).toBeDisabled();
  await eInvoice.getByLabel('Reference your customer asked for').fill('Order 7 (demo)');
  const waiting = page.waitForEvent('download');
  await makeFile.click();
  const file = await readFile(await (await waiting).path(), 'utf8');
  expect(file).toContain('<cbc:BuyerReference>Order 7 (demo)</cbc:BuyerReference>');
  expect(file).toContain('<cbc:EndpointID schemeID="0208">0888888895</cbc:EndpointID>');
  expect(file).toContain('<cbc:TaxExclusiveAmount currencyID="EUR">30135.00<');
  await expectNoAxeViolations(page);
  // The tests' server has a mock provider, which sends nothing (ADR 0184). The first try gets no
  // answer, so the page does not call the invoice sent; the same file goes again.
  await expect(eInvoice).toContainText('nothing leaves this installation');
  await eInvoice.getByLabel('Reference your customer asked for').fill('Order 7 MOCK-OUTAGE');
  await eInvoice.getByRole('button', { name: 'Send to the customer' }).click();
  await expect(eInvoice).toContainText('You cannot take it back');
  await eInvoice.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(eInvoice).toContainText('it may or may not have been sent');
  await expect(eInvoice.getByRole('button', { name: 'Send to the customer' })).toHaveCount(0);
  await eInvoice.getByRole('button', { name: 'Try again' }).click();
  await expect(eInvoice).toContainText('Your provider took it.');
  await eInvoice.getByRole('button', { name: 'Ask what happened' }).click();
  await expect(eInvoice).toContainText('Delivered to the customer’s provider.');
  await expectNoAxeViolations(page);

  // A correcting credit note for the three hours, which frees them again.
  await page.getByRole('button', { name: 'Correct with a credit note' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Credit note (draft, no number yet)' }),
  ).toBeVisible();
  await page.getByRole('button', { name: /^Credit Labour, week of/ }).click();
  await expect(page.getByText(/· -€135\.00$/).first()).toBeVisible();
  const credit = await issue();
  expect(credit).toMatch(/^Credit note C\d{4}-0001$/);
  await expect(sheet).toContainText(/Corrects invoice \d{4}-0002\./);
  await expectNoAxeViolations(page);

  // A company whose provider has no interface loads the file there itself and notes it (ADR 0205).
  const connect = (method: string, body: unknown): Promise<void> =>
    page.evaluate(
      async ([verb, facts]) => {
        const response = await fetch('/api/v1/e-invoice-connection', {
          method: verb,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(facts),
        });
        if (!response.ok) throw new Error(String(response.status));
      },
      [method, body] as const,
    );
  await connect('PUT', { provider: 'hand', label: 'Example Portal (demo)', version: 0 });
  await page.reload();
  await eInvoice.getByLabel('Reference your customer asked for').fill('Order 7 (demo)');
  await eInvoice.getByRole('button', { name: 'I loaded it at Example Portal (demo)' }).click();
  await eInvoice.getByRole('button', { name: 'Yes, note it' }).click();
  await expect(eInvoice).toContainText('Your provider took it.');
  await expect(eInvoice.getByRole('button', { name: 'It did not arrive' })).toBeVisible();
  await expectNoAxeViolations(page);
  await connect('DELETE', { version: 1 });

  // Back on the list: three numbers, no gap; the corrected hours are billable again.
  await page.getByRole('link', { name: 'All invoices' }).click();
  await expect(page.getByRole('link', { name: /^Invoice \d{4}-0001$/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /^Invoice \d{4}-0002$/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /^Credit note C\d{4}-0001$/ })).toBeVisible();

  // The register of credit notes the VAT rules ask for, and the invoices of the year (BC10).
  await page.getByRole('link', { name: 'Registers of issued documents' }).click();
  const entry = page.getByRole('row', { name: /C\d{4}-0001/ });
  await expect(entry).toContainText(/\d{4}-0002 of /);
  await expect(entry).toContainText('-€28.35');
  await expectNoAxeViolations(page);
  const csv = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download as a CSV file' }).click();
  expect(await readFile(await (await csv).path(), 'utf8')).toContain(
    '"-135","-28.35","-163.35","EUR"',
  );
  await page.getByLabel('Documents').selectOption('Invoices');
  await page.getByRole('button', { name: 'Show', exact: true }).click();
  await expect(page.getByRole('heading', { level: 2, name: /^Invoices \d{4}$/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /-000[12]/ })).toHaveCount(2);
  await expect(page.locator('[data-gaps]')).toHaveCount(0);
  await startDraft();
  await page.getByLabel('What to bill').selectOption('labour');
  await expect(
    page.getByLabel('Worker and week').locator('option', { hasText: workerName }),
  ).toContainText('3:00 not billed');
});

test('an administrator bills an accepted quotation line, with advice above the quote', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  // An accepted quotation: 40 m² of slabs under its own tax code. Its code is on both pages.
  const invoiceId = await page.evaluate(
    async ([project, name]) => {
      const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
        const response = await fetch(`/api/v1${path}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok)
          throw new Error(`${path}: ${String(response.status)} ${await response.text()}`);
        return response.json();
      };
      const taxCodeId = crypto.randomUUID();
      await send('POST', '/tax-codes', {
        id: taxCodeId,
        label: `Rate ${name}`,
        rateBasisPoints: 600,
      });
      const quotationId = crypto.randomUUID();
      const revisionId = crypto.randomUUID();
      await send('POST', '/quotations', {
        id: quotationId,
        revisionId,
        projectId: project,
        title: `Terrace ${name}`,
      });
      await send('PUT', `/quotation-revisions/${revisionId}`, {
        version: 1,
        lines: [
          {
            id: crypto.randomUUID(),
            kind: 'other',
            description: `Lay slabs ${name}`,
            quantityThousandths: 40_000,
            unit: 'square-metre',
            unitPriceCents: 6500,
            unitCostCents: 4100,
            taxCodeId,
          },
        ],
      });
      for (const [version, state] of [
        [2, 'in-review'],
        [3, 'accepted'],
      ] as const)
        await send('PUT', `/quotation-revisions/${revisionId}/state`, { version, state });
      const id = crypto.randomUUID();
      await send('POST', '/invoices', {
        id,
        projectId: project,
        billToName: 'Example Client NV (demo)',
        billToAddress: '2 Client Road',
        paymentTermDays: 30,
      });
      return id;
    },
    [HARBOUR_PROJECT, tag] as const,
  );

  // One list of tax codes: the code used on the quotation is on the Invoices page too.
  await page.goto('/invoices');
  await expect(page.getByRole('region', { name: 'Tax codes' })).toContainText(`Rate ${tag} · 6%`);

  await page.goto(`/invoices/${invoiceId}`);
  await page.getByLabel('What to bill').selectOption('quotation');
  await page
    .getByLabel('Quotation line')
    .selectOption({ label: `Lay slabs ${tag} · Terrace ${tag}` });
  const status = page.locator('[data-quoted-status]');
  await expect(status).toHaveText(
    'Version 1: quoted 40 m² at €65.00 each; billed 0 m²; left 40 m².',
  );
  await expect(page.getByLabel('Tax', { exact: true }).locator('option:checked')).toContainText(
    `Rate ${tag}`,
  );
  // The company's own cost stays on the quotation.
  await expect(page.getByText('41.00')).toHaveCount(0);
  await expectNoAxeViolations(page);
  await page.getByLabel('Quantity').fill('25');
  await page.getByRole('button', { name: 'Add line' }).click();
  await expect(page.getByText('billed 25 m² of 40 m² quoted')).toBeVisible();
  await expect(status).toContainText('left 15 m²');

  // Above the quote: advice, and the line is recorded all the same.
  await page.getByLabel('Quantity').fill('20');
  await expect(page.getByText('This is 5 m² more than was quoted.')).toBeVisible();
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Add line' }).click();
  await expect(page.getByText('billed 45 m², more than the 40 m² quoted').first()).toBeVisible();
  // 45 m² at €65 is €2,925.00; 6% on it is €175.50.
  await expect(page.locator('.invoice-doc')).toContainText('Total including tax€3,100.50');

  // The price revision worked out from this draft comes back as a line of its own (BC10).
  await page.getByLabel('What to bill').selectOption('other');
  await page.getByRole('link', { name: 'Work out a price revision for this invoice' }).click();
  for (const [label, value] of [
    ['Price to revise', '2925'],
    ['Wage weight', '0.4'],
    ['Wage index S at signing', '31'],
    ['Wage index S at the revision', '33'],
    ['Material weight', '0'],
  ] as const)
    await page.getByLabel(label).fill(value);
  await expect(page.getByText('Line to add: €75.48, excluding VAT')).toBeVisible();
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Add to the draft' }).click();
  await expect(page).toHaveURL(new RegExp(`/invoices/${invoiceId}$`));
  await expect(page.locator('.invoice-doc')).toContainText(
    'Price revision: €2,925.00 × (0.4 × 33 / 31 + 0.6) = €3,000.48',
  );
});

test('workers and supervisors have no invoices page or menu entry', async ({ page }) => {
  for (const who of [/Robin Worker/, /Sam Supervisor/]) {
    await signInAs(page, who);
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav.getByRole('link', { name: 'Invoices' })).toHaveCount(0);
    const status = await page.evaluate(async () => (await fetch('/api/v1/invoices')).status);
    expect(status).toBe(404);
    await page.context().clearCookies();
  }
});

test('an administrator adds several weeks to a draft at once (BC96)', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  await approveHours(page, `Ann ${tag} (demo)`);
  await approveHours(page, `Bo ${tag} (demo)`);
  const invoiceId = await page.evaluate(
    async ([project, label]) => {
      const send = async (path: string, body: unknown): Promise<void> => {
        const response = await fetch(`/api/v1${path}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
      };
      await send('/tax-codes', { id: crypto.randomUUID(), label, rateBasisPoints: 2100 });
      const id = crypto.randomUUID();
      await send('/invoices', {
        id,
        kind: 'invoice',
        projectId: project,
        billToName: 'Example Client NV (demo)',
      });
      return id;
    },
    [HARBOUR_PROJECT, `Several ${tag}`] as const,
  );
  await page.goto(`/invoices/${invoiceId}`);
  const several = page.getByRole('region', { name: 'Add several at once' });
  const add = several.getByRole('button', { name: 'Add what I filled in' });
  await add.click();
  await expect(several.getByRole('alert')).toHaveText('Fill in at least one field.');
  await several.getByRole('button', { name: 'Fill in all hours left' }).click();
  const hours = several.getByLabel('not billed');
  const weeks = await hours.count();
  expect(weeks).toBeGreaterThan(1);
  await expect(several.getByLabel(`Ann ${tag}`)).toHaveValue('8:00');
  // Hours without a rate: Flie proposes none and goes to the field.
  await add.click();
  await expect(several.getByLabel('Rate per hour')).toBeFocused();
  await page.keyboard.type('45');
  await several.getByLabel(`Bo ${tag}`).fill('6');
  await several.getByLabel('Tax code').selectOption({ label: `Several ${tag}` });
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/invoice-several.png', fullPage: true });
  await add.click();
  await expect(page.getByText(/· €270\.00$/)).toBeVisible();
  await expect(page.getByText(/· €360\.00$/).first()).toBeVisible();
  await expect(
    page.getByLabel('Worker and week').locator('option', { hasText: `Bo ${tag}` }),
  ).toContainText('2:00 not billed');
  await expectNoAxeViolations(page);
});
