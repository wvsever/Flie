import { expect, test, type Page } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC16, ADR 0036: municipal and road-authority permits per site, recorded by hand. The office
// records them on the site page, the site's supervisor reads them, workers see none there but
// read their own day's sites' permits on Today, and the Plan shows shifts planned after a
// permit ended with no later one recorded.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

test.describe.configure({ mode: 'serial' });

// Remove the permits these tests recorded, so later tests see the seeded sites.
test.afterAll(async ({ browser }) => {
  const page = await browser.newPage();
  await signInAs(page, /Alex Admin/);
  await page.evaluate(async (site) => {
    const answer = (await (await fetch(`/api/v1/site-permits?worksiteId=${site}`)).json()) as {
      permits: { id: string; version: number }[];
    };
    for (const permit of answer.permits)
      await fetch(`/api/v1/site-permits/${permit.id}`, {
        method: 'DELETE',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ version: permit.version }),
      });
  }, HARBOUR);
  await page.close();
});

/** This week's Friday and next week's Monday, in the company's zone. */
function fridayAndMonday(): { friday: string; monday: string } {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(),
  );
  const date = new Date(`${today}T12:00:00Z`);
  const monday = new Date(date);
  monday.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  const day = (offset: number): string =>
    new Date(monday.getTime() + offset * 86_400_000).toISOString().slice(0, 10);
  return { friday: day(4), monday: day(7) };
}

async function send(page: Page, method: string, url: string, body: unknown): Promise<number> {
  return page.evaluate(
    async ({ method, url, body }) =>
      (
        await fetch(url, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        })
      ).status,
    { method, url, body },
  );
}

