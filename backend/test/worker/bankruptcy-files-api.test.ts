import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC77, ADR 0136: the file for a claim in a bankruptcy, a company choice that is off by default.
// Every party and trustee here is invented.
const PATH = '/api/v1/bankruptcy-files';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const today = localDateIn(new Date(), 'Europe/Brussels');
const judgment = addDays(today, -10);

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const file = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  partyKind: 'customer',
  partyName: 'Customer Example (synthetic)',
  companyNumber: '0876.543.270',
  judgmentOn: judgment,
  claimBy: addDays(today, 20),
  court: 'Court Example (synthetic)',
  trustee: 'Trustee Example (synthetic)',
  enteredOn: null,
  reference: null,
  closedOn: null,
  lines: [{ kind: 'work', invoiceId: null, description: ' Roof,  not invoiced ', amountCents: 1 }],
  ...over,
});
async function choose(bankruptcyFiles: boolean): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, bankruptcyFiles },
  });
  expect(saved.status).toBe(200);
}
const post = (body: unknown, cookie: string | null = admin) =>
  call(PATH, { method: 'POST', cookie, body });
const put = (id: string, body: unknown, cookie: string | null = admin) =>
  call(`${PATH}/${id}`, { method: 'PUT', cookie, body });
const remove = (id: string, cookie: string | null = admin) =>
  call(`${PATH}/${id}`, { method: 'DELETE', cookie });
interface Listed {
  enabled: boolean;
  years: number;
  files: { id: string; version: number; [key: string]: unknown }[];
}
const list = async () => json<Listed>(await call(PATH, { cookie: admin }));
const claimDays = async () =>
  (await json<{ claimDays: string[] }>(await call('/api/v1/office-reminders', { cookie: admin })))
    .claimDays;
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};

