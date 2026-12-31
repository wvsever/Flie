import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { monthsLater } from '../../src/domain/maintenance-dates';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { fifteenthAfter, monthStart, type WorkLine } from '../../src/domain/uninvoiced-work';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC96, ADR 0227: finished work that no issued invoice bills. Synthetic people and amounts.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEPOT_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HOUR = 3_600_000;
const today = localDateIn(new Date(), 'Europe/Brussels');
// A Monday that lies wholly in the month before this one.
const before = monthsLater(monthStart(today), -1);
const WEEK = addDays(before, (8 - new Date(`${before}T00:00:00Z`).getUTCDay()) % 7);
const at = `${WEEK}T09:00:00.000Z`;

let admin = '';
let tax = '';
let order = '';
let booking = '';

const send = (path: string, method = 'GET', body?: unknown, cookie: string | null = admin) =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
interface Listed {
  projects: { id: string; label: string; archived: boolean; lines: WorkLine[] }[];
  ordersWithoutProject: number;
  orders: { id: string; supplierName: string; lastDeliveredOn: string }[];
  subcontractors: { employerName: string; days: number }[];
}
const list = async (): Promise<Listed> => {
  const response = await send('/uninvoiced-work');
  expect(response.status, await response.clone().text()).toBe(200);
  return json<Listed>(response);
};
const line = async (kind: string): Promise<WorkLine | undefined> =>
  (await list()).projects.find(({ id }) => id === PROJECT)?.lines.find((one) => one.kind === kind);
const counted = async (): Promise<number> =>
  (await json<{ projectsToInvoice: number }>(await send('/office-reminders'))).projectsToInvoice;

const timeEvent = (site: string, sequence: number) =>
  env.DB.prepare(
    "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, 'start', ?, ?, ?, ?)",
  ).bind(crypto.randomUUID(), ROBIN, sequence, at, at, site, DEMO.employee);

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  tax = crypto.randomUUID();
  order = crypto.randomUUID();
  booking = crypto.randomUUID();
  await env.DB.batch([
    timeEvent(SITE, 1),
    env.DB.prepare(
      `INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at)
       VALUES (?, ?, 'approved', '1.0.0', ?, ?, ?, 1, ?)`,
    ).bind(ROBIN, WEEK, DEMO.admin, at, JSON.stringify({ totalMs: 32 * HOUR }), at),
    env.DB.prepare(
      `INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at)
       VALUES (?, ?, ?, 1, '1.0.0', '{}', ?, ?)`,
    ).bind(crypto.randomUUID(), ROBIN, WEEK, DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, version, created_by, created_at, updated_at) VALUES (?, ?, 'Tile the kitchen (demo)', ?, ?, 'accepted', 5, ?, ?, ?)",
    ).bind(order, SITE, WEEK, ROBIN, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, booked_by, booked_at) VALUES (?, ?, 'Wall tiles (demo)', 12500, 'square-metre', ?, ?)",
    ).bind(booking, order, DEMO.employee, at),
  ]);
  expect(
    (await send('/tax-codes', 'POST', { id: tax, label: '21% (demo)', rateBasisPoints: 2100 }))
      .status,
  ).toBe(201);
  expect(
    (
      await send('/invoice-settings', 'PUT', {
        version: null,
        sellerName: 'Flie Demo Builders',
        sellerAddress: '1 Example Street\n9999 Exampletown',
        sellerVatNumber: 'BE0000000000 (demo)',
      })
    ).status,
  ).toBe(200);
});

/** A draft invoice for Robin's week, with this many minutes. */
async function draft(minutes: number): Promise<string> {
  const id = crypto.randomUUID();
  const made = await send('/invoices', 'POST', {
    id,
    projectId: PROJECT,
    billToName: 'Example Client NV (demo)',
    billToAddress: '2 Client Road\n9999 Exampletown',
    paymentTermDays: 30,
  });
  expect(made.status, await made.clone().text()).toBe(201);
  const added = await send(`/invoices/${id}/lines`, 'POST', {
    id: crypto.randomUUID(),
    version: 1,
    taxCodeId: tax,
    kind: 'labour',
    workerId: ROBIN,
    week: WEEK,
    minutes,
    unitPriceCents: 5000,
    description: 'Labour (demo)',
  });
  expect(added.status, await added.clone().text()).toBe(201);
  return id;
}
const issue = async (id: string): Promise<void> => {
  const { invoice } = await json<{ invoice: { version: number } }>(await send(`/invoices/${id}`));
  const done = await send(`/invoices/${id}/issue`, 'POST', { version: invoice.version });
  expect(done.status, await done.clone().text()).toBe(200);
};

