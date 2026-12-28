import { expect, test } from './fixtures';
import { expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// BC22, ADR 0044 amendment of 24 December 2026: a worker sees their own catch-up rest on Today
// once the company shows it. The recorded Sunday is simulated, so that no other test's week
// changes; my-catch-up-rest-api.test.ts covers what the server reads. Synthetic data.
test('a worker sees the rest still owed for Sunday work once the company shows it', async ({
  page,
  baseURL,
}) => {
  await setCompanyChoices(baseURL, { workerCatchUp: false });
  await signInAs(page, /Robin Worker/);
  const own = page.getByRole('region', { name: 'Catch-up rest', exact: true });
  await expect(page.getByRole('button', { name: 'Start work' })).toBeVisible();
  await expect(own).toHaveCount(0);

  await setCompanyChoices(baseURL, { workerCatchUp: true });
  await page.route('**/api/v1/me/catch-up-rest', async (route) => {
    const response = await route.fetch();
    const answer = (await response.json()) as { enabled: boolean };
    expect(answer.enabled).toBe(true);
    await route.fulfill({
      json: {
        ...answer,
        today: '2026-06-16',
        weeks: [
          { monday: '2026-06-08', dailyMs: [0, 0, 0, 0, 0, 0, 5 * 3_600_000] },
          { monday: '2026-06-15', dailyMs: [0, 0, 0, 0, 0, 0, 0] },
        ],
        restDays: ['2026-06-18'],
        halfRestDays: ['2026-06-18'],
        holidays: [],
      },
    });
  });
  await page.reload();
  await expect(own).toContainText('5:00 of Sunday work');
  await expect(own).toContainText('a full day of catch-up rest by Saturday 20 June');
  await expect(own).toContainText('Only half a day of rest is planned, on Thursday 18 June');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
  await setCompanyChoices(baseURL, { workerCatchUp: false });
});
