import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import {
  asAdmin,
  belgianDay,
  collectProblems,
  expectNoAxeViolations,
  installedForOffline,
  setCompanyChoices,
  setWorkerScreens,
  signInAs,
} from './support';

test.use({ freshDataPerTest: true });

// BC96, BC104, BC106, BC116 and BC124 (ADRs 0225 to 0229). Suppliers, goods and amounts are invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

/** An order at Harbour Lane, and what arrived of it when `delivered` is given. */
async function order(
  baseURL: string | undefined,
  supplierName: string,
  item: string,
  delivered: number | null,
): Promise<string> {
  const id = crypto.randomUUID();
  await asAdmin(baseURL, async (api, headers) => {
    const send = async (path: string, data: unknown): Promise<void> => {
      const answer = await api.post(`/api/v1${path}`, { data, headers });
      expect(answer.ok(), await answer.text()).toBe(true);
    };
    await send('/purchase-orders', {
      id,
      requestId: null,
      requestVersion: null,
      completesRequest: false,
      worksiteId: HARBOUR,
      supplierName,
      supplierNumber: null,
      reference: 'SYNTH-1',
      orderedOn: belgianDay(-3),
      expectedOn: belgianDay(),
      lines: [
        {
          item,
          quantityThousandths: 10_000,
          unit: 'piece',
          unitPriceCents: 1_250,
          requestLine: null,
        },
      ],
    });
    if (delivered !== null)
      await send(`/purchase-orders/${id}/deliveries`, {
        id: crypto.randomUUID(),
        deliveredOn: belgianDay(-1),
        noteNumber: 'SYNTH-NOTE',
        note: null,
        lines: [{ orderLine: 1, quantityThousandths: delivered * 1000 }],
      });
  });
  return id;
}
const admin = async (page: Page, path: string): Promise<string[]> => {
  const problems = collectProblems(page);
  await signInAs(page, /Alex Admin/);
  await page.goto(path);
  return problems;
};

test('damaged goods: ticked with a photo without a signal, then the letter to the carrier', async ({
  browser,
  baseURL,
}) => {
  await setWorkerScreens(baseURL, true);
  const supplier = 'Example Windows (demo)';
  await order(baseURL, supplier, 'Window (demo)', null);
  const phone = await browser.newContext({ serviceWorkers: 'allow' });
  const worker = await phone.newPage();
  await signInAs(worker, /Robin Worker/);
  await installedForOffline(worker);
  await worker.getByRole('link', { name: 'Record a delivery' }).click();
  const record = worker.getByRole('button', { name: `Record delivery from ${supplier}` });
  await expect(record).toBeVisible();
  await phone.setOffline(true);
  await record.click();
  const form = worker.getByRole('region', { name: `Delivery from ${supplier}` });
  await form.getByLabel('Window (demo)').fill('10');
  await form.getByLabel('Something is damaged or missing').check();
  await form.getByLabel('What is damaged or missing? (optional)').fill('One pane broken (demo)');
  await form
    .getByLabel('Photograph the damage')
    .setInputFiles({ name: 'damage.png', mimeType: 'image/png', buffer: PNG });
  await expect(form.getByText(/Photo ready/)).toBeVisible();
  await expectNoAxeViolations(worker);
  await form.getByRole('button', { name: 'Save delivery' }).click();
  const waiting = worker.getByRole('region', { name: 'On this phone' });
  await expect(waiting).toContainText('Waiting to send');
  await phone.setOffline(false);
  await expect(waiting).toBeHidden({ timeout: 20_000 });
  // Once the office has the report, the worker can add photos to it, also without a signal.
  const another = worker.getByLabel(`Add photo: ${supplier}`);
  await expect(another).toBeAttached();
  await phone.setOffline(true);
  await another.setInputFiles({ name: 'corner.png', mimeType: 'image/png', buffer: PNG });
  await expect(worker.getByText('Photo waiting to upload.')).toBeVisible();
  await phone.setOffline(false);
  await expect(worker.getByRole('img', { name: `Photo 1 of ${supplier}` })).toBeVisible({
    timeout: 20_000,
  });
  await expect(worker.getByText('Photo waiting to upload.')).toBeHidden();
  await expectNoAxeViolations(worker);

  const office = await browser.newContext();
  const page = await office.newPage();
  const mails = await mailed(page);
  const problems = await admin(page, '/');
  await page.getByRole('link', { name: /Damaged goods arrived/ }).click();
  const damage = page.locator('[data-damage]').filter({ hasText: supplier });
  await expect(damage).toContainText('One pane broken (demo)');
  await expect(damage.getByRole('link', { name: 'Show the photo' })).toBeVisible();
  await damage.getByRole('button', { name: 'Letter to the carrier' }).click();
  await expect(damage.locator('.office-paper')).toContainText('One pane broken (demo)');
  await expect(damage.locator('.office-paper')).toContainText('2 photos of the damage');
  await damage.getByRole('button', { name: /^Change/ }).click();
  await damage.getByLabel('Who brought the goods').selectOption('carrier');
  await damage.getByLabel(/^Letter sent on/).fill(belgianDay());
  await expectNoAxeViolations(page);
  await damage.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Saved.', { exact: true })).toBeVisible();
  // The letter is still open; now that a carrier is noted it can go by e-mail.
  await damage.getByRole('button', { name: 'Send by e-mail' }).click();
  const text = damage.getByLabel('Text', { exact: true });
  await expect(text).toHaveValue(/One pane broken \(demo\)[^]*2 photos of the damage/);
  await text.fill('To: Example Transport (demo)\n\nOne pane broken (demo).');
  await damage.getByLabel('E-mail address').fill('claims@example.invalid');
  await expectNoAxeViolations(page);
  await damage.getByRole('button', { name: 'Send…' }).click();
  await damage.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(damage.locator('[data-letter]')).toContainText('claims@example.invalid');
  expect(mails).toMatchObject([
    {
      kind: 'carrier-reservation',
      text: 'To: Example Transport (demo)\n\nOne pane broken (demo).',
    },
  ]);
  await page.screenshot({ path: 'test-results/damaged-deliveries.png', fullPage: true });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: /Damaged goods arrived/ })).toHaveCount(0);
  expect(problems).toEqual([]);
});

