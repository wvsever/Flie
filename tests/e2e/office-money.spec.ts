import { readFile } from 'node:fs/promises';
import { codaFile, codaMovement } from '../../frontend/src/app/testing/synthetic-bank-file';
import { syntheticUbl } from '../../frontend/src/app/testing/synthetic-ubl';
import { expect, test } from './fixtures';
import {
  asAdmin,
  belgianDay,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

// BC66, BC69, BC70 and BC77 (ADRs 0133 to 0136). Every company, number and amount is invented.
const today = new Date().toISOString().slice(0, 10);
const day = (shift: number): string =>
  new Date(Date.parse(today) + shift * 86_400_000).toISOString().slice(0, 10);

test.describe('supplier invoices the bank paid', () => {
  test.use({ freshDataPerTest: true });

  test('are found in the statement file and recorded once', async ({ page }) => {
    const problems = collectProblems(page);
    await signInAs(page, /Alex Admin/);
    await page.goto('/withholding-checks/supplier-invoices');
    await page.getByLabel('Invoice file (optional)').setInputFiles({
      name: 'synthetic.xml',
      mimeType: 'application/xml',
      buffer: Buffer.from(syntheticUbl({ number: 'SYNTH-PAID-1' })),
    });
    await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('1000.00');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('SYNTH-PAID-1 saved.');

    await page.goto('/withholding-checks/supplier-invoices/to-pay');
    await page.getByRole('link', { name: 'Paid supplier invoices from a bank file' }).click();
    const statement = {
      name: 'synthetic.cod',
      mimeType: 'text/plain',
      buffer: Buffer.from(
        codaFile([
          codaMovement({ cents: 121_000, credit: false, text: 'SYNTH-PAID-1' }),
          codaMovement({ sequence: 2, cents: 9_900, payer: 'Customer Example' }),
        ]),
      ),
    };
    await page.getByLabel('Statement file of your bank').setInputFiles(statement);
    const paid = page.locator('[data-payment]');
    await expect(paid).toHaveCount(1);
    await expect(paid).toContainText('The message names this invoice.');
    await expect(paid.getByLabel('Amount for this invoice, in euro')).toHaveValue('1210.00');
    await expectNoAxeViolations(page);
    await paid.getByRole('button', { name: 'Record the payment' }).click();
    await expect(paid).toContainText('€1,210.00 recorded on SYNTH-PAID-1');

    // The same file on another day shows what is recorded and asks nothing more.
    await page.reload();
    await page.getByLabel('Statement file of your bank').setInputFiles(statement);
    await expect(paid).toContainText('€1,210.00 recorded on SYNTH-PAID-1');
    await expect(paid.getByRole('button')).toHaveCount(0);
    await page.getByRole('link', { name: 'Supplier invoices to pay' }).click();
    await expect(page.locator('[data-group=settled]')).toContainText('SYNTH-PAID-1');
    expect(problems).toEqual([]);
  });
});

test.describe('money the company holds back', () => {
  test.use({ freshDataPerTest: true });

  test('stays out of what is due and of the payment file', async ({ page }) => {
    const problems = collectProblems(page);
    await signInAs(page, /Alex Admin/);
    await page.goto('/withholding-checks/supplier-invoices');
    await page.getByLabel('Invoice file (optional)').setInputFiles({
      name: 'synthetic.xml',
      mimeType: 'application/xml',
      buffer: Buffer.from(
        syntheticUbl({ number: 'SYNTH-HELD-1', replace: [['2026-12-31', belgianDay()]] }),
      ),
    });
    await expect(page.getByLabel('Amount without VAT (€)')).toHaveValue('1000.00');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('SYNTH-HELD-1 saved.');

    const status = await page.evaluate(async () => {
      const list = await fetch('/api/v1/supplier-invoices-to-pay');
      const { documents } = (await list.json()) as { documents: { id: string; number: string }[] };
      const invoice = documents.find(({ number }) => number === 'SYNTH-HELD-1');
      const saved = await fetch('/api/v1/held-amounts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          projectId: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01',
          side: 'theirs',
          party: 'Roofing Example (synthetic)',
          form: 'money',
          amountCents: 6_050,
          rule: 'contract',
          supplierInvoiceId: invoice?.id,
        }),
      });
      return saved.status;
    });
    expect(status).toBe(201);

    await page.goto('/withholding-checks/supplier-invoices/to-pay');
    const row = page.locator('[data-invoice="SYNTH-HELD-1"]');
    await expect(row).toContainText('€1,210.00 open');
    await expect(row).toContainText('You hold back €60.50 of this until its release.');
    await expect(page.locator('[data-group=week] .amount')).toHaveText('€1,149.50 in all');
    await row.getByRole('button', { name: /was paid/ }).click();
    await expect(row.getByLabel('Amount for this invoice, in euro')).toHaveValue('1149.50');
    await expectNoAxeViolations(page);

    await page.goto('/withholding-checks/supplier-invoices/payment-file');
    await page.getByRole('checkbox', { name: /SYNTH-HELD-1/ }).check();
    await expect(page.getByLabel('Amount in euro')).toHaveValue('1149.50');
    await expectNoAxeViolations(page);
    await page.getByRole('link', { name: 'Money held back and guarantees' }).click();
    await expect(
      page.getByRole('heading', { name: 'Money held back and guarantees' }),
    ).toBeVisible();

    // Before a payment starts with the same amount, its VAT in proportion (BC34, ADR 0073).
    await page.goto('/withholding-checks/supplier-invoices');
    await page.getByRole('link', { name: /^Record a check for Roofing Example/ }).click();
    const check = page.getByRole('form', { name: 'Record a check' });
    await check.getByLabel('What the service reported').selectOption('obligation');
    await check.getByRole('button', { name: 'Save the check' }).click();
    await expect(check.getByRole('status')).toContainText('Check recorded.');
    await page.goto('/withholding-checks/supplier-invoices/to-pay');
    await page.getByRole('button', { name: 'Before you pay SYNTH-HELD-1' }).click();
    const proposal = page.getByRole('form', { name: 'Proposed withholding' });
    await expect(proposal.getByLabel('Whole invoice, without VAT')).toHaveValue('1000.00');
    await expect(proposal.getByLabel('This payment, without VAT')).toHaveValue('950.00');
    await expect(proposal.getByLabel('VAT you pay with it')).toHaveValue('199.50');
    await expect(proposal.locator('[data-start]')).toContainText('Only €1,149.50 with VAT');
    await expectNoAxeViolations(page);
    expect(problems).toEqual([]);
  });
});

