import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC101, ADR 0217: who owes the Flemish energy declaration when the company builds to sell.
test('an administrator records who owes the energy declaration', async ({ page, baseURL }) => {
  const problems = collectProblems(page);
  await setCompanyChoices(baseURL, { regionalEnergyPapers: true });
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
    const { id } = await send('/projects', { label: 'Homes off plan (demo)' });
    await send('/worksites', {
      label: 'Homes in Aalst (demo)',
      address: '',
      projectId: id,
      region: 'flanders',
    });
  });
  await page.goto('/sites');
  const project = page
    .getByRole('region', { name: 'Projects' })
    .locator('li.row')
    .filter({ hasText: 'Homes off plan (demo)' });
  await project.getByText('Certificates and warranties').click();
  await project.getByRole('link', { name: 'Who owes the declaration, and by when' }).click();
  await expect(page.getByText('Say whether your company builds this to sell')).toBeVisible();

  await page.getByLabel('Does your company build this to sell?').selectOption('yes');
  await page.getByLabel('Is it a new building?').selectOption('yes');
  await page.getByLabel('First use of the building').fill('2026-03-15');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Your company normally owes the declaration.')).toBeVisible();
  await expect(page.getByText('The declaration must be filed by')).toContainText('2027');
  await expectNoAxeViolations(page);
  expect(problems).toEqual([]);
});
