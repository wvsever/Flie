import { expect, test } from './fixtures';
import { expectNoAxeViolations, openFromMore, signInAs } from './support';

// BC3, ADR 0041: counterparty withholding checks recorded by hand. The office records what the
// official service reported, with optional evidence; supervisors and workers are refused. Flie
// computes no amount here and never says a payment is cleared. The local mock of RSZ's service
// (BC34, ADR 0081) answers with invented data; nothing is sent to RSZ.

/** A valid synthetic company number of its own, so the browser projects do not meet. */
function companyNumber(): string {
  const body = `0${String(Date.now() % 10_000_000).padStart(7, '0')}`;
  return `${body}${String(97 - (Number(body) % 97)).padStart(2, '0')}`;
}

test('an administrator records a check from the dossier and sees it as checked, then corrects it with a later check', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const number = companyNumber();
  const name = `Facades ${test.info().project.name} ${number} (demo)`;

  await openFromMore(page, 'Dossier');
  await page.getByRole('link', { name: 'Withholding checks' }).click();
  await expect(page).toHaveURL(/\/withholding-checks$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Withholding checks' })).toBeVisible();
  await expect(
    page.getByRole('note').filter({ hasText: 'Flie asks the service only when' }),
  ).toContainText('does not say that a payment may be made.');

  const form = page.getByRole('form', { name: 'Record a check' });
  await form.getByLabel('Company number').fill(number);
  await form.getByLabel('Company name (optional)').fill(name);
  await form.getByLabel('What the service reported').selectOption('obligation');
  await form.getByLabel('Official evidence').fill('SYNTH-CHECK-E2E');
  await form.getByRole('button', { name: 'Save the check' }).click();
  await expect(form.getByRole('status')).toContainText('Check recorded.');

  const row = page.getByRole('listitem').filter({ hasText: name });
  await expect(row).toContainText('Checked');
  await expect(row).toContainText('Reported: obligation to withhold');
  await expect(row).toContainText('by Alex Admin (demo)');
  await expect(row).toContainText('Evidence: SYNTH-CHECK-E2E');
  await expect(page.locator('body')).not.toContainText(/cleared/i);
  await expectNoAxeViolations(page);

  // A mistake is answered by a later check; the earlier one stays in the history.
  await row.getByRole('button', { name: `Record a check for ${name}` }).click();
  await form.getByLabel('What the service reported').selectOption('unavailable');
  await form.getByRole('button', { name: 'Save the check' }).click();
  await expect(row).toContainText('Service unavailable, no answer');
  await row.getByRole('button', { name: `Earlier checks of ${name}` }).click();
  await expect(row.getByRole('list', { name: `Earlier checks of ${name}` })).toContainText(
    'SYNTH-CHECK-E2E',
  );

  // After consulting the service on the day of payment, one tap records it for now.
  await row
    .getByRole('button', { name: `The service reported no obligation today for ${name}` })
    .click();
  await expect(page.getByText(`Check recorded for ${name}, now.`)).toBeVisible();
  await expect(row).toContainText('Reported: no obligation to withhold');
  await expect(row).toContainText('less than a day ago');
});

