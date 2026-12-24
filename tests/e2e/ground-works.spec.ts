import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { collectProblems, expectNoAxeViolations, signInAs } from './support';

/** Harbour Lane 12 (demo), from database/seed/demo.sql: Sam supervises, Robin works there. */
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
/** A real 1×1 PNG, so the browser decodes and re-encodes it like a camera photo. */
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test.describe.configure({ mode: 'serial' });

// BC27 ground works and utility plans, first slice (ADR 0066): records only, no rule.
test('a worker records an unexpected water pipe offline with a photo; the office records whom it told', async ({
  browser,
}) => {
  const stamp = String(Date.now());
  const title = `Trench for a drain ${stamp}`;

  // The office creates the order for Robin and marks it as mechanical ground works.
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  const orderIds = await admin.evaluate(
    async ({ site, titles }) => {
      const ids: string[] = [];
      for (const [orderTitle, workerId] of titles) {
        const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
          new Date(),
        );
        const created = await fetch(`/api/v1/worksites/${site}/work-orders`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: crypto.randomUUID(), title: orderTitle, plannedOn: today }),
        });
        const { workOrder } = (await created.json()) as { workOrder: { id: string } };
        await fetch(`/api/v1/work-orders/${workOrder.id}/actions`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            mutationId: crypto.randomUUID(),
            action: 'assign',
            version: 1,
            workerId,
          }),
        });
        ids.push(workOrder.id);
      }
      return ids;
    },
    {
      site: HARBOUR_SITE,
      titles: [
        [title, ROBIN_WORKER],
        [`Kim's trench ${stamp}`, KIM_WORKER],
      ],
    },
  );
  const [orderId, kimsOrder] = orderIds;
  await admin.goto(`/work-orders/${orderId ?? ''}/ground-works`);
  await admin.getByLabel('Plan request reference').fill(`2026-${stamp.slice(-6)} (demo)`);
  await admin.getByLabel('Plans requested on').fill('2026-01-05');
  await admin.getByRole('button', { name: 'Save' }).click();
  await expect(admin.getByRole('status')).toContainText('Saved.');
  await expectNoAxeViolations(admin);

  // Robin finds the order on Today and opens its ground-works page while there is signal.
  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  const robinProblems = collectProblems(robin);
  await signInAs(robin, /Robin Worker/);
  const tile = robin.getByRole('listitem').filter({ hasText: title });
  await tile.getByRole('link', { name: 'Unexpected cable or pipe?' }).click();
  await expect(
    robin.getByRole('heading', { name: 'Ground works and utility plans' }),
  ).toBeVisible();
  await expect(robin.getByText('Nothing recorded on this order.')).toBeVisible();
  // The office's record is shown read-only to the worker.
  await expect(robin.getByLabel('Plan request reference')).toHaveCount(0);
  await expectNoAxeViolations(robin);

  // No signal in the trench: the finding and its photo wait on the phone.
  await robinContext.setOffline(true);
  await robin.getByLabel('What was found').selectOption({ label: 'Water pipe' });
  await robin.getByLabel('Not where the plans showed it').check();
  await robin.getByLabel('Distance from the plans (cm, if measured)').fill('40');
  await robin.getByText('Add a photo').locator('input').setInputFiles({
    name: 'trench.png',
    mimeType: 'image/png',
    buffer: PNG,
  });
  await expect(robin.getByText('Photo added')).toBeVisible();
  await robin.getByRole('button', { name: 'Record', exact: true }).click();
  const finding = robin.getByRole('listitem').filter({ hasText: 'Water pipe' });
  await expect(finding).toContainText('40 cm from where the plans showed it');
  await expect(finding).toContainText('Waiting to send');

  // Back online: sent once, then its photo.
  await robinContext.setOffline(false);
  await robin.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(finding).not.toContainText('Waiting to send');
  await expect(finding.getByRole('img')).toHaveCount(1, { timeout: 20_000 });
  await expect(finding).toContainText('Nobody recorded as told yet');
  expect(robinProblems.filter((problem) => !problem.includes('ERR_INTERNET_DISCONNECTED'))).toEqual(
    [],
  );

  // A worker gets 404 for an order that is not theirs.
  const status = await robin.evaluate(
    async (id) => (await fetch(`/api/v1/work-orders/${id}/ground-works`)).status,
    kimsOrder ?? '',
  );
  expect(status).toBe(404);
  await robinContext.close();

  // The office sees the finding from the site page and records whom it told.
  await admin.goto(`/sites/${HARBOUR_SITE}`);
  const row = admin.getByRole('listitem').filter({ hasText: title });
  await expect(row).toContainText('1 not reported');
  await row.getByRole('link', { name: 'Mechanical ground works' }).click();
  const shown = admin.getByRole('listitem').filter({ hasText: 'Water pipe' });
  await expect(shown).toHaveCount(1);
  await shown.getByRole('button', { name: 'Record whom we told' }).click();
  await shown.getByLabel('Organisation told').fill('Example Water Network (demo), fault line');
  await shown.getByRole('button', { name: 'Save' }).click();
  await expect(shown).toContainText('Told Example Water Network (demo), fault line');
  await expectNoAxeViolations(admin);
  // Exactly one finding reached the server, however often the phone sent it.
  const count = await admin.evaluate(async (id) => {
    const response = await fetch(`/api/v1/work-orders/${id}/ground-works`);
    return ((await response.json()) as { findings: unknown[] }).findings.length;
  }, orderId ?? '');
  expect(count).toBe(1);
  expect(adminProblems).toEqual([]);
  await adminContext.close();
});

