import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC39, ADR 0075: the office and the site's supervisor see the Flemish dust rules on a site
// recorded in Flanders, and on no other site. ADR 0093: the groundwater rules join them once the
// company switched them on.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test('a supervisor reads the dust rules on a Flemish site only', async ({ browser, page }) => {
  await signInAs(page, /Alex Admin/);
  // The answer is changed in this browser only, so tests running beside this one see no change.
  const inRegion = async (target: typeof page, region: string | null): Promise<void> => {
    await target.unroute(`**/api/v1/worksites/${HARBOUR}`);
    await target.route(`**/api/v1/worksites/${HARBOUR}`, async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        json: { ...((await response.json()) as Record<string, unknown>), region },
      });
    });
  };
  await inRegion(page, 'wallonia');
  await page.goto(`/sites/${HARBOUR}`);
  await expect(page.getByRole('heading', { name: 'Country and region' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dust on site (Flanders)' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Excavated soil (Wallonia)' })).toHaveCount(0);

  // The Walloon rules for excavated soil, once the company switched them on.
  await page.route('**/regional-rules', (route) =>
    route.fulfill({ json: { rules: ['walloon-soil'] } }),
  );
  await page.reload();
  const soil = page.getByRole('region', { name: 'Excavated soil (Wallonia)' });
  await soil.getByText('When these rules do not apply').click();
  await expect(soil).toContainText('at most 20 m³ in total');
  await expectNoAxeViolations(page);

  const context = await browser.newContext();
  const supervisor = await context.newPage();
  await signInAs(supervisor, /Sam Supervisor/);
  await inRegion(supervisor, 'flanders');
  // The stored site has no region and the choice is one row for the whole company, so the server's
  // answer is a stub as well; the backend tests cover the real one.
  let rules = ['dust'];
  await supervisor.route('**/regional-rules', (route) => route.fulfill({ json: { rules } }));
  await supervisor.goto(`/sites/${HARBOUR}`);
  const card = supervisor.getByRole('region', { name: 'Dust on site (Flanders)' });
  await expect(card).toContainText('at least one of these measures');
  await expect(card).toContainText('Not validated by a specialist');
  await card.getByText('Other dust rules').click();
  await expect(card.getByText('at most 20 km/h')).toBeVisible();
  await expect(
    supervisor.getByRole('heading', { name: 'Lowering groundwater (Flanders)' }),
  ).toHaveCount(0);

  rules = ['dust', 'dewatering'];
  await supervisor.reload();
  const water = supervisor.getByRole('region', { name: 'Lowering groundwater (Flanders)' });
  await expect(water).toContainText('less than 1,000 m³ pumped a day');
  await water.getByText('Conditions for a dewatering in class 1, 2 or 3').click();
  await expect(water.getByText('A recognised drilling company places the pump')).toBeVisible();
  expect(
    await supervisor.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(supervisor);
  await context.close();
});
