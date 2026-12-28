import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { D1InvoiceStore } from '../../src/worker/adapters/d1-invoice-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// B3, ADR 0068: invoices and credit notes to customers, for administrators only. Each approved
// minute, material booking and accepted order is billed once; issuing gives a number once.
const HARBOUR_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const DEPOT_PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02';
const HARBOUR_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEPOT_SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const WEEK = '2026-06-08';
const HOUR = 3_600_000;
const UNKNOWN = '00000000-0000-4000-8000-000000000000';

interface Invoice {
  id: string;
  kind: string;
  state: string;
  number: string | null;
  version: number;
  netCents: number | null;
  taxCents: number | null;
  grossCents: number | null;
  issuedOn: string | null;
  dueOn: string | null;
  sellerName: string | null;
  archiveUntil: string | null;
}
interface Line {
  id: string;
  kind: string;
  quantityThousandths: number;
  unit: string;
  unitPriceCents: number;
  netCents: number;
  sourceKind: string | null;
  sourceId: string | null;
  sourceKey: string | null;
  sourceQuantity: number | null;
  sourceRevision: number | null;
  releasedByLineId: string | null;
}
interface Detail {
  invoice: Invoice;
  lines: Line[];
  project: { contractValueCents: number | null; previousProgressCents: number };
  earlierDocuments: { id: string; kind: string; number: string; issuedOn: string }[];
}

let admin = '';
let supervisor = '';
let worker = '';
let tax21 = '';
let booking = '';
let otherBooking = '';
let order = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  tax21 = crypto.randomUUID();
  booking = crypto.randomUUID();
  otherBooking = crypto.randomUUID();
  order = crypto.randomUUID();
  const depotOrder = crypto.randomUUID();
  const at = `${WEEK}T09:00:00.000Z`;
  await env.DB.batch([
    env.DB.prepare(
      'UPDATE projects SET contract_value_excl_vat_cents = 12000000 WHERE id = ?',
    ).bind(HARBOUR_PROJECT),
    // Robin's week: 38 approved hours, with time at Harbour Lane.
    env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, ?, ?)",
    ).bind(crypto.randomUUID(), ROBIN, at, at, HARBOUR_SITE, DEMO.employee),
    env.DB.prepare(
      `INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at)
       VALUES (?, ?, 'approved', '1.0.0', ?, ?, ?, 1, ?)`,
    ).bind(
      ROBIN,
      WEEK,
      DEMO.admin,
      at,
      JSON.stringify({ dailyMs: [38 * HOUR], totalMs: 38 * HOUR }),
      at,
    ),
    env.DB.prepare(
      `INSERT INTO timesheet_approvals (id, worker_id, week_start, sequence, revision, snapshot, approved_by, approved_at)
       VALUES (?, ?, ?, 1, '1.0.0', '{}', ?, ?)`,
    ).bind(crypto.randomUUID(), ROBIN, WEEK, DEMO.admin, at),
    // An accepted, signed order at Harbour Lane with 12.5 m² of tiles booked on it.
    env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, version, created_by, created_at, updated_at) VALUES (?, ?, 'Tile the kitchen (demo)', ?, ?, 'accepted', 5, ?, ?, ?)",
    ).bind(order, HARBOUR_SITE, WEEK, ROBIN, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO work_order_signatures (id, work_order_id, order_version, signer_name, strokes, snapshot, digest, captured_by, signed_at) VALUES (?, ?, 4, 'Casey Customer (demo)', '[]', '{}', ?, ?, ?)",
    ).bind(crypto.randomUUID(), order, 'a'.repeat(64), DEMO.employee, at),
    env.DB.prepare(
      "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, booked_by, booked_at) VALUES (?, ?, 'Wall tiles (demo)', 12500, 'square-metre', ?, ?)",
    ).bind(booking, order, DEMO.employee, at),
    // An order at the old depot, another project.
    env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Depot gutter (demo)', ?, ?, 'accepted', ?, ?, ?)",
    ).bind(depotOrder, DEPOT_SITE, WEEK, KIM, DEMO.admin, at, at),
    env.DB.prepare(
      "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, booked_by, booked_at) VALUES (?, ?, 'Gutter (demo)', 6000, 'metre', ?, ?)",
    ).bind(otherBooking, depotOrder, DEMO.admin, at),
  ]);
  expect(
    (
      await call('/api/v1/tax-codes', {
        method: 'POST',
        cookie: admin,
        body: { id: tax21, label: '21% (demo)', rateBasisPoints: 2100 },
      })
    ).status,
  ).toBe(201);
  expect(
    (
      await call('/api/v1/invoice-settings', {
        method: 'PUT',
        cookie: admin,
        body: {
          version: null,
          sellerName: 'Flie Demo Builders',
          sellerAddress: '1 Example Street\n9999 Exampletown',
          sellerVatNumber: 'BE0000000000 (demo)',
        },
      })
    ).status,
  ).toBe(200);
});

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response.clone())).reason;

async function draft(body: Record<string, unknown> = {}, cookie = admin): Promise<Invoice> {
  const response = await call('/api/v1/invoices', {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      projectId: HARBOUR_PROJECT,
      billToName: 'Example Client NV (demo)',
      billToAddress: '2 Client Road\n9999 Exampletown',
      paymentTermDays: 30,
      ...body,
    },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ invoice: Invoice }>(response)).invoice;
}