/**
 * Sets the harbour's region through the office's API, creates a work order there for Robin on a
 * day, marks it as mechanical ground works with the given fields, and returns its id.
 */
async function markedOrder(
  admin: Page,
  region: 'flanders' | 'wallonia',
  title: string,
  dayOffset: number,
  fields: Record<string, unknown>,
): Promise<string> {
  return admin.evaluate(
    async ({ site, worker, region, title, dayOffset, fields }) => {
      const send = async (method: string, url: string, body: unknown): Promise<Response> => {
        const response = await fetch(url, {
          method,
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body),
        });
        if (!response.ok) throw new Error(`${method} ${url}: ${String(response.status)}`);
        return response;
      };
      const { version } = (await (await fetch(`/api/v1/worksites/${site}`)).json()) as {
        version: number;
      };
      await send('PATCH', `/api/v1/worksites/${site}`, { version, region });
      const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
        new Date(Date.now() + dayOffset * 86_400_000),
      );
      const created = await send('POST', `/api/v1/worksites/${site}/work-orders`, {
        id: crypto.randomUUID(),
        title,
        plannedOn: day,
      });
      const { workOrder } = (await created.json()) as { workOrder: { id: string } };
      await send('POST', `/api/v1/work-orders/${workOrder.id}/actions`, {
        mutationId: crypto.randomUUID(),
        action: 'assign',
        version: 1,
        workerId: worker,
      });
      await send('PUT', `/api/v1/work-orders/${workOrder.id}/ground-works`, {
        version: 0,
        flagged: true,
        klipReference: null,
        requestedOn: null,
        plansReceivedOn: null,
        ...fields,
      });
      return workOrder.id;
    },
    { site: HARBOUR_SITE, worker: ROBIN_WORKER, region, title, dayOffset, fields },
  );
}

// BC27, ADR 0069 (a): the ready-to-start note "ground works planned, no plans recorded as
// received" on a Flemish site, for the office and the site's supervisor; recording the day the
// plans arrived clears it. Advice only: nothing is refused.
test('the ready-to-start check notes ground works with no plans recorded, until the plans day is typed', async ({
  browser,
}) => {
  const title = `Trench for a cable ${String(Date.now())}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(),
  );
  const orderId = await markedOrder(admin, 'flanders', title, 1, { requestedOn: today });

  await admin.goto('/plan');
  const section = admin.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  const item = section.getByRole('listitem').filter({ hasText: title });
  await expect(item).toContainText('no plans recorded as received');
  await expect(item).toContainText(
    'KLIP decree, art. 11, § 2, in force at least since 1 January 2016',
  );
  await expect(item).toContainText('Not validated by a specialist.');
  await expectNoAxeViolations(admin);

  // The site's supervisor sees the same line on their own check.
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto('/obligations');
  const own = sam.getByRole('region', { name: 'Ready to start' });
  await own.getByText('Ready to start').click();
  await expect(own.getByRole('listitem').filter({ hasText: title })).toContainText(
    'no plans recorded as received',
  );
  await samContext.close();

  // The office types the day the plans arrived; the line clears.
  await item.getByRole('link', { name: 'Open the ground works' }).click();
  await expect(admin).toHaveURL(new RegExp(`/work-orders/${orderId}/ground-works$`));
  await admin.getByLabel('Plans received on').fill(today);
  await admin.getByRole('button', { name: 'Save' }).click();
  await expect(admin.getByRole('status')).toContainText('Saved.');
  await admin.goto('/plan');
  await section.getByText('Ready to start').click();
  await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
  await expect(section.getByRole('listitem').filter({ hasText: title })).toHaveCount(0);
  expect(adminProblems).toEqual([]);
  await adminContext.close();
});

// BC27, ADR 0069 (b): on a Walloon site, a finding carries the 24-hour note for the office and
// the site's supervisor, with the time Flie received it; the worker's page does not change.
test('a finding on a Walloon site shows the office the 24-hour note, never the worker', async ({
  browser,
}) => {
  const title = `Trench for a rain tank ${String(Date.now())}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  await signInAs(admin, /Alex Admin/);
  const orderId = await markedOrder(admin, 'wallonia', title, 0, {});

  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  await signInAs(robin, /Robin Worker/);
  await robin.goto(`/work-orders/${orderId}/ground-works`);
  await robin.getByLabel('What was found').selectOption({ label: 'Gas pipe' });
  await robin.getByRole('button', { name: 'Record', exact: true }).click();
  const mine = robin.getByRole('listitem').filter({ hasText: 'Gas pipe' });
  await expect(mine).toContainText('Nobody recorded as told yet');
  await expect(robin.getByText(/24 hours|Wallonia|received this finding/)).toHaveCount(0);
  await robinContext.close();

  await admin.goto(`/work-orders/${orderId}/ground-works`);
  const finding = admin.getByRole('listitem').filter({ hasText: 'Gas pipe' });
  await expect(finding).toContainText('at the latest within 24 hours');
  await expect(finding).toContainText('decree of 30 April 2009, art. 34, § 1');
  await expect(finding).toContainText('under, on or above roads and waterways');
  await expect(finding).toContainText('Flie received this finding on');
  await expect(finding).not.toContainText(/\blate\b|overdue|remaining/i);
  await expectNoAxeViolations(admin);
  const samContext = await browser.newContext();
  const sam = await samContext.newPage();
  await signInAs(sam, /Sam Supervisor/);
  await sam.goto(`/work-orders/${orderId}/ground-works`);
  await expect(sam.getByRole('listitem').filter({ hasText: 'Gas pipe' })).toContainText(
    'at the latest within 24 hours',
  );
  await samContext.close();
  await adminContext.close();
});