test('a check names the project it is for, filled in from the link, and is advised about without one from 2027', async ({
  page,
}) => {
  // ADR 0041 update of 5 December 2026, accepted the same day: art. 12 § 4 of the Act of
  // 27 June 1969 asks that each consultation from 1 January 2027 can be justified.
  await signInAs(page, /Alex Admin/);
  const number = companyNumber();
  const name = `Gutters ${test.info().project.name} ${number} (demo)`;
  const query = new URLSearchParams({
    number,
    name,
    project: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01',
  });
  await page.goto(`/withholding-checks?${query.toString()}`);
  const form = page.getByRole('form', { name: 'Record a check' });
  const project = form.getByLabel('Project (optional)');
  await expect(project).toHaveValue('7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01');
  // The archived project cannot be chosen.
  await expect(project.locator('option')).toHaveText([
    'No project',
    'Harbour Lane renovation (demo)',
  ]);
  await form.getByRole('button', { name: 'Save the check' }).click();
  await expect(form.getByRole('status')).toContainText('Check recorded.');

  const row = page.getByRole('listitem').filter({ hasText: name });
  // No chain holds this company: listed all the same, with the note.
  await expect(row).toContainText(
    'No project links this company. From 1 January 2027, RSZ’s data may be consulted only about a company you have or are considering a contract with (Act of 27 June 1969, art. 12, § 4).',
  );
  await row.getByRole('button', { name: `Earlier checks of ${name}` }).click();
  await expect(row.getByRole('list', { name: `Earlier checks of ${name}` })).toContainText(
    'for Harbour Lane renovation (demo)',
  );
  await expectNoAxeViolations(page);

  // From 1 January 2027, a check without a project gets one line of advice and still saves.
  await page.clock.setFixedTime(new Date('2027-01-04T09:00:00+01:00'));
  await page.goto('/withholding-checks');
  await expect(form.getByLabel('Project (optional)')).toHaveValue('');
  await form.getByLabel('Company number').fill(number);
  const advice = form.getByText(
    'From 1 January 2027 you must be able to justify each consultation: name the project.',
  );
  await expect(advice).toHaveCount(1);
  await expect(form.getByRole('button', { name: 'Save the check' })).toBeEnabled();
  await form
    .getByLabel('Project (optional)')
    .selectOption({ label: 'Harbour Lane renovation (demo)' });
  await expect(advice).toHaveCount(0);
});

