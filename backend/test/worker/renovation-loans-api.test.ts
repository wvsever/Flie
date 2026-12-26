import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { recordSealer } from '../../src/worker/adapters/record-cipher';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC83, ADR 0148: a customer applies for a renovation loan. Encrypted (ADR 0153) and deletable.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const QUOTATION = '3d8a5b1c-6e2f-4a7b-9c4d-8e9f0a1b2c01';
const REVISION = '3d8a5b1c-6e2f-4a7b-9c4d-8e9f0a1b2c02';
const PATH = `/api/v1/quotations/${QUOTATION}/renovation-loan`;
/** A synthetic 256-bit test key. */
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, i) => i + 1)));
const WITH_KEY = { OFFICIAL_ID_KEY: KEY } as const;
const today = localDateIn(new Date(), 'Europe/Brussels');
const applied = addDays(today, -12);

let admin = '';
let supervisor = '';
let employee = '';

const send = async (
  method: 'POST' | 'PUT',
  path: string,
  body: Record<string, unknown>,
  status = 200,
): Promise<Response> => {
  const response = await call(`/api/v1${path}`, { method, cookie: admin, body });
  expect(response.status, await response.clone().text()).toBe(status);
  return response;
};
const choose = async (renovationLoans: boolean): Promise<void> => {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  await send('PUT', '/company-choices', { ...current, renovationLoans });
};

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  await send(
    'POST',
    '/quotations',
    { id: QUOTATION, revisionId: REVISION, projectId: PROJECT, title: 'Attic (synthetic)' },
    201,
  );
  await choose(true);
});

const loan = (over: Record<string, unknown> = {}) => ({
  lender: 'swcs',
  appliedOn: applied,
  approvedOn: null,
  signedOn: null,
  version: 0,
  ...over,
});
const put = (body: unknown, cookie = admin, keys: object = WITH_KEY) =>
  call(PATH, { method: 'PUT', cookie, body, env: keys });
const get = (cookie = admin, keys: object = WITH_KEY) => call(PATH, { cookie, env: keys });
const remove = (cookie = admin, keys: object = {}) =>
  call(PATH, { method: 'DELETE', cookie, env: keys });
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const rows = async (sql: string): Promise<Record<string, unknown>[]> =>
  (await env.DB.prepare(sql).all()).results;
const loanEvents = () =>
  rows("SELECT action, metadata FROM audit_events WHERE action LIKE 'quotation.renovation-loan%'");

