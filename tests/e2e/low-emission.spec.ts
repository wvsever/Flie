import { expect, test } from './fixtures';
import { belgianDay, collectProblems, expectNoAxeViolations, signInAs } from './support';

// BC21, ADR 0035: an administrator records a low-emission zone and its rule from a (synthetic)
// published source, puts a site in it, plans an old van there on two days, keeps the plan with a
// reason on one and records a day pass on the other, withdraws that pass as a mistake and records
// it again. The van has no Euro standard recorded, so
// the warning rests on one estimated from its first registration date (amendment of
// 5 December 2026).

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

/** A day well ahead, different per browser project, clear of the other plan tests' days. */
function plannedDay(project: string): string {
  const offset = project === 'mobile-chromium' ? 9 : 12;
  return belgianDay(offset);
}

/** Another day of the same Monday-to-Sunday week. */
function sameWeek(day: string): string {
  const date = new Date(`${day}T12:00:00Z`);
  const step = date.getUTCDay() === 0 ? -1 : 1;
  return new Date(date.getTime() + step * 86_400_000).toISOString().slice(0, 10);
}

/** Whole weeks from this Monday to the Monday of the day, as the Plan page counts them. */
function weeksAhead(day: string): number {
  const monday = (iso: string): number => {
    const date = new Date(`${iso}T12:00:00Z`);
    return date.getTime() - ((date.getUTCDay() + 6) % 7) * 86_400_000;
  };
  const today = belgianDay();
  return Math.round((monday(day) - monday(today)) / (7 * 86_400_000));
}