test('before a payment, the office sees what its checks say about the day it pays, and saves only the payment it records', async ({
  page,
}) => {
  // BC3, ADR 0053: advice in the browser from the recorded checks; no block.
  await signInAs(page, /Alex Admin/);
  const number = companyNumber();
  const name = `Scaffolds ${test.info().project.name} ${number} (demo)`;
  await page.goto(`/withholding-checks?${new URLSearchParams({ number, name }).toString()}`);
  const form = page.getByRole('form', { name: 'Record a check' });
  await form.getByLabel('What the service reported').selectOption('obligation');
  await form.getByRole('button', { name: 'Save the check' }).click();
  await expect(form.getByRole('status')).toContainText('Check recorded.');

  await page
    .getByRole('link', { name: 'Before a payment: what your checks say on the day you pay' })
    .click();
  await expect(page).toHaveURL(/\/withholding-checks\/before-payment$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Before a payment' })).toBeVisible();
  await expect(page.getByRole('note')).toContainText(
    'Advice only. Flie does not block or make a payment and never says a payment is cleared.',
  );
  const sent: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') sent.push(`${request.method()} ${request.url()}`);
  });

  const payment = page.getByRole('form', { name: 'The payment' });
  await payment.getByLabel('Company you pay').selectOption({
    label: `${name} (${number.slice(0, 4)}.${number.slice(4, 7)}.${number.slice(7)})`,
  });
  const advice = page.getByRole('region', { name: `Paying ${name}` });
  await expect(advice.locator('[data-advice="obligation"]')).toContainText(
    'The latest check reported an obligation to withhold.',
  );
  await expect(advice).toContainText('(the day of payment) by Alex Admin (demo)');
  await expectNoAxeViolations(page);

  // BC34, ADR 0073: a proposed withholding the office confirms or changes, and downloads.
  const proposal = page.getByRole('form', { name: 'Proposed withholding' });
  await proposal.getByLabel('Invoice number (optional)').fill('SYNTH-INV-1');
  await proposal.getByLabel('Whole invoice, without VAT').fill('10000');
  await proposal.getByLabel('This payment, without VAT').fill('4000');
  await proposal.getByLabel('Social debts (RSZ)', { exact: true }).check();
  await proposal.getByLabel('Tax debts (FOD Financiën)', { exact: true }).check();
  const social = proposal.getByLabel('Withhold (€): Social debts (RSZ)');
  await expect(social).toHaveValue('1400.00');
  await expect(proposal.getByLabel('Withhold (€): Tax debts (FOD Financiën)')).toHaveValue(
    '600.00',
  );
  await expect(proposal.locator('[data-rest]')).toContainText(
    'Withheld: €2,000.00. Left for the company: €2,000.00, VAT included.',
  );
  await expectNoAxeViolations(page);
  await social.fill('1000');
  await expect(proposal.locator('[data-rest]')).toContainText('Withheld: €1,600.00.');
  const download = page.waitForEvent('download');
  await proposal
    .getByRole('button', { name: 'Download the list for your bank or accountant' })
    .click();
  expect((await download).suggestedFilename()).toMatch(/^flie-withholding-\d{10}-.*\.csv$/);

  // A payment made before the check: no check was known that day.
  const yesterday = await page.evaluate(() => {
    const day = new Date(Date.now() - 86_400_000);
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(day);
  });
  await payment.getByLabel('Day of payment').fill(yesterday);
  await expect(advice.locator('[data-advice]')).toHaveText([
    /No withholding check is recorded for this company on or before this day/,
    /Checks recorded after this day: 1\./,
  ]);
  await advice.getByRole('link', { name: `Record a check for ${name}` }).click();
  await expect(page).toHaveURL(/\/withholding-checks\?number=/);
  await expect(
    page.getByRole('form', { name: 'Record a check' }).getByLabel('Company number'),
  ).toHaveValue(new RegExp(number.slice(0, 4)));
  expect(sent).toEqual([]);

  // Each company on the list opens the page with itself chosen.
  await page.getByRole('link', { name: `Before a payment to ${name}` }).click();
  await expect(page).toHaveURL(/\/withholding-checks\/before-payment\?number=/);
  await expect(
    page.getByRole('region', { name: `Paying ${name}` }).locator('[data-advice="obligation"]'),
  ).toBeVisible();

  // The confirmed amounts are taken to the payments page, where the office saves them.
  await proposal.getByLabel('Invoice number (optional)').fill('SYNTH-INV-2');
  await proposal.getByLabel('Whole invoice, without VAT').fill('1000');
  await proposal.getByLabel('This payment, without VAT').fill('1000');
  await proposal.getByLabel('Social debts (RSZ)', { exact: true }).check();
  await proposal.getByRole('button', { name: 'Record this payment' }).click();
  await expect(page).toHaveURL(/\/withholding-checks\/payments\?number=\d{10}$/);
  const record = page.getByRole('form', { name: 'Record a payment' });
  await expect(record.getByLabel('Amount paid (€)')).toHaveValue('650.00');
  await expect(record.getByLabel('Invoice reference (optional)')).toHaveValue('SYNTH-INV-2');
  await expect(record.getByLabel('Social debts (RSZ)')).toHaveValue('350.00');
  await expectNoAxeViolations(page);
  await record.getByRole('button', { name: 'Save the payment' }).click();
  await expect(
    page.getByRole('region', { name: `Payments to ${name}` }).locator('[data-withheld]'),
  ).toHaveText('Withheld: Social debts (RSZ): €350.00');
});

