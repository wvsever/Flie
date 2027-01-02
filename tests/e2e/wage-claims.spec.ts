import { expect, test } from './fixtures';
import { belgianDay, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// A claim on a worker's wage (BC82, ADR 0250) against the real server, which has a test key.
test.use({ freshDataPerTest: true });

test('a letter that claims a wage: recorded, passed on, ended and removed', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { wageClaims: true });
  const today = belgianDay();
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Claims on a worker’s wage' }).click();
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await page.getByLabel('Day you received it').fill(today);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  const row = page.locator('[data-wage-claim]');
  await expect(row).toContainText('Pass this letter to the payroll office now.');
  await expect(row).toContainText('Declare by');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await page.getByRole('button', { name: /^Facts for the declaration: Robin Worker/ }).click();
  await expect(page.locator('.office-paper')).toContainText('To fill in with the payroll office');
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: /^Change Robin Worker/ }).click();
  await page.getByLabel('Passed to the payroll office on').fill(today);
  await page.getByLabel('Declaration sent on').fill(today);
  await page.getByLabel('Claim ended on').fill(today);
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(row).toContainText('Ended on');
  await expect(row).not.toContainText('Declare by');

  await page.getByRole('button', { name: /^Remove Robin Worker/ }).click();
  await page.getByRole('button', { name: /^Yes, remove Robin Worker/ }).click();
  await expect(page.locator('#register-notice')).toHaveText('Removed.');
  await expect(row).toHaveCount(0);
});
