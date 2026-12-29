import { expect, test, type Page } from './fixtures';
import { expectNoAxeViolations, signInAs } from './support';

// BC45, ADR 0049: a vehicle's papers. The office types the inspection certificate's end date on
// Vehicles; the Overview reminds it, and the Plan notes the van on the days it is planned after
// the certificate ended while the plan still publishes. Advice only; workers see nothing.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

test.describe.configure({ mode: 'serial' });

const DAY = 86_400_000;
const todayInBrussels = (): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
const shift = (date: string, days: number): string =>
  new Date(Date.parse(`${date}T12:00:00Z`) + days * DAY).toISOString().slice(0, 10);
const mondayOf = (date: string): string =>
  shift(date, -((new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7));

async function send(
  page: Page,
  method: string,
  url: string,
  body?: unknown,
): Promise<{ status: number; body: unknown }> {
  return page.evaluate(
    async ({ method, url, body }) => {
      const response = await fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const text = await response.text();
      return { status: response.status, body: (text === '' ? null : JSON.parse(text)) as unknown };
    },
    { method, url, body },
  );
}

/** The id and version of a record the API just returned. */
const record = (body: unknown): { id: string; version: number } =>
  body as { id: string; version: number };

test('the office types a certificate, the Overview reminds it and the Plan notes the van planned after it', async ({
  page,
}) => {
  const today = todayInBrussels();
  const ends = shift(today, 1);
  const planned = shift(today, 2);
  // Both browser projects share one database: each run brings its own van.
  const label = `Papers van ${String(Date.now()).slice(-6)} (demo)`;
  await signInAs(page, /Alex Admin/);
  const van = await send(page, 'POST', '/api/v1/vehicles', {
    label,
    unit: 'km',
  });
  expect(van.status).toBe(201);
  const assigned = await send(page, 'POST', `/api/v1/vehicles/${record(van.body).id}/assignments`, {
    workerId: ROBIN,
    startsOn: today,
    endsOn: null,
  });
  expect(assigned.status).toBe(201);

  await page.goto('/vehicles');
  const row = page.getByRole('listitem').filter({ hasText: label }).first();
  await row.getByText('Papers: no inspection certificate recorded').click();
  await row.getByLabel('Valid until').fill(ends);
  await row.getByLabel('Reference (optional)').fill('SYNTH-CERT-E2E');
  await row.getByRole('button', { name: `Record a paper for ${label}` }).click();
  await expect(row.getByRole('status')).toContainText('Paper saved.');
  await expect(row).toContainText('Inspection certificate SYNTH-CERT-E2E, until');
  // The paper itself, stored encrypted and only downloaded.
  await row.getByText(/^\s*Add the paper itself/).click();
  await row.getByLabel(/^File for Inspection certificate/).setInputFiles({
    name: 'certificate.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.7 synthetic certificate'),
  });
  const certificate = row.getByRole('link', { name: /^Download PDF.* of Inspection certificate/ });
  await expect(certificate).toBeVisible();
  const download = page.waitForEvent('download');
  await certificate.click();
  expect((await download).suggestedFilename()).toMatch(/^Papers-van-.*\.pdf$/);
  await expectNoAxeViolations(page);

  // The Overview on Today reminds the office.
  await page.goto('/');
  await expect(page.getByText(/Vehicle papers ending within \d+ days/)).toBeVisible();
  await expect(page.getByText(`Inspection certificate of ${label} ends on`)).toBeVisible();

  // A shift for the van's driver after the certificate ended, as the Plan page would add it.
  const shiftId = crypto.randomUUID();
  const added = await send(page, 'POST', '/api/v1/plan/shifts', {
    id: shiftId,
    workerId: ROBIN,
    worksiteId: HARBOUR,
    date: planned,
    startsAt: '07:00',
    endsAt: '15:30',
  });
  expect(added.status).toBe(201);
  await page.goto('/plan');
  if (mondayOf(planned) !== mondayOf(today))
    await page.getByRole('button', { name: 'Next week' }).click();
  const notes = page.getByRole('region', {
    name: 'Vehicles planned after their inspection certificate ended',
  });
  await expect(notes).toContainText(`${label}: inspection certificate ended on`);
  await expect(notes).toContainText('Robin Worker (demo)');
  await expect(page.getByRole('button', { name: 'Publish' })).toBeEnabled();
  await expectNoAxeViolations(page);

  // Renewing the certificate on Vehicles clears the note.
  await notes.getByRole('link', { name: 'Open Vehicles' }).click();
  const again = page.getByRole('listitem').filter({ hasText: label }).first();
  await again.getByText(/^Papers: inspection certificate until/).click();
  await again
    .getByRole('button', { name: `Change the Inspection certificate of ${label}` })
    .click();
  await again.getByLabel('Valid until').fill(shift(today, 400));
  await again.getByRole('button', { name: `Save the paper of ${label}` }).click();
  await expect(again.getByRole('status')).toContainText('Paper saved.');
  await page.goto('/plan');
  if (mondayOf(planned) !== mondayOf(today))
    await page.getByRole('button', { name: 'Next week' }).click();
  await expect(page.getByRole('heading', { name: /^Week of/ })).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'Vehicles planned after their inspection certificate ended' }),
  ).toHaveCount(0);

  // Clean up: the shift goes and the van is no longer Robin's from tomorrow.
  await send(page, 'DELETE', `/api/v1/plan/shifts/${shiftId}`);
  await send(page, 'POST', `/api/v1/vehicle-assignments/${record(assigned.body).id}/end`, {
    endsOn: today,
    version: record(assigned.body).version,
  });
});

