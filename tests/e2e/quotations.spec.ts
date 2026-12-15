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
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: 'Amend into a new version' }).click();
  await expect(page.getByText('New draft made from this version.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Version 2: draft' })).toBeVisible();
  await page.getByRole('group', { name: 'Line 1' }).getByLabel('Quantity').fill('4');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Draft saved.')).toBeVisible();
  await page.getByRole('button', { name: 'Version 1: accepted' }).click();
  await expect(page.locator('[data-quote-lines]')).toContainText('2.333');

  await page.goto('/quotations');
  await expect(page.getByRole('region', { name: `Quoted ${tag} (demo)` })).toContainText(
    'Project budget from accepted quotations: €104.99 before tax.',
  );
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
