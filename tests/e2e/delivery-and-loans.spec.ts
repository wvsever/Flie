import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC79, BC83, BC86 and BC93 (ADRs 0145 to 0148). Every name, amount and day is invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const today = new Date().toISOString().slice(0, 10);
const day = (shift: number): string =>
  new Date(Date.parse(today) + shift * 86_400_000).toISOString().slice(0, 10);

/** A project of its own with an accepted quotation: 20,000 euro of work that costs 15,000. */
async function acceptedJob(page: Page): Promise<{ project: string; quotation: string }> {
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  return page.evaluate(async (tag) => {
    const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${method} ${path}: ${String(response.status)}`);
      return response.json();
    };
    const { id: project } = (await send('POST', '/projects', { label: `Roof ${tag} (demo)` })) as {
      id: string;
    };
    const [taxCodeId, quotation, revisionId] = [
      crypto.randomUUID(),
      crypto.randomUUID(),
      crypto.randomUUID(),
    ];
    await send('POST', '/tax-codes', { id: taxCodeId, label: `R ${tag}`, rateBasisPoints: 0 });
    await send('POST', '/quotations', {
      id: quotation,
      revisionId,
      projectId: project,
      title: 'New roof (synthetic)',
    });
    await send('PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      lines: [
        {
          id: crypto.randomUUID(),
          kind: 'other',
          description: 'Roof',
          quantityThousandths: 1000,
          unit: 'lump-sum',
          unitPriceCents: 2_000_000,
          unitCostCents: 1_500_000,
          taxCodeId,
        },
      ],
    });
    const state = `/quotation-revisions/${revisionId}/state`;
    await send('PUT', state, { version: 2, state: 'in-review' });
    await send('PUT', state, { version: 3, state: 'accepted' });
    return { project, quotation };
  }, tag);
}

test('a contract signed at home gets a request to start early to print', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const { quotation } = await acceptedJob(page);
  await page.goto(`/quotations/${quotation}`);
  const checks = page.getByRole('region', { name: 'Private customer: contract checks' });
  await checks.getByLabel('Signed away from your premises').selectOption('yes');
  await checks.getByLabel('New building or substantial conversion').selectOption('no');
  await checks.getByLabel('Contract signed on').fill(day(-2));
  await checks.getByRole('button', { name: 'Save' }).click();
  const early = page.locator('[data-early-start]');
  await early.locator('button[aria-expanded]').click();
  await expect(early.getByRole('article')).toBeVisible();
  await expectNoAxeViolations(page);
});

test('an administrator marks a renovation loan, is warned, and removes it', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const { quotation } = await acceptedJob(page);
  const choose = async (answer: RegExp): Promise<void> => {
    await page.goto('/settings/choices');
    const card = page.getByRole('region', { name: 'Renovation loans of customers' });
    await card.getByLabel(answer).check();
    await page.getByRole('button', { name: 'Save the choices' }).click();
    await expect(card.locator('[data-changed]')).toContainText('Alex');
  };
  await choose(/^Yes:/);
  await page.goto(`/quotations/${quotation}`);
  const loan = page.getByRole('region', { name: 'Customer applies for a renovation loan' });
  await loan.getByLabel('Lender').selectOption({ label: 'Wallonia: SWCS (Rénopack, Rénoprêt)' });
  await expect(loan).toContainText('no deposit may be paid');
  await loan.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(loan.locator('[data-loan-note="before-application"]')).toContainText(
    'quotation accepted on',
  );
  await loan.getByLabel('Applied for the loan on').fill(day(-3));
  await loan.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(loan.locator('[data-loan-note]')).toHaveCount(0);
  await expectNoAxeViolations(page);
  page.on('dialog', (dialog) => void dialog.accept());
  await loan.getByRole('button', { name: 'Remove the renovation loan' }).click();
  await expect(loan).toContainText('Removed.');
  await choose(/^No:/);
  await page.goto(`/quotations/${quotation}`);
  await expect(
    page.getByRole('region', { name: 'Private customer: contract checks' }),
  ).toBeVisible();
  await expect(loan).toHaveCount(0);
});

test('an administrator gathers what a stopped job was worth', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const { project } = await acceptedJob(page);
  await page.goto(`/projects/${project}/stop`);
  await page.getByLabel('Why the job stopped').selectOption('customer');
  await page.getByLabel('Stopped on').fill(today);
  await page.getByLabel('Day of the contract').fill(day(-40));
  await page.getByLabel('Work at a fixed price').selectOption('yes');
  await page.getByLabel(/^Roof \(/).fill('30');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const sheet = page.getByRole('article');
  await expect(sheet).toContainText('Work done: €6,000.00');
  await expect(sheet).toContainText('€3,500.00');
  await expectNoAxeViolations(page);
});

test('a file about a party who did not deliver; a worker sees none', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const supplier = `Tiles ${test.info().project.name} ${String(Date.now())} (demo)`;
  await page.evaluate(
    async ({ supplier, site, orderedOn }) => {
      const response = await fetch('/api/v1/purchase-orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          worksiteId: site,
          supplierName: supplier,
          orderedOn,
          lines: [{ item: 'Wall tiles', quantityThousandths: 20_000, unit: 'piece' }],
        }),
      });
      if (!response.ok) throw new Error(await response.text());
    },
    { supplier, site: HARBOUR, orderedOn: day(-20) },
  );
  await page.goto(`/shortcomings?site=${HARBOUR}`);
  const add = page.getByRole('region', { name: 'Start a file' });
  await add
    .getByLabel('Subcontractor or order')
    .selectOption({ label: `Order: ${supplier} (${day(-20)})` });
  await add.getByLabel('What is missing').fill('The tiles never arrived (demo)');
  await add.getByLabel('Missing since').fill(day(-5));
  await add.getByLabel(/^Wall tiles/).check();
  await add.getByLabel('Term: last day to deliver').fill(day(7));
  await add.getByRole('button', { name: 'Save', exact: true }).click();
  const file = page.locator('[data-file]').filter({ hasText: supplier });
  await expect(file).toContainText('Notice not sent');
  await file.getByRole('button', { name: supplier }).click();
  await file.getByRole('button', { name: 'Formal notice' }).click();
  await expect(file.getByRole('article')).toContainText('Wall tiles');
  await expectNoAxeViolations(page);
  await signInAs(page, /Robin Worker/);
  await page.goto('/shortcomings');
  await expect(page.getByRole('heading', { name: 'Work or goods not delivered' })).toHaveCount(0);
});
