import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC3, ADR 0053 amendment (accepted by the owner on 23 December 2026): payments recorded by hand,
// append-only with corrections, kept the company's own number of years, deletable per company.
const ZONE = 'Europe/Brussels';
const ROOFER = '0876543270';
const ELECTRICIAN = '0102030439';
const PATH = '/api/v1/counterparty-payments';

interface Entry {
  id: string;
  paymentId: string;
  revision: number;
  companyNumber: string;
  paidOn: string;
  amountCents: number;
  invoiceReference: string | null;
  withheld: { rszCents: number; taxCents: number; rsvzCents: number } | null;
  check: { id: string; outcome: string } | null;
  recordedByName: string;
}
interface Listing {
  companies: { companyNumber: string; name: string | null; payments: number }[];
  entries: Entry[];
  truncated: boolean;
  years: number;
}

const today = (): string => localDateIn(new Date(), ZONE);
const year = (): number => Number(today().slice(0, 4));
const at = (day: string, hours: number): string =>
  new Date(Date.parse(startOfLocalDay(day, ZONE)) + hours * 3_600_000).toISOString();

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (body: Record<string, unknown>, cookie: string | null = admin) =>
  call(PATH, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      companyNumber: ROOFER,
      paidOn: today(),
      amountCents: 250_000,
      ...body,
    },
  });

const remove = (companyNumber: string, cookie: string | null = admin) =>
  call('/api/v1/counterparty-payment-deletions', {
    method: 'POST',
    cookie,
    body: { companyNumber },
  });

async function recorded(response: Response, status = 201): Promise<Entry> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ entry: Entry }>(response)).entry;
}

const list = async (companyNumber?: string): Promise<Listing> =>
  json<Listing>(
    await call(`${PATH}${companyNumber === undefined ? '' : `?companyNumber=${companyNumber}`}`, {
      cookie: admin,
    }),
  );

async function check(companyNumber: string, checkedAt: string): Promise<string> {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO withholding_checks (id, company_number, counterparty_name, checked_at, outcome,
       evidence_reference, checked_by, recorded_at)
     VALUES (?, ?, 'Roofing Example (synthetic)', ?, 'no-obligation', 'SYNTH-CHECK', ?, ?)`,
  )
    .bind(id, companyNumber, checkedAt, DEMO.admin, checkedAt)
    .run();
  return id;
}

async function payment(paidOn: string, options: { checkId?: string; company?: string } = {}) {
  const id = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO counterparty_payments (id, payment_id, revision, company_number, paid_on,
         amount_cents, check_id, recorded_by, recorded_at) VALUES (?1, ?1, 1, ?2, ?3, 100, ?4, ?5, ?6)`,
    ).bind(
      id,
      options.company ?? ROOFER,
      paidOn,
      options.checkId ?? null,
      DEMO.admin,
      at(paidOn, 12),
    ),
    env.DB.prepare(
      `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
       VALUES (?, ?, 'counterparty-payment.recorded', 'counterparty-payment', ?, ?, '{}')`,
    ).bind(crypto.randomUUID(), DEMO.admin, id, at(paidOn, 12)),
  ]);
  return id;
}

const count = async (sql: string, ...binds: string[]): Promise<number> =>
  (
    await env.DB.prepare(sql)
      .bind(...binds)
      .first<{ n: number }>()
  )?.n ?? 0;
const exists = async (table: string, id: string): Promise<boolean> =>
  (await count(`SELECT count(*) AS n FROM ${table} WHERE id = ?`, id)) === 1;

async function audits(): Promise<{ action: string; metadata: string }[]> {
  const rows = await env.DB.prepare(
    `SELECT action, metadata FROM audit_events
     WHERE action LIKE 'counterparty-payment%' ORDER BY rowid`,
  ).all<{ action: string; metadata: string }>();
  // D1 binds numbers as reals, so 1 may be written as 1.0; compare the parsed values.
  return rows.results.map((row) => ({
    action: row.action,
    metadata: JSON.stringify(JSON.parse(row.metadata)),
  }));
}

async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}

async function setPaymentYears(paymentYears: unknown): Promise<Response> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  return call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, paymentYears },
  });
}

