import { expect, test } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC23, ADR 0046: prior notice and safety coordination per site. The office records the facts
// on the site page and the browser advises whether a prior notice and a coordinator appear to
// be needed, by when, with the article; a missing fact reads unknown. The site's supervisor
// reads it; workers see nothing. Advice only.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

test.describe.configure({ mode: 'serial' });

/** Clear the facts these tests recorded, so later tests see the seeded site. */
test.afterAll(async ({ browser }) => {
  const page = await browser.newPage();
  await signInAs(page, /Alex Admin/);
  await page.evaluate(async (site) => {
    const url = `/api/v1/worksites/${site}/coordination`;
    const facts = (await (await fetch(url)).json()) as { version: number };
    if (facts.version === 0) return;
    await fetch(url, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        version: facts.version,
        startsOn: null,
        surface: null,
        annexV: null,
        riskActivities: null,
        riskActivityDays: null,
        workingDays: null,
        peakWorkers: null,
        manDays: null,
        contractors: null,
        noticeSentOn: null,
        noticeReference: null,
        coordinatorAppointedOn: null,
        coordinatorCompany: null,
        coordinatorWorkerId: null,
        coordinatorMemberId: null,
      }),
    });
  }, HARBOUR);
  await page.close();
});

test('the office records the facts, sees the notice days and the coordinator, and recording both clears them', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Prior notice and safety coordination' });
  await expect(card).toContainText('Unknown whether a prior notice is needed');

  // The ticket's example: 180 m², roof work over a 6 m fall for 8 days, one subcontractor.
  await card.getByLabel('Expected first working day').fill('2027-01-20');
  await card.getByLabel('Contractors on the site, yours included').fill('2');
  await card.getByLabel('Surface of the construction').selectOption({ label: 'Below 500 m²' });
  await card.getByLabel('Annex V works').selectOption({ label: 'No' });
  await card.getByLabel('Risk activities (art. 26, § 1)').selectOption({ label: 'One or more' });
  await card.getByLabel(/Risk of burial, sinking or falling/).check();
  await card.getByLabel('Expected working days').fill('8');
  await card.getByLabel('Most workers at the same time').fill('4');
  await card.getByRole('button', { name: 'Save' }).click();
  await expect(card.getByText('Saved.')).toBeVisible();
  await expect(card).toContainText('Send it by 5 Jan 2027');
  await expect(card).toContainText('post a copy on site by 10 Jan 2027');
  await expect(card).toContainText('so before 20 Jan 2027');
  await expect(card).toContainText('art. 4decies');
  // The activity's own days: advised still, with a line on the two readings of art. 45, 1°.
  await card.getByLabel(/^Planned working days: Risk of burial/).fill('4');
  await card.getByRole('button', { name: 'Save' }).click();
  await expect(card.getByText('take 4 working days together')).toBeVisible();
  await expect(card).toContainText('Send it by 5 Jan 2027');
  // ADR 0046 amendment on annex II: the notice's items for the office to copy.
  await card.getByRole('button', { name: 'Show the data for the prior notice' }).click();
  const annex = card.locator('[data-annex] li');
  await expect(annex).toHaveCount(12);
  await expect(annex.filter({ hasText: 'Expected duration' })).toContainText('8 working days');
  await expect(annex.filter({ hasText: 'Nature of the construction' })).toContainText(
    'Not known in Flie',
  );
  await expectNoAxeViolations(page);

  await card.getByLabel('Prior notice sent on').fill('2027-01-04');
  await card.getByLabel('Notice reference').fill('SYNTH-NOTICE-E2E');
  await card.getByLabel('Coordinator appointed on').fill('2027-01-12');
  await card.getByLabel('Coordinator’s company').fill('Example Safety Coordination (demo)');
  // ADR 0046 amendment of 6 December 2026: optionally, a person already in Flie.
  await card
    .getByLabel('Coordinator in Flie (optional)')
    .selectOption({ label: 'Kim Roofer (demo, no login)' });
  await card.getByRole('button', { name: 'Save' }).click();
  await expect(card).toContainText('reference SYNTH-NOTICE-E2E');
  await expect(card).toContainText('Example Safety Coordination (demo)');
  await expect(card).not.toContainText('appears to be needed');
  await expect(card).toContainText('Coordinator to contact on site: Kim Roofer (demo, no login).');
  await expectNoAxeViolations(page);
});

test('the supervisor reads the facts and the advice without a form; a worker sees nothing', async ({
  page,
  browser,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Prior notice and safety coordination' });
  await expect(card).toContainText('Expected working days');
  await expect(card).toContainText('reference SYNTH-NOTICE-E2E');
  await expect(card).toContainText('Coordinator to contact on site: Kim Roofer (demo, no login).');
  await expect(card.getByRole('button', { name: 'Save' })).toHaveCount(0);
  await expect(card.getByRole('button', { name: /data for the prior notice/ })).toHaveCount(0);

  const context = await browser.newContext();
  const worker = await context.newPage();
  await signInAs(worker, /Robin Worker/);
  expect(
    await worker.evaluate(
      async (site) => (await fetch(`/api/v1/worksites/${site}/coordination`)).status,
      HARBOUR,
    ),
  ).toBe(403);
  await context.close();
});

test('the office counts the days, crew and contractors from the plan and fills them in without saving', async ({
  page,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  const card = page.getByRole('region', { name: 'Prior notice and safety coordination' });
  // The count covers 36 weeks from the recorded first working day; plan one shift within them.
  const planned = await page.evaluate(async (site) => {
    const { workers } = (await (await fetch('/api/v1/workers')).json()) as {
      workers: { id: string }[];
    };
    const id = crypto.randomUUID();
    const response = await fetch('/api/v1/plan/shifts', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id,
        workerId: workers[0]?.id,
        worksiteId: site,
        date: '2027-06-15',
        startsAt: '07:00',
        endsAt: '15:00',
      }),
    });
    return { id, status: response.status, body: await response.text() };
  }, HARBOUR);
  expect(planned.status, planned.body).toBeLessThan(300);
  await page.reload();
  await card.getByRole('button', { name: 'Count from the plan and the chain' }).click();
  await expect(card).toContainText('Planned here from');
  await expectNoAxeViolations(page);
  await card.getByRole('button', { name: 'Fill in these figures' }).click();
  await expect(card).toContainText('Filled in below. Correct them and save.');
  await expect(card.getByLabel('Expected man-days')).toHaveValue(/^[1-9]\d*$/);
  await expect(card.getByLabel('Expected first working day')).toHaveValue('2027-01-20');
  await page.reload();
  await expect(card.getByLabel('Expected working days')).toHaveValue('8');
  await expect(card.getByLabel('Expected man-days')).toHaveValue('');
  await page.evaluate(
    async (id) => fetch(`/api/v1/plan/shifts/${id}`, { method: 'DELETE' }),
    planned.id,
  );
});
