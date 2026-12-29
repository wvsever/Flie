import { expect, test } from './fixtures';
import { belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC45, ADR 0215 amendment: the next service of an invented van, named on the Overview.
test('next service: typed on Vehicles, named on the Overview, and cleared again', async ({
  page,
}) => {
  const problems = collectProblems(page);
  const van = 'Service van (demo)';
  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicles');
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  const row = page.locator('.vehicle-row').filter({ hasText: van });
  await row.getByText('Next service: not recorded').click();
  await row.getByLabel('Due on').fill(belgianDay());
  await row.getByLabel('Due at reading (km)').fill('60000');
  await row.getByRole('button', { name: `Save the next service of ${van}` }).click();
  await expect(row.getByText('Next service saved.')).toBeVisible();
  await expect(row.locator('summary').filter({ hasText: 'Next service' })).toContainText(
    '60,000 km',
  );
  await expectNoAxeViolations(page);

  await page.goto('/');
  const line = page.locator('[data-service-reminder] li').filter({ hasText: van });
  await expect(line).toBeVisible();

  await page.goto('/vehicles');
  await row.locator('summary').filter({ hasText: 'Next service' }).click();
  await row.getByLabel('Due on').fill('');
  await row.getByRole('button', { name: `Save the next service of ${van}` }).click();
  await expect(row.getByText('Next service saved.')).toBeVisible();
  const vehicles = page.waitForResponse((response) => response.url().endsWith('/api/v1/vehicles'));
  await page.goto('/');
  await (await vehicles).finished();
  await expect(line).toHaveCount(0);
  expect(problems).toEqual([]);
});
