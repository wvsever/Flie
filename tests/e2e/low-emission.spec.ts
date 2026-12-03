import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC21, ADR 0034: an administrator records a low-emission zone and its rule from a (synthetic)
// published source, puts a site in it, plans an old van there and keeps the plan with a reason.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

/** A day well ahead, different per browser project, clear of the other plan tests' days. */
function plannedDay(project: string): string {
  const offset = project === 'mobile-chromium' ? 9 : 10;
  return new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
}

/** Whole weeks from this Monday to the Monday of the day, as the Plan page counts them. */
function weeksAhead(day: string): number {
  const monday = (iso: string): number => {
    const date = new Date(`${iso}T12:00:00Z`);
    return date.getTime() - ((date.getUTCDay() + 6) % 7) * 86_400_000;
  };
  const today = new Date().toISOString().slice(0, 10);
  return Math.round((monday(day) - monday(today)) / (7 * 86_400_000));
}

test('an old van planned for a site in a zone warns, and the plan is kept with a reason', async ({
  page,
}, testInfo) => {
  const run = String(Date.now()).slice(-6);
  const zone = `Exampletown ${run} (synthetic)`;
  const van = `Old van ${run} (demo)`;
  const day = plannedDay(testInfo.project.name);

  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicles');
  await expect(page.getByRole('heading', { level: 1, name: 'Vehicles' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  const problems = collectProblems(page);

  // The zone and its rule, as the company read them in the city's (synthetic) notice.
  const zones = page.getByRole('region', { name: 'Low-emission zones' });
  await zones.getByLabel('Zone, for example the city').fill(zone);
  await zones.getByRole('button', { name: 'Add zone' }).click();
  await expect(zones.getByRole('status')).toContainText('Zone added.');
  const block = zones.getByRole('group', { name: zone });
  await block.getByText('Add a rule version').click();
  await block.getByLabel('Applies from').fill('2026-01-01');
  await block.getByLabel('Title of the published source').fill('Exampletown notice (synthetic)');
  await block
    .getByLabel('Web address of the source (https)')
    .fill('https://exampletown.example.invalid/lez');
  // The first criterion starts as diesel cars and vans from Euro 6.
  await block.getByRole('button', { name: 'Save version' }).click();
  await expect(zones.getByRole('status')).toContainText('Rule version saved.');
  await expect(block).toContainText('Diesel — Car (M1), Van (N1): from Euro 6');

  // An old diesel van, given to Robin from the planned day.
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  // The zones section keeps its own notice, so name the one meant.
  await expect(page.getByRole('status').filter({ hasText: 'Vehicle added.' })).toBeVisible();
  const row = page.getByRole('listitem').filter({ hasText: van });
  await row.getByText('Emissions: not recorded').click();
  await row.getByLabel('Fuel').selectOption({ label: 'Diesel' });
  await row.getByLabel('Category').selectOption({ label: 'Van (N1)' });
  await row.getByLabel('Euro standard').selectOption({ label: 'Euro 4' });
  await row.getByRole('button', { name: `Save the emissions of ${van}` }).click();
  await expect(row.getByRole('status')).toContainText('Emissions saved.');
  await row.getByLabel(`Assign ${van} to`).selectOption({ label: 'Robin Worker (demo)' });
  await row.getByLabel('From').fill(day);
  await row.getByRole('button', { name: 'Assign', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Vehicle assigned.' })).toBeVisible();
  await expectNoAxeViolations(page);

  // The site lies in the zone.
  await page.goto(`/sites/${HARBOUR}`);
  const siteZone = page.getByRole('region', { name: 'Low-emission zone' });
  await siteZone.getByLabel('Zone of this site').selectOption({ label: zone });
  await siteZone.getByRole('button', { name: 'Save zone' }).click();
  await expect(siteZone.getByRole('status')).toContainText('Zone saved.');

  // Planning Robin there that day warns; the planner keeps the plan with a reason.
  await page.goto('/plan');
  const form = page.getByRole('region', { name: 'Add to the plan' });
  await form.getByLabel('Worker').selectOption({ label: 'Robin Worker (demo)' });
  await form.getByLabel('Site').selectOption({ label: 'Harbour Lane 12 (demo)' });
  await form.getByLabel('Date').fill(day);
  await form.getByLabel('From').fill('12:00');
  await form.getByLabel('Until').fill('13:00');
  await form.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('status')).toContainText('Shift added.');
  for (let week = 0; week < weeksAhead(day); week += 1)
    await page.getByRole('button', { name: /Next/ }).click();

  const card = page.getByRole('region', { name: 'Low-emission zones this week' });
  const warning = card.getByRole('listitem').filter({ hasText: van });
  await expect(warning).toContainText(`${van} may not enter ${zone} at Harbour Lane 12 (demo)`);
  await expect(warning).toContainText('asks for Euro 6 or cleaner; this vehicle is Euro 4.');
  await expect(warning.getByRole('link', { name: 'Choose another vehicle' })).toBeVisible();
  await expectNoAxeViolations(page);
  await warning.getByRole('button', { name: 'Keep with a reason' }).click();
  await warning
    .getByLabel('Reason, for example a day permit')
    .fill('Day permit DP-0001 (synthetic)');
  await warning.getByRole('button', { name: 'Keep the plan' }).click();
  await expect(card.getByRole('status')).toContainText('Plan kept with your reason.');
  await expect(warning).toContainText('Kept: Day permit DP-0001 (synthetic)');
  await expectNoAxeViolations(page);

  // Clean up for the other browser project: the site leaves the zone.
  await page.goto(`/sites/${HARBOUR}`);
  await siteZone.getByLabel('Zone of this site').selectOption({ label: 'In no recorded zone' });
  await siteZone.getByRole('button', { name: 'Save zone' }).click();
  await expect(siteZone.getByRole('status')).toContainText('Site taken out of the zone.');
  expect(problems).toEqual([]);
});

test('supervisors and workers see no zones', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Low-emission zone' })).toHaveCount(0);
  // Asked from the page, with the supervisor's own session, as the app would.
  const status = await page.evaluate(
    async () => (await fetch('/api/v1/low-emission-zones', { credentials: 'same-origin' })).status,
  );
  expect(status).toBe(403);
});
