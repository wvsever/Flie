import { expect, test } from './fixtures';
import { asAdmin, expectNoAxeViolations, setCompanyChoices, signInAs } from './support';

// Work away from home (BC35, ADR 0214) against the real server, which has a test key. Synthetic data.
test.use({ freshDataPerTest: true });

test('days away from home: recorded, downloaded and removed', async ({ page, baseURL }) => {
  await setCompanyChoices(baseURL, { awayStays: true });
  // Kilometres on the way out and on a day in between: only the second may be paid twice.
  await asAdmin(baseURL, async (api, headers) => {
    const { workers } = (await (await api.get('/api/v1/workers', { headers })).json()) as {
      workers: { id: string; displayName: string }[];
    };
    const workerId = workers.find(({ displayName }) => displayName === 'Robin Worker (demo)')?.id;
    for (const date of ['2026-01-12', '2026-01-14']) {
      const added = await api.post('/api/v1/payroll/travel-days', {
        headers,
        data: { id: crypto.randomUUID(), workerId, date, role: 'own', kilometres: 60 },
      });
      expect(added.ok()).toBe(true);
    }
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/payroll');
  await page.getByRole('link', { name: 'Work away from home' }).click();
  await page.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await page.getByLabel('First day').fill('2026-01-12');
  await page.getByLabel('Last day').fill('2026-01-16');
  await page.getByLabel('Working days').fill('5');
  await page.getByLabel('Lodging', { exact: true }).selectOption('We provided it');
  await page.getByLabel('Meals', { exact: true }).selectOption('We pay the amount per working day');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#register-notice')).toHaveText('Saved.');
  // The page moved to the month that was filled in.
  await expect(page.locator('#stay-month')).toHaveValue('2026-01');
  const row = page.locator('[data-stay]');
  await expect(row).toContainText('Robin Worker (demo)');
  await expect(row).toContainText('working days: 5');
  await expect(row.locator('[data-worked]')).toBeVisible();
  await expect(row.locator('[data-travel]')).toContainText('Daily travel is recorded too on:');
  await expect(row.locator('[data-travel]')).toContainText('14');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);

  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download the month (CSV)' }).click();
  expect((await downloaded).suggestedFilename()).toBe('flie-away-from-home-2026-01.csv');

  await page.getByRole('button', { name: /^Remove Robin Worker/ }).click();
  await page.getByRole('button', { name: /^Yes, remove Robin Worker/ }).click();
  await expect(page.locator('#register-notice')).toHaveText('Removed.');
  await expect(row).toHaveCount(0);
});
