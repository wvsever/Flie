import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC48, ADR 0096: what the office knows about asbestos before a job, and a find during it.
// Records only, a company choice that is off by default. Scope follows the work order.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const TODAY = localDateIn(new Date(), 'Europe/Brussels');

interface Find {
  id: string;
  version: number;
  note: string | null;
  toldWhom: string | null;
  outcome: { result: string | null; restartBy: string | null; version: number } | null;
}
interface Page {
  enabled: boolean;
  workOrder: { address?: string };
  record: { answer: string | null; reference: string | null; version: number } | null;
  finds: Find[];
  canEdit: boolean;
  canReport: boolean;
}
interface Order {
  id: string;
  groundFindingsOpen: number;
  asbestos?: { answer: string | null; findsOpen: number };
}

let admin = '';
let sam = '';
let robin = '';
let orderId = '';
let choicesVersion = 0;

const choose = async (asbestosCheck: boolean): Promise<void> => {
  const response = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: {
      subcontractorCounting: 'every-level',
      agencyAttendance: 'rsz-service',
      withholdingYears: 7,
      withholdingEvidence: 'optional',
      invoiceArchive: false,
      asbestosCheck,
      version: choicesVersion,
    },
  });
  expect(response.status).toBe(200);
  choicesVersion += 1;
};

beforeEach(async () => {
  await resetDatabase();
  choicesVersion = 0;
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  orderId = crypto.randomUUID();
  await call(`/api/v1/worksites/${HARBOUR}/work-orders`, {
    method: 'POST',
    cookie: admin,
    body: { id: orderId, title: 'Replace a flat roof (demo)', plannedOn: TODAY },
  });
  const assigned = await call(`/api/v1/work-orders/${orderId}/actions`, {
    method: 'POST',
    cookie: admin,
    body: { mutationId: crypto.randomUUID(), action: 'assign', version: 1, workerId: ROBIN },
  });
  expect(assigned.status).toBe(200);
  await choose(true);
});

const path = (suffix = ''): string => `/api/v1/work-orders/${orderId}/asbestos${suffix}`;
const read = async (cookie: string): Promise<Page> => json<Page>(await call(path(), { cookie }));
const answer = (cookie: string, fields: Record<string, unknown> = {}): Promise<Response> =>
  call(path(), {
    method: 'PUT',
    cookie,
    body: {
      version: 0,
      answer: 'identified',
      answeredOn: TODAY,
      reference: 'LAB-2026-0042 (demo)',
      ...fields,
    },
  });
const find = (cookie: string, fields: Record<string, unknown> = {}): Promise<Response> =>
  call(path('-finds'), {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      damaged: true,
      note: 'Grey board behind the boiler (demo)',
      ...fields,
    },
  });
const outcome = (cookie: string, id: string, fields: Record<string, unknown>): Promise<Response> =>
  call(`/api/v1/ground-findings/${id}/asbestos-outcome`, {
    method: 'PUT',
    cookie,
    body: { version: 0, ...fields },
  });
const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;
const orderOf = async (cookie: string): Promise<Order | undefined> =>
  (
    await json<{ workOrders: Order[] }>(await call('/api/v1/me/work-orders', { cookie }))
  ).workOrders.find((order) => order.id === orderId);
const asked = async (cookie: string): Promise<{ workOrderId: string; doubt: boolean }[] | null> =>
  (
    await json<{ asbestos?: { workOrderId: string; doubt: boolean }[] }>(
      await call(`/api/v1/ready-check?date=${TODAY}`, { cookie }),
    )
  ).asbestos ?? null;

describe('what is known before the job', () => {
  it('is typed by an administrator, versioned, and safe to send twice', async () => {
    const saved = await answer(admin);
    expect(saved.status).toBe(200);
    expect(await json(saved)).toMatchObject({ answer: 'identified', version: 1 });
    expect(await json(await answer(admin))).toMatchObject({ version: 1 });
    expect(await reason(await answer(admin, { answer: 'doubt' }))).toBe('stale-version');
    const cleared = await answer(admin, { version: 1, answer: null });
    expect(await json(cleared)).toMatchObject({ answer: null, reference: null, version: 2 });

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'asbestos-check.save' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(2);
    expect(audit.results[0]?.metadata).not.toContain('LAB-2026');
  });

  it('is read by the crew without the address, and changed by the office only', async () => {
    await answer(admin);
    const worker = await read(robin);
    expect(worker).toMatchObject({ enabled: true, canEdit: false, canReport: false });
    expect(worker.record?.answer).toBe('identified');
    expect(worker.workOrder.address).toBeUndefined();
    expect((await read(sam)).workOrder.address).toBeDefined();
    expect((await answer(sam)).status).toBe(403);
    expect((await answer(robin)).status).toBe(403);
    expect((await call(path())).status).toBe(401);
    expect((await orderOf(robin))?.asbestos).toEqual({ answer: 'identified', findsOpen: 0 });
  });

  it('refuses a day to come, an answer without a day and an unknown answer', async () => {
    expect(await reason(await answer(admin, { answeredOn: addDays(TODAY, 1) }))).toBe('future');
    expect((await answer(admin, { answeredOn: null })).status).toBe(422);
    expect((await answer(admin, { answer: 'asbestos-free' })).status).toBe(422);
  });

  it('is asked in the ready-to-start check until it is answered, and still in doubt', async () => {
    expect(await asked(admin)).toMatchObject([{ workOrderId: orderId, doubt: false }]);
    await answer(admin, { answer: 'doubt' });
    expect(await asked(sam)).toMatchObject([{ workOrderId: orderId, doubt: true }]);
    await answer(admin, { version: 1 });
    expect(await asked(admin)).toEqual([]);
  });
});

