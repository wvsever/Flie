import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC55 (ADR 0124) and BC51 (ADR 0125). Both choices are off for the seeded company and sit in one
// row that other tests save at the same time, so the switched-on answers are stubs; the backend
// tests cover the real ones. Synthetic data only.
const AN = '11111111-1111-4111-8111-111111111111';
const BO = '22222222-2222-4222-8222-222222222222';
const PAT = '44444444-4444-4444-8444-444444444444';
const AGENCY = '55555555-5555-4555-8555-555555555555';
const NORTH = '33333333-3333-4333-8333-333333333333';

async function expectFits(page: Page): Promise<void> {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expectNoAxeViolations(page);
}

test('the office reads late notice and deviations of a part-time worker', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  await page.route('**/api/v1/part-time?*', (route) =>
    route.fulfill({
      json: {
        enabled: true,
        noticeDays: 7,
        agreement: null,
        appNotice: 'no',
        timeZone: 'Europe/Brussels',
        engagements: [
          {
            engagementId: BO,
            workerId: AN,
            workerName: 'Lena Example (demo)',
            employerName: 'Example Works (demo)',
            startsOn: '2026-01-05',
            endsOn: null,
            terms: { schedule: 'variable', weeklyMinutes: 1440, referenceMonths: 3 },
            version: 2,
          },
        ],
        planned: [
          {
            workerId: AN,
            date: '2026-10-20',
            versions: [
              {
                publishedAt: '2026-10-12T09:00:00.000Z',
                shifts: [{ startsAt: '08:00', endsAt: '14:00', worksiteId: NORTH }],
              },
            ],
          },
        ],
        historyComplete: true,
        daysOff: [],
      },
    }),
  );
  await page.route('**/api/v1/part-time/records?*', (route) =>
    route.fulfill({
      json: {
        workerId: AN,
        voided: 0,
        sessions: [
          {
            date: '2026-10-20',
            startedAt: '2026-10-20T06:00:00.000Z',
            endedAt: '2026-10-20T13:30:00.000Z',
            workedMs: 27_000_000,
            breakMs: 0,
            worksiteId: NORTH,
            events: [
              {
                type: 'start',
                occurredAt: '2026-10-20T06:00:00.000Z',
                receivedAt: '2026-10-20T06:00:01.000Z',
                origin: 'live',
              },
              {
                type: 'stop',
                occurredAt: '2026-10-20T13:30:00.000Z',
                receivedAt: '2026-10-21T08:00:00.000Z',
                origin: 'correction',
              },
            ],
          },
        ],
      },
    }),
  );
  await page.goto('/part-time');
  await page.locator('#part-time-from').fill('2026-10-12');
  await page.locator('#part-time-to').fill('2026-10-24');
  await page.locator('#part-time-show').selectOption({ label: 'Lena Example (demo)' });
  await expect(page.locator('[data-notice="2026-10-20"] [data-late]')).toBeVisible();
  await expect(page.locator('[data-day="2026-10-20"]')).toContainText('15:30');
  await expect(page.locator('[data-day="2026-10-20"] [data-origin]')).toBeVisible();
  await expectFits(page);
});