test.describe('a credit note', () => {
  test.use({ freshDataPerTest: true });
  test('of a supplier is closed when it was paid back (BC70)', async ({ page, baseURL }) => {
    const problems = collectProblems(page);
    await signInAs(page, /Alex Admin/);
    for (const number of ['SYNTH-CN-9', 'SYNTH-CN-10']) {
      const status = await page.evaluate(
        async ({ issuedOn, number }) => {
          const saved = await fetch('/api/v1/supplier-invoices', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              id: crypto.randomUUID(),
              kind: 'credit-note',
              companyNumber: '0876543270',
              supplierName: 'Roofing Example (synthetic)',
              number,
              issuedOn,
              dueOn: null,
              netCents: 10_000,
              vatCents: 2_100,
            }),
          });
          return saved.status;
        },
        { issuedOn: belgianDay(), number },
      );
      expect(status).toBe(201);
    }

    await page.goto('/withholding-checks/supplier-invoices/to-pay');
    const row = page.locator('[data-invoice="SYNTH-CN-9"]');
    await expect(row).toContainText('€121.00');
    await row
      .getByRole('button', { name: 'The supplier paid back credit note SYNTH-CN-9' })
      .click();
    await expect(row.getByLabel('Amount paid back, in euro')).toHaveValue('121.00');
    await expectNoAxeViolations(page);
    await row.getByRole('button', { name: 'Record', exact: true }).click();
    await expect(page.locator('[data-group=settled] [data-invoice="SYNTH-CN-9"]')).toContainText(
      '€121.00 paid back by the supplier on',
    );
    await expectNoAxeViolations(page);

    // The other one is found among the money that came in, by the bank's file (BC66).
    await setCompanyChoices(baseURL, { customerPayments: true, bankruptcyFiles: true });
    await asAdmin(baseURL, async (api, headers) => {
      const kept = await api.post('/api/v1/bankruptcy-files', {
        headers,
        data: {
          id: crypto.randomUUID(),
          partyKind: 'subcontractor',
          partyName: 'Roofing Example (synthetic)',
          companyNumber: '0876543270',
          judgmentOn: '2026-11-30',
          claimBy: null,
          court: null,
          trustee: null,
          enteredOn: null,
          reference: null,
          closedOn: null,
          lines: [],
        },
      });
      expect(kept.ok()).toBe(true);
    });
    await page.goto('/withholding-checks/supplier-invoices/bank-file');
    await page
      .getByRole('link', { name: 'Payments by customers, and money a supplier paid back' })
      .click();
    // Both pages have the same field: wait for the second one.
    await expect(page.getByRole('heading', { name: 'Payments from a bank file' })).toBeVisible();
    await page.getByLabel('Statement file of your bank').setInputFiles({
      name: 'statement.cod',
      mimeType: 'text/plain',
      buffer: Buffer.from(
        codaFile([
          codaMovement({
            cents: 12_100,
            payer: 'Roofing Example (synthetic)',
            text: 'SYNTH-CN-10',
          }),
        ]),
      ),
    });
    const payment = page.locator('[data-payment]');
    await expect(payment.locator('[data-note]')).toContainText('a supplier’s credit note');
    // The office keeps a file about the supplier's bankruptcy, from before this payment (BC77).
    await expect(payment.locator('[data-bankruptcy-warning]')).toContainText(
      'a judgment of 30 Nov 2026, and this money came in',
    );
    await expectNoAxeViolations(page);
    await payment.getByRole('button', { name: /^Record the payment/ }).click();
    await expect(payment.locator('[data-recorded]')).toContainText(
      '€121.00 recorded on credit note SYNTH-CN-10',
    );
    expect(problems).toEqual([]);
  });
});

