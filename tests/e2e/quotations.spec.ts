import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// B1, ADR 0067: an administrator prepares an itemised quotation, sends it for review, records the
// customer's acceptance, which freezes it as the project budget, and amends it into a new draft
// that leaves the accepted version as it was. Workers never reach quotations or their costs.

test('an administrator prepares, accepts and amends a quotation', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const made = await page.evaluate(async (tag) => {
    const response = await fetch('/api/v1/projects', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ label: `Quoted ${tag} (demo)` }),
    });
    return response.status;
  }, tag);
  expect(made).toBe(201);

  await page.goto('/quotations');
  await expect(page.getByRole('heading', { level: 1, name: 'Quotations' })).toBeVisible();
  const taxes = page.getByRole('region', { name: 'Tax codes' });
  await taxes.getByLabel('Label').fill(`Rate ${tag}`);
  await taxes.getByLabel('Rate (%)').fill('21');
  await taxes.getByRole('button', { name: 'Add tax code' }).click();
  await expect(page.getByText(`Tax code Rate ${tag} added.`)).toBeVisible();

  const start = page.getByRole('region', { name: 'New quotation' });
  await start.getByLabel('Project').selectOption({ label: `Quoted ${tag} (demo)` });
  await start.getByLabel('Title').fill('Kitchen tiling (synthetic)');
  await expectNoAxeViolations(page);
  await start.getByRole('button', { name: 'Start quotation' }).click();
  await expect(page).toHaveURL(/\/quotations\/[0-9a-f-]{36}$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Kitchen tiling (synthetic)' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Add line' }).click();
  const line = page.getByRole('group', { name: 'Line 1' });
  await line.getByLabel('Description').fill('Tiler');
  await line.getByLabel('Quantity').fill('2,333');
  await line.getByLabel('Price per unit (€)').fill('45');
  await line.getByLabel('Your cost per unit (€)').fill('30');
  await line.getByLabel('Tax code').selectOption({ label: `Rate ${tag} · 21%` });
  await expect(line).toContainText('Line amount: €104.99 before tax');
  const totals = page.getByRole('region', { name: 'Totals' });
  await expect(totals).toContainText('€127.04');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Draft saved.')).toBeVisible();
  await page.getByRole('button', { name: 'Send for review' }).click();
  await expect(page.getByText('Sent for review.', { exact: true })).toBeVisible();
  page.once('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: 'Customer accepted' }).click();
  await expect(
    page.getByText('Accepted and frozen: this version is the project budget.'),
  ).toBeVisible();
  // The customer copy shows no cost.
  const copy = page.getByRole('article', { name: 'Quotation' });
  await expect(copy).toContainText('Tiler');
  await expect(copy).not.toContainText('€30.00');
  // The copy the customer signed, stored encrypted and only downloaded.
  const signed = page.getByRole('region', { name: 'Signed copy' });
  await signed.getByText(/^\s*Add the signed copy as a PDF or photo/).click();
  await signed.getByLabel(/^File for Kitchen tiling/).setInputFiles({
    name: 'signed.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic signed copy'),
  });
  const kept = signed.getByRole('link', { name: /^Download PDF/ });
  await expect(kept).toBeVisible();
  const saved = page.waitForEvent('download');
  await kept.click();
  expect((await saved).suggestedFilename()).toMatch(/^signed.*\.pdf$/);
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: 'Amend into a new version' }).click();
  await expect(page.getByText('New draft made from this version.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Version 2: draft' })).toBeVisible();
  await page.getByRole('group', { name: 'Line 1' }).getByLabel('Quantity').fill('4');
  // Every price of the draft goes down by 10% in one step; the accepted version keeps its own.
  const change = page.getByRole('region', { name: 'Change all prices by a percentage' });
  await change.getByLabel('By (%)').fill('10');
  await change.getByRole('button', { name: 'Change the prices' }).click();
  await expect(line.getByLabel('Price per unit (€)')).toHaveValue('40.50');
  await expect(line.getByLabel('Your cost per unit (€)')).toHaveValue('30.00');
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Draft saved.')).toBeVisible();
  await page.getByRole('button', { name: 'Version 1: accepted' }).click();
  await expect(page.locator('[data-quote-lines]')).toContainText('2.333');

  await page.goto('/quotations');
  await expect(page.getByRole('region', { name: `Quoted ${tag} (demo)` })).toContainText(
    'Project budget from accepted quotations: €104.99 before tax.',
  );

  // The next one starts with the accepted lines, not with those of the open draft.
  await start.getByLabel('Project').selectOption({ label: `Quoted ${tag} (demo)` });
  await start.getByLabel('Copy the lines of').selectOption({ label: 'Kitchen tiling (synthetic)' });
  await expect(start.getByLabel('Title')).toHaveValue('Kitchen tiling (synthetic)');
  await start.getByLabel('Title').fill('Kitchen of the neighbours (synthetic)');
  await expectNoAxeViolations(page);
  await start.getByRole('button', { name: 'Start quotation' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Kitchen of the neighbours (synthetic)' }),
  ).toBeVisible();
  await expect(line.getByLabel('Description')).toHaveValue('Tiler');
  await expect(line.getByLabel('Price per unit (€)')).toHaveValue('45.00');
});

