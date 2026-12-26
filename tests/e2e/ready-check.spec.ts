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

// ADR 0144 amendment: the server sends the note alone; the choice is off for the seeded company.
test('a supervisor reads a note about an apprentice at their site', async ({ page }) => {
  await signInAs(page, /Sam Supervisor/);
  await page.route('**/api/v1/ready-check?date=*', async (route) => {
    const response = await route.fetch();
    const answer = (await response.json()) as Record<string, unknown>;
    expect(answer).not.toHaveProperty('apprenticeNotes');
    const workerId = '11111111-1111-4111-8111-111111111111';
    await route.fulfill({
      response,
      json: {
        ...answer,
        shifts: [
          {
            workerId,
            workerName: 'Noa Example (demo)',
            worksiteId: '22222222-2222-4222-8222-222222222222',
            worksiteLabel: 'Harbour (demo)',
          },
        ],
        apprenticeNotes: [{ workerId, kind: 'mentor-absent' }],
      },
    });
  });
  await page.goto('/obligations');
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  await expect(section.locator('[data-apprentice-notes]')).toContainText(
    'Noa Example (demo): the mentor is not planned on the same site',
  );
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
            country: 'BE',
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
    'First check that this person really is posted to Belgium; if so',
  );
  await expect(section.getByRole('link', { name: 'Open the dossier' })).toHaveCount(2);
  await expect(section.locator('.notes li')).toHaveCount(3);
  await expect(section).toContainText('does not cover construction work');
  await expect(section).not.toContainText('not required');
  await expectNoAxeViolations(page);
});

// BC28, ADR 0048: an own worker planned on a site outside Belgium without a Belgian A1. The
// administrator records the site's country on the site page; the check asks one question, and
// recording the A1 in the dossier clears it. Nothing blocks planning. Synthetic seed data only.
test('an administrator sees the A1 question for a site abroad, and recording the A1 clears it', async ({
  page,
}) => {
  const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  await page.getByLabel('Country of this site').selectOption('NL');
  await expect(page.getByLabel('Region of this site')).toHaveCount(0);
  await page
    .getByRole('region', { name: 'Country and region' })
    .getByRole('button', { name: 'Save' })
    .click();
  await expect(page.getByText('Country saved.')).toBeVisible();

  const planned = await page.evaluate(
    async ({ site, worker }) => {
      const tomorrow = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
        new Date(Date.now() + 86_400_000),
      );
      const response = await fetch('/api/v1/plan/shifts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          workerId: worker,
          worksiteId: site,
          date: tomorrow,
          startsAt: '07:00',
          endsAt: '15:00',
        }),
      });
      return response.status;
    },
    { site: HARBOUR, worker: ROBIN },
  );
  expect(planned).toBe(201);

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Plan' }).click();
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  const question = section
    .locator('.items li')
    .filter({ hasText: 'outside Belgium (Netherlands)' });
  await expect(question).toHaveCount(1);
  await expect(question).toContainText('no A1 certificate issued by Belgium');
  await expect(section).toContainText('Outside Belgium:');
  // Nobody left the site before Robin, so no replacement is asked; the official page is linked.
  await expect(section).not.toContainText('Possible replacement of a posted worker');
  await expect(section.getByRole('link', { name: /^RSZ: working abroad/ })).toHaveAttribute(
    'href',
    'https://www.socialsecurity.be/site_nl/employer/applics/gotot/index.htm',
  );
  await expectNoAxeViolations(page);

  const recorded = await page.evaluate(async (worker) => {
    const response = await fetch('/api/v1/dossier-documents', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        workerId: worker,
        kind: 'a1',
        reference: 'SYNTH-A1-BE-E2E',
        issuingCountry: 'BE',
        validFrom: '2026-01-01',
        validUntil: null,
      }),
    });
    return response.status;
  }, ROBIN);
  expect(recorded).toBe(201);
  // Switching days reads everything again, so the recorded A1 clears the question.
  await section.getByRole('button', { name: 'Today' }).click();
  await section.getByRole('button', { name: 'Tomorrow' }).click();
  await expect(section.getByRole('status')).toBeVisible();
  await expect(
    section.locator('.items li').filter({ hasText: 'outside Belgium (Netherlands)' }),
  ).toHaveCount(0);
});

// BC11, ADR 0032 amendment of 24 December 2026: the countdown of notices before a site starts.
test('an administrator sees by when a start letter is due and records it in one tap', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  const day = (offset: number): string =>
    new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
  let sentOn: string | null = null;
  await page.route('**/api/v1/ready-check?*', async (route) => {
    const response = await route.fetch();
    const answer = (await response.json()) as Record<string, unknown>;
    const permit = {
      id: '00000000-0000-4000-8000-00000000b011',
      worksiteId: '00000000-0000-4000-8000-00000000b012',
      kind: 'other',
      label: 'Planning permit (synthetic)',
      authority: null,
      reference: null,
      validFrom: day(-5),
      validUntil: day(200),
      conditions: null,
      noticePostedOn: null,
      startLetterSentOn: sentOn,
      mustStartBy: null,
      gipodReference: null,
      gipodRequestedOn: null,
      gipodEnteredOn: null,
      version: sentOn === null ? 1 : 2,
    };
    const start = {
      worksiteId: permit.worksiteId,
      worksiteLabel: 'Barn Wavre (synthetic)',
      region: 'wallonia',
      firstOn: day(24),
      permits: [permit],
    };
    await route.fulfill({ response, json: { ...answer, starts: [start] } });
  });
  await page.route('**/api/v1/site-permits/*', async (route) => {
    sentOn = (route.request().postDataJSON() as { startLetterSentOn: string }).startLetterSentOn;
    await route.fulfill({ json: {} });
  });
  await page.goto('/plan');
  const section = page.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  const letter = section.locator('[data-notice="wallonia-letter"]');
  await expect(letter).toContainText('Due by');
  await expect(letter).toContainText('Barn Wavre (synthetic)');
  await expectNoAxeViolations(page);
  await letter.getByRole('button', { name: /^Done today/ }).click();
  await expect(letter).toContainText('Done on');
  await expect(letter.getByRole('button')).toHaveCount(0);
});
