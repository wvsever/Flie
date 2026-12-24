import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC42 Part B, ADR 0064 amendment of 16 December 2026: days of "no work, economic reasons" per
// worker, the counts, the RVA checklist and the notices as the office states them. The projects
// share one database, so each plans its own week in August of the current service year, far from
// the demo's planned shifts. Synthetic names and numbers only.
function weekFor(project: string): { monday: string; friday: string } {
  const today = new Date().toISOString().slice(0, 10);
  const start =
    today.slice(5) >= '10-01' ? Number(today.slice(0, 4)) : Number(today.slice(0, 4)) - 1;
  const day = new Date(Date.UTC(start + 1, 7, project === 'mobile-chromium' ? 2 : 16));
  while (day.getUTCDay() !== 1) day.setUTCDate(day.getUTCDate() + 1);
  const monday = day.toISOString().slice(0, 10);
  day.setUTCDate(day.getUTCDate() + 4);
  return { monday, friday: day.toISOString().slice(0, 10) };
}

test('a supervisor plans economic days for a worker of their site and never gets the INSZ', async ({
  page,
}, testInfo) => {
  const { monday, friday } = weekFor(testInfo.project.name);
  const identifierRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/official-identifiers')) identifierRequests.push(request.url());
  });
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/timesheets');
  await page.getByRole('link', { name: 'Economic unemployment per worker' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Economic unemployment per worker (PC 124)',
  );

  const mark = page.getByRole('region', { name: 'Plan days without work' });
  await mark.getByLabel('Worker', { exact: true }).selectOption({ label: 'Robin Worker (demo)' });
  await mark.getByLabel('First day').fill(monday);
  await mark.getByLabel('Last day').fill(friday);
  await mark.getByLabel('Last day').blur();
  await expect(mark.getByText('Days to plan: 5')).toBeVisible();
  await mark.getByRole('button', { name: 'Plan as no work, economic reasons' }).click();
  await expect(page.getByRole('status').filter({ hasText: '5 days planned.' })).toBeVisible();

  const counts = page.getByRole('region', { name: 'Counts per worker' });
  await expect(
    counts.getByText(
      'Days planned in Flie; Constructiv counts all employers and accepted frost periods.',
    ),
  ).toBeVisible();
  await expect(counts.getByRole('heading', { name: 'Robin Worker (demo)' })).toBeVisible();

  const checklist = page.getByRole('region', { name: 'RVA monthly message: checklist' });
  await expect(
    checklist.getByText(/only administrators see whether it is recorded/).first(),
  ).toBeVisible();
  await expect(
    checklist.getByText(/The RVA application’s own fields: unknown/).first(),
  ).toBeVisible();
  // The supervisor has no notice form, the page never asked for the identifiers and the server
  // refuses them.
  await expect(page.getByRole('button', { name: 'Record the notice' })).toHaveCount(0);
  expect(identifierRequests).toEqual([]);
  const status = await page.evaluate(
    async () => (await fetch('/api/v1/official-identifiers')).status,
  );
  expect(status).toBe(403);
  await expectNoAxeViolations(page);
});

/** A week in July of the current service year, before the national holiday, per project. */
function crewWeekFor(project: string): readonly string[] {
  const august = weekFor(project).monday;
  const day = new Date(
    Date.UTC(Number(august.slice(0, 4)), 6, project === 'mobile-chromium' ? 1 : 8),
  );
  while (day.getUTCDay() !== 1) day.setUTCDate(day.getUTCDate() + 1);
  return Array.from({ length: 5 }, (_, i) =>
    new Date(day.getTime() + i * 86_400_000).toISOString().slice(0, 10),
  );
}

test('a supervisor plans a site’s crew in one action and sees who is left out', async ({
  page,
}, testInfo) => {
  const week = crewWeekFor(testInfo.project.name);
  const [monday = '', , wednesday = '', , friday = ''] = week;
  // Kim is already absent on the Wednesday, so Kim gets none of the week.
  await signInAs(page, /Alex Admin/);
  const absence = await page.evaluate(async (date) => {
    const response = await fetch('/api/v1/plan/absences', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        workerId: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
        date,
        startsAt: '08:00',
        endsAt: '12:00',
        reason: 'Leave (demo)',
      }),
    });
    return response.status;
  }, wednesday);
  expect(absence).toBe(201);

  await signInAs(page, /Sam Supervisor/);
  await page.goto('/economic-unemployment');
  const mark = page.getByRole('region', { name: 'Plan days without work' });
  await mark.getByLabel('A site’s crew').check();
  await mark.getByLabel('First day').fill(monday);
  await mark.getByLabel('Last day').fill(friday);
  await mark.getByLabel('Last day').blur();
  await expect(mark.getByText('Days chosen: 5')).toBeVisible();
  // Only the site this supervisor runs is offered.
  await expect(mark.getByLabel('Site', { exact: true }).getByRole('option')).toHaveCount(2);
  await mark.getByLabel('Site', { exact: true }).selectOption({ label: 'Harbour Lane 12 (demo)' });
  const robin = mark.getByRole('checkbox', { name: /Robin Worker \(demo\) \(5 days to plan\)/ });
  const kim = mark.getByRole('checkbox', { name: /Kim Roofer/ });
  await expect(robin).toBeChecked();
  await expect(kim).toBeChecked();
  // The supervisor is on the site too, but not ticked by itself.
  await expect(mark.getByRole('checkbox', { name: /Sam Supervisor/ })).not.toBeChecked();
  await expectNoAxeViolations(page);
  await mark.getByRole('button', { name: /Plan \d+ workers as no work/ }).click();

  const result = mark.getByTestId('econ-crew-result');
  await expect(result).toContainText('5 days planned for 1 workers.');
  await expect(result).toContainText('Kim Roofer (demo, no login): is already absent');
  await expect(mark.getByRole('checkbox', { name: /Robin Worker/ })).toBeDisabled();
  await expectNoAxeViolations(page);
  // The page does not scroll sideways on a phone.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('an administrator records a notice with the RVA number and a worker is refused', async ({
  page,
}, testInfo) => {
  const { monday, friday } = weekFor(testInfo.project.name);
  const rva = `RVA-DEMO-${testInfo.project.name}`;
  await signInAs(page, /Alex Admin/);
  await page.goto('/plan');
  await page.getByRole('link', { name: 'Economic unemployment per worker' }).click();
  const notices = page.getByRole('region', { name: 'Notices as the office states them' });
  await notices.getByLabel('Full suspension (no work at all)').check();
  await notices.getByLabel('First day').fill(monday);
  await notices.getByLabel('Last day').fill(friday);
  await notices.getByLabel('Letter per worker').check();
  await notices.getByLabel('Robin Worker (demo)').check();
  await notices.getByLabel('Day the notice was given (as the office states)').fill(monday);
  await notices.getByLabel('RVA unique communication number').fill(rva);
  await notices.getByRole('button', { name: 'Record the notice' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Notice saved.' })).toBeVisible();
  await expect(notices.getByText(`RVA number ${rva}`)).toBeVisible();
  await expectNoAxeViolations(page);

  await signInAs(page, /Robin Worker/);
  const refused = await page.evaluate(
    async () => (await fetch('/api/v1/economic-unemployment?from=2026-10-01&to=2027-09-30')).status,
  );
  expect(refused).toBe(403);
});