test.describe('several late invoices of one customer', () => {
  test.use({ freshDataPerTest: true });

  // An invoice cannot be issued already late, so the browser gets a made-up list here.
  test('go in one letter, and the reminder on each of them (BC66)', async ({ page }) => {
    const problems = collectProblems(page);
    await signInAs(page, /Alex Admin/);
    const reminded: string[] = [];
    const listed = (number: string): object => ({
      id: number,
      number,
      projectLabel: 'House (synthetic)',
      billToName: 'Customer Example',
      billToAddress: 'Street 1, 0000 Example',
      billToVatNumber: null,
      customerReference: null,
      issuedOn: day(-60),
      dueOn: day(-30),
      grossCents: 100_000,
      creditedCents: 0,
      heldCents: 0,
      sellerName: 'Company Example',
      sellerAddress: '',
      sellerVatNumber: null,
      sellerBankAccount: null,
      customerKind: 'consumer',
      disputedSince: null,
      version: 0,
      entries: reminded.includes(number)
        ? [
            {
              id: `reminder-${number}`,
              kind: 'reminder',
              happenedOn: belgianDay(),
              amountCents: null,
              channel: 'post',
            },
          ]
        : [],
    });
    await page.route('**/api/v1/customer-payments', (route) =>
      route.fulfill({
        json: {
          enabled: true,
          years: 7,
          truncated: false,
          invoices: ['SYNTH-1', 'SYNTH-2'].map(listed),
        },
      }),
    );
    await page.route('**/api/v1/letter-mails?*', (route) =>
      route.fulfill({
        json: {
          enabled: true,
          from: 'office@example.invalid',
          suggested: 'ann@example.invalid',
          mails: [],
        },
      }),
    );
    await page.route('**/api/v1/invoices/*/payment-entries', async (route) => {
      reminded.push(new URL(route.request().url()).pathname.split('/').at(-2) ?? '');
      await route.fulfill({ status: 201, json: {} });
    });
    await page.goto('/invoices/payments');
    const card = page.getByRole('region', { name: 'One letter for several late invoices' });
    await expect(card).toContainText('2 late invoices, €2,000.00 still to pay');
    await card.getByRole('button', { name: 'Write one letter to Customer Example' }).click();
    await expect(card.getByRole('article')).toContainText('Total still to pay: €2,000.00');
    await expectNoAxeViolations(page);
    await expect(card).toContainText('work it out at each invoice below');
    // The same letter by e-mail, beside the one about a single invoice (ADR 0190).
    await card.getByRole('button', { name: 'E-mail this letter to the customer' }).click();
    await expect(card.getByLabel('Subject')).toHaveValue('Reminder of 2 invoices');
    await page.getByRole('button', { name: 'Payment or reminder for SYNTH-1' }).click();
    await page
      .locator('[data-invoice="SYNTH-1"]')
      .getByRole('button', { name: 'Send by e-mail' })
      .click();
    await expectNoAxeViolations(page);
    await card.getByRole('button', { name: /^I sent it today/ }).click();
    await expect(card.locator('#overview-recorded')).toBeFocused();
    expect(reminded).toEqual(['SYNTH-1', 'SYNTH-2']);
    await expectNoAxeViolations(page);
    expect(problems).toEqual([]);
  });
});