describe('a find during the job', () => {
  it('is recorded once by the worker, told to the customer, analysed and resumed', async () => {
    const id = crypto.randomUUID();
    expect((await find(robin, { id })).status).toBe(201);
    expect((await find(robin, { id })).status).toBe(200);
    expect(await reason(await find(robin, { id, note: 'Another board' }))).toBe('mutation-reused');
    // It is no cable or pipe: the ground-works page and count leave it out.
    const ground = await json<{ findings: unknown[] }>(
      await call(`/api/v1/work-orders/${orderId}/ground-works`, { cookie: admin }),
    );
    expect(ground.findings).toEqual([]);
    expect(await orderOf(robin)).toMatchObject({
      groundFindingsOpen: 0,
      asbestos: { findsOpen: 1 },
    });

    const told = await call(`/api/v1/ground-findings/${id}/report`, {
      method: 'POST',
      cookie: sam,
      body: {
        mutationId: crypto.randomUUID(),
        version: 1,
        toldWhom: 'Example Housing (demo)',
        toldAt: new Date(Date.now() - 60_000).toISOString(),
      },
    });
    expect(told.status).toBe(200);
    expect((await orderOf(robin))?.asbestos?.findsOpen).toBe(0);

    const analysed = { result: 'asbestos', resultOn: TODAY, resultReference: 'LAB-7 (demo)' };
    expect((await outcome(robin, id, analysed)).status).toBe(403);
    expect((await outcome(sam, id, analysed)).status).toBe(200);
    expect(await reason(await outcome(sam, id, { result: 'not-in-sample', resultOn: TODAY }))).toBe(
      'stale-version',
    );
    const resumed = await outcome(admin, id, {
      ...analysed,
      version: 1,
      restartOn: TODAY,
      restartBy: 'Site management (demo)',
    });
    expect(resumed.status).toBe(200);
    expect((await read(robin)).finds).toMatchObject([
      {
        id,
        toldWhom: 'Example Housing (demo)',
        outcome: { result: 'asbestos', restartBy: 'Site management (demo)', version: 2 },
      },
    ]);
  });

  it('needs a day with a result and a decision-maker with a restart', async () => {
    const id = crypto.randomUUID();
    await find(robin, { id });
    expect((await outcome(admin, id, { result: 'asbestos' })).status).toBe(422);
    expect((await outcome(admin, id, { restartOn: TODAY })).status).toBe(422);
    expect(
      await reason(await outcome(admin, id, { result: 'asbestos', resultOn: addDays(TODAY, 1) })),
    ).toBe('future');
  });

  it('has no outcome when it is a cable or pipe', async () => {
    const id = crypto.randomUUID();
    await call(`/api/v1/work-orders/${orderId}/ground-findings`, {
      method: 'POST',
      cookie: robin,
      body: { id, installation: 'gas', situation: 'not-on-plan' },
    });
    expect((await outcome(admin, id, {})).status).toBe(404);
    expect((await read(admin)).finds).toEqual([]);
  });
});

describe('the company choice', () => {
  it('off: refuses new records, returns no stored one and deletes none', async () => {
    await answer(admin);
    await find(robin);
    await choose(false);
    expect(await read(admin)).toMatchObject({ enabled: false, record: null, finds: [] });
    expect(await reason(await answer(admin, { version: 1 }))).toBe('choice-off');
    expect(await reason(await find(robin))).toBe('choice-off');
    expect((await orderOf(robin))?.asbestos).toBeUndefined();
    expect(await asked(admin)).toBeNull();
    await choose(true);
    const page = await read(admin);
    expect(page.record?.answer).toBe('identified');
    expect(page.finds).toHaveLength(1);
  });
});
