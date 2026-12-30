import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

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
