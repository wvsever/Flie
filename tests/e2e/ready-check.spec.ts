import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC11, ADR 0032: the ready-to-start check on the Plan page, worked out in the browser.

test('an administrator opens the ready-to-start check for tomorrow and for today', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await expect(section.getByRole('button', { name: 'Tomorrow' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
  await expect(section).toContainText('It does not check with any government service');
  await expectNoAxeViolations(page);

  await section.getByRole('button', { name: 'Today' }).click();
  await expect(section.getByRole('button', { name: 'Today' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
});

test("a supervisor checks their own sites on Obligations, and cannot read the office's plan", async ({
  page,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto('/plan');
  await expect(page).not.toHaveURL(/\/plan$/);
  const statuses = await page.evaluate(async () => {
    const day = (offset: number): string =>
      new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
    return Promise.all(
      [
        `/api/v1/plan?from=${day(1)}&to=${day(1)}`,
        '/api/v1/dossier',
        '/api/v1/workers',
        `/api/v1/ready-check?date=${day(-3)}`,
      ].map(async (url) => (await fetch(url)).status),
    );
  });
  expect(statuses).toEqual([403, 403, 403, 422]);

  // BC11, ADR 0032 amendment: the same check, on the published plan for the sites they supervise.
  await page.goto('/obligations');
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
  await expect(section).toContainText('reads the published plan, for the sites you supervise');
  await expect(section.getByRole('link', { name: 'Open the dossier' })).toHaveCount(0);
  await expectNoAxeViolations(page);
});

test('a worker reads nothing of the check', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  const status = await page.evaluate(async () => {
    const day = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    return (await fetch(`/api/v1/ready-check?date=${day}`)).status;
  });
  expect(status).toBe(403);
});

// ADR 0032 amendment of 5 December 2026: the next action for a posted worker without a Limosa
// reference, and the notes said once under the list. Synthetic answers, served to the page.
test('an administrator reads the next step for a posted worker without a Limosa reference', async ({
  page,
}) => {
  await page.route('**/api/v1/ready-check?date=*', (route) => {
    const date = new URL(route.request().url()).searchParams.get('date') ?? '';
    const engagement = (ownCompany: boolean) => ({
      startsOn: '2026-01-01',
      endsOn: null,
      postingStatus: 'posted',
      ownCompany,
    });
    const shift = (workerId: string, workerName: string) => ({
      workerId,
      workerName,
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane (synthetic)',
      date,
    });
    const a1 = (workerId: string) => ({
      workerId,
      kind: 'a1',
      label: null,
      validFrom: '2026-01-01',
      validUntil: null,
    });
    return route.fulfill({
      json: {
        date,
        plan: 'draft',
        unpublished: false,
        shifts: [shift('w1', 'Piotr (synthetic)'), shift('w2', 'Ana (synthetic)')],
        workers: [
          {
            id: 'w1',
            displayName: 'Piotr (synthetic)',
            active: true,
            engagements: [engagement(false)],
          },
          {
            id: 'w2',
            displayName: 'Ana (synthetic)',
            active: true,
            engagements: [engagement(true)],
          },
        ],
        documents: [a1('w1'), a1('w2')],
        worksites: [
          {
            id: 's1',
            projectId: null,
            label: 'Harbour Lane (synthetic)',
            address: 'Example Street 1, 1000 Example City',
            timezone: 'Europe/Brussels',
            latitude: null,
            longitude: null,
            officialAttendanceUrl: null,
            region: 'flanders',
            state: 'active',
            version: 1,
          },
        ],
        permits: [],
        safety: { qualifications: [], requirements: [] },
      },
    });
  });
  await page.route('**/api/v1/compliance?date=*', (route) => {
    const date = new URL(route.request().url()).searchParams.get('date') ?? '';
    return route.fulfill({
      json: {
        date,
        evaluatedAt: `${date}T06:00:00Z`,
        rules: [],
        sites: [
          {
            worksiteId: 's1',
            worksiteLabel: 'Harbour Lane (synthetic)',
            projectId: null,
            projectLabel: null,
            inputs: {
              declarationId: 'd1',
              declarationVersion: 1,
              activity: 'construction',
              amountExclVatCents: null,
              subcontractingLevels: null,
              ciaoStartDate: null,
            },
            evaluations: [],
            people: [],
            kept: [],
          },
        ],
        contractValueShown: true,
      },
    });
  });
  await signInAs(page, /Alex Admin/);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await expect(section.getByRole('status')).toContainText('0 gaps and 2 open questions');
  const items = section.locator('.items li');
  await expect(items.filter({ hasText: 'Piotr (synthetic)' })).toContainText(
    'Ask for this person’s Limosa receipt, the L-1 document, before the first day',
  );
  await expect(items.filter({ hasText: 'Ana (synthetic)' })).toContainText(
    'First check that this person really is posted to Belgium and stays insured abroad',
  );
  await expect(section.getByRole('link', { name: 'Open the dossier' })).toHaveCount(2);
  await expect(section.locator('.notes li')).toHaveCount(3);
  await expect(section).toContainText('does not cover construction work');
  await expect(section).not.toContainText('not required');
  await expectNoAxeViolations(page);
});
