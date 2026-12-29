import { expect, test } from './fixtures';
import { belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC45, ADR 0215 amendment: the next service of invented vans, named on the Overview.
test('next service: typed on Vehicles, named on the Overview, and cleared again', async ({
  page,
}) => {
  const problems = collectProblems(page);
  const van = 'Service van (demo)';
  const other = 'Second van (demo)';
  const row = (name: string) => page.locator('.vehicle-row').filter({ hasText: name });
  const service = async (name: string, day: string, reading: string): Promise<void> => {
    const one = row(name);
    await one.locator('summary').filter({ hasText: 'Next service' }).click();
    await one.getByLabel('Due on').fill(day);
    await one.getByLabel('Due at reading (km)').fill(reading);
    await one.getByRole('button', { name: `Save the next service of ${name}` }).click();
    await expect(one.getByText('Next service saved.')).toBeVisible();
  };
  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicles');
  for (const name of [van, other]) {
    await page.getByLabel('Name', { exact: true }).fill(name);
    await page.getByRole('button', { name: 'Add', exact: true }).click();
    await expect(row(name)).toContainText('Next service: not recorded');
    await service(name, belgianDay(), '60000');
    await expect(row(name).locator('summary').filter({ hasText: 'Next service' })).toContainText(
      '60,000 km',
    );
  }
  await expectNoAxeViolations(page);

  await page.goto('/');
  const lines = page.locator('[data-service-reminder] li');
  await expect(lines.filter({ hasText: van })).toBeVisible();
  await expect(lines.filter({ hasText: other })).toBeVisible();

  await page.goto('/vehicles');
  await service(van, '', '60000');
  await page.goto('/');
  // The other van stays due, so its line shows that the Overview has its answer.
  await expect(lines.filter({ hasText: other })).toBeVisible();
  await expect(lines.filter({ hasText: van })).toHaveCount(0);
  expect(problems).toEqual([]);
});