test('the office records a permit, the plan shows the Monday after it ended, and extending it clears the gap', async ({
  page,
}) => {
  const { friday, monday } = fridayAndMonday();
  await signInAs(page, /Alex Admin/);
  await page.goto(`/sites/${HARBOUR}`);
  const permits = page.getByRole('region', { name: 'Permits' });
  await expect(permits).toContainText('No permit recorded for this site.');
  await permits
    .getByLabel('Kind of permit')
    .selectOption({ label: 'Container on the public road' });
  await permits
    .getByLabel('Issued by (optional)', { exact: true })
    .fill('Exampletown road authority (demo)');
  await permits.getByLabel('Reference').fill('SYNTH-PERMIT-E2E');
  await permits.getByLabel('First day').fill('2026-01-05');
  await permits.getByLabel('Last day', { exact: true }).fill(friday);
  await permits.getByLabel('Conditions').fill('Weekdays only.');
  await permits.getByRole('button', { name: 'Save permit' }).click();
  await expect(permits.getByRole('status')).toContainText('Permit recorded.');
  await expect(permits).toContainText('reference SYNTH-PERMIT-E2E');
  await expectNoAxeViolations(page);

  // A shift on the following Monday, planned through the API as the Plan page would.
  const shiftId = crypto.randomUUID();
  expect(
    await send(page, 'POST', '/api/v1/plan/shifts', {
      id: shiftId,
      workerId: ROBIN,
      worksiteId: HARBOUR,
      date: monday,
      startsAt: '07:00',
      endsAt: '15:30',
    }),
  ).toBe(201);
  await page.goto('/plan');
  await page.getByRole('button', { name: 'Next week' }).click();
  const gaps = page.getByRole('region', { name: 'Shifts after a permit ended' });
  await expect(gaps).toContainText(
    'Harbour Lane 12 (demo): the permit “Container on the public road” recorded for this site ended on',
  );
  await expectNoAxeViolations(page);

  // Extending the permit on the site page clears it.
  await gaps.getByRole('link', { name: 'Open the site' }).click();
  await permits.getByRole('button', { name: 'Extend “Container on the public road”' }).click();
  const save = permits.getByRole('button', { name: 'Save the new last day' });
  await expect(save).toBeVisible();
  await permits
    .locator('input[type="date"]')
    .and(permits.getByLabel('New last day of “Container on the public road”'))
    .fill(new Date(Date.parse(`${monday}T12:00:00Z`) + 4 * 86_400_000).toISOString().slice(0, 10));
  await save.click();
  await expect(permits.getByRole('status')).toContainText('Last day changed.');
  await page.goto('/plan');
  const nextWeek = page.waitForResponse((response) =>
    response.url().includes(`/api/v1/plan?from=${monday}`),
  );
  await page.getByRole('button', { name: 'Next week' }).click();
  await nextWeek;
  await expect(page.getByRole('heading', { name: /^Week of/ })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Shifts after a permit ended' })).toHaveCount(0);

  // Clean up the shift, so the plan of later tests is as seeded.
  await page.evaluate(async (id) => {
    await fetch(`/api/v1/plan/shifts/${id}`, { method: 'DELETE' });
  }, shiftId);
});

test("the site's supervisor reads its permits; another site's are refused; a worker sees none", async ({
  page,
  browser,
}) => {
  await signInAs(page, /Sam Supervisor/);
  await page.goto(`/sites/${HARBOUR}`);
  const permits = page.getByRole('region', { name: 'Permits' });
  await expect(permits).toContainText('Container on the public road');
  await expect(permits).toContainText('Weekdays only.');
  await expect(permits.getByRole('button')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Save permit' })).toHaveCount(0);
  const statuses = await page.evaluate(
    async (yard) =>
      Promise.all(
        [`/api/v1/site-permits?worksiteId=${yard}`, '/api/v1/site-permit-settings'].map(
          async (url) => (await fetch(url)).status,
        ),
      ),
    YARD,
  );
  expect(statuses).toEqual([404, 403]);

  // Sites names the permit ending soon on the supervisor's own site, as the Overview does for
  // the office; the list comes from the same server-scoped request.
  await page.goto('/sites');
  await expect(
    page.getByRole('status').filter({ hasText: 'Container on the public road' }),
  ).toContainText('Harbour Lane 12 (demo)');
  await expectNoAxeViolations(page);

  const context = await browser.newContext();
  const worker = await context.newPage();
  await signInAs(worker, /Robin Worker/);
  expect(
    await worker.evaluate(
      async (site) => (await fetch(`/api/v1/site-permits?worksiteId=${site}`)).status,
      HARBOUR,
    ),
  ).toBe(403);
  await worker.goto(`/sites/${HARBOUR}`);
  await expect(worker.getByText('Container on the public road')).toHaveCount(0);
  await context.close();
});

// The ADR 0036 amendment of 5 December 2026: the crew assigned to a site that day reads its
// permits on Today, without who issued them or the office's own dates, and changes nothing.
test("the crew reads today's site permits on Today, and nothing of another site", async ({
  page,
  browser,
}) => {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(),
  );
  const day = (offset: number): string =>
    new Date(Date.parse(`${today}T12:00:00Z`) + offset * 86_400_000).toISOString().slice(0, 10);
  await signInAs(page, /Alex Admin/);
  const permit = {
    worksiteId: HARBOUR,
    kind: 'parking-ban',
    authority: 'Exampletown road authority (demo)',
    reference: 'SYNTH-PERMIT-CREW',
    validFrom: day(-1),
    validUntil: day(10),
    conditions: 'Signs up 48 hours before.\nKeep the driveway free.',
    noticePostedOn: day(-20),
    mustStartBy: day(700),
  };
  expect(
    await send(page, 'POST', '/api/v1/site-permits', { id: crypto.randomUUID(), ...permit }),
  ).toBe(201);
  // The yard's permit: Robin is not assigned there.
  const yardPermit = crypto.randomUUID();
  expect(
    await send(page, 'POST', '/api/v1/site-permits', {
      id: yardPermit,
      ...permit,
      worksiteId: YARD,
      reference: 'SYNTH-PERMIT-YARD',
    }),
  ).toBe(201);

  // A new context takes the project's device, a phone in the mobile project.
  const context = await browser.newContext();
  const worker = await context.newPage();
  try {
    await signInAs(worker, /Robin Worker/);
    await worker.goto('/');
    const card = worker.getByRole('region', { name: 'Permits for this site' });
    await expect(card).toContainText('Parking ban');
    await expect(card).toContainText('reference SYNTH-PERMIT-CREW');
    await expect(card).toContainText('Keep the driveway free.');
    await expect(card).toContainText('This screen is not the permit');
    await expect(card).not.toContainText('Exampletown road authority');
    await expect(card).not.toContainText('SYNTH-PERMIT-YARD');
    await expect(card).not.toContainText('notice posted');
    await expect(card.getByRole('button')).toHaveCount(0);
    await expectNoAxeViolations(worker);
    const statuses = await worker.evaluate(
      async (yard) =>
        Promise.all(
          [
            `/api/v1/me/site-permits?worksiteId=${yard}`,
            `/api/v1/site-permits?worksiteId=${yard}`,
          ].map(async (url) => (await fetch(url)).status),
        ),
      YARD,
    );
    expect(statuses).toEqual([404, 403]);
  } finally {
    await context.close();
    await page.evaluate(async (id) => {
      await fetch(`/api/v1/site-permits/${id}`, {
        method: 'DELETE',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ version: 1 }),
      });
    }, yardPermit);
  }
});