// BC27, ADR 0090: on the planned day the ready-to-start check names the steps near a transport
// pipeline with no day recorded; the crew reads what must be on site; and the company can switch
// the note on utility plans off. Advice only: nothing is refused.
test('an order near a transport pipeline names its open steps, and the plans note can be switched off', async ({
  browser,
}) => {
  const title = `Trench by a pipeline ${String(Date.now())}`;
  const adminContext = await browser.newContext();
  const admin = await adminContext.newPage();
  const adminProblems = collectProblems(admin);
  await signInAs(admin, /Alex Admin/);
  const orderId = await markedOrder(admin, 'flanders', title, 1, {
    nearPipeline: true,
    nearGas: true,
  });

  await admin.goto('/plan');
  const section = admin.getByRole('region', { name: 'Ready to start' });
  await section.getByText('Ready to start').click();
  const items = section.getByRole('listitem').filter({ hasText: title });
  const pipeline = items.filter({ hasText: 'Works near a transport pipeline' });
  await expect(pipeline).toContainText('the answers of all operators');
  await expect(pipeline).toContainText('the confirmation of the start by phone');
  await expect(pipeline).toContainText('the signed findings document');
  await expect(pipeline).toContainText('Royal decree of 21 September 1988, arts. 4 and 5');
  await expect(items.filter({ hasText: 'no plans recorded as received' })).toHaveCount(1);
  await expectNoAxeViolations(admin);

  // The office types the days; the pipeline line clears and the plans line stays.
  await pipeline.getByRole('link', { name: 'Open the ground works' }).click();
  await expect(admin).toHaveURL(new RegExp(`/work-orders/${orderId}/ground-works$`));
  await admin.getByLabel('Pipeline operators notified on').fill('2026-01-05');
  await admin.getByLabel('Answers received from all operators on').fill('2026-01-12');
  await admin.getByLabel('Start confirmed by phone on').fill('2026-01-13');
  await admin.getByLabel('Findings document signed on').fill('2026-01-13');
  await expectNoAxeViolations(admin);
  await admin.getByRole('button', { name: 'Save' }).click();
  await expect(admin.getByRole('status')).toContainText('Saved.');
  await admin.goto('/plan');
  await section.getByText('Ready to start').click();
  await expect(items).toHaveCount(1);
  await expect(items).toContainText('no plans recorded as received');

  // The assigned worker reads what applies on site, and none of the office's fields.
  const robinContext = await browser.newContext();
  const robin = await robinContext.newPage();
  await signInAs(robin, /Robin Worker/);
  await robin.goto(`/work-orders/${orderId}/ground-works`);
  await expect(robin.getByRole('region', { name: 'Near a transport pipeline' })).toContainText(
    'must be available on site at all times',
  );
  await expect(robin.getByRole('region', { name: 'Near a gas pipe (Flanders)' })).toContainText(
    'dug with hand tools only',
  );
  await expect(robin.getByLabel('Start confirmed by phone on')).toHaveCount(0);
  await expectNoAxeViolations(robin);
  await robinContext.close();

  // The administrator switches the plans note off, and on again for the other tests.
  const setPlansNote = async (on: boolean): Promise<void> => {
    await admin.goto('/settings/choices');
    const card = admin.getByRole('region', { name: 'Ground works without utility plans' });
    await card.getByRole('radio', { name: on ? /^Yes/ : /^No/ }).check();
    const saved = admin.waitForResponse(
      (response) =>
        response.url().endsWith('/company-choices') && response.request().method() === 'PUT',
    );
    await admin.getByRole('button', { name: 'Save the choices' }).click();
    expect((await saved).status()).toBe(200);
  };
  await setPlansNote(false);
  try {
    await admin.goto('/plan');
    await section.getByText('Ready to start').click();
    await expect(section.getByRole('status')).toContainText(/gaps and \d+ open questions/);
    await expect(items).toHaveCount(0);
  } finally {
    await setPlansNote(true);
  }
  expect(adminProblems).toEqual([]);
  await adminContext.close();
});
