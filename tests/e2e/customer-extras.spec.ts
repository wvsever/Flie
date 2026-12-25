import { expect, test, type Page } from './fixtures';
import {
  FIRST_SCREEN_TIMEOUT_MS,
  collectProblems,
  expectNoAxeViolations,
  signInAs,
} from './support';

// BC10, BC18 and BC40, ADRs 0163 and 0164: a priced extra the customer approves and the office
// bills, and the handover file the customer reads. Synthetic data only; nothing is sent.
interface Company {
  readonly projectId: string;
  readonly customerId: string;
  readonly quotationId: string;
  readonly invoiceId: string;
}

/** Its own project with a customer who has access, a sent extra of two lines and an invoice draft. */
async function prepare(admin: Page, tag: string): Promise<Company> {
  return admin.evaluate(async (name) => {
    const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${path}: ${await response.text()}`);
      return response.json();
    };
    const id = (): string => crypto.randomUUID();
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format();
    const { id: projectId } = (await send('POST', '/projects', { label: `House ${name}` })) as {
      id: string;
    };
    const [customerId, taxCodeId, quotationId, revisionId, invoiceId] = [
      id(),
      id(),
      id(),
      id(),
      id(),
    ];
    await send('POST', '/customers', {
      id: customerId,
      displayName: `Dana ${name}`,
      email: 'homeowner@example.invalid',
    });
    await send('POST', `/customers/${customerId}/projects`, {
      id: id(),
      projectId,
      startsOn: today,
      endsOn: null,
    });
    await send('POST', '/tax-codes', {
      id: taxCodeId,
      label: `Rate ${taxCodeId.slice(0, 8)}`,
      rateBasisPoints: 2100,
    });
    await send('POST', '/quotations', {
      id: quotationId,
      revisionId,
      projectId,
      title: `Extra window ${name}`,
    });
    const line = (description: string, unitPriceCents: number): object => ({
      id: id(),
      kind: 'other',
      description,
      quantityThousandths: 1000,
      unit: 'piece',
      unitPriceCents,
      unitCostCents: 7100,
      taxCodeId,
    });
    await send('PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      lines: [line('Window', 90_000), line('Fitting', 10_000)],
    });
    await send('PUT', `/quotation-revisions/${revisionId}/state`, {
      version: 2,
      state: 'in-review',
    });
    await send('POST', '/invoices', {
      id: invoiceId,
      projectId,
      billToName: 'Example Client (demo)',
      billToAddress: '2 Client Road',
      paymentTermDays: 30,
    });
    return { projectId, customerId, quotationId, invoiceId };
  }, tag);
}

async function openAsCustomer(page: Page, customerId: string): Promise<void> {
  await page.goto('/sign-in');
  const status = await page.evaluate(async (id) => {
    const response = await fetch('/api/v1/dev/customer-sign-in', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ customerId: id }),
    });
    return response.status;
  }, customerId);
  expect(status).toBe(204);
  await page.goto('/customer');
  await expect(page.getByRole('heading', { level: 1, name: 'Your visits' })).toBeVisible({
    timeout: FIRST_SCREEN_TIMEOUT_MS,
  });
}

const noSidewaysScroll = (page: Page): Promise<boolean> =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test('a customer approves extra work, and the office bills it', async ({ browser }, info) => {
  const tag = `${info.project.name} ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  const made = await prepare(admin, tag);

  // The office marks the quotation as extra work and names who may approve it.
  await admin.goto(`/quotations/${made.quotationId}`);
  const card = admin.getByRole('region', { name: 'Extra work for the customer to approve' });
  await card.getByRole('button', { name: 'This is extra work' }).click();
  await expect(card.getByText('no customer sees it in Flie')).toBeVisible();
  await card.getByLabel(/^Customer who sees the price/).selectOption({ label: `Dana ${tag}` });
  await card.getByRole('button', { name: 'Save' }).click();
  await expect(card.getByText(`Waiting for an answer from Dana ${tag}.`)).toBeVisible();
  await expectNoAxeViolations(admin);

  // The customer reads the price, never the company's cost, and approves.
  const customerContext = await browser.newContext();
  const customer = await customerContext.newPage();
  const customerProblems = collectProblems(customer);
  await openAsCustomer(customer, made.customerId);
  const extra = customer.getByRole('article', { name: `Extra window ${tag}, version 1` });
  await expect(extra).toContainText('Total including tax: €1,210.00');
  await expect(customer.getByText('71.00')).toHaveCount(0);
  await expectNoAxeViolations(customer);
  await extra.getByRole('button', { name: 'Approve…' }).click();
  await expect(extra.getByText('version 1, for €1,210.00 including tax')).toBeFocused();
  await expectNoAxeViolations(customer);
  await extra.getByRole('button', { name: 'Yes, I approve' }).click();
  await expect(extra).toContainText('You approved this on');
  await expect(extra.getByRole('button')).toHaveCount(0);
  expect(await noSidewaysScroll(customer)).toBe(true);

  // The office sees it with day and version, and bills both lines in one go.
  await admin.reload();
  await expect(card).toContainText(`Dana ${tag} approved version 1 for €1,210.00 including tax`);
  await admin.goto(`/invoices/${made.invoiceId}`);
  await admin.getByLabel('What to bill').selectOption('quotation');
  await expect(admin.getByText('Extra work: the customer approved version 1 on')).toBeVisible();
  await expectNoAxeViolations(admin);
  await admin.getByRole('button', { name: /^Add all 2 unbilled lines/ }).click();
  await expect(admin.locator('.invoice-doc')).toContainText('Total including tax€1,210.00');

  expect(adminProblems).toEqual([]);
  expect(customerProblems).toEqual([]);
  await customerContext.close();
  await adminContext.close();
});

test('the office shares the handover file, the customer confirms it, and it can be withdrawn', async ({
  browser,
}, info) => {
  const tag = `${info.project.name} ${String(Date.now())} (demo)`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  const made = await prepare(admin, tag);
  await admin.goto(`/projects/${made.projectId}/handover`);
  const sharing = admin.getByRole('region', { name: 'Share with the customer' });
  // One ZIP with the dossier and its files, built on the device (ADR 0195).
  const saved = admin.waitForEvent('download');
  await admin.getByRole('button', { name: 'Download as one file (ZIP)' }).click();
  expect((await saved).suggestedFilename()).toMatch(/^flie-handover-[\d-]{10}\.zip$/);
  await expect(admin.getByText('Files in it, besides the lists: 0.')).toBeVisible();
  await expect(sharing.getByLabel('Snags')).not.toBeChecked();
  await sharing.getByRole('button', { name: 'Share this version' }).click();
  await expect(sharing.getByRole('status')).toContainText('Flie sends no message');
  await expect(sharing).toContainText('No customer confirmed having received it yet.');
  await expectNoAxeViolations(admin);

  const customerContext = await browser.newContext();
  const customer = await customerContext.newPage();
  await openAsCustomer(customer, made.customerId);
  const file = customer.getByRole('region', { name: /^Handover file, version 1/ });
  await file.getByText('Certificates and warranties').click();
  await expect(file.getByText('Electrical inspection report')).toBeVisible();
  await expect(file.getByText('Snags')).toHaveCount(0);
  await expectNoAxeViolations(customer);
  await file.getByRole('button', { name: 'I have received this file' }).click();
  await expect(file).toContainText('that you received this version');
  expect(await noSidewaysScroll(customer)).toBe(true);

  await admin.reload();
  await expect(sharing).toContainText(`Dana ${tag} received it on`);
  await sharing.getByRole('button', { name: 'Withdraw and delete version 1' }).click();
  await expect(sharing).toContainText('Its lines are deleted.');
  await customer.reload();
  await expect(customer.getByRole('heading', { level: 1, name: 'Your visits' })).toBeVisible();
  await expect(customer.getByText('No visits are confirmed yet.')).toBeVisible();
  await expect(file).toHaveCount(0);
  await customerContext.close();
  await adminContext.close();
});