test('an administrator keeps a file for a claim, as a company choice', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/invoices/bankruptcies');
  await expect(page.getByText('This company keeps no files about bankruptcies')).toBeVisible();
  await page.goto('/invoices/payments');
  await expect(page.getByText('This company does not follow customers’ payments')).toBeVisible();

  await page.goto('/settings/choices');
  const cards = ['Payments by customers', 'Files for a bankruptcy'].map((name) =>
    page.getByRole('region', { name }),
  );
  for (const card of cards) await card.getByLabel(/^Yes:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  for (const card of cards) await expect(card.locator('[data-changed]')).toContainText('Alex');

  await page.goto('/invoices/payments');
  await expect(page.getByRole('heading', { name: 'Paid and late invoices' })).toBeVisible();
  await expectNoAxeViolations(page);
  await page.getByRole('link', { name: 'Payments from a bank file' }).click();
  await page.getByLabel('Statement file of your bank').setInputFiles({
    name: 'statement.xml',
    mimeType: 'application/xml',
    buffer: Buffer.from(
      `<Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.08"><BkToCstmrStmt><Stmt>
        <Id>SYNTH-1</Id><Ntry><Amt Ccy="EUR">12.50</Amt><CdtDbtInd>CRDT</CdtDbtInd>
        <Sts><Cd>BOOK</Cd></Sts><BookgDt><Dt>${today}</Dt></BookgDt><NtryDtls><TxDtls>
        <RltdPties><Dbtr><Pty><Nm>Customer Example</Nm></Pty></Dbtr></RltdPties>
        <RmtInf><Ustrd>Floor (demo)</Ustrd></RmtInf></TxDtls></NtryDtls></Ntry>
      </Stmt></BkToCstmrStmt></Document>`,
    ),
  });
  await expect(page.locator('[data-payment]')).toContainText('€12.50 · Customer Example');
  await expectNoAxeViolations(page);
  // A CSV export, whose columns the office confirms (BC66, ADR 0178).
  await page.getByLabel('Statement file of your bank').setInputFiles({
    name: 'export.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(
      `Boekingsdatum;Bedrag;Naam tegenpartij;Mededeling\n${today};7,25;Customer Example;Floor (demo)`,
    ),
  });
  const columns = page.getByRole('region', { name: 'Which column is what?' });
  await expect(columns).toContainText('€7.25 · Customer Example · Floor (demo)');
  await expectNoAxeViolations(page);
  await columns.getByRole('button', { name: 'The columns are right' }).click();
  await expect(page.locator('[data-payment]')).toContainText('€7.25 · Customer Example');

  // Money this customer holds back (BC68).
  const name = `Shop ${String(Date.now())} (demo)`;
  const held = await page.evaluate(
    async (fields) => {
      const add = async (change: object): Promise<number> =>
        (
          await fetch('/api/v1/held-amounts', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ id: crypto.randomUUID(), ...fields, ...change }),
          })
        ).status;
      // And a guarantee of its bank that the company holds.
      return Math.max(
        await add({}),
        await add({ side: 'theirs', form: 'bank-guarantee', amountCents: 30_000 }),
      );
    },
    {
      projectId: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01',
      side: 'ours',
      party: name,
      form: 'money',
      amountCents: 25_000,
      rule: 'contract',
      condition: null,
      reference: null,
      heldOn: null,
      endsOn: null,
      invoiceId: null,
      supplierInvoiceId: null,
    },
  );
  expect(held).toBeLessThan(300);
  await page.goto('/invoices/bankruptcies');
  await page.getByLabel('Name', { exact: true }).fill(name);
  await page.getByLabel('Day of the judgment').fill(day(-12));
  await page.getByLabel('Claim to enter by').fill(day(18));
  await page.getByRole('button', { name: 'Add a line' }).click();
  const line = page.getByRole('group', { name: 'Line 1' });
  await line.getByLabel('Description').fill('Floor laid (demo)');
  await line.getByLabel('Amount in euro').fill('1840');
  await page.getByRole('button', { name: 'Add money this party holds back from you (1)' }).click();
  await expect(
    page.getByRole('group', { name: 'Line 2' }).getByLabel('Amount in euro'),
  ).toHaveValue('250.00');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const file = page.locator('[data-file]').filter({ hasText: name });
  await expect(file).toContainText('Enter the claim by');
  await file.getByRole('button', { name: /^List for the claim/ }).click();
  await expect(file.getByRole('article')).toContainText('Floor laid (demo), €1,840.00');
  await expect(file.getByRole('article')).toContainText('money held back, €250.00');
  await expect(file.getByRole('article')).toContainText('Held of the bankrupt party: Bank');
  await expect(file.locator('[data-security]')).toContainText('Bank guarantee €300.00');
  await expectNoAxeViolations(page);

  // The warning before an invoice of this company is paid (ADR 0136 amendment).
  await page.goto('/withholding-checks/supplier-invoices');
  await page.getByLabel('Supplier', { exact: true }).fill(name);
  await page.getByLabel('Belgian company number').fill('0876.543.270');
  await expect(page.locator('[data-bankruptcy-warning]')).toContainText(
    'Ask the trustee which account to pay to',
  );
  await expectNoAxeViolations(page);

  // Before the office orders from it, or hires it.
  await page.goto('/purchases');
  await page.getByRole('button', { name: 'New order', exact: true }).click();
  await page.getByLabel('Supplier', { exact: true }).fill(name);
  await expect(page.locator('[data-bankruptcy-warning]')).toContainText(
    'agree with the trustee instead',
  );
  await expectNoAxeViolations(page);

  // And before the customer is asked for the money it holds back.
  await page.goto('/held-amounts');
  const ours = page.getByRole('listitem').filter({ hasText: name }).filter({ hasText: '€250.00' });
  await ours.getByRole('button', { name }).click();
  await expect(page.locator('[data-bankruptcy-warning]')).toContainText('Write to the trustee');
  await expectNoAxeViolations(page);

  // The Overview gives the day, not the name.
  await page.goto('/');
  const reminder = page.locator('[data-office-reminder]');
  await expect(reminder).toContainText('Bankruptcy: enter your claim by');
  await expect(reminder).not.toContainText(name);

  await page.goto('/invoices/bankruptcies');
  page.on('dialog', (dialog) => void dialog.accept());
  await file.getByRole('button', { name: /^Remove/ }).click();
  await expect(file).toHaveCount(0);
  await page.goto('/settings/choices');
  for (const card of cards) await card.getByLabel(/^No:/).check();
  await page.getByRole('button', { name: 'Save the choices' }).click();
  for (const card of cards) await expect(card.getByLabel(/^No:/)).toBeChecked();
  expect(problems).toEqual([]);
});

