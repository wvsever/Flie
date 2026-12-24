import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC62, ADR 0117: what a project used that counts for its energy performance declaration.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

test('the office collects evidence, and the crew is asked for a photo first', async ({
  page,
  baseURL,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/sites');
  await expect(page.getByRole('link', { name: 'Open the handover dossier' }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Energy performance evidence' })).toHaveCount(0);
  await setCompanyChoices(baseURL, { energyEvidence: true, workerEnergyPhoto: true });
  await page.goto('/sites');
  await page.getByRole('link', { name: 'Energy performance evidence' }).first().click();
  await expect(page).toHaveURL(new RegExp(`/projects/${PROJECT}/energy$`));
  await page.getByRole('button', { name: 'An energy performance reporter is involved' }).click();
  await page.getByLabel('Insulation', { exact: true }).check();
  await page.getByLabel('Windows and glazing').check();
  const insulation = page.getByRole('region', { name: 'Insulation' });
  await insulation.getByLabel('Product: brand and type').fill('Example board (demo)');
  await insulation.getByLabel('Thickness (mm)').fill('100');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Saved.');
  const sheet = page.locator('.energy-sheet');
  await expect(sheet).toContainText('Example board (demo)');
  await expect(sheet).toContainText('Product not recorded');
  await expect(sheet).toContainText('does not prove that a requirement is met');
  await expectNoAxeViolations(page);

  expect(
    await page.evaluate(
      async ({ site, worker }) => {
        const post = (path: string, body: object) =>
          fetch(`/api/v1${path}`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(body),
          });
        const id = crypto.randomUUID();
        await post(`/worksites/${site}/work-orders`, {
          id,
          title: 'Close the wall (demo)',
          plannedOn: new Date().toLocaleDateString('sv', { timeZone: 'Europe/Brussels' }),
        });
        const response = await post(`/work-orders/${id}/actions`, {
          mutationId: crypto.randomUUID(),
          action: 'assign',
          version: 1,
          workerId: worker,
        });
        return response.status;
      },
      { site: HARBOUR, worker: ROBIN },
    ),
  ).toBe(200);
  await signInAs(page, /Robin Worker/);
  await expect(page.getByText('Photograph it and its label first')).toBeVisible();
  expect(
    await page.evaluate(
      async (project) => (await fetch(`/api/v1/projects/${project}/energy-evidence`)).status,
      PROJECT,
    ),
  ).toBe(403);
});