test('the office records a payment, corrects it, downloads the CSV and deletes it on request', async ({
  page,
}) => {
  // BC3, ADR 0053 amendment: recorded by hand, kept with the check that counted on its day.
  await signInAs(page, /Alex Admin/);
  const number = companyNumber();
  const name = `Plasterers ${test.info().project.name} ${number} (demo)`;
  await page.goto(`/withholding-checks?${new URLSearchParams({ number, name }).toString()}`);
  const checkForm = page.getByRole('form', { name: 'Record a check' });
  await checkForm.getByLabel('What the service reported').selectOption('obligation');
  await checkForm.getByRole('button', { name: 'Save the check' }).click();
  await expect(checkForm.getByRole('status')).toContainText('Check recorded.');

  await page
    .getByRole('link', { name: 'Payments you recorded, with the check behind each' })
    .click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Payments to companies' }),
  ).toBeVisible();
  const form = page.getByRole('form', { name: 'Record a payment' });
  await form.getByLabel('Company you paid').selectOption(number);
  const list = page.getByRole('region', { name: `Payments to ${name}` });
  await expect(list).toContainText('No payments recorded for this company.');
  await form.getByLabel('Amount paid (€)').fill('1250,50');
  await form.getByLabel('Invoice reference (optional)').fill('SYNTH-PLASTER-1');
  await form.getByRole('button', { name: 'Save the payment' }).click();
  await expect(page.getByRole('status')).toContainText('Payment saved.');
  await expect(list).toContainText('€1,250.50');
  await expect(list.locator('[data-finding="obligation"]')).toContainText('Check this');
  await expectNoAxeViolations(page);

  // BC70, ADR 0135: the invoice this payment settled in part is linked on the spot.
  const stored = await page.evaluate(
    async ([companyNumber, supplierName, day]) =>
      (
        await fetch('/api/v1/supplier-invoices', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            id: crypto.randomUUID(),
            kind: 'invoice',
            companyNumber,
            supplierName,
            number: 'SYNTH-PLASTER-1',
            issuedOn: day,
            dueOn: null,
            projectId: null,
            netCents: 100_000,
            vatCents: 0,
          }),
        })
      ).status,
    [number, name, new Date().toISOString().slice(0, 10)] as const,
  );
  expect(stored).toBe(201);
  await form.getByLabel('Company you paid').selectOption('');
  await form.getByLabel('Company you paid').selectOption(number);
  await list.getByRole('button', { name: /^Link the payment of/ }).click();
  await expect(list.getByLabel('Supplier invoice')).toContainText('SYNTH-PLASTER-1');
  await expect(list.getByLabel('Amount for this invoice, in euro')).toHaveValue('1000.00');
  await expectNoAxeViolations(page);
  await list.getByRole('button', { name: 'Link', exact: true }).click();
  await expect(list.locator('[data-linked]')).toHaveText('€1,000.00 for invoice SYNTH-PLASTER-1');
  await expect(list.locator('[data-left]')).toContainText('€250.50');

  await list.getByRole('button', { name: /^Correct the payment of/ }).click();
  const correction = page.getByRole('form', { name: 'Correct a payment' });
  await correction.getByLabel('Amount paid (€)').fill('1200');
  await correction.getByRole('button', { name: 'Save the payment' }).click();
  await expect(list).toContainText('€1,200.00');
  await expect(list.locator('[data-earlier]')).toContainText('€1,250.50');

  const downloading = page.waitForEvent('download');
  await list.getByRole('button', { name: 'Download these payments (CSV)' }).click();
  expect((await downloading).suggestedFilename()).toBe(`flie-payments-${number}.csv`);

  page.once('dialog', (dialog) => void dialog.accept());
  await list.getByRole('button', { name: 'Delete all payments to this company' }).click();
  await expect(page.getByRole('status')).toContainText('1 payments deleted.');
  await expect(list).toContainText('No payments recorded for this company.');
});

test('supervisors and workers are refused, on the page and by the server', async ({ browser }) => {
  for (const who of [/Sam Supervisor/, /Robin Worker/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, who);
    const statuses = await page.evaluate(async () =>
      Promise.all(
        [
          fetch('/api/v1/withholding-checks'),
          fetch('/api/v1/withholding-check-settings'),
          fetch('/api/v1/counterparty-payments'),
          fetch('/api/v1/withholding-checks', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              id: crypto.randomUUID(),
              companyNumber: '0876543270',
              checkedAt: new Date().toISOString(),
              outcome: 'no-obligation',
              evidenceReference: 'SYNTH-REFUSED',
            }),
          }),
        ].map(async (request) => (await request).status),
      ),
    );
    expect(statuses).toEqual([403, 403, 403, 403]);
    await page.goto('/withholding-checks/payments');
    await expect(page).not.toHaveURL(/withholding-checks/);
    await page.goto('/withholding-checks');
    await expect(page).not.toHaveURL(/withholding-checks/);
    await expect(page.getByRole('heading', { name: 'Withholding checks' })).toHaveCount(0);
    await page.goto('/withholding-checks/before-payment');
    await expect(page).not.toHaveURL(/withholding-checks/);
    await expect(page.getByRole('heading', { name: 'Before a payment' })).toHaveCount(0);
    await context.close();
  }
});