test('an administrator sees what to pay a supplier and records what was paid', async ({ page }) => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks/supplier-invoices');
  const number = `SYNTH-${String(Date.now())}`;
  await page.getByLabel('Supplier', { exact: true }).fill('Timber Example (demo)');
  await page.locator('#supplier-invoice-companyNumber').fill('0102.030.439');
  await page.locator('#supplier-invoice-number').fill(number);
  await page.locator('#supplier-invoice-issuedOn').fill(day(-30));
  await page.locator('#supplier-invoice-dueOn').fill(day(-1));
  await page.locator('#supplier-invoice-net').fill('100');
  await page.locator('#supplier-invoice-vat').fill('21');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator(`[data-invoice="${number}"]`)).toBeVisible();

  await page.getByRole('link', { name: 'Supplier invoices to pay' }).click();
  // The page waits for the company's own details, so they never replace what somebody typed.
  await page.route('**/api/v1/invoices', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await route.continue();
  });
  // The account number is an example from public documentation; it reaches only the download.
  await page.getByRole('link', { name: 'Payment file for the bank' }).click();
  await page.getByLabel('Name of your account').fill('Builders Example');
  await page.getByLabel('Your account number (IBAN)').fill('BE68 5390 0754 7034');
  await expect(page.getByLabel('Name of your account')).toHaveValue('Builders Example');
  const payable = page.locator(`[data-invoice="${number}"]`);
  await payable.getByRole('checkbox').check();
  await payable.getByLabel('Account number of the supplier (IBAN)').fill('BE68539007547034');
  await expectNoAxeViolations(page);
  const remembered = page.waitForRequest(
    (request) => request.method() === 'POST' && request.url().endsWith('/supplier-payment-files'),
  );
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Make the file' }).click();
  expect((await remembered).postData()).not.toContain('BE68');
  expect(await readFile(await (await download).path(), 'utf8')).toContain(
    '<InstdAmt Ccy="EUR">121.00</InstdAmt>',
  );
  await expect(payable.locator('[data-filed]')).toContainText('€121.00');
  await page.getByRole('link', { name: 'Supplier invoices to pay' }).click();
  const row = (group: string) => page.locator(`[data-group="${group}"] [data-invoice="${number}"]`);
  await expect(row('overdue')).toContainText('€121.00 open');
  await row('overdue')
    .getByRole('button', { name: `${number} was paid` })
    .click();
  await page.getByLabel('Paid with').selectOption({ label: 'A payment that is not in Flie' });
  await page.getByLabel('Amount for this invoice, in euro').fill('100');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Link', exact: true }).click();
  await expect(row('overdue')).toContainText('€21.00 open');
  await row('overdue')
    .getByRole('button', { name: `${number} was paid` })
    .click();
  await page.getByRole('button', { name: 'Link', exact: true }).click();
  await expect(row('settled')).toContainText('€21.00 paid on');
  expect(problems).toEqual([]);
});

test('quotations without an answer opens for an administrator only', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/quotations');
  await page.getByRole('link', { name: 'Quotations without an answer' }).click();
  await expect(page.getByRole('heading', { name: 'Quotations without an answer' })).toBeVisible();
  await expectNoAxeViolations(page);
});

test('a supervisor opens none of the pages about money', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  for (const [path, heading] of [
    ['/invoices/payments', 'Paid and late invoices'],
    ['/invoices/bankruptcies', 'Bankruptcy of a customer or subcontractor'],
    ['/quotations/follow-up', 'Quotations without an answer'],
    ['/withholding-checks/supplier-invoices/to-pay', 'Supplier invoices to pay'],
    ['/withholding-checks/supplier-invoices/payment-file', 'Payment file for the bank'],
    ['/invoices/bank-file', 'Payments from a bank file'],
    ['/withholding-checks/supplier-invoices/bank-file', 'Paid supplier invoices from a bank file'],
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading })).toHaveCount(0);
  }
});