test('the office confirms a team and downloads the draft list', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const person = (workerId: string, workerName: string) => ({
    workerId,
    workerName,
    employer: 'own',
    startsOn: '2026-01-05',
    endsOn: null,
  });
  const session = (workerId: string) => ({
    workerId,
    date: '2027-01-04',
    worksiteId: NORTH,
    startedAt: '2027-01-04T07:00:00.000Z',
    endedAt: '2027-01-04T15:00:00.000Z',
    minutes: 480,
  });
  let days: unknown[] = [];
  await page.route('**/api/v1/payroll/team-work*', async (route) => {
    if (route.request().method() === 'POST') {
      const day = {
        ...(route.request().postDataJSON() as object),
        confirmedAt: '2027-02-01T09:00:00.000Z',
        confirmedByName: 'Alex Admin (demo)',
      };
      days = [day];
      await route.fulfill({ status: 201, json: day });
      return;
    }
    await route.fulfill({
      json: {
        month: '2027-01',
        enabled: true,
        timeZone: 'Europe/Brussels',
        sessions: [session(AN), session(BO)],
        people: [person(AN, 'An Example (demo)'), person(BO, 'Bo Example (demo)')],
        days,
        sites: [{ worksiteId: NORTH, label: 'North (demo)', declarations: [], notRequired: [] }],
        waiting: [],
      },
    });
  });
  await page.goto('/payroll');
  await page.locator('a[href="/payroll/team-work"]').click();
  await expect(page.locator('[data-draft]')).toContainText('Draft, not proof');
  await expect(page.locator(`[data-worker="${AN}"]`)).toContainText('0.00 hours of 8.00');
  await page.locator('[id^="task-"]').fill('Formwork (demo)');
  await expectFits(page);
  await page.getByRole('button', { name: 'They worked as a team' }).click();
  await expect(page.locator(`[data-worker="${AN}"]`)).toContainText('8.00 hours of 8.00');
  await expect(page.locator('[data-answer="team"]')).toContainText('Formwork (demo)');
  await expectFits(page);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: /CSV/ }).click();
  expect((await download).suggestedFilename()).toBe('flie-team-work-2027-01-draft.csv');
});

test('the office prints the statement for an agency (BC51)', async ({ page }) => {
  await signInAs(page, /Alex Admin/);
  const people = [
    { workerId: AN, workerName: 'An Example (demo)', employer: 'own', agency: null },
    { workerId: BO, workerName: 'Bo Example (demo)', employer: 'own', agency: null },
    {
      workerId: PAT,
      workerName: 'Pat Example (demo)',
      employer: 'agency',
      agency: { id: AGENCY, name: 'Example Interim (demo)' },
    },
  ].map((person) => ({ ...person, startsOn: '2026-01-05', endsOn: null }));
  await page.route('**/api/v1/payroll/team-work*', (route) =>
    route.fulfill({
      json: {
        month: '2027-01',
        enabled: true,
        timeZone: 'Europe/Brussels',
        sessions: people.map(({ workerId }) => ({
          workerId,
          date: '2027-01-04',
          worksiteId: NORTH,
          startedAt: '2027-01-04T07:00:00.000Z',
          endedAt: '2027-01-04T15:00:00.000Z',
          minutes: 480,
        })),
        people,
        days: [
          {
            id: '00000000-0000-4000-8000-0000000000d1',
            worksiteId: NORTH,
            date: '2027-01-04',
            outcome: 'team',
            task: 'Formwork (demo)',
            partner: null,
            members: people.map(({ workerId }) => ({ workerId, minutes: 480, learner: false })),
            confirmedAt: '2027-02-01T09:00:00.000Z',
            confirmedByName: 'Alex Admin (demo)',
          },
        ],
        sites: [{ worksiteId: NORTH, label: 'North (demo)', declarations: [], notRequired: [] }],
        waiting: [],
      },
    }),
  );
  await page.goto('/payroll/team-work');
  const statement = page.locator(`[data-agency="${AGENCY}"]`);
  const paper = statement.locator('.paper-doc');
  await expect(paper).toContainText('Pat Example (demo): 8.00 hours in a team on site');
  await expect(paper).not.toContainText('An Example (demo)');
  await expectNoAxeViolations(page);
  await expectFits(page);
  await statement.locator('[data-line="counts"] input').uncheck();
  await expect(paper).toBeHidden();
});

test('supervisors and workers are refused', async ({ browser }) => {
  for (const who of [/Sam Supervisor/, /Robin Worker/]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signInAs(page, who);
    for (const path of [
      '/part-time?from=2027-01-04&to=2027-01-10',
      '/payroll/team-work?month=2027-01',
    ])
      expect(await page.evaluate(async (url) => (await fetch(`/api/v1${url}`)).status, path)).toBe(
        403,
      );
    await page.goto('/part-time');
    await expect(page).not.toHaveURL(/part-time/);
    await context.close();
  }
});