// ADR 0167: the permit itself, encrypted, for the office and the site's supervisor; and the
// checklist for the person who guides traffic, which the company turns on.
test('the office stores the permit as a PDF, the supervisor downloads it, and the crew reads the checklist', async ({
  page,
  browser,
}) => {
  const choose = async (answer: RegExp): Promise<void> => {
    await page.goto('/settings/choices');
    const card = page.getByRole('region', { name: 'Checklist for guiding traffic' });
    await card.getByRole('radio', { name: answer }).check();
    await page.getByRole('button', { name: 'Save the choices' }).click();
    await expect(page.getByRole('status')).toContainText('Choices saved.');
  };
  await signInAs(page, /Alex Admin/);
  await choose(/^Yes, beside a permit/);
  await page.goto(`/sites/${HARBOUR}`);
  const permits = page.getByRole('region', { name: 'Permits' });
  await permits.getByLabel('PDF of “Parking ban”').setInputFiles({
    name: 'permit.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4\n% synthetic permit\n%%EOF\n'),
  });
  await expect(permits.getByRole('status')).toContainText('PDF stored, encrypted.');
  await expect(permits).toContainText('The PDF is a copy to read.');
  await permits.getByText('Checklist for the person who guides traffic').click();
  await expect(permits.getByRole('button', { name: 'Print', exact: false })).toBeVisible();
  await expectNoAxeViolations(page);

  const context = await browser.newContext();
  try {
    const supervisor = await context.newPage();
    await signInAs(supervisor, /Sam Supervisor/);
    await supervisor.goto(`/sites/${HARBOUR}`);
    const link = supervisor.getByRole('link', { name: 'Download “Parking ban” (PDF)' });
    const [download] = await Promise.all([supervisor.waitForEvent('download'), link.click()]);
    expect(await download.failure()).toBeNull();
    const file = (await link.getAttribute('href')) ?? '';
    await context.clearCookies();

    await signInAs(supervisor, /Robin Worker/);
    await supervisor.goto('/');
    const card = supervisor.getByRole('region', { name: 'Permits for this site' });
    await card.getByText('Checklist for the person who guides traffic').click();
    await expect(card).toContainText('Work starts only when the signs are up.');
    await expect(card).not.toContainText('PDF');
    await expectNoAxeViolations(supervisor);
    expect(await supervisor.evaluate(async (url) => (await fetch(url)).status, file)).toBe(403);
  } finally {
    await context.close();
    await choose(/^No/);
  }
});

