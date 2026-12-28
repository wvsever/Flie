import { expect, test } from './fixtures';
import { asAdmin, collectProblems, expectNoAxeViolations, signInAs } from './support';

test.use({ freshDataPerTest: true });

// BC38, ADR 0080 amendment: the office finds one document among those it recorded.
test('the office finds a supplier invoice by its number or its amount', async ({
  page,
  baseURL,
}) => {
  const problems = collectProblems(page);
  await asAdmin(baseURL, async (api, headers) => {
    for (const [number, netCents] of [
      ['SYNTH-ROOF', 123_400],
      ['SYNTH-WALL', 56_700],
    ] as const) {
      const response = await api.post('/api/v1/supplier-invoices', {
        headers,
        data: {
          id: crypto.randomUUID(),
          kind: 'invoice',
          companyNumber: '0876543270',
          supplierName: 'Roofing Example (synthetic)',
          number,
          issuedOn: '2026-12-01',
          dueOn: null,
          netCents,
          vatCents: 0,
          projectId: null,
        },
      });
      expect(response.ok()).toBe(true);
    }
  });
  await signInAs(page, /Alex Admin/);
  await page.goto('/withholding-checks/supplier-invoices');
  const search = page.getByRole('searchbox', { name: 'Search this list' });
  const roof = page.locator('[data-invoice="SYNTH-ROOF"]');
  const wall = page.locator('[data-invoice="SYNTH-WALL"]');
  await expect(wall).toBeVisible();
  await search.fill('synth-roof');
  await expect(roof).toBeVisible();
  await expect(wall).toHaveCount(0);
  await search.fill('synth 567.00');
  await expect(wall).toBeVisible();
  await expect(roof).toHaveCount(0);
  await expectNoAxeViolations(page);
  await search.fill('');
  await expect(roof).toBeVisible();
  expect(problems).toEqual([]);
});

// ADR 0080 amendment: the same field on the lists of workers and sites.
test('the office finds a worker and a site', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  for (const [path, heading] of [
    ['/workers', 'Workers'],
    ['/sites', 'Sites'],
  ] as const) {
    await page.goto(path);
    const card = page.getByRole('region', { name: heading, exact: true });
    const titles = card.locator('.row-title');
    await expect(titles.nth(1)).toBeVisible();
    const last = (await titles.last().innerText()).trim();
    const search = card.getByRole('searchbox', { name: 'Search this list' });
    await search.fill(last.toUpperCase());
    await expect(titles.filter({ hasText: last })).toBeVisible();
    await expect(card).toContainText(/\d+ of \d+ match\./);
    await search.fill('no such name');
    await expect(titles).toHaveCount(0);
    await expectNoAxeViolations(page);
    await search.fill('');
    await expect(titles.nth(1)).toBeVisible();
  }
});