/** Adds a line at the invoice's current version; returns the response. */
async function add(
  invoiceId: string,
  body: Record<string, unknown>,
  id: string = crypto.randomUUID(),
): Promise<Response> {
  const current = await json<Detail>(
    await call(`/api/v1/invoices/${invoiceId}`, { cookie: admin }),
  );
  return call(`/api/v1/invoices/${invoiceId}/lines`, {
    method: 'POST',
    cookie: admin,
    body: { id, version: current.invoice.version, taxCodeId: tax21, ...body },
  });
}

async function added(response: Response): Promise<Line> {
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ line: Line }>(response)).line;
}

async function issue(invoiceId: string, version?: number): Promise<Response> {
  const at =
    version ??
    (await json<Detail>(await call(`/api/v1/invoices/${invoiceId}`, { cookie: admin }))).invoice
      .version;
  return call(`/api/v1/invoices/${invoiceId}/issue`, {
    method: 'POST',
    cookie: admin,
    body: { version: at },
  });
}

async function issued(response: Response): Promise<Detail> {
  expect(response.status, await response.clone().text()).toBe(200);
  return json<Detail>(response);
}

const labour = (minutes: number): Record<string, unknown> => ({
  kind: 'labour',
  workerId: ROBIN,
  week: WEEK,
  minutes,
  unitPriceCents: 4500,
  description: 'Labour, week of 8 June (demo)',
});