describe('recording payments', () => {
  it('stores the payment with the check that counted on its day, and audits no content', async () => {
    const day = addDays(today(), -5);
    await check(ROOFER, at(addDays(day, -3), 10));
    // Late in the evening of the payment day still counts; just after midnight does not.
    const counted = await check(ROOFER, at(day, 22.5));
    await check(ROOFER, at(addDays(day, 1), 0.5));
    const entry = await recorded(
      await post({ companyNumber: '0876.543.270', paidOn: day, invoiceReference: 'SYNTH-INV-1' }),
    );
    expect(entry).toMatchObject({
      paymentId: entry.id,
      revision: 1,
      companyNumber: ROOFER,
      paidOn: day,
      amountCents: 250_000,
      invoiceReference: 'SYNTH-INV-1',
      check: { id: counted, outcome: 'no-obligation' },
      recordedByName: 'Alex Admin (demo)',
    });
    expect(await list(ROOFER)).toMatchObject({
      companies: [{ companyNumber: ROOFER, payments: 1 }],
      entries: [{ id: entry.id }],
      truncated: false,
      years: 7,
    });
    expect(await audits()).toEqual([
      { action: 'counterparty-payment.recorded', metadata: '{"revision":1}' },
    ]);
    // Another company's payments never show, and a payment without a check says so.
    const other = await recorded(await post({ companyNumber: ELECTRICIAN }));
    expect(other.check).toBeNull();
    expect((await list(ROOFER)).entries.map((e) => e.id)).toEqual([entry.id]);
    expect((await list()).entries).toEqual([]);
  });

  it('answers a repeated request with the stored entry and refuses the id for another', async () => {
    const id = crypto.randomUUID();
    await recorded(await post({ id }));
    await recorded(await post({ id }), 200);
    const reused = await post({ id, amountCents: 1 });
    expect(reused.status).toBe(409);
    expect(await json(reused)).toMatchObject({ reason: 'mutation-reused' });
    expect((await list(ROOFER)).entries).toHaveLength(1);
  });

  it('corrects by a next revision, once per revision, within the same company', async () => {
    const first = await recorded(await post({}));
    const corrects = { paymentId: first.id, revision: 1 };
    const second = await recorded(await post({ corrects, amountCents: 240_000 }));
    expect(second).toMatchObject({ paymentId: first.id, revision: 2, amountCents: 240_000 });
    const stale = await post({ corrects, amountCents: 1 });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toMatchObject({ reason: 'stale-version' });
    const elsewhere = await post({
      companyNumber: ELECTRICIAN,
      corrects: { paymentId: first.id, revision: 2 },
    });
    expect(elsewhere.status).toBe(422);
    // Not made after all.
    await recorded(await post({ corrects: { paymentId: first.id, revision: 2 }, amountCents: 0 }));
    const { entries, companies } = await list(ROOFER);
    expect(entries.map((e) => [e.revision, e.amountCents])).toEqual([
      [3, 0],
      [2, 240_000],
      [1, 250_000],
    ]);
    expect(companies[0]?.payments).toBe(1);
    expect((await post({ corrects: { paymentId: crypto.randomUUID(), revision: 1 } })).status).toBe(
      404,
    );
  });

  it('keeps the amounts withheld with each revision, and none for a payment not made', async () => {
    const withheld = { rszCents: 137_550, taxCents: 58_950, rsvzCents: 0 };
    const first = await recorded(await post({ withheld }));
    expect(first.withheld).toEqual(withheld);
    const corrects = { paymentId: first.id, revision: 1 };
    expect((await post({ amountCents: 0, withheld, corrects })).status).toBe(422);
    const undone = await recorded(await post({ amountCents: 0, corrects }));
    expect(undone.withheld).toBeNull();
    expect((await list(ROOFER)).entries.map((entry) => entry.withheld)).toEqual([null, withheld]);
  });

  it('lets only one of two corrections sent together through', async () => {
    const first = await recorded(await post({}));
    const corrects = { paymentId: first.id, revision: 1 };
    const answers = await Promise.all([
      post({ corrects, amountCents: 1 }),
      post({ corrects, amountCents: 2 }),
    ]);
    expect(answers.map((r) => r.status).sort()).toEqual([201, 409]);
    expect((await list(ROOFER)).entries).toHaveLength(2);
  });

  it('refuses a payment day in the future and a bad company number', async () => {
    expect(await json(await post({ paidOn: addDays(today(), 1) }))).toMatchObject({
      field: 'paidOn',
      reason: 'future',
    });
    expect((await post({ companyNumber: '0876543271' })).status).toBe(422);
    expect((await call(`${PATH}?companyNumber=1`, { cookie: admin })).status).toBe(422);
  });

  it('is for administrators only, on every route', async () => {
    await payment(today());
    const [supervisor, employee] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    for (const [cookie, status] of [
      [supervisor, 403],
      [employee, 403],
      [null, 401],
    ] as const) {
      expect((await call(`${PATH}?companyNumber=${ROOFER}`, { cookie })).status).toBe(status);
      expect((await post({}, cookie)).status).toBe(status);
      expect((await remove(ROOFER, cookie)).status).toBe(status);
      expect((await call('/api/v1/counterparty-payment-retention', { cookie })).status).toBe(
        status,
      );
    }
    expect((await list(ROOFER)).entries).toHaveLength(1);
  });
});

