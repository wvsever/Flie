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

// BC27 ground works and utility plans, first slice (ADR 0057): records only, no rule.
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