// ADR 0052: permit expiry reminders by e-mail, a sub-page of Settings. The browser-test server
// configures no mail provider, so the page says nothing can be sent; the setting still saves.
test('the administrator turns permit and vehicle paper e-mails on from Settings; a supervisor is refused', async ({
  page,
  browser,
}) => {
  await signInAs(page, /Alex Admin/);
  await page.goto('/settings');
  // Listed with the other settings pages at the top, and linked again from the permit card.
  await page
    .getByRole('navigation', { name: 'Other settings' })
    .getByRole('link', { name: 'Reminders by e-mail' })
    .click();
  await expect(page).toHaveURL(/\/settings\/permit-reminders$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reminders by e-mail');
  await expect(page.getByText('No mail provider is set up for this installation')).toBeVisible();
  await expect(
    page
      .getByRole('region', { name: 'Permit reminders sent' })
      .getByText('No reminder has been e-mailed.'),
  ).toBeVisible();
  await expectNoAxeViolations(page);
  const box = page.getByRole('checkbox', { name: 'E-mail the office before a permit ends' });
  await expect(box).not.toBeChecked();
  await box.check();
  // Vehicle papers have their own switch on the same page (BC45, ADR 0049 amendment).
  const papers = page.getByRole('checkbox', {
    name: 'E-mail the office before a vehicle paper ends',
  });
  await expect(papers).not.toBeChecked();
  await papers.check();
  await expect(page.getByRole('heading', { name: 'Vehicle paper reminders sent' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('E-mail reminders saved.')).toBeVisible();
  try {
    await page.reload();
    await expect(
      page.getByRole('checkbox', { name: 'E-mail the office before a permit ends' }),
    ).toBeChecked();
    await expect(
      page.getByRole('checkbox', { name: 'E-mail the office before a vehicle paper ends' }),
    ).toBeChecked();
    expect(
      await page.evaluate(async () => (await fetch('/api/v1/vehicle-paper-reminders')).status),
    ).toBe(200);

    const context = await browser.newContext();
    const supervisor = await context.newPage();
    await signInAs(supervisor, /Sam Supervisor/);
    expect(
      await supervisor.evaluate(async () => (await fetch('/api/v1/site-permit-reminders')).status),
    ).toBe(403);
    expect(
      await supervisor.evaluate(
        async () => (await fetch('/api/v1/vehicle-paper-reminders')).status,
      ),
    ).toBe(403);
    await supervisor.goto('/settings/permit-reminders');
    await expect(supervisor.getByRole('heading', { name: 'Reminders by e-mail' })).toHaveCount(0);
    await context.close();
  } finally {
    // Leave the seeded setting as it was for later tests.
    await page.evaluate(async () => {
      const current = (await (await fetch('/api/v1/site-permit-settings')).json()) as {
        version: number;
      };
      await fetch('/api/v1/site-permit-settings', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          emailReminders: false,
          vehiclePaperEmailReminders: false,
          version: current.version,
        }),
      });
    });
  }
});

test('a Flemish site takes a GIPOD reference, and its crew reads what the signs ask', async ({
  page,
  browser,
}) => {
  await signInAs(page, /Alex Admin/);
  const label = `Gipod ${test.info().project.name} ${String(Date.now())} (demo)`;
  const { today } = await page.evaluate(
    async ([label, workerId]) => {
      const send = async (method: string, path: string, body: unknown) => {
        const response = await fetch(`/api/v1${path}`, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`${method} ${path}: ${String(response.status)}`);
        return (await response.json()) as { id: string; version: number };
      };
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
        new Date(),
      );
      const site = await send('POST', '/worksites', { label, address: 'Voorbeeldstraat 5, Gent' });
      await send('PATCH', `/worksites/${site.id}`, { version: site.version, region: 'flanders' });
      await send('POST', `/worksites/${site.id}/assignments`, {
        workerId,
        siteRole: 'crew',
        startsOn: today,
      });
      return { today };
    },
    [label, ROBIN] as const,
  );
  await page.goto('/sites');
  await page.getByRole('link', { name: label }).click();
  const permits = page.getByRole('region', { name: 'Permits' });
  await permits.getByLabel('First day').fill(today);
  await permits.getByLabel('Last day', { exact: true }).fill(today);
  await permits.getByLabel('GIPOD reference').fill('SYNTH-GIPOD-E2E');
  await permits.getByLabel('Entered in GIPOD on', { exact: true }).fill(today);
  await expectNoAxeViolations(page);
  await permits.getByRole('button', { name: 'Save permit' }).click();
  await expect(permits).toContainText('GIPOD SYNTH-GIPOD-E2E · entered in GIPOD on');

  const context = await browser.newContext();
  const crew = await context.newPage();
  await signInAs(crew, /Robin Worker/);
  const card = crew.getByRole('region', { name: 'Permits for this site' });
  await card.getByText('Container on the public road').first().click();
  if (today < '2027-06-01') {
    await expect(card).toContainText('Work starts only once the signs are up');
    await expect(card).toContainText('red and white stripes');
  }
  await expect(card).not.toContainText('SYNTH-GIPOD-E2E');
  await expectNoAxeViolations(crew);
  await context.close();
});
