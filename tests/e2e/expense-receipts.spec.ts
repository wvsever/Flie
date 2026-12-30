import { readFile } from 'node:fs/promises';
import { expect, test } from './fixtures';
import {
  belgianDay,
  expectNoAxeViolations,
  setWorkerScreens,
  signInAs,
  installedForOffline,
} from './support';

/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

// A worker's phone shows these only when the company switches them on (ADR 0045, 6 December
// 2026); a new installation has them off.
test.beforeEach(async ({ baseURL }) => {
  await setWorkerScreens(baseURL, true);
});

test('a worker submits a receipt offline, it arrives once on reconnect, a rejection keeps its reason and the corrected receipt is sent again', async ({
  browser,
}) => {
  // Five sign-ins and two trips offline: about 35 seconds, and more on a busy runner.
  test.setTimeout(120_000);
  const note = `Quay car park ${String(Date.now())} (demo)`;
  const workerContext = await browser.newContext({ serviceWorkers: 'allow' });
  const worker = await workerContext.newPage();
  await signInAs(worker, /Robin Worker/);
  await installedForOffline(worker);
  await worker.getByRole('link', { name: 'Add a receipt' }).click();
  await expect(worker.getByRole('heading', { level: 1 })).toHaveText('Expense receipts');
  // With the company's default choice the worker's form stays short: no supplier or invoice
  // number (decision of 6 December 2026; the office fills them in at review).
  await expect(worker.getByLabel('Amount in euro')).toBeVisible();
  await expect(worker.getByLabel('Supplier (optional)')).toHaveCount(0);
  await expect(worker.getByLabel('Invoice number (optional)')).toHaveCount(0);

  await workerContext.setOffline(true);
  await worker
    .getByLabel('Take a photo')
    .setInputFiles({ name: 'receipt.png', mimeType: 'image/png', buffer: PNG });
  await expect(worker.getByText(/Photo ready/)).toBeVisible();
  await worker.getByLabel('Amount in euro').fill('12,50');
  await worker.getByLabel('What for').selectOption({ label: 'Parking' });
  await worker.getByLabel('Note (optional)').fill(note);
  await worker.getByRole('button', { name: 'Submit receipt' }).click();
  const phone = worker.getByRole('region', { name: 'On this phone' });
  await expect(phone).toContainText('Waiting to send');
  await expectNoAxeViolations(worker);

  await workerContext.setOffline(false);
  await expect(phone).toBeHidden({ timeout: 20_000 });
  const mine = worker.getByRole('region', { name: 'My receipts' });
  await expect(mine.getByRole('listitem').filter({ hasText: note })).toHaveCount(1);
  await expect(mine.getByRole('listitem').filter({ hasText: note })).toContainText(
    'Waiting for a decision',
  );

  const supervisorContext = await browser.newContext();
  const supervisor = await supervisorContext.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await supervisor.getByRole('link', { name: 'Expense receipts to review' }).click();
  const review = supervisor.getByRole('region', { name: 'Receipts of your sites' });
  const row = review.getByRole('listitem').filter({ hasText: note });
  await row.getByRole('button', { name: 'Show photo' }).click();
  await expect(row.getByRole('img', { name: /Receipt submitted by Robin Worker/ })).toBeVisible();
  await row.getByRole('button', { name: 'Reject' }).click();
  await row.getByLabel(/Why is it rejected/).fill('Private trip (demo)');
  await row.getByRole('button', { name: 'Reject with this reason' }).click();
  await expect(review).toContainText('Rejected the receipt of Robin Worker (demo)');
  await expectNoAxeViolations(supervisor);
  await supervisorContext.close();

  await worker.reload();
  const decided = worker
    .getByRole('region', { name: 'My receipts' })
    .getByRole('listitem')
    .filter({ hasText: note });
  await expect(decided).toContainText('Rejected');
  await expect(decided).toContainText('Reason: Private trip (demo)');

  // ADR 0037 amendment: the worker corrects it offline, for the day before, and sends it again.
  await decided.getByRole('button', { name: 'Correct and send again' }).click();
  const form = worker.getByRole('region', { name: 'Correct a rejected receipt' });
  await expect(form).toContainText('It was rejected because: Private trip (demo).');
  await expect(form.getByLabel('Amount in euro')).toHaveValue('12,50');
  const yesterday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(Date.now() - 86_400_000),
  );
  await form.getByLabel('Paid on').fill(yesterday);
  await expect(form.getByLabel('Site')).toContainText('Harbour Lane 12 (demo)');
  await form.getByLabel('Amount in euro').fill('12,80');
  await workerContext.setOffline(true);
  await form.getByRole('button', { name: 'Send again' }).click();
  await expect(phone).toContainText('Correction');
  await expect(phone).toContainText('Waiting to send');
  await expectNoAxeViolations(worker);
  await workerContext.setOffline(false);
  await expect(phone).toBeHidden({ timeout: 20_000 });
  const corrected = worker
    .getByRole('region', { name: 'My receipts' })
    .getByRole('listitem')
    .filter({ hasText: note });
  await expect(corrected).toContainText('Waiting for a decision');
  await expect(corrected).toContainText('Rejected before (1): €12.50');
  await expect(corrected.getByRole('button', { name: 'Correct and send again' })).toHaveCount(0);

  const again = await browser.newContext();
  const reviewer = await again.newPage();
  await signInAs(reviewer, /Sam Supervisor/);
  await reviewer.getByRole('link', { name: 'Expense receipts to review' }).click();
  const resent = reviewer
    .getByRole('region', { name: 'Receipts of your sites' })
    .getByRole('listitem')
    .filter({ hasText: note });
  await expect(resent).toContainText('Sent again');
  await expect(resent).toContainText('€12.80');
  await expect(resent).toContainText('Private trip (demo)');
  // The approver fills in the supplier and invoice number at approval (ADR 0037 amendment).
  const invoiceNumber = `QP-${String(Date.now())}`;
  await resent.getByLabel('Supplier (optional)').fill('Quayside Parking (demo)');
  await resent.getByLabel('Invoice number (optional)').fill(invoiceNumber);
  await expectNoAxeViolations(reviewer);
  await resent.getByRole('button', { name: 'Approve' }).click();
  const reviewed = reviewer.getByRole('region', { name: 'Receipts of your sites' });
  await expect(reviewed).toContainText('Approved the receipt of Robin Worker (demo)');
  await expect(reviewed).toContainText(`Quayside Parking (demo) · ${invoiceNumber}`);
  // The accountant's file ends each line with them.
  const csv = reviewer.waitForEvent('download');
  await reviewer.getByRole('button', { name: /Download for the accountant/ }).click();
  const content = await readFile(await (await csv).path(), 'utf8');
  expect(content.split('\r\n')[0]?.endsWith('"supplierName","invoiceNumber","repaidOn"')).toBe(
    true,
  );
  expect(content).toContain(`"Quayside Parking (demo)","${invoiceNumber}"`);
  await again.close();

  // The office records that the money was paid back; the worker sees the day (24 December 2026).
  const officeContext = await browser.newContext();
  const office = await officeContext.newPage();
  await signInAs(office, /Alex Admin/);
  await office.goto('/expense-receipts');
  // First marked as paid by the company itself: it leaves the list, and is put back.
  const payBack = office.getByRole('button', {
    name: /^Record as paid back to Robin Worker \(demo\)/,
  });
  await office.getByRole('button', { name: /^No repayment needed for Robin Worker/ }).click();
  await expect(office.getByText(/^Recorded that no repayment is needed for Robin/)).toBeVisible();
  await expect(payBack).toHaveCount(0);
  await office.getByText(/^Paid back or not needed/).click();
  await office
    .getByRole('button', { name: /^Undo: Robin Worker \(demo\): €12\.80 .*no repayment needed$/ })
    .click();
  await expect(payBack).toBeVisible();
  // Right under the download button: large enough to tap, whatever font is installed.
  const link = await office.locator('a[data-invoice-export]').boundingBox();
  expect(link?.height).toBeGreaterThanOrEqual(24);
  await expectNoAxeViolations(office);
  // The repayment is found among the money that went out, by the bank's file (ADR 0178).
  await office.getByRole('link', { name: 'Find repayments in a file from your bank' }).click();
  await office.getByLabel('Statement file of your bank').setInputFiles({
    name: 'statement.xml',
    mimeType: 'application/xml',
    buffer: Buffer.from(
      `<Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.08"><BkToCstmrStmt><Stmt>
        <Id>SYNTH-1</Id><Ntry><Amt Ccy="EUR">12.80</Amt><CdtDbtInd>DBIT</CdtDbtInd>
        <Sts><Cd>BOOK</Cd></Sts><BookgDt><Dt>${belgianDay()}</Dt></BookgDt><NtryDtls><TxDtls>
        <RltdPties><Cdtr><Pty><Nm>Robin Worker (demo)</Nm></Pty></Cdtr></RltdPties>
        <RmtInf><Ustrd>receipts</Ustrd></RmtInf></TxDtls></NtryDtls></Ntry>
      </Stmt></BkToCstmrStmt></Document>`,
    ),
  });
  const payment = office.locator('[data-payment]');
  await expect(payment.locator('[data-note]')).toContainText('paid this back to Robin Worker');
  await expectNoAxeViolations(office);
  await payment.getByRole('button', { name: /^Record the payment/ }).click();
  await expect(payment.locator('[data-recorded]')).toContainText(
    '€12.80 recorded on receipts of Robin Worker (demo)',
  );
  await officeContext.close();
  await worker.reload();
  await expect(corrected).toContainText('Paid back on');
  await workerContext.close();
});

test('a worker withdraws a receipt sent by mistake', async ({ page }) => {
  const note = `Sent twice ${String(Date.now())} (demo)`;
  await signInAs(page, /Robin Worker/);
  await page.getByRole('link', { name: 'Add a receipt' }).click();
  await page
    .getByLabel('Take a photo')
    .setInputFiles({ name: 'receipt.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByText(/Photo ready/)).toBeVisible();
  await page.getByLabel('Amount in euro').fill('7,40');
  await page.getByLabel('Note (optional)').fill(note);
  await page.getByRole('button', { name: 'Submit receipt' }).click();
  const mine = page.getByRole('region', { name: 'My receipts' });
  const row = mine.getByRole('listitem').filter({ hasText: note });
  await expect(row).toContainText('Waiting for a decision');
  await expectNoAxeViolations(page);
  page.once('dialog', (dialog) => void dialog.accept());
  await row.getByRole('button', { name: /^Withdraw: / }).click();
  await expect(page.getByText('Receipt withdrawn. It was deleted with its photo.')).toBeVisible();
  await expect(row).toHaveCount(0);
  await page.reload();
  await expect(mine).toBeVisible();
  await expect(row).toHaveCount(0);
});