describe('deleting every payment to one company', () => {
  it('removes all revisions and their audit events, and records only counts', async () => {
    const held = await check(ROOFER, at(today(), 0));
    const first = await recorded(await post({}));
    await recorded(
      await post({ corrects: { paymentId: first.id, revision: 1 }, amountCents: 200_000 }),
    );
    await recorded(await post({}));
    const other = await recorded(await post({ companyNumber: ELECTRICIAN }));

    const deleted = await remove(ROOFER);
    expect(await json(deleted)).toEqual({ payments: 2, entries: 3 });
    expect((await list(ROOFER)).entries).toEqual([]);
    expect((await list(ELECTRICIAN)).entries.map((e) => e.id)).toEqual([other.id]);
    const trail = await audits();
    expect(trail).toEqual([
      { action: 'counterparty-payment.recorded', metadata: '{"revision":1}' },
      { action: 'counterparty-payments.deleted', metadata: '{"payments":2,"entries":3}' },
    ]);
    // The withholding checks are another record and stay.
    expect(await exists('withholding_checks', held)).toBe(true);

    // Again: nothing left, nothing recorded.
    const again = await remove(ROOFER);
    expect(await json(again)).toEqual({ payments: 0, entries: 0 });
    expect(await audits()).toHaveLength(2);
    expect((await remove('123')).status).toBe(422);
  });
});

describe('the company’s own number of years', () => {
  it('keeps payments 7 years by default and follows the saved choice, apart from checks', async () => {
    const y = year();
    const gone = await payment(`${y - 8}-12-31`);
    const kept = await payment(`${y - 7}-01-01`);
    await runMaintenance();
    expect(await exists('counterparty_payments', gone)).toBe(false);
    expect(await count('SELECT count(*) AS n FROM audit_events WHERE resource_id = ?', gone)).toBe(
      0,
    );
    expect(await exists('counterparty_payments', kept)).toBe(true);

    const saved = await setPaymentYears(3);
    expect(await json(saved)).toMatchObject({
      paymentYears: 3,
      withholdingYears: 7,
      changes: { payments: { byName: 'Alex Admin (demo)' }, withholding: null },
    });
    expect((await list()).years).toBe(3);
    expect(await exists('counterparty_payments', kept)).toBe(true);
    await runMaintenance();
    expect(await exists('counterparty_payments', kept)).toBe(false);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      counterpartyPayments: { payments: 1, entries: 1, auditEvents: 1 },
      years: { counterpartyPaymentYears: 3, withholdingCheckYears: 7 },
    });
  });

  it('refuses years outside 1 to 30, and keeps the choice when an older page leaves it out', async () => {
    for (const years of [0, 31, 2.5, '7'])
      expect(await json(await setPaymentYears(years))).toMatchObject({ field: 'paymentYears' });
    await setPaymentYears(4);
    expect(await json(await setPaymentYears(undefined))).toMatchObject({ paymentYears: 4 });
  });

  it('keeps a whole payment while one of its revisions is recent', async () => {
    const y = year();
    const old = await payment(`${y - 9}-06-01`);
    await recorded(await post({ corrects: { paymentId: old, revision: 1 }, paidOn: `${y}-01-01` }));
    await runMaintenance();
    expect((await list(ROOFER)).entries).toHaveLength(2);
  });

  it('keeps a check past its own years while a payment relies on it, then lets it go', async () => {
    const y = year();
    const relied = await check(ROOFER, at(`${y - 9}-06-01`, 10));
    const loose = await check(ELECTRICIAN, at(`${y - 9}-06-01`, 10));
    const paid = await payment(`${y - 9}-06-01`, { checkId: relied });
    expect((await setPaymentYears(10)).status).toBe(200);
    await runMaintenance();
    expect(await exists('withholding_checks', relied)).toBe(true);
    expect(await exists('withholding_checks', loose)).toBe(false);
    // The payment goes first, so the check it held goes the same night.
    await setPaymentYears(8);
    await runMaintenance();
    expect(await exists('counterparty_payments', paid)).toBe(false);
    expect(await exists('withholding_checks', relied)).toBe(false);
  });

  it('counts what the next run would delete for each number of years', async () => {
    const y = year();
    await payment(`${y - 3}-03-03`);
    const corrected = await payment(`${y - 12}-03-03`);
    await recorded(
      await post({ corrects: { paymentId: corrected, revision: 1 }, paidOn: `${y - 12}-04-04` }),
    );
    const preview = await json<{ today: string; years: number; deletable: number[] }>(
      await call('/api/v1/counterparty-payment-retention', { cookie: admin }),
    );
    expect(preview).toMatchObject({ today: today(), years: 7 });
    expect(preview.deletable).toHaveLength(30);
    expect([1, 2, 3, 11, 12].map((n) => preview.deletable[n - 1])).toEqual([2, 2, 1, 1, 0]);
  });
});