describe('finished work that is not invoiced yet (BC96)', () => {
  it('lists hours, orders and material per project, and lets go what an issued invoice bills', async () => {
    expect(await line('hours')).toMatchObject({
      count: 1,
      minutes: 1920,
      onDraft: 0,
      shared: 0,
      oldest: WEEK,
      invoiceBy: fifteenthAfter(WEEK),
      dismissed: null,
    });
    expect(await line('work-orders')).toMatchObject({ count: 1, oldest: WEEK });
    expect(await line('material')).toMatchObject({ count: 1, oldest: WEEK });
    // Whoever invoices elsewhere is not reminded here.
    expect(await counted()).toBe(0);

    const first = await draft(1200);
    // A draft is not an invoice yet.
    expect(await line('hours')).toMatchObject({ minutes: 1920, onDraft: 1 });
    await issue(first);
    expect(await line('hours')).toMatchObject({ minutes: 720, onDraft: 0 });
    expect(await counted()).toBe(1);
    await issue(await draft(720));
    expect(await line('hours')).toBeUndefined();

    // A credit note brings the hours back.
    const { lines } = await json<{ lines: { id: string }[] }>(await send(`/invoices/${first}`));
    const note = crypto.randomUUID();
    const made = await send('/invoices', 'POST', {
      id: note,
      kind: 'credit-note',
      creditsInvoiceId: first,
      creditReason: 'Wrong rate (demo)',
    });
    expect(made.status, await made.clone().text()).toBe(201);
    const line1 = await send(`/invoices/${note}/lines`, 'POST', {
      id: crypto.randomUUID(),
      version: 1,
      kind: 'credit',
      creditsLineId: lines[0]?.id,
    });
    expect(line1.status, await line1.clone().text()).toBe(201);
    await issue(note);
    expect(await line('hours')).toMatchObject({ minutes: 1200 });
  });

  it('marks a week that also has time on another project', async () => {
    await env.DB.batch([timeEvent(DEPOT_SITE, 2)]);
    const { projects } = await list();
    expect(projects).toHaveLength(2);
    for (const { lines } of projects)
      expect(lines.find(({ kind }) => kind === 'hours')).toMatchObject({
        minutes: 1920,
        shared: 1,
      });
    // Totals only: nobody is named.
    expect(JSON.stringify(projects)).not.toContain(ROBIN);
  });

  it('keeps work that will not be invoiced visible with its reason, until it is put back', async () => {
    const path = `/uninvoiced-work/${PROJECT}`;
    const dismissal = { kind: 'work-orders', through: null, reason: 'Our own mistake (demo)' };
    expect((await send(path, 'PUT', dismissal)).status).toBe(200);
    expect(await line('work-orders')).toMatchObject({
      dismissed: { through: null, reason: 'Our own mistake (demo)' },
    });
    expect((await send(`${path}?kind=work-orders`, 'DELETE')).status).toBe(200);
    expect(await line('work-orders')).toMatchObject({ dismissed: null });
    expect((await send(`${path}?kind=work-orders`, 'DELETE')).status).toBe(404);
    const audited = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'project.work-%' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audited.results.map(({ action }) => action)).toEqual([
      'project.work-not-invoiced',
      'project.work-to-invoice',
    ]);
    expect(JSON.stringify(audited.results)).not.toContain('mistake');

    for (const [body, field] of [
      [{ ...dismissal, kind: 'other' }, 'kind'],
      [{ ...dismissal, through: addDays(today, 1) }, 'through'],
      [{ ...dismissal, reason: ' ' }, 'reason'],
    ] as const) {
      const refused = await send(path, 'PUT', body);
      expect(refused.status).toBe(422);
      expect(await refused.text()).toContain(field);
    }
    expect((await send(`/uninvoiced-work/${crypto.randomUUID()}`, 'PUT', dismissal)).status).toBe(
      404,
    );
  });

  it('lists what is left of a contract value, without a day', async () => {
    await env.DB.prepare('UPDATE projects SET contract_value_excl_vat_cents = 500000 WHERE id = ?')
      .bind(PROJECT)
      .run();
    expect(await line('contract')).toMatchObject({ cents: 500_000, oldest: null, invoiceBy: null });
  });

  it('names an order that arrived without an invoice from the supplier', async () => {
    const id = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256, state, ordered_by, created_at)
         VALUES (?, ?, 'Timber Example (synthetic)', ?, ?, 'ordered', ?, ?)`,
      ).bind(id, SITE, WEEK, 'a'.repeat(64), DEMO.admin, at),
      env.DB.prepare(
        `INSERT INTO purchase_deliveries (id, order_id, delivered_on, request_sha256, state, recorded_by, recorded_at)
         VALUES (?, ?, ?, ?, 'recorded', ?, ?)`,
      ).bind(crypto.randomUUID(), id, WEEK, 'b'.repeat(64), DEMO.admin, at),
    ]);
    expect((await list()).orders).toEqual([expect.objectContaining({ id, lastDeliveredOn: WEEK })]);
  });

  it('names a subcontractor on site after its last invoice, never who was there', async () => {
    const [employer, worker] = [crypto.randomUUID(), crypto.randomUUID()];
    const start = (day: string, hour: string, sequence: number, id = crypto.randomUUID()) =>
      env.DB.prepare(
        `INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by)
         VALUES (?1, ?2, ?3, 'start', ?4, ?4, ?5, ?6)`,
      ).bind(id, worker, sequence, `${day}T${hour}:00:00.000Z`, SITE, DEMO.admin);
    const voided = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO employers (id, display_name, created_at, updated_at) VALUES (?1, 'Roofer (synthetic)', ?2, ?2)",
      ).bind(employer, at),
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, created_at, updated_at) VALUES (?1, 'Kim (synthetic)', ?2, ?2)",
      ).bind(worker, at),
      env.DB.prepare(
        `INSERT INTO engagements (id, worker_id, employer_id, starts_on, created_at, updated_at)
         VALUES (?1, ?2, ?3, '2020-01-01', ?4, ?4)`,
      ).bind(crypto.randomUUID(), worker, employer, at),
      start(WEEK, '08', 1),
      // After a break elsewhere: still one day.
      start(WEEK, '12', 2),
      start(addDays(WEEK, 2), '08', 3),
      start(addDays(WEEK, 3), '08', 4, voided),
      // The running month is not over.
      start(monthStart(today), '08', 5),
      env.DB.prepare(
        `INSERT INTO time_adjustments (id, worker_id, kind, occurred_at, target_event_id, reason, actor_user_id, created_at)
         VALUES (?1, ?2, 'void', ?3, ?4, 'Not there (synthetic)', ?5, ?3)`,
      ).bind(crypto.randomUUID(), worker, at, voided, DEMO.admin),
    ]);
    const found = async () => (await list()).subcontractors;
    const expected = {
      employerId: employer,
      employerName: 'Roofer (synthetic)',
      hasNumber: false,
      worksiteLabels: [expect.any(String)],
      days: 2,
      firstOn: WEEK,
      lastOn: addDays(WEEK, 2),
    };
    expect(await found()).toEqual([expect.objectContaining(expected)]);
    expect(JSON.stringify(await list())).not.toMatch(new RegExp(`Kim|${worker}`));

    const invoice = (issuedOn: string, project: string | null) =>
      env.DB.prepare(
        `INSERT INTO supplier_invoices (id, kind, company_number, supplier_name, number, issued_on, net_cents, vat_cents, project_id, recorded_by, recorded_at)
         VALUES (?, 'invoice', '0123456749', 'Roofer (synthetic)', ?, ?, 1000, 0, ?, ?, ?)`,
      ).bind(crypto.randomUUID(), crypto.randomUUID(), issuedOn, project, DEMO.admin, at);
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO employer_official_ids (employer_id, kind, number, updated_by, updated_at) VALUES (?, 'enterprise', '0123456749', ?, ?)",
      ).bind(employer, DEMO.admin, at),
      invoice(WEEK, PROJECT),
    ]);
    expect(await found()).toMatchObject([
      { hasNumber: true, days: 1, firstOn: addDays(WEEK, 2), lastOn: addDays(WEEK, 2) },
    ]);
    // Without a project chosen, an invoice can be for this one.
    await invoice(addDays(WEEK, 2), null).run();
    expect(await found()).toEqual([]);
    // An agency has its own page.
    await env.DB.batch([
      env.DB.prepare('DELETE FROM supplier_invoices'),
      env.DB.prepare('UPDATE employers SET temporary_agency = 1 WHERE id = ?').bind(employer),
    ]);
    expect(await found()).toEqual([]);
  });

  it('is for administrators only', async () => {
    const [supervisor, worker] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    const path = `/uninvoiced-work/${PROJECT}`;
    for (const [cookie, status] of [
      [null, 401],
      [supervisor, 403],
      [worker, 403],
    ] as const) {
      expect((await send('/uninvoiced-work', 'GET', undefined, cookie)).status).toBe(status);
      expect((await send(path, 'PUT', { kind: 'hours', reason: 'x' }, cookie)).status).toBe(status);
      expect((await send(`${path}?kind=hours`, 'DELETE', undefined, cookie)).status).toBe(status);
    }
  });
});
