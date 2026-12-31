import { expect, test } from './fixtures';
import {
  belgianDay,
  collectProblems,
  expectNoAxeViolations,
  setCompanyChoices,
  signInAs,
} from './support';

test.use({ freshDataPerTest: true });

// BC95, ADR 0220: a product the company supplied, inside a complaint file. Synthetic data only.
test('an administrator records a product that broke down', async ({ page, baseURL }) => {
  const problems = collectProblems(page);
  await setCompanyChoices(baseURL, { afterSales: true });
  await signInAs(page, /Alex Admin/);
  const file = await page.evaluate(async () => {
    const id = crypto.randomUUID();
    const response = await fetch('/api/v1/after-sales', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id,
        worksiteId: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
        reportedOn: '2026-12-06',
        description: 'The boiler leaks (synthetic)',
        basis: 'undecided',
        state: 'new',
      }),
    });
    if (!response.ok) throw new Error(await response.text());
    return id;
  });
  await page.goto(`/after-sales/${file}`);
  await page.getByRole('link', { name: 'About a product we supplied' }).click();
  await page.getByLabel('Who bought it?').selectOption('private');
  await page.getByLabel('What was the job?').selectOption('sale');
  await page.getByLabel('Product', { exact: true }).fill('Heat pump boiler (synthetic)');
  await page.getByLabel('Delivered to the customer on').fill('2026-10-12');
  await page.getByLabel('Defect found on').fill('2026-12-01');
  await page.getByRole('button', { name: 'Save' }).click();
  const advice = page.locator('[data-advice]');
  await expect(advice).toContainText('two years end on');
  await expect(advice).toContainText('5 days');
  const paper = page.locator('article.paper-doc');
  await expect(paper).toContainText('Heat pump boiler (synthetic)');
  await expect(paper).toContainText('I choose repair.');
  await expectNoAxeViolations(page);
  await page.getByLabel('Paper', { exact: true }).selectOption('letter');
  await expect(paper).toContainText('The boiler leaks (synthetic)');
  await expect(paper).not.toContainText('I choose repair.');
  expect(problems).toEqual([]);
});

test('the material of the repair goes into the claim on the supplier', async ({
  page,
  baseURL,
}) => {
  const problems = collectProblems(page);
  await setCompanyChoices(baseURL, { afterSales: true });
  await signInAs(page, /Alex Admin/);
  const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
  const [file, work] = [crypto.randomUUID(), crypto.randomUUID()];
  const send = (path: string, body: object): Promise<void> =>
    page.evaluate(
      async ([to, text]) => {
        const response = await fetch(`/api/v1${to}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: text,
        });
        if (!response.ok) throw new Error(`${to}: ${await response.text()}`);
      },
      [path, JSON.stringify(body)] as const,
    );
  const act = (action: string, version: number, extra: object = {}): Promise<void> =>
    send(`/work-orders/${work}/actions`, {
      mutationId: crypto.randomUUID(),
      action,
      version,
      ...extra,
    });
  await send(`/worksites/${HARBOUR}/work-orders`, {
    id: work,
    title: 'Repair the boiler (synthetic)',
    plannedOn: belgianDay(),
  });
  await act('assign', 1, { workerId: ROBIN });
  await send('/purchase-orders', {
    id: crypto.randomUUID(),
    worksiteId: HARBOUR,
    workOrderId: work,
    supplierName: 'Supplier (synthetic)',
    orderedOn: '2026-12-01',
    lines: [
      { item: 'Valve (synthetic)', quantityThousandths: 2000, unit: 'piece', unitPriceCents: 4050 },
    ],
  });
  await send('/after-sales', {
    id: file,
    worksiteId: HARBOUR,
    workOrderId: work,
    reportedOn: '2026-12-06',
    description: 'The boiler leaks (synthetic)',
    basis: 'undecided',
    state: 'new',
  });
  // The technician starts the repair and books what it took.
  await signInAs(page, /Robin Worker/);
  await act('start', 2);
  await send(`/work-orders/${work}/materials`, {
    id: crypto.randomUUID(),
    item: 'Valve (synthetic)',
    quantityThousandths: 2000,
    unit: 'piece',
  });
  await signInAs(page, /Alex Admin/);
  await page.goto(`/after-sales/${file}/product`);
  await expect(page.locator('[data-materials]')).toContainText('Valve (synthetic): 2 pieces');
  await page.getByRole('button', { name: 'Take over €81.00' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByLabel('Paper', { exact: true }).selectOption('letter');
  await expect(page.locator('article.paper-doc')).toContainText('Materials: €81.00');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