/** Letters by e-mail are on, and every letter is taken; what was sent is kept here. */
async function mailed(page: Page): Promise<Record<string, unknown>[]> {
  const mails: Record<string, unknown>[] = [];
  await page.route('**/api/v1/letter-mails**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      const mail = { ...body, state: 'sent', failure: null, createdAt: new Date().toISOString() };
      mails.push(mail);
      return route.fulfill({ status: 201, json: { mail, replayed: false } });
    }
    return route.fulfill({
      json: { enabled: true, from: 'office@example.invalid', suggested: null, mails },
    });
  });
  return mails;
}

test('a supplier’s invoice for more than arrived is contested, and that part is not asked for payment', async ({
  page,
  baseURL,
}) => {
  const supplier = 'Example Boards (demo)';
  const orderId = await order(baseURL, supplier, 'Board (demo)', 8);
  const invoice = crypto.randomUUID();
  await asAdmin(baseURL, async (api, headers) => {
    const added = await api.post('/api/v1/supplier-invoices', {
      headers,
      data: {
        id: invoice,
        kind: 'invoice',
        companyNumber: '0876543270',
        supplierName: supplier,
        number: 'SYNTH-124',
        issuedOn: belgianDay(),
        netCents: 12_500,
        vatCents: 2_625,
      },
    });
    expect(added.ok(), await added.text()).toBe(true);
    const matched = await api.put(`/api/v1/supplier-invoices/${invoice}/order`, {
      headers,
      data: {
        version: 0,
        orders: [{ orderId, lines: [{ orderLine: 1, quantityThousandths: 10_000 }] }],
      },
    });
    expect(matched.ok(), await matched.text()).toBe(true);
  });
  const second = crypto.randomUUID();
  await asAdmin(baseURL, async (api, headers) => {
    const added = await api.post('/api/v1/supplier-invoices', {
      headers,
      data: {
        id: second,
        kind: 'invoice',
        companyNumber: '0876543270',
        supplierName: supplier,
        number: 'SYNTH-125',
        issuedOn: belgianDay(),
        netCents: 5_000,
        vatCents: 0,
      },
    });
    expect(added.ok(), await added.text()).toBe(true);
  });
  const mails = await mailed(page);
  const problems = await admin(page, '/withholding-checks/supplier-invoices');
  await page.getByRole('link', { name: 'Contest invoice SYNTH-124' }).click();
  await expect(page.getByLabel(/^Amount in dispute/)).toHaveValue('30.25');
  await expect(page.locator('#contest-letter')).toHaveValue(/Board \(demo\)/);
  await page.getByText('Other invoices of this supplier in the same letter').click();
  await page.getByRole('checkbox', { name: /SYNTH-125/ }).check();
  await page.getByLabel(/^Amount in dispute on SYNTH-125/).fill('10');
  await expect(page.locator('#contest-letter')).toHaveValue(/SYNTH-125/);
  // Flie knows no reason for the second one: a letter with that line still open cannot be e-mailed.
  const letter = await page.locator('#contest-letter').inputValue();
  await page
    .locator('#contest-letter')
    .fill(letter.replace('- …………………………', '- Not delivered (demo)'));
  await page.getByLabel(/^Sent on/).fill(belgianDay());
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('[data-answer]')).toContainText('30.25');
  await asAdmin(baseURL, async (api, headers) => {
    const answer = await api.get(`/api/v1/supplier-invoices/${second}/answer`, { headers });
    expect(await answer.json()).toMatchObject({
      answer: { answer: 'contested', answeredOn: belgianDay(), disputedCents: 1_000 },
    });
  });
  const mail = page.locator('[data-letter-mail]');
  await mail.getByRole('button', { name: 'Send by e-mail' }).click();
  await expect(mail.getByLabel('Text', { exact: true })).toHaveValue(/Board \(demo\)/);
  await mail.getByLabel('E-mail address').fill('invoices@example.invalid');
  await expectNoAxeViolations(page);
  await mail.getByRole('button', { name: 'Send…' }).click();
  await mail.getByRole('button', { name: 'Yes, send it' }).click();
  await expect(mail.locator('[data-letter]')).toContainText('invoices@example.invalid');
  expect(mails).toMatchObject([{ kind: 'invoice-contest', subjectId: invoice }]);
  await page.screenshot({ path: 'test-results/contest-invoice.png', fullPage: true });
  await page.getByRole('link', { name: 'Approve or contest invoices' }).click();
  await expect(page.getByRole('main')).toContainText(supplier);
  await expectNoAxeViolations(page);
  await page.goto('/withholding-checks/supplier-invoices/to-pay');
  // 151.25 less 30.25, and 50.00 less 10.00.
  await expect(page.getByRole('main')).toContainText('161.00');
  expect(problems).toEqual([]);
});