test('a worker reads no vehicle papers', async ({ page }) => {
  await signInAs(page, /Robin Worker/);
  const answer = await send(page, 'GET', '/api/v1/vehicle-papers');
  expect(answer.status).toBe(403);
});

// ADR 0049 amendment of 7 December 2026: the Walloon on-board line as help text on an
// exceptional-transport authorisation; nothing is checked or blocked.
test('an exceptional-transport authorisation carries the on-board help text', async ({ page }) => {
  const label = `On-board van ${String(Date.now()).slice(-6)} (demo)`;
  await signInAs(page, /Alex Admin/);
  const van = await send(page, 'POST', '/api/v1/vehicles', { label, unit: 'km' });
  expect(van.status).toBe(201);
  await page.goto('/vehicles');
  const row = page.getByRole('listitem').filter({ hasText: label }).first();
  await row.getByText('Papers: no inspection certificate recorded').click();
  await expect(row.getByText(/must be on board the exceptional vehicle/)).toHaveCount(0);
  await row.getByLabel('Paper', { exact: true }).selectOption('exceptional-transport');
  await expect(row.getByText(/must be on board the exceptional vehicle/)).toContainText(
    'decree of 4 April 2019 applies (art. 8, § 2)',
  );
  await row.getByText('When exceptional transport may not drive').click();
  await expect(row.getByText(/from Saturday 22:00 in Wallonia/)).toBeVisible();
  await expectNoAxeViolations(page);
  await send(page, 'PATCH', `/api/v1/vehicles/${record(van.body).id}`, {
    state: 'archived',
    version: record(van.body).version,
  });
});

test('the Overview names a derogation for a low-emission zone that ends soon', async ({ page }) => {
  const today = todayInBrussels();
  const label = `Permit van ${String(Date.now()).slice(-6)} (demo)`;
  await signInAs(page, /Alex Admin/);
  const van = await send(page, 'POST', '/api/v1/vehicles', { label, unit: 'km' });
  const zone = await send(page, 'POST', '/api/v1/low-emission-zones', {
    name: `Zone ${label}`,
  });
  expect([van.status, zone.status]).toEqual([201, 201]);
  const { id } = record(zone.body);
  const derogation = await send(page, 'POST', '/api/v1/low-emission-derogations', {
    id: crypto.randomUUID(),
    vehicleId: record(van.body).id,
    zoneId: id,
    firstDay: shift(today, -200),
    // Today, so that it is among the first five named.
    lastDay: today,
    reference: null,
  });
  expect(derogation.status, JSON.stringify(derogation.body)).toBe(201);
  await page.goto('/');
  await expect(page.getByText(`low-emission zone Zone ${label} of ${label} ends on`)).toBeVisible();
  // Both browser projects share one database: leave nothing behind for other tests.
  const { derogation: stored } = derogation.body as { derogation?: { id: string } };
  const undo = await send(
    page,
    'PATCH',
    `/api/v1/low-emission-derogations/${stored?.id ?? record(derogation.body).id}`,
    { withdrawn: true, reason: 'Test (demo)' },
  );
  expect(undo.status, JSON.stringify(undo.body)).toBe(200);
});