// BC59, ADR 0120: the request holds a safety and health plan; two papers come with the quotation.
test('an administrator answers a safety and health plan', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const id = await page.evaluate(async (tag) => {
    const send = async (method: string, path: string, body: unknown): Promise<void> => {
      const response = await fetch(`/api/v1${path}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${path}: ${String(response.status)}`);
    };
    const [taxCodeId, quotation, revisionId] = [0, 1, 2].map(() => crypto.randomUUID());
    await send('POST', '/projects', { label: `Roof ${tag} (demo)` });
    const { projects } = (await (await fetch('/api/v1/projects')).json()) as {
      projects: { id: string; label: string }[];
    };
    const projectId = projects.find((each) => each.label === `Roof ${tag} (demo)`)?.id;
    await send('POST', '/tax-codes', {
      id: taxCodeId,
      label: `Plan ${tag}`,
      rateBasisPoints: 2100,
    });
    await send('POST', '/quotations', {
      id: quotation,
      revisionId,
      projectId,
      title: 'Roof with a 9 m fall (synthetic)',
    });
    const line = (description: string, unitPriceCents: number) => ({
      id: crypto.randomUUID(),
      kind: 'other',
      description,
      quantityThousandths: 1000,
      unit: 'lump-sum',
      unitPriceCents,
      unitCostCents: 777,
      taxCodeId,
    });
    await send('PUT', `/quotation-revisions/${String(revisionId)}`, {
      version: 1,
      lines: [line('Scaffold', 120050), line('Roofing', 900000), line('Edge protection', 30025)],
    });
    return quotation;
  }, tag);
  await page.goto(`/quotations/${String(id)}`);
  const plan = page.getByRole('group', { name: "The customer's safety and health plan" });
  await plan.getByLabel('The request contains a safety and health plan').check();
  await expect(plan).toContainText('Approach not written');
  await plan.getByLabel('Plan reference').fill('VGP-3');
  for (const line of ['Line 1', 'Line 3'])
    await page
      .getByRole('group', { name: line })
      .getByLabel('Prevention measure of the safety plan')
      .check();
  await expect(page.getByRole('region', { name: 'Totals' })).toContainText(
    'Prevention measures: €1,500.75 before tax',
  );
  await expectNoAxeViolations(page);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Draft saved.')).toBeVisible();
  await page.getByRole('button', { name: 'Send for review' }).click();
  await expect(page.getByText('Sent for review.', { exact: true })).toBeVisible();
  const papers = page.getByRole('article', { name: "The customer's safety and health plan" });
  await expect(papers).toContainText('Approach not written');
  await expect(papers.locator('[data-plan-total]')).toHaveText('€1,500.75');
  await expect(papers).toContainText('VGP-3');
  await expect(papers).not.toContainText('€7.77');
  await expectNoAxeViolations(page);

  // Once accepted, more of a measure is ordered as extra work (ADR 0196).
  page.once('dialog', (dialog) => void dialog.accept());
  await page.getByRole('button', { name: 'Customer accepted' }).click();
  const measures = page.getByRole('region', { name: 'Prevention measures ordered later' });
  await expect(measures).not.toContainText('Roofing');
  await expectNoAxeViolations(page);
  const scaffold = measures.getByRole('listitem').filter({ hasText: 'Scaffold' });
  await scaffold.getByLabel(/^Ordered later/).fill('2');
  await scaffold.getByRole('button', { name: 'Start extra work: Scaffold' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Extra: Scaffold');
  await expect(page.locator('[data-extra-measure]')).toContainText('Scaffold');
  await expect(page.getByRole('region', { name: 'Totals' })).toContainText('€2,401.00');
  await expectNoAxeViolations(page);
  // The link back opens the first quotation on the same page.
  await page.locator('[data-extra-measure] a').click();
  await expect(scaffold.locator('[data-measure-extra]')).toContainText('€2,401.00');
});

test('a worker and a supervisor never reach quotations or their costs', async ({ browser }) => {
  for (const name of [/Robin Worker/, /Sam Supervisor/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, name);
    await page.goto('/quotations');
    await expect(page.getByRole('heading', { level: 1, name: 'Quotations' })).toHaveCount(0);
    const statuses = await page.evaluate(async () =>
      Promise.all(
        ['/api/v1/quotations', '/api/v1/tax-codes'].map(async (url) => (await fetch(url)).status),
      ),
    );
    expect(statuses).toEqual([403, 403]);
    await context.close();
  }
});