describe('files for a claim in a bankruptcy', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    expect(await list()).toEqual({ enabled: false, years: 7, files: [] });
    expect(await reasonOf(await post(file()))).toEqual([409, undefined, 'switched-off']);
    await choose(true);
    const one = file();
    expect((await post(one)).status).toBe(201);
    expect(await claimDays()).toEqual([one.claimBy]);
    await choose(false);
    expect((await list()).files).toEqual([]);
    expect(await claimDays()).toEqual([]);
    expect(await reasonOf(await put(one.id, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    expect((await remove(one.id)).status).toBe(200);
    expect((await remove(one.id)).status).toBe(404);
  });

  it('keeps a file once, changes it against its version and audits each reading', async () => {
    await choose(true);
    const one = file();
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reasonOf(await post({ ...one, court: null }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const entered = { ...one, enteredOn: today, reference: 'SYNTH-1', lines: [], version: 1 };
    expect(await json(await put(one.id, entered))).toMatchObject({ file: { version: 2 } });
    expect(await reasonOf(await put(one.id, { ...entered, closedOn: today }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await list()).files).toMatchObject([
      { id: one.id, companyNumber: '0876543270', enteredOn: today, lines: [], version: 2 },
    ]);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'bankruptcy%' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual([
      'bankruptcy-file.added',
      'bankruptcy-file.changed',
      'bankruptcy-files.viewed',
    ]);
    expect(audit.results.some((row) => /Example|SYNTH/.test(row.metadata))).toBe(false);
  });

  it('names the parties with an open file for the warning, and nothing else of it', async () => {
    const parties = async (): Promise<unknown> =>
      json(await call(`${PATH}/parties`, { cookie: admin }));
    expect(await parties()).toEqual({ parties: [] });
    await choose(true);
    expect(await parties()).toEqual({ parties: [] });
    const one = file();
    await post(one);
    await post(file({ partyName: 'Closed Example (synthetic)', closedOn: today }));
    expect(await parties()).toEqual({
      parties: [{ companyNumber: '0876543270', partyName: one.partyName, judgmentOn: judgment }],
    });
    const viewed = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'bankruptcy-files.viewed'",
    ).first<{ n: number }>();
    expect(viewed?.n).toBe(1);
    for (const cookie of [await signIn(DEMO.supervisor), await signIn(DEMO.employee)])
      expect((await call(`${PATH}/parties`, { cookie })).status).toBe(403);
    await choose(false);
    expect(await parties()).toEqual({ parties: [] });
  });

  it('announces the last day while no claim was entered, also once it has passed', async () => {
    await choose(true);
    const passed = file({ claimBy: addDays(today, -1) });
    await post(passed);
    await post(file({ claimBy: addDays(today, 31) }));
    await post(file({ claimBy: null }));
    await post(file({ enteredOn: today }));
    await post(file({ closedOn: today }));
    expect(await claimDays()).toEqual([addDays(today, -1)]);
    // A claim entered after the last day is recorded as it happened.
    expect((await put(passed.id, { ...passed, enteredOn: today, version: 1 })).status).toBe(200);
    expect(await claimDays()).toEqual([]);
  });

  it('refuses what cannot be right', async () => {
    await choose(true);
    const line = { kind: 'work', invoiceId: null, description: 'Work', amountCents: null };
    for (const [change, field, reason] of [
      [{ id: 'x' }, 'id', 'uuid'],
      [{ partyKind: 'bank' }, 'partyKind', 'unknown'],
      [{ partyName: ' ' }, 'partyName', 'required'],
      [{ companyNumber: '0876543271' }, 'companyNumber', 'company-number'],
      [{ judgmentOn: addDays(today, 1) }, 'judgmentOn', 'not-after-today'],
      [{ claimBy: addDays(judgment, -1) }, 'claimBy', 'before-judgment'],
      [{ enteredOn: addDays(today, 1) }, 'enteredOn', 'not-after-today'],
      [{ closedOn: 'soon' }, 'closedOn', 'date'],
      [{ trustee: 'x'.repeat(201) }, 'trustee', 'length'],
      [{ lines: null }, 'lines', 'length'],
      [{ lines: [{ ...line, description: '' }] }, 'lines', 'description'],
      [{ lines: [{ ...line, amountCents: -1 }] }, 'lines', 'amount'],
      [{ lines: [{ ...line, invoiceId: crypto.randomUUID() }] }, 'lines', 'invoice'],
      [
        { lines: [{ ...line, kind: 'invoice', invoiceId: crypto.randomUUID() }] },
        'lines',
        'invoice',
      ],
    ] as const)
      expect(await reasonOf(await post(file(change)))).toEqual([422, field, reason]);
    expect((await put(crypto.randomUUID(), { ...file(), version: 1 })).status).toBe(404);
  });

  it('names an issued invoice of the company once', async () => {
    await choose(true);
    const invoiceId = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO invoices (id, kind, project_id, bill_to_name, state, number_year,
         number_sequence, number, issued_on, net_cents, tax_cents, gross_cents, created_by,
         created_at, updated_at)
       SELECT ?1, 'invoice', ?2, 'Customer Example (synthetic)', 'issued', 2026, 1, 'SYNTH-1', ?3,
         1000, 0, 1000, id, ?3, ?3 FROM users ORDER BY id LIMIT 1`,
    )
      .bind(invoiceId, PROJECT, judgment)
      .run();
    const line = { kind: 'invoice', invoiceId, description: 'SYNTH-1', amountCents: 1000 };
    const one = file({ lines: [line] });
    expect((await post(one)).status).toBe(201);
    expect((await list()).files[0]).toMatchObject({ lines: [line] });
    expect(await reasonOf(await post(file({ lines: [line, line] })))).toEqual([
      422,
      'lines',
      'twice',
    ]);
  });

  it('refuses supervisors, workers and visitors', async () => {
    await choose(true);
    const one = file();
    await post(one);
    for (const [cookie, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      [null, 401],
    ] as const)
      for (const response of [
        await call(PATH, { cookie }),
        await post(file(), cookie),
        await put(one.id, { ...one, version: 1 }, cookie),
        await remove(one.id, cookie),
      ])
        expect(response.status).toBe(status);
    expect((await list()).files).toHaveLength(1);
  });

  it('deletes a closed file after the years for payments, never an open one', async () => {
    await choose(true);
    const open = file({ claimBy: null });
    const closed = file({ claimBy: null, closedOn: today });
    await post(open);
    await post(closed);
    const past = `${String(Number(today.slice(0, 4)) - 9)}-06-01`;
    await env.DB.prepare(
      'UPDATE bankruptcy_files SET judgment_on = ?1, closed_on = CASE WHEN closed_on IS NULL THEN NULL ELSE ?1 END',
    )
      .bind(past)
      .run();
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect((await list()).files.map(({ id }) => id)).toEqual([open.id]);
    const events = await env.DB.prepare(
      "SELECT resource_id FROM audit_events WHERE resource_type = 'bankruptcy-file'",
    ).all<{ resource_id: string }>();
    expect(events.results.map((row) => row.resource_id)).toEqual([open.id]);
  });
});