describe('invoices', () => {
  it('two progress claims and a correcting credit: each source billed once, numbers given once', async () => {
    // Progress claim 1: 30% of €120,000, ten hours of Robin's week and the tiles.
    const first = await draft();
    const p1 = await added(
      await add(first.id, {
        kind: 'progress',
        basisPoints: 3000,
        description: 'Progress claim 1: 30%',
      }),
    );
    expect(p1).toMatchObject({ netCents: 3_600_000, sourceKind: 'progress', unit: 'lump-sum' });
    const hours = await added(await add(first.id, labour(600)));
    expect(hours).toMatchObject({
      quantityThousandths: 10_000,
      unit: 'hour',
      netCents: 45_000,
      sourceQuantity: 600,
      sourceRevision: 1,
    });
    const tiles = await added(
      await add(first.id, { kind: 'material', bookingId: booking, unitPriceCents: 3999 }),
    );
    // 12.5 m² × €39.99 = €499.875, rounded once to €499.88.
    expect(tiles).toMatchObject({
      quantityThousandths: 12_500,
      unit: 'square-metre',
      netCents: 49_988,
    });

    const one = await issued(await issue(first.id));
    expect(one.invoice.number).toMatch(/^\d{4}-0001$/);
    expect(one.invoice).toMatchObject({
      state: 'issued',
      netCents: 3_694_988,
      // 21% of 3,694,988 = 775,947.48 → 775,947, rounded once on the group.
      taxCents: 775_947,
      grossCents: 4_470_935,
      sellerName: 'Flie Demo Builders',
    });
    expect(one.invoice.dueOn).not.toBeNull();
    // A retry of the same issue answers with the same invoice and uses no second number.
    const again = await issued(await issue(first.id, one.invoice.version - 1));
    expect(again.invoice.number).toBe(one.invoice.number);

    // Progress claim 2: 25%, the rest of the week, and the signed order as a fixed price.
    const second = await draft();
    // The tiles are on the first invoice already.
    const twice = await add(second.id, {
      kind: 'material',
      bookingId: booking,
      unitPriceCents: 3999,
    });
    expect(twice.status).toBe(409);
    expect(await reason(twice)).toBe('already-billed');
    // 600 of 2,280 approved minutes are billed: 1,681 more would pass the approved total.
    const over = await add(second.id, labour(1681));
    expect(over.status).toBe(409);
    expect(await reason(over)).toBe('over-cap');
    const rest = await added(await add(second.id, labour(1680)));
    await added(
      await add(second.id, {
        kind: 'progress',
        amountCents: 3_000_000,
        description: 'Progress claim 2: 25%',
      }),
    );
    // 30% + 25% + 50% would pass the contract value.
    const tooMuch = await add(second.id, {
      kind: 'progress',
      basisPoints: 5000,
      description: 'Too much',
    });
    expect(await reason(tooMuch)).toBe('over-cap');
    const fixed = await added(
      await add(second.id, {
        kind: 'fixed',
        workOrderId: order,
        description: 'Kitchen tiling, as signed',
        quantityThousandths: 1000,
        unit: 'lump-sum',
        unitPriceCents: 85_000,
      }),
    );
    expect(fixed).toMatchObject({ sourceKind: 'work-order', sourceRevision: 4 });

    // Two tabs issue the same draft at once: one number, no gap.
    const version = (
      await json<Detail>(await call(`/api/v1/invoices/${second.id}`, { cookie: admin }))
    ).invoice.version;
    const [a, b] = await Promise.all([issue(second.id, version), issue(second.id, version)]);
    const [ia, ib] = [await issued(a), await issued(b)];
    expect(ia.invoice.number).toMatch(/^\d{4}-0002$/);
    expect(ib.invoice.number).toBe(ia.invoice.number);
    // The first claim is "previously claimed" on the second.
    expect(ia.project.previousProgressCents).toBe(3_600_000);

    // A correcting credit: the second invoice's hours were wrong.
    const credit = await draft({
      kind: 'credit-note',
      creditsInvoiceId: second.id,
      projectId: undefined,
    });
    expect(credit).toMatchObject({ kind: 'credit-note', state: 'draft' });
    const creditLine = await added(
      await add(credit.id, { kind: 'credit', creditsLineId: rest.id }),
    );
    expect(creditLine).toMatchObject({
      kind: 'credit',
      quantityThousandths: -28_000,
      netCents: -126_000,
    });
    const creditedTwice = await add(credit.id, { kind: 'credit', creditsLineId: rest.id });
    expect(await reason(creditedTwice)).toBe('already-credited');
    // Until the credit note is issued, the hours stay billed.
    const third = await draft();
    expect(await reason(await add(third.id, labour(1680)))).toBe('over-cap');
    const cn = await issued(await issue(credit.id));
    expect(cn.invoice.number).toMatch(/^C\d{4}-0001$/);
    expect(cn.invoice).toMatchObject({
      netCents: -126_000,
      taxCents: -26_460,
      grossCents: -152_460,
    });
    // Released: the corrected hours may be billed again, once.
    const rebilled = await added(await add(third.id, { ...labour(1500), unitPriceCents: 5200 }));
    expect(rebilled.netCents).toBe(130_000);
    expect(await reason(await add(third.id, labour(181)))).toBe('over-cap');
    const credited = await json<Detail>(
      await call(`/api/v1/invoices/${second.id}`, { cookie: admin }),
    );
    expect(credited.lines.find((line) => line.id === rest.id)?.releasedByLineId).toBe(
      creditLine.id,
    );

    // A discarded draft never had a number: the next invoice is 0003, with no gap.
    await call(`/api/v1/invoices/${third.id}/discard`, {
      method: 'POST',
      cookie: admin,
      body: {
        version: (await json<Detail>(await call(`/api/v1/invoices/${third.id}`, { cookie: admin })))
          .invoice.version,
      },
    });
    const fourth = await draft();
    await added(await add(fourth.id, labour(1680)));
    expect((await issued(await issue(fourth.id))).invoice.number).toMatch(/^\d{4}-0003$/);
    const series = await env.DB.prepare(
      'SELECT series, last_number FROM invoice_number_series ORDER BY series',
    ).all<{ series: string; last_number: number }>();
    expect(series.results.map((row) => [row.series, row.last_number])).toEqual([
      ['credit-note', 1],
      ['invoice', 3],
    ]);

    // The registers of the year hold every issued document once, in the order of its number.
    const year = cn.invoice.number?.slice(1, 5) ?? '';
    const register = async (query: string, cookie = admin): Promise<Response> =>
      call(`/api/v1/invoices/register?${query}`, { cookie });
    const credits = await register(`kind=credit-note&year=${year}`);
    expect(credits.status, await credits.clone().text()).toBe(200);
    expect(await json(credits)).toEqual({
      next: null,
      entries: [
        {
          id: credit.id,
          sequence: 1,
          number: cn.invoice.number,
          issuedOn: cn.invoice.issuedOn,
          customer: 'Example Client NV (demo)',
          customerVatNumber: null,
          projectLabel: 'Harbour Lane renovation (demo)',
          creditsNumber: ia.invoice.number,
          creditsIssuedOn: ia.invoice.issuedOn,
          netCents: -126_000,
          taxCents: -26_460,
          grossCents: -152_460,
        },
      ],
    });
    const later = await json<{ entries: { sequence: number }[] }>(
      await register(`kind=invoice&year=${year}&after=1`),
    );
    expect(later.entries.map((entry) => entry.sequence)).toEqual([2, 3]);
    expect(await new D1InvoiceStore(env.DB).register('invoice', Number(year), 0, 2)).toHaveLength(
      2,
    );
    expect(await json(await register('kind=invoice&year=2001'))).toEqual({
      entries: [],
      next: null,
    });
    for (const wrong of ['kind=draft&year=2026', 'kind=invoice', 'kind=invoice&year=2026&after=x'])
      expect((await register(wrong)).status, wrong).toBe(422);
    for (const cookie of [supervisor, worker])
      expect((await register(`kind=invoice&year=${year}`, cookie)).status).toBe(404);

    // The audit trail names actions, kinds, numbers and versions: no customer and no amounts.
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type IN ('invoice', 'invoice-line')",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.length).toBeGreaterThan(10);
    const text = JSON.stringify(audit.results);
    expect(text).not.toContain('Example Client');
    expect(text).not.toContain('3600000');
    expect(audit.results.filter((row) => row.action === 'invoice.issued')).toHaveLength(4);
  });

  it('refers a later progress claim to the earlier ones and dates the invoice archive when it is on', async () => {
    const read = async (id: string): Promise<Detail> =>
      json<Detail>(await call(`/api/v1/invoices/${id}`, { cookie: admin }));
    // Claim 1, issued while the archive is off (the default): no archive date.
    const first = await draft();
    const p1 = await added(
      await add(first.id, { kind: 'progress', basisPoints: 1000, description: 'Claim 1: 10%' }),
    );
    const one = await issued(await issue(first.id));
    expect(one.invoice.archiveUntil).toBeNull();
    expect(one.earlierDocuments).toEqual([]);
    // A credit note correcting claim 1 refers to it, and is not itself given earlier claims.
    const credit = await draft({
      kind: 'credit-note',
      creditsInvoiceId: first.id,
      projectId: undefined,
    });
    await added(await add(credit.id, { kind: 'credit', creditsLineId: p1.id }));
    const cn = await issued(await issue(credit.id));
    expect(cn.earlierDocuments).toEqual([]);
    expect(cn.invoice.archiveUntil).toBeNull();

    // The company switches its invoice archive on: issued invoices and credit notes get
    // 31 December of the seventh year after the year of issue; a draft gets none.
    const pending = await draft();
    await added(await add(pending.id, labour(60)));
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: {
        subcontractorCounting: current['subcontractorCounting'],
        agencyAttendance: current['agencyAttendance'],
        withholdingYears: current['withholdingYears'],
        withholdingEvidence: current['withholdingEvidence'],
        invoiceArchive: true,
        version: current['version'],
      },
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    const year = Number(one.invoice.issuedOn?.slice(0, 4));
    const until = `${String(year + 7)}-12-31`;
    expect((await read(first.id)).invoice.archiveUntil).toBe(until);
    expect((await read(credit.id)).invoice.archiveUntil).toBe(
      `${String(Number(cn.invoice.issuedOn?.slice(0, 4)) + 7)}-12-31`,
    );
    expect((await read(pending.id)).invoice.archiveUntil).toBeNull();

    // Claim 2 refers to claim 1 and its credit note, on the draft and once issued, and is
    // dated for the archive when it is issued.
    const second = await draft();
    await added(
      await add(second.id, { kind: 'progress', basisPoints: 2000, description: 'Claim 2: 20%' }),
    );
    expect((await read(second.id)).earlierDocuments.map((d) => [d.kind, d.number])).toEqual([
      ['invoice', one.invoice.number],
      ['credit-note', cn.invoice.number],
    ]);
    const two = await issued(await issue(second.id));
    expect(two.invoice.archiveUntil).toBe(
      `${String(Number(two.invoice.issuedOn?.slice(0, 4)) + 7)}-12-31`,
    );
    expect(two.earlierDocuments.map((d) => d.number)).toEqual([
      one.invoice.number,
      cn.invoice.number,
    ]);
    // Claim 1 has no earlier claim, and an invoice without a progress line refers to none.
    expect((await read(first.id)).earlierDocuments).toEqual([]);
    expect((await read(pending.id)).earlierDocuments).toEqual([]);
    // Switching the archive off changes no date already set.
    const after = await json(await call('/api/v1/company-choices', { cookie: admin }));
    await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: {
        subcontractorCounting: after['subcontractorCounting'],
        agencyAttendance: after['agencyAttendance'],
        withholdingYears: after['withholdingYears'],
        withholdingEvidence: after['withholdingEvidence'],
        invoiceArchive: false,
        version: after['version'],
      },
    });
    expect((await read(first.id)).invoice.archiveUntil).toBe(until);
  });

  it('refuses workers, supervisors and the signed-out alike, without saying invoices exist', async () => {
    const invoice = await draft();
    for (const cookie of [worker, supervisor]) {
      for (const [path, method, body] of [
        ['/api/v1/invoices', 'GET', undefined],
        [
          '/api/v1/invoices',
          'POST',
          { id: crypto.randomUUID(), projectId: HARBOUR_PROJECT, billToName: 'X' },
        ],
        [`/api/v1/invoices/${invoice.id}`, 'GET', undefined],
        [`/api/v1/invoices/${invoice.id}`, 'PATCH', { version: 1, note: 'x' }],
        [
          `/api/v1/invoices/${invoice.id}/lines`,
          'POST',
          { id: crypto.randomUUID(), version: 1, ...labour(60) },
        ],
        [`/api/v1/invoices/${invoice.id}/issue`, 'POST', { version: 1 }],
        [`/api/v1/invoices/${invoice.id}/discard`, 'POST', { version: 1 }],
        [`/api/v1/projects/${HARBOUR_PROJECT}/billable`, 'GET', undefined],
        ['/api/v1/invoice-settings', 'PUT', { version: 1, sellerName: 'x' }],
      ] as const) {
        const response = await call(path, {
          method,
          cookie,
          ...(body === undefined ? {} : { body }),
        });
        expect(response.status, `${method} ${path}`).toBe(404);
      }
    }
    expect((await call('/api/v1/invoices')).status).toBe(401);
    // Nothing changed.
    const after = await json<Detail>(
      await call(`/api/v1/invoices/${invoice.id}`, { cookie: admin }),
    );
    expect(after.invoice.version).toBe(1);
    expect(after.lines).toHaveLength(0);
  });

  it('recognises replayed mutations and refuses a reused id', async () => {
    const id = crypto.randomUUID();
    const body = { id, projectId: HARBOUR_PROJECT, billToName: 'Example Client NV (demo)' };
    expect((await call('/api/v1/invoices', { method: 'POST', cookie: admin, body })).status).toBe(
      201,
    );
    const replay = await call('/api/v1/invoices', { method: 'POST', cookie: admin, body });
    expect(replay.status).toBe(200);
    expect((await json<{ replayed: boolean }>(replay)).replayed).toBe(true);
    const reused = await call('/api/v1/invoices', {
      method: 'POST',
      cookie: admin,
      body: { ...body, projectId: DEPOT_PROJECT },
    });
    expect(await reason(reused)).toBe('mutation-reused');

    const lineId = crypto.randomUUID();
    const lineBody = { id: lineId, version: 1, taxCodeId: tax21, ...labour(120) };
    const first = await call(`/api/v1/invoices/${id}/lines`, {
      method: 'POST',
      cookie: admin,
      body: lineBody,
    });
    expect(first.status).toBe(201);
    // The same request again: the stored line, and the draft's version moved on only once.
    const again = await call(`/api/v1/invoices/${id}/lines`, {
      method: 'POST',
      cookie: admin,
      body: lineBody,
    });
    expect(again.status).toBe(200);
    expect((await json<{ invoice: Invoice }>(again)).invoice.version).toBe(2);
    const other = await call(`/api/v1/invoices/${id}/lines`, {
      method: 'POST',
      cookie: admin,
      body: { ...lineBody, minutes: 121 },
    });
    expect(await reason(other)).toBe('mutation-reused');
    // A stale version is refused.
    const stale = await call(`/api/v1/invoices/${id}/lines`, {
      method: 'POST',
      cookie: admin,
      body: { ...lineBody, id: crypto.randomUUID() },
    });
    expect(await reason(stale)).toBe('stale-version');

    // Removing the line, twice.
    const remove = (): Promise<Response> =>
      call(`/api/v1/invoices/${id}/lines/${lineId}/remove`, {
        method: 'POST',
        cookie: admin,
        body: { version: 2 },
      });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(200);
    const after = await json<Detail>(await call(`/api/v1/invoices/${id}`, { cookie: admin }));
    expect(after.invoice.version).toBe(3);
    expect(after.lines).toHaveLength(0);
    // An empty draft cannot be issued; discarding it twice answers the same.
    expect(await reason(await issue(id))).toBe('no-lines');
    const discard = (): Promise<Response> =>
      call(`/api/v1/invoices/${id}/discard`, {
        method: 'POST',
        cookie: admin,
        body: { version: 3 },
      });
    expect((await discard()).status).toBe(200);
    expect((await discard()).status).toBe(200);
    expect((await call(`/api/v1/invoices/${id}`, { cookie: admin })).status).toBe(404);
  });

  it('keeps an issued invoice as it is', async () => {
    const invoice = await draft();
    await added(await add(invoice.id, labour(60)));
    const done = await issued(await issue(invoice.id));
    const v = done.invoice.version;
    expect(await reason(await add(invoice.id, labour(60)))).toBe('issued');
    expect(
      await reason(
        await call(`/api/v1/invoices/${invoice.id}`, {
          method: 'PATCH',
          cookie: admin,
          body: { version: v, note: 'x' },
        }),
      ),
    ).toBe('issued');
    expect(
      await reason(
        await call(`/api/v1/invoices/${invoice.id}/discard`, {
          method: 'POST',
          cookie: admin,
          body: { version: v },
        }),
      ),
    ).toBe('issued');
    // A later issue request at an older version is not a replay.
    expect(await reason(await issue(invoice.id, 1))).toBe('issued');
    // A credit note credits only an issued invoice, and only its own lines.
    const other = await draft();
    const otherLine = await added(await add(other.id, labour(30)));
    expect(
      await reason(
        await call('/api/v1/invoices', {
          method: 'POST',
          cookie: admin,
          body: { id: crypto.randomUUID(), kind: 'credit-note', creditsInvoiceId: other.id },
        }),
      ),
    ).toBe('not-issued');
    const credit = await draft({
      kind: 'credit-note',
      creditsInvoiceId: invoice.id,
      projectId: undefined,
    });
    expect((await add(credit.id, { kind: 'credit', creditsLineId: otherLine.id })).status).toBe(
      404,
    );
    // A credit note holds credit lines only.
    expect((await add(credit.id, labour(30))).status).toBe(422);
  });

  it('bills only records of the invoice project, and only billable ones', async () => {
    const invoice = await draft();
    // Material booked on another project's order, and unknown identifiers, look the same.
    for (const body of [
      { kind: 'material', bookingId: otherBooking, unitPriceCents: 100 },
      { kind: 'material', bookingId: UNKNOWN, unitPriceCents: 100 },
      {
        kind: 'fixed',
        workOrderId: UNKNOWN,
        description: 'x',
        quantityThousandths: 1000,
        unit: 'piece',
        unitPriceCents: 1,
      },
      { ...labour(60), workerId: UNKNOWN },
    ]) {
      expect((await add(invoice.id, body)).status, JSON.stringify(body)).toBe(404);
    }
    // Kim has no approved week.
    expect(await reason(await add(invoice.id, { ...labour(60), workerId: KIM }))).toBe(
      'week-not-approved',
    );
    // A reversed booking is not billed.
    await env.DB.prepare(
      "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at) VALUES (?, ?, 'Wall tiles (demo)', -12500, 'square-metre', ?, ?, ?)",
    )
      .bind(crypto.randomUUID(), order, booking, DEMO.admin, `${WEEK}T10:00:00.000Z`)
      .run();
    expect(
      await reason(
        await add(invoice.id, { kind: 'material', bookingId: booking, unitPriceCents: 100 }),
      ),
    ).toBe('reversed');
    // No contract value on the depot project: no progress claim there.
    const depot = await draft({ projectId: DEPOT_PROJECT });
    expect(
      await reason(await add(depot.id, { kind: 'progress', basisPoints: 1000, description: 'x' })),
    ).toBe('no-contract-value');
    // A switched-off tax code is not offered for new lines.
    await call(`/api/v1/tax-codes/${tax21}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: 1, active: false },
    });
    expect(await reason(await add(invoice.id, labour(60)))).toBe('tax-code-inactive');
  });

  it('bills a booking once when two drafts ask at the same time', async () => {
    const [a, b] = [await draft(), await draft()];
    const results = await Promise.all([
      add(a.id, { kind: 'material', bookingId: booking, unitPriceCents: 3999 }),
      add(b.id, { kind: 'material', bookingId: booking, unitPriceCents: 3999 }),
    ]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
    // And approved minutes: two lines of 20 hours each against 38 approved.
    const [c, d] = [await draft(), await draft()];
    const minutes = await Promise.all([add(c.id, labour(1200)), add(d.id, labour(1200))]);
    expect(minutes.map((r) => r.status).sort()).toEqual([201, 409]);
  });

  it('lists what a project offers to bill, and needs the seller before issuing', async () => {
    const billable = await json<{
      project: { contractValueCents: number };
      weeks: { workerId: string; approvedMinutes: number; billedMinutes: number }[];
      materials: { id: string; billedOn: string | null }[];
      workOrders: { id: string; signedVersion: number | null }[];
      progressClaimedCents: number;
    }>(await call(`/api/v1/projects/${HARBOUR_PROJECT}/billable`, { cookie: admin }));
    expect(billable.project.contractValueCents).toBe(12_000_000);
    expect(billable.weeks).toEqual([
      expect.objectContaining({ workerId: ROBIN, approvedMinutes: 2280, billedMinutes: 0 }),
    ]);
    expect(billable.materials.map((m) => m.id)).toEqual([booking]);
    expect(billable.workOrders).toEqual([expect.objectContaining({ id: order, signedVersion: 4 })]);
    expect(billable.progressClaimedCents).toBe(0);

    await env.DB.prepare('DELETE FROM invoice_settings').run();
    const invoice = await draft();
    await added(await add(invoice.id, labour(60)));
    expect(await reason(await issue(invoice.id))).toBe('seller-missing');
    const after = await json<{
      materials: { billedOn: string | null }[];
      weeks: { billedMinutes: number }[];
    }>(await call(`/api/v1/projects/${HARBOUR_PROJECT}/billable`, { cookie: admin }));
    expect(after.weeks[0]?.billedMinutes).toBe(60);
  });
});

/** An accepted quotation at a project with the given lines; returns its ids. */
async function quoted(
  lines: Record<string, unknown>[],
  projectId = HARBOUR_PROJECT,
  upTo: 'draft' | 'in-review' | 'accepted' | 'rejected' = 'accepted',
): Promise<{ id: string; revisionId: string }> {
  const id = crypto.randomUUID();
  const revisionId = crypto.randomUUID();
  const made = await call('/api/v1/quotations', {
    method: 'POST',
    cookie: admin,
    body: { id, revisionId, projectId, title: 'Kitchen (synthetic)' },
  });
  expect(made.status, await made.clone().text()).toBe(201);
  await decide(revisionId, lines, upTo);
  return { id, revisionId };
}

/** Saves a first-version draft's lines and moves it on. */
async function decide(
  revisionId: string,
  lines: Record<string, unknown>[],
  upTo: 'draft' | 'in-review' | 'accepted' | 'rejected',
): Promise<void> {
  const put = async (path: string, body: unknown): Promise<void> => {
    const response = await call(`/api/v1/quotation-revisions/${revisionId}${path}`, {
      method: 'PUT',
      cookie: admin,
      body,
    });
    expect(response.status, await response.clone().text()).toBe(200);
  };
  await put('', { version: 1, lines });
  if (upTo === 'draft') return;
  await put('/state', { version: 2, state: 'in-review' });
  if (upTo === 'in-review') return;
  await put('/state', { version: 3, state: upTo });
}

const quoteLine = (
  body: Record<string, unknown> = {},
): Record<string, unknown> & { id: string } => ({
  id: crypto.randomUUID(),
  kind: 'labour',
  description: 'Tiler, per hour',
  quantityThousandths: 40_000,
  unit: 'hour',
  unitPriceCents: 4500,
  unitCostCents: 3210,
  taxCodeId: tax21,
  ...body,
});

/** A draft amendment of an accepted version, with the lines it copied. */
async function amend(
  quotationId: string,
  basedOnId: string,
): Promise<{ id: string; lines: (Record<string, unknown> & { id: string })[] }> {
  const response = await call(`/api/v1/quotations/${quotationId}/revisions`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), basedOnId },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (
    await json<{ revision: { id: string; lines: (Record<string, unknown> & { id: string })[] } }>(
      response,
    )
  ).revision;
}

interface Offered {
  id: string;
  quotationRevision: number;
  key: string;
  quantityThousandths: number;
  billedThousandths: number;
  billedInOtherUnit: boolean;
}
const offered = async (projectId = HARBOUR_PROJECT): Promise<Offered[]> =>
  (
    await json<{ quotationLines: Offered[] }>(
      await call(`/api/v1/projects/${projectId}/billable`, { cookie: admin }),
    )
  ).quotationLines;

const bill = (
  quotationLineId: string,
  quantityThousandths: number,
  quotationRevision = 1,
): Record<string, unknown> => ({
  kind: 'fixed',
  quotationLineId,
  quotationRevision,
  quantityThousandths,
});

describe('invoice lines for accepted quotation lines', () => {
  it('takes unit, price and text from the accepted line and names it as the source', async () => {
    const quote = quoteLine();
    await quoted([quote]);
    const invoice = await draft();
    const line = await added(
      // The browser's price and unit are ignored: the accepted ones count.
      await add(invoice.id, { ...bill(quote.id, 12_500), unitPriceCents: 1, unit: 'piece' }),
    );
    expect(line).toMatchObject({
      kind: 'fixed',
      description: 'Tiler, per hour',
      quantityThousandths: 12_500,
      unit: 'hour',
      unitPriceCents: 4500,
      netCents: 56_250,
      sourceKind: 'quotation-line',
      sourceId: quote.id,
      sourceKey: quote.id,
      sourceQuantity: 12_500,
      sourceRevision: 1,
    });
    // What it offers names quoted and billed quantities, drafts included, and no cost.
    const text = await (
      await call(`/api/v1/projects/${HARBOUR_PROJECT}/billable`, { cookie: admin })
    ).text();
    // Without the random ids, whose digits may happen to contain the cost.
    expect(text.replace(/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/g, '')).not.toContain('3210');
    expect(await offered()).toEqual([
      expect.objectContaining({
        id: quote.id,
        quantityThousandths: 40_000,
        billedThousandths: 12_500,
        billedInOtherUnit: false,
      }),
    ]);
    expect(await offered(DEPOT_PROJECT)).toEqual([]);
  });

  it('records more than was quoted without refusing it, and a credit note frees it', async () => {
    const quote = quoteLine();
    await quoted([quote]);
    const first = await draft();
    const line = await added(await add(first.id, bill(quote.id, 30_000)));
    const second = await draft();
    await added(await add(second.id, bill(quote.id, 25_000)));
    expect((await offered())[0]?.billedThousandths).toBe(55_000);
    await issued(await issue(first.id));

    const credit = await draft({
      kind: 'credit-note',
      creditsInvoiceId: first.id,
      projectId: undefined,
    });
    await added(await add(credit.id, { kind: 'credit', creditsLineId: line.id }));
    expect((await offered())[0]?.billedThousandths).toBe(55_000);
    await issued(await issue(credit.id));
    expect((await offered())[0]?.billedThousandths).toBe(25_000);
  });

  it('refuses a version that is not accepted, another project and unknown lines', async () => {
    const invoice = await draft();
    for (const state of ['draft', 'in-review', 'rejected'] as const) {
      const quote = quoteLine();
      await quoted([quote], HARBOUR_PROJECT, state);
      const refused = await add(invoice.id, bill(quote.id, 1000));
      expect(refused.status, state).toBe(409);
      expect(await reason(refused), state).toBe('quotation-not-accepted');
    }
    expect(await offered()).toEqual([]);

    // The depot project is archived, so its quotation is moved there.
    const elsewhere = quoteLine();
    const { id } = await quoted([elsewhere]);
    await env.DB.prepare('UPDATE quotations SET project_id = ? WHERE id = ?')
      .bind(DEPOT_PROJECT, id)
      .run();
    expect((await add(invoice.id, bill(elsewhere.id, 1000))).status).toBe(404);
    expect((await add(invoice.id, bill(UNKNOWN, 1000))).status).toBe(404);

    const quote = quoteLine();
    await quoted([quote]);
    for (const body of [
      { ...bill(quote.id, 1000), quotationRevision: undefined },
      { ...bill(quote.id, 1000), quotationLineId: 'nope' },
      { ...bill(quote.id, 1000), workOrderId: order },
      { ...bill(quote.id, 1000), kind: 'other' },
      bill(quote.id, 0),
      bill(quote.id, -1000),
    ])
      expect((await add(invoice.id, body)).status, JSON.stringify(body)).toBe(422);
    const after = await json<Detail>(
      await call(`/api/v1/invoices/${invoice.id}`, { cookie: admin }),
    );
    expect(after.lines).toEqual([]);
    expect(after.invoice.version).toBe(1);
  });

  it('refuses a stale version and follows a line into the next accepted one', async () => {
    const quote = quoteLine();
    const gone = quoteLine({ description: 'Skip', unit: 'lump-sum', quantityThousandths: 1000 });
    const { id, revisionId } = await quoted([quote, gone]);
    const invoice = await draft();
    await added(await add(invoice.id, bill(quote.id, 10_000)));
    expect(await reason(await add(invoice.id, bill(quote.id, 1000, 2)))).toBe('stale-quotation');

    // While the amendment is a draft, version 1 is still the accepted one.
    const second = await amend(id, revisionId);
    await added(await add(invoice.id, bill(quote.id, 2_000)));
    const copy = second.lines.find((line) => line['sourceLineId'] === quote.id);
    if (copy === undefined) throw new Error('no copied line');
    await decide(second.id, [{ ...copy, quantityThousandths: 50_000 }], 'accepted');
    expect(await reason(await add(invoice.id, bill(quote.id, 1000)))).toBe('stale-quotation');

    // Version 2's line counts what version 1's line billed; the dropped line is not offered.
    expect(await offered()).toEqual([
      expect.objectContaining({
        id: copy.id,
        key: quote.id,
        quotationRevision: 2,
        quantityThousandths: 50_000,
        billedThousandths: 12_000,
      }),
    ]);
    const line = await added(await add(invoice.id, bill(copy.id, 5_000, 2)));
    expect(line).toMatchObject({ sourceRevision: 2, sourceKey: quote.id });
    expect((await offered())[0]?.billedThousandths).toBe(17_000);

    // A third version in another unit: hours are not added to days, and the page is told.
    const third = await amend(id, second.id);
    const inDays = third.lines[0];
    if (inDays === undefined) throw new Error('no line');
    await decide(third.id, [{ ...inDays, unit: 'day', quantityThousandths: 6000 }], 'accepted');
    expect(await offered()).toEqual([
      expect.objectContaining({ key: quote.id, billedThousandths: 0, billedInOtherUnit: true }),
    ]);
  });

  it('answers a replay, also after a newer version, and refuses a reused id', async () => {
    const quote = quoteLine();
    const other = quoteLine({ description: 'Tiles' });
    const { id, revisionId } = await quoted([quote, other]);
    const invoice = await draft();
    const lineId = crypto.randomUUID();
    await added(await add(invoice.id, bill(quote.id, 10_000), lineId));
    const again = await add(invoice.id, bill(quote.id, 10_000), lineId);
    expect(again.status).toBe(200);
    expect(await json<{ replayed: boolean }>(again)).toMatchObject({ replayed: true });
    expect(await reason(await add(invoice.id, bill(quote.id, 11_000), lineId))).toBe(
      'mutation-reused',
    );
    expect(
      await reason(
        await add(
          invoice.id,
          { ...bill(other.id, 10_000), description: 'Tiler, per hour' },
          lineId,
        ),
      ),
    ).toBe('mutation-reused');
    const second = await amend(id, revisionId);
    await decide(second.id, second.lines, 'accepted');
    expect((await add(invoice.id, bill(quote.id, 10_000), lineId)).status).toBe(200);
    expect((await offered())[0]?.billedThousandths).toBe(10_000);
  });

  it('is for administrators only', async () => {
    const quote = quoteLine();
    await quoted([quote]);
    const invoice = await draft();
    const body = {
      id: crypto.randomUUID(),
      version: 1,
      taxCodeId: tax21,
      ...bill(quote.id, 1000),
    };
    const path = `/api/v1/invoices/${invoice.id}/lines`;
    for (const cookie of [worker, supervisor])
      expect((await call(path, { method: 'POST', cookie, body })).status).toBe(404);
    expect((await call(path, { method: 'POST', body })).status).toBe(401);
    expect((await offered())[0]?.billedThousandths).toBe(0);
  });
});

describe('billing a quotation line in the store', () => {
  it('checks the accepted version again in the statement that writes the line', async () => {
    const quote = quoteLine();
    const { id, revisionId } = await quoted([quote]);
    const invoice = await draft();
    const second = await amend(id, revisionId);
    await decide(second.id, second.lines, 'accepted');
    // As when version 2 is accepted between the check and the write.
    const outcome = await new D1InvoiceStore(env.DB).addLine(
      DEMO.admin,
      {
        id: crypto.randomUUID(),
        invoiceId: invoice.id,
        position: 1,
        kind: 'fixed',
        description: 'Tiler',
        quantityThousandths: 1000,
        unit: 'hour',
        unitPriceCents: 4500,
        netCents: 4500,
        taxCodeId: tax21,
        taxLabel: '21% (demo)',
        taxRateBasisPoints: 2100,
        taxNote: null,
        sourceKind: 'quotation-line',
        sourceId: quote.id,
        sourceKey: quote.id,
        sourceQuantity: 1000,
        sourceRevision: 1,
        creditsLineId: null,
        releasedByLineId: null,
        createdAt: `${WEEK}T09:00:00.000Z`,
      },
      1,
      null,
      `${WEEK}T09:00:00.000Z`,
    );
    expect(outcome).toBe('stale-quotation');
  });
});