describe('renovation loans', () => {
  it('stores the lender and the days encrypted, and says nothing in the audit', async () => {
    expect(await json(await get())).toMatchObject({ enabled: true, recorded: false, loan: null });
    const saved = await put(loan());
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json(await get())).toMatchObject({
      recorded: true,
      loan: { lender: 'swcs', appliedOn: applied, version: 1 },
    });
    const [row] = await rows('SELECT * FROM renovation_loans');
    expect(Object.keys(row ?? {}).sort()).toEqual([
      'created_at',
      'quotation_id',
      'sealed',
      'updated_at',
      'version',
    ]);
    expect(row?.['sealed']).toMatch(/^v1\./);
    const readable = JSON.stringify([row, await loanEvents()]);
    expect(readable).not.toContain('swcs');
    expect(readable).not.toContain(applied);
    expect(await loanEvents()).toEqual([
      { action: 'quotation.renovation-loan-saved', metadata: '{"version":1}' },
    ]);
  });

  it('changes the version read, and repeats nothing', async () => {
    await put(loan());
    expect(await json(await put(loan()))).toMatchObject({ loan: { version: 1 } });
    expect(await reasonOf(await put(loan({ lender: 'flw' })))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(await json(await put(loan({ approvedOn: today, version: 1 })))).toMatchObject({
      loan: { approvedOn: today, version: 2 },
    });
  });

  it('keeps the day of a deposit without an invoice where the lender asks about money paid', async () => {
    await put(loan({ depositOn: applied }));
    expect(await json(await get())).toMatchObject({ loan: { depositOn: applied, version: 1 } });
    expect(await json(await put(loan({ depositOn: applied })))).toMatchObject({
      loan: { version: 1 },
    });
    // A record written before this day was asked.
    const old = { lender: 'swcs', appliedOn: applied, approvedOn: null, signedOn: null };
    const sealer = await recordSealer({ OFFICIAL_ID_KEY: KEY });
    await env.DB.prepare('UPDATE renovation_loans SET sealed = ?')
      .bind(await sealer?.seal('renovation_loans.sealed', QUOTATION, old))
      .run();
    expect(await json(await get())).toMatchObject({ loan: { ...old, depositOn: null } });
    expect(await json(await put(loan({ version: 1 })))).toMatchObject({ loan: { version: 1 } });
  });

  it('refuses what it does not know, days ahead and days out of order', async () => {
    for (const [change, field, reason] of [
      [{ lender: null }, 'lender', 'required'],
      [{ lender: 'bank' }, 'lender', 'unknown'],
      [{ appliedOn: addDays(today, 1) }, 'appliedOn', 'not-after-today'],
      [{ approvedOn: addDays(applied, -1) }, 'approvedOn', 'order'],
      [{ depositOn: addDays(today, 1) }, 'depositOn', 'not-after-today'],
      [{ lender: 'flw', depositOn: applied }, 'depositOn', 'not-for-lender'],
      [{ version: null }, 'version', 'required'],
    ] as const)
      expect(await reasonOf(await put(loan(change)))).toEqual([422, field, reason]);
    expect(await rows('SELECT * FROM renovation_loans')).toEqual([]);
  });

  it('is for administrators only', async () => {
    for (const cookie of [supervisor, employee])
      for (const response of [await get(cookie), await put(loan(), cookie), await remove(cookie)])
        expect(response.status).toBe(403);
    expect((await call(PATH.replace(QUOTATION, REVISION), { cookie: admin })).status).toBe(404);
  });

  it('shows and accepts nothing while the choice is off, but still removes', async () => {
    await put(loan());
    await choose(false);
    expect(await json(await get())).toEqual({ enabled: false, recorded: true });
    expect(await reasonOf(await put(loan({ version: 1 })))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect((await remove()).status).toBe(200);
    expect(await rows('SELECT * FROM renovation_loans')).toEqual([]);
    expect((await remove()).status).toBe(404);
  });

  it('stores nothing readable without a key, and still removes', async () => {
    const missing = [503, undefined, 'personal-data-key-missing'];
    expect(await reasonOf(await put(loan(), admin, {}))).toEqual(missing);
    expect(await rows('SELECT * FROM renovation_loans')).toEqual([]);
    await put(loan());
    expect(await reasonOf(await get(admin, {}))).toEqual(missing);
    const other = { OFFICIAL_ID_KEY: btoa('x'.repeat(32)) };
    expect(await reasonOf(await get(admin, other))).toEqual([
      503,
      undefined,
      'personal-data-unreadable',
    ]);
    expect((await remove()).status).toBe(200);
  });

  it('gives the days of the quotation, and lets it be accepted without an application', async () => {
    await put(loan({ appliedOn: null }));
    const tax = crypto.randomUUID();
    await send(
      'POST',
      '/tax-codes',
      { id: tax, label: 'Rate (synthetic)', rateBasisPoints: 600 },
      201,
    );
    await send('PUT', `/quotation-revisions/${REVISION}`, {
      version: 1,
      lines: [
        {
          id: crypto.randomUUID(),
          kind: 'other',
          description: 'Attic',
          quantityThousandths: 1000,
          unit: 'day',
          unitPriceCents: 100_000,
          unitCostCents: null,
          taxCodeId: tax,
        },
      ],
    });
    await send('PUT', `/quotation-revisions/${REVISION}/state`, { version: 2, state: 'in-review' });
    await send('PUT', `/quotation-revisions/${REVISION}/state`, { version: 3, state: 'accepted' });
    const { facts } = await json<{ facts: Record<string, unknown> }>(await get());
    expect(facts).toMatchObject({ sentOn: [today], acceptedOn: today, signedOn: null });
    const [shift] = await rows(
      `SELECT min(s.shift_date) AS day FROM shifts s JOIN worksites w ON w.id = s.worksite_id
       WHERE w.project_id = '${PROJECT}'`,
    );
    expect(facts['plannedOn']).toBe(shift?.['day']);
  });

  it('is in the customer’s export and goes with the customer’s erasure', async () => {
    await put(loan());
    const id = crypto.randomUUID();
    const name = 'Morgan Example (synthetic customer)';
    await send(
      'POST',
      '/customers',
      { id, displayName: name, email: 'morgan@example.invalid' },
      201,
    );
    const access = { id: crypto.randomUUID(), projectId: PROJECT, startsOn: today, endsOn: null };
    await send('POST', `/customers/${id}/projects`, access, 201);
    const exported = async (keys: object) =>
      (
        await json<{ sections: { renovationLoans: unknown[] } }>(
          await call(`/api/v1/customers/${id}/export`, {
            cookie: admin,
            env: keys,
          }),
        )
      ).sections.renovationLoans;
    expect(await exported(WITH_KEY)).toMatchObject([
      { quotationId: QUOTATION, lender: 'swcs', appliedOn: applied },
    ]);
    expect(await exported({})).toMatchObject([{ quotationId: QUOTATION, unreadable: true }]);
    await env.DB.prepare("UPDATE customers SET state = 'deactivated', deactivated_at = ?")
      .bind(new Date().toISOString())
      .run();
    await send('POST', `/customers/${id}/erase`, { confirmName: name });
    expect(await rows('SELECT * FROM renovation_loans')).toEqual([]);
    expect(await loanEvents()).toEqual([]);
  });

  it('goes three whole years after its last change, also while the choice is off', async () => {
    await put(loan());
    await choose(false);
    const sweep = () =>
      worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv(),
      );
    const year = Number(today.slice(0, 4));
    const change = (at: string) =>
      env.DB.prepare('UPDATE renovation_loans SET updated_at = ?').bind(at).run();
    await change(`${String(year - 3)}-01-02T10:00:00.000Z`);
    await sweep();
    expect(await rows('SELECT * FROM renovation_loans')).toHaveLength(1);
    await change(`${String(year - 4)}-12-30T10:00:00.000Z`);
    await sweep();
    expect(await rows('SELECT * FROM renovation_loans')).toEqual([]);
    expect(await loanEvents()).toEqual([]);
  });

  it('goes with the quotation', async () => {
    await put(loan());
    await env.DB.batch([
      env.DB.prepare('DELETE FROM quotation_revisions WHERE quotation_id = ?').bind(QUOTATION),
      env.DB.prepare('DELETE FROM quotations WHERE id = ?').bind(QUOTATION),
    ]);
    expect(await rows('SELECT * FROM renovation_loans')).toEqual([]);
  });
});