test('an old van planned for a site in a zone warns; one day is kept with a reason, one has a day pass', async ({
  page,
}, testInfo) => {
  const run = String(Date.now()).slice(-6);
  const zone = `Exampletown ${run} (synthetic)`;
  const van = `Old van ${run} (demo)`;
  const day = plannedDay(testInfo.project.name);
  const other = sameWeek(day);
  const [first, second] = [day, other].sort() as [string, string];

  await signInAs(page, /Alex Admin/);
  await page.goto('/vehicles');
  await expect(page.getByRole('heading', { level: 1, name: 'Vehicles' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  const problems = collectProblems(page);

  // The zone and its rule, as the company read them in the city's (synthetic) notice.
  const zones = page.getByRole('region', { name: 'Low-emission zones' });
  await zones.getByLabel('Zone, for example the city').fill(zone);
  await zones.getByLabel('Region whose rules the zone follows').selectOption({ label: 'Flanders' });
  await zones.getByRole('button', { name: 'Add zone' }).click();
  await expect(zones.getByRole('status')).toContainText('Zone added.');
  const block = zones.getByRole('group', { name: zone });
  await block.getByText('Add a rule version').click();
  await block.getByLabel('Applies from').fill('2026-01-01');
  await block.getByLabel('Title of the published source').fill('Exampletown notice (synthetic)');
  await block
    .getByLabel('Web address of the source (https)')
    .fill('https://exampletown.example.invalid/lez');
  await block.getByLabel('Day passes per vehicle and calendar year (optional)').fill('12');
  // The first criterion starts as diesel cars and vans from Euro 6.
  await block.getByRole('button', { name: 'Save version' }).click();
  await expect(zones.getByRole('status')).toContainText('Rule version saved.');
  await expect(block).toContainText('Diesel — Car (M1), Van (N1): from Euro 6');
  await expect(block).toContainText('Day passes per vehicle and calendar year: 12');
  await expect(block).toContainText('Region: Flanders');

  // An old diesel van, given to Robin from the planned day.
  await page.getByLabel('Name', { exact: true }).fill(van);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  // The zones section keeps its own notice, so name the one meant.
  await expect(page.getByRole('status').filter({ hasText: 'Vehicle added.' })).toBeVisible();
  const row = page.getByRole('listitem').filter({ hasText: van });
  await row.getByText('Emissions: not recorded').click();
  await row.getByLabel('Fuel').selectOption({ label: 'Diesel' });
  await row.getByLabel('Category').selectOption({ label: 'Van (N1)' });
  // No Euro standard: the papers give a heavy van's class and its first registration.
  await row.getByLabel('Weight class (van)').selectOption({ label: 'Class III' });
  await row.getByLabel('First registration').fill('2013-05-12');
  await row.getByRole('button', { name: `Save the emissions of ${van}` }).click();
  await expect(row.getByRole('status')).toContainText('Emissions saved.');
  await row.getByLabel(`Assign ${van} to`).selectOption({ label: 'Robin Worker (demo)' });
  await row.getByLabel('From').fill(first);
  await row.getByRole('button', { name: 'Assign', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Vehicle assigned.' })).toBeVisible();
  await expectNoAxeViolations(page);

  // The site lies in the zone.
  await page.goto(`/sites/${HARBOUR}`);
  const siteZone = page.getByRole('region', { name: 'Low-emission zone' });
  await siteZone.getByLabel('Zone of this site').selectOption({ label: zone });
  await siteZone.getByRole('button', { name: 'Save zone' }).click();
  await expect(siteZone.getByRole('status')).toContainText('Zone saved.');

  // Planning Robin there on two days warns; one is kept with a reason, one gets a day pass.
  await page.goto('/plan');
  const form = page.getByRole('region', { name: 'Add to the plan' });
  for (const date of [first, second]) {
    await form.getByLabel('Worker').selectOption({ label: 'Robin Worker (demo)' });
    await form.getByLabel('Site').selectOption({ label: 'Harbour Lane 12 (demo)' });
    await form.getByLabel('Date').fill(date);
    await form.getByLabel('From').fill('12:00');
    await form.getByLabel('Until').fill('13:00');
    await form.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByRole('status').filter({ hasText: 'Shift added.' })).toBeVisible();
  }
  for (let week = 0; week < weeksAhead(first); week += 1)
    await page.getByRole('button', { name: /Next/ }).click();

  const card = page.getByRole('region', { name: 'Low-emission zones this week' });
  const warnings = card.getByRole('listitem').filter({ hasText: van });
  await expect(warnings).toHaveCount(2);
  const warning = warnings.nth(0);
  const passed = warnings.nth(1);
  await expect(warning).toContainText(`${van} may not enter ${zone} at Harbour Lane 12 (demo)`);
  await expect(warning).toContainText(
    'asks for Euro 6 or cleaner; this vehicle is estimated Euro 5 from its first registration date (Flemish table).',
  );
  await expect(warning).toContainText('Read the Euro standard from the registration certificate');
  await expect(warning.getByRole('link', { name: 'Choose another vehicle' })).toBeVisible();
  await expectNoAxeViolations(page);
  await warning.getByRole('button', { name: 'Keep with a reason' }).click();
  await warning
    .getByLabel('Reason, for example a day permit')
    .fill('Day permit DP-0001 (synthetic)');
  await warning.getByRole('button', { name: 'Keep the plan' }).click();
  await expect(card.getByRole('status')).toContainText('Plan kept with your reason.');
  await expect(warning).toContainText('Kept: Day permit DP-0001 (synthetic)');

  await passed.getByRole('button', { name: 'Record a day pass' }).click();
  await passed.getByLabel('Reference (optional)').fill('DP-0002 (synthetic)');
  await passed.getByRole('button', { name: 'Record the day pass' }).click();
  await expect(card.getByRole('status')).toContainText('Day pass recorded.');
  await expect(passed).toContainText('Day pass recorded: DP-0002 (synthetic)');
  await expect(passed).toContainText('this calendar year: 1 of the 12 in the source.');
  await expectNoAxeViolations(page);

  // The pass was recorded by mistake: it is withdrawn, stops counting and the warning is back;
  // the same van, zone and day can then have a new pass (ADR 0035 note of 5 December 2026).
  await passed.getByRole('button', { name: 'Withdraw the day pass' }).click();
  await passed.getByLabel('Reason (optional)').fill('Typed for the wrong van (synthetic)');
  await expectNoAxeViolations(page);
  await passed.getByRole('button', { name: 'Withdraw', exact: true }).click();
  await expect(card.getByRole('status')).toContainText('Day pass withdrawn.');
  await expect(passed).not.toContainText('Day pass recorded');
  await expect(passed).toContainText('this calendar year: 0 of the 12 in the source.');
  await expect(passed.getByRole('button', { name: 'Record a day pass' })).toBeVisible();
  await passed.getByRole('button', { name: 'Record a day pass' }).click();
  await passed.getByLabel('Reference (optional)').fill('DP-0003 (synthetic)');
  await passed.getByRole('button', { name: 'Record the day pass' }).click();
  await expect(card.getByRole('status')).toContainText('Day pass recorded.');
  await expect(passed).toContainText('Day pass recorded: DP-0003 (synthetic)');
  await expect(passed).toContainText('this calendar year: 1 of the 12 in the source.');
  await expectNoAxeViolations(page);

  // The authority granted a permit instead: it answers the warning on each day it covers, and the
  // vehicle still shows as not allowed by the rule (migration 0214).
  await passed.getByRole('button', { name: 'Withdraw the day pass' }).click();
  await passed.getByRole('button', { name: 'Withdraw', exact: true }).click();
  await passed.getByRole('button', { name: 'Record a derogation or permit' }).click();
  await expect(passed.getByLabel('First day')).toHaveValue(second);
  await passed.getByLabel('Last day').fill(second);
  await passed.getByLabel('Reference (optional)').fill('LEZ-0001 (synthetic)');
  await expectNoAxeViolations(page);
  await passed.getByRole('button', { name: 'Record it' }).click();
  await expect(card.getByRole('status')).toContainText('Derogation or permit recorded.');
  await expect(passed).toContainText('LEZ-0001 (synthetic)');
  await expect(passed).toContainText('may not enter');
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

test('the code on a new van’s papers chooses its Euro standard', async ({ page }, testInfo) => {
  const van = `New van ${testInfo.project.name} ${String(Date.now())} (demo)`;
  await signInAs(page, /Alex Admin/);
  const problems = collectProblems(page);
  await page.evaluate(async (label) => {
    const response = await fetch('/api/v1/vehicles', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ label, unit: 'km' }),
    });
    if (!response.ok) throw new Error(await response.text());
  }, van);
  await page.goto('/vehicles');
  const row = page.getByRole('listitem').filter({ hasText: van }).last();
  await row.getByText(/^Emissions: /).click();
  await row.getByLabel('Code beside the Euro number').fill('EA');
  await expect(row.getByText('This code means Euro 6e.')).toBeVisible();
  await expect(row.getByLabel('Euro standard')).toHaveValue('euro-6e');
  await expectNoAxeViolations(page);
  await row.getByRole('button', { name: `Save the emissions of ${van}` }).click();
  await expect(row.getByText(/^Emissions: .*Euro 6e$/)).toBeVisible();
  await page.reload();
  await expect(row.getByText(/^Emissions: .*Euro 6e$/)).toBeVisible();
  expect(problems).toEqual([]);
});