test('work not invoiced yet names an order that arrived without an invoice', async ({
  page,
  baseURL,
}) => {
  await order(baseURL, 'Example Pipes (demo)', 'Pipe (demo)', 10);
  const problems = await admin(page, '/invoices');
  await page.getByRole('link', { name: 'Work not invoiced yet' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Work not invoiced yet');
  await expect(page.getByRole('main')).toContainText('Example Pipes (demo)');
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/uninvoiced-work.png', fullPage: true });
  expect(problems).toEqual([]);
});

test('a recalled product: its sites, and who was told once the company keeps that', async ({
  page,
  baseURL,
}) => {
  await order(baseURL, 'Example Fixings (demo)', 'Cable clamp K7', 10);
  await order(baseURL, 'Example Fixings (demo)', 'Cable clamp K70', 10);
  const problems = await admin(page, '/purchases');
  await page.getByRole('link', { name: 'Faulty or recalled product' }).click();
  const search = async (): Promise<void> => {
    await page.getByLabel('Product, model or serial number').fill('k7');
    await page.getByRole('button', { name: 'Find the sites' }).click();
  };
  await search();
  const site = page.locator('[data-site="Harbour Lane 12 (demo)"]');
  await expect(site).toContainText('Cable clamp K7');
  await expect(site).not.toContainText('K70');
  await expect(page.locator('[data-similar]')).toContainText('Cable clamp K70');
  await expect(page.locator('[data-told]')).toContainText('Flie does not keep whom you told');
  await expectNoAxeViolations(page);

  await setCompanyChoices(baseURL, { productRecalls: true });
  await page.reload();
  await search();
  await site.getByRole('button', { name: /^This site is concerned/ }).click();
  const told = page.locator('[data-told]');
  await told.locator('#field-recall-customer').fill('Synthetic Customer (demo)');
  await told.locator('#field-recall-told').fill(belgianDay());
  await expectNoAxeViolations(page);
  await told.getByRole('button', { name: 'Save', exact: true }).click();
  const notice = page.locator('[data-notice="Synthetic Customer (demo)"]');
  await expect(notice).toBeVisible();
  await notice.getByRole('button', { name: 'Letter to Synthetic Customer (demo)' }).click();
  await expect(page.locator('.office-paper')).toContainText('Synthetic Customer (demo)');
  await page.screenshot({ path: 'test-results/product-recalls.png', fullPage: true });
  expect(problems).toEqual([]);
});

test('recycled material: marked from its delivery, asked for its paper, and closed when removed', async ({
  page,
  baseURL,
}) => {
  await order(baseURL, 'Example Crushing (demo)', 'Granulate (demo)', 10);
  await order(baseURL, 'Second Crusher (demo)', 'Granulate (demo)', 5);
  await asAdmin(baseURL, async (api, headers) => {
    const set = await api.patch(`/api/v1/worksites/${HARBOUR}`, {
      headers,
      data: { version: 1, region: 'flanders' },
    });
    expect(set.ok(), await set.text()).toBe(true);
  });
  const problems = await admin(page, '/purchases');
  await page
    .getByRole('region', { name: 'Orders', exact: true })
    .getByRole('listitem')
    .filter({ hasText: 'Example Crushing (demo)' })
    .getByRole('link', { name: 'Recycled material' })
    .click();
  await page.getByLabel('What it is used for').selectOption('fill');
  await page.getByLabel('Is this a temporary layer?').selectOption('yes');
  await page.getByLabel(/^Planned acceptance/).fill(belgianDay(10));
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const load = page.locator('[data-load]').filter({ hasText: 'Example Crushing (demo)' });
  await expect(load).toContainText('No paper noted');
  await expect(load).toContainText('Check whether the declaration allows this');
  await expect(load).toContainText('Take it away before the acceptance');
  // The declaration itself, stored encrypted and only downloaded.
  await load.getByText(/^\s*Add the paper as a PDF or photo/).click();
  await load.locator('input[type=file]').setInputFiles({
    name: 'declaration.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic declaration'),
  });
  const paper = load.getByRole('link', { name: /^Download PDF/ });
  await expect(paper).toBeVisible();
  const download = page.waitForEvent('download');
  await paper.click();
  expect((await download).suggestedFilename()).toMatch(/^recycled.*\.pdf$/);
  await expectNoAxeViolations(page);
  // A second load on the same site starts with the same day; then the acceptance is postponed.
  await page.goto('/purchases');
  await page
    .getByRole('region', { name: 'Orders', exact: true })
    .getByRole('listitem')
    .filter({ hasText: 'Second Crusher (demo)' })
    .getByRole('link', { name: 'Recycled material' })
    .click();
  await expect(page.getByLabel(/^Planned acceptance or/)).toHaveValue(belgianDay(10));
  await page.getByLabel('What it is used for').selectOption('access');
  await page.getByLabel('Is this a temporary layer?').selectOption('yes');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const all = page.getByLabel('Planned acceptance for all temporary layers here');
  await expect(all).toHaveValue(belgianDay(10));
  await all.fill(belgianDay(20));
  await page.getByRole('button', { name: 'Plan for all' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Saved' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Plan for all' })).toBeDisabled();
  await load.getByRole('button', { name: /^Change/ }).click();
  await expect(page.getByLabel(/^Planned acceptance or/)).toHaveValue(belgianDay(20));
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expectNoAxeViolations(page);
  await page.screenshot({ path: 'test-results/recycled-loads.png', fullPage: true });
  await page.goto('/');
  await page.getByRole('link', { name: /temporary layers? of recycled material/ }).click();
  await load.getByRole('button', { name: /^Change/ }).click();
  await page.getByLabel('Paper that came with it').selectOption('declaration');
  await page.getByLabel('What became of the temporary layer').selectOption('removed');
  await page.getByLabel('Since').fill(belgianDay());
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(load).toContainText('Taken away on');
  await expect(load).not.toContainText('still marked as lying there');
  expect(problems).toEqual([]);
});
