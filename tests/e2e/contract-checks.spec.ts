import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC24, ADR 0087: an administrator records the ten-year insurance once and what is known about a
// private customer's contract; the quotation shows the advice and can be sent in every case.

test('an administrator checks a private customer contract on the quotation', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const tag = `${test.info().project.name} ${String(Date.now())}`;
  const { quotation, denied } = await page.evaluate(async (tag) => {
    const send = async (method: string, path: string, body: unknown): Promise<unknown> => {
      const response = await fetch(`/api/v1${path}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${method} ${path}: ${String(response.status)}`);
      return response.json();
    };
    const project = (await send('POST', '/projects', { label: `Private ${tag} (demo)` })) as {
      id: string;
    };
    const taxCodeId = crypto.randomUUID();
    await send('POST', '/tax-codes', { id: taxCodeId, label: `P ${tag}`, rateBasisPoints: 0 });
    const quotation = crypto.randomUUID();
    const revisionId = crypto.randomUUID();
    await send('POST', '/quotations', {
      id: quotation,
      revisionId,
      projectId: project.id,
      title: 'House extension (synthetic)',
    });
    await send('PUT', `/quotation-revisions/${revisionId}`, {
      version: 1,
      lines: [
        {
          id: crypto.randomUUID(),
          kind: 'other',
          description: 'Extension',
          quantityThousandths: 1000,
          unit: 'lump-sum',
          unitPriceCents: 10_000_000,
          unitCostCents: null,
          taxCodeId,
        },
      ],
    });
    return { quotation, denied: `/api/v1/quotations/${quotation}/contract-checks` };
  }, tag);

  await page.goto('/quotations');
  const insurance = page.getByRole('region', { name: 'Ten-year liability insurance' });
  await insurance.getByLabel('Insurer', { exact: true }).fill('Example Insurer (synthetic)');
  await insurance.getByLabel('Insurer’s enterprise number').fill('0123.456.749');
  await insurance.getByLabel('Policy number').fill('TEN-0001');
  await insurance.getByRole('button', { name: 'Save insurance' }).click();
  await expect(insurance.getByText('Insurance saved.')).toBeVisible();

  await page.goto(`/quotations/${quotation}`);
  const checks = page.getByRole('region', { name: 'Private customer: contract checks' });
  await expect(checks).toContainText('Not known whether the Breyne Act applies');
  await checks.getByLabel('Works on a home that need an architect by law').selectOption('yes');
  await checks.getByLabel('Housing contract under the Breyne Act').selectOption('yes');
  await checks.getByLabel('Signed away from your premises').selectOption('yes');
  await checks.getByLabel('New building or substantial conversion').selectOption('no');
  await checks.getByLabel(/^The regional housing subsidies/).selectOption('missing');
  await checks.getByLabel('Deposit asked at signing').fill('10000');
  await checks.getByLabel('Contract signed on').fill('2027-03-01');
  await expect(checks).toContainText('Missing from the contract: The regional housing subsidies');
  await expect(checks).toContainText(
    'The deposit of €10,000.00 is more than 5% of the total price, which is €5,000.00.',
  );
  await expect(checks).toContainText('Give the customer proof of the guarantee by 31 Mar 2027.');
  await expectNoAxeViolations(page);
  await checks.getByRole('button', { name: 'Save checks' }).click();
  await expect(checks.getByText('Checks saved.')).toBeVisible();

  // Sent all the same, with the insurance and the withdrawal text on the customer copy.
  await page.getByRole('button', { name: 'Send for review' }).click();
  await expect(page.getByText('Sent for review.', { exact: true })).toBeVisible();
  const copy = page.getByRole('article', { name: 'Quotation' });
  await expect(copy).toContainText('policy number TEN-0001');
  await expect(copy).toContainText('Modelformulier voor herroeping');
  // The tables of a sent version scroll in their own box; the page stays as wide as the screen.
  expect(
    await page.evaluate(() => {
      const right = document.querySelector('nav.tabbar, main')?.getBoundingClientRect().right ?? 0;
      return Math.max(right, document.documentElement.scrollWidth);
    }),
  ).toBeLessThanOrEqual(page.viewportSize()?.width ?? 0);

  await checks.getByLabel('New building or substantial conversion').selectOption('yes');
  await expect(checks).toContainText('No withdrawal text');
  await checks.getByRole('button', { name: 'Save checks' }).click();
  await expect(copy).not.toContainText('Modelformulier voor herroeping');
  await expectNoAxeViolations(page);

  // A worker reaches neither the page nor the record.
  await signInAs(page, /Robin Worker/);
  const status = await page.evaluate(async (path) => (await fetch(path)).status, denied);
  expect(status).toBe(403);
});
