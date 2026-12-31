import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC111, ADR 0218: the Flemish premium for an asbestos roof that makes way for solar panels.
test('an administrator works out the premium of an asbestos roof', async ({ page, baseURL }) => {
  const problems = collectProblems(page);
  await setCompanyChoices(baseURL, { energyEvidence: true });
  await signInAs(page, /Alex Admin/);
  await page.evaluate(async () => {
    const send = async (url: string, body: object): Promise<{ id: string }> => {
      const response = await fetch(`/api/v1${url}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(`${url}: ${await response.text()}`);
      return (await response.json()) as { id: string };
    };
    const { id } = await send('/projects', { label: 'Shed roof (demo)' });
    await send('/worksites', {
      label: 'Shed in Deinze (demo)',
      address: '',
      projectId: id,
      region: 'flanders',
    });
  });
  await page.goto('/sites');
  const project = page
    .getByRole('region', { name: 'Projects' })
    .locator('li.row')
    .filter({ hasText: 'Shed roof (demo)' });
  await project.getByRole('link', { name: 'Premium for an asbestos roof' }).click();
  const advice = page.locator('[data-advice]');
  await expect(advice).toContainText('Fill in what you know.');

  await page.getByText('Take over from the quotation and invoices').click();
  await expect(page.getByText('This project has no accepted quotation line.')).toBeVisible();

  await page.getByLabel('Is the building heated?').selectOption('no');
  await page.getByLabel('Roof area cleared of asbestos (m²)').fill('600');
  await page.getByLabel('Asbestos corrugated sheets (m²)').fill('600');
  await page.getByLabel('Price of the removal, without VAT (€)').fill('4500');
  await page.getByLabel('Price of the disposal, without VAT (€)').fill('1500');
  await page.getByLabel('The m² per kind of asbestos').check();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(advice).toContainText('6,000.00');
  await expect(advice).toContainText('10 of 11');
  await expect(page.getByRole('button', { name: 'Print this sheet' })).toBeVisible();
  await expectNoAxeViolations(page);

  await page.getByLabel('Is the building heated?').selectOption('yes');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(advice).toContainText(
    'No premium: the roof must be on a building that is not heated.',
  );
  await expect(page.getByRole('button', { name: 'Print this sheet' })).toBeHidden();
  expect(problems).toEqual([]);
});
