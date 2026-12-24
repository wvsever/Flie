import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC37, ADR 0112: the accident and first-aid log, a company choice that is off by default. All
// accidents here are invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = '/api/v1/accidents';
const today = localDateIn(new Date(), 'Europe/Brussels');
const day = addDays(today, -3);

let admin = '';
let supervisor = '';
let employee = '';
let workerId = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  // The demo's worker without a login.
  const row = await env.DB.prepare(
    'SELECT id FROM workers WHERE user_id IS NULL ORDER BY id LIMIT 1',
  ).first<{ id: string }>();
  workerId = row?.id ?? '';
});

const slip = (over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  workerId,
  worksiteId: HARBOUR,
  place: 'Harbour Lane 12, Exampletown',
  happenedOn: day,
  happenedAt: '10:20',
  toldOn: day,
  commuting: false,
  activity: ' Climbing a  ladder with a bucket ',
  event: 'The ladder slid away',
  protection: ['shoes', 'helmet'],
  police: 'no',
  thirdParty: 'no',
  witnesses: 'yes',
  measures: null,
  handling: 'undecided',
  worsenedOn: null,
  declaredOn: null,
  insurerReference: null,
  ...over,
});
const post = (body: unknown, cookie = admin) => call(PATH, { method: 'POST', cookie, body });
const put = (id: string, body: unknown, cookie = admin) =>
  call(`${PATH}/${id}`, { method: 'PUT', cookie, body });
const list = async () =>
  json<{ enabled: boolean; years: number; accidents: Record<string, unknown>[] }>(
    await call(PATH, { cookie: admin }),
  );
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(change: Record<string, unknown>): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...change },
  });
  expect(saved.status).toBe(200);
}
async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}
const audits = async (type: string) =>
  (
    await env.DB.prepare(
      'SELECT action, metadata FROM audit_events WHERE resource_type = ? ORDER BY rowid',
    )
      .bind(type)
      .all<{ action: string; metadata: string }>()
  ).results.map((row) => [row.action, JSON.parse(row.metadata) as unknown]);

describe('accident and first-aid log', () => {
  it('is off until an administrator switches it on, and hides but keeps what is there', async () => {
    expect(await list()).toEqual({ enabled: false, years: 10, accidents: [] });
    expect(await reasonOf(await post(slip()))).toEqual([409, undefined, 'switched-off']);
    await choose({ accidentLog: true });
    const one = slip();
    expect((await post(one)).status).toBe(201);
    await choose({ accidentLog: false });
    expect((await list()).accidents).toEqual([]);
    expect(await reasonOf(await put(one.id, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'switched-off',
    ]);
    // A line can still be removed.
    expect((await call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin })).status).toBe(200);
  });

  it('records, replays and changes a line; the audit tells neither who nor what', async () => {
    await choose({ accidentLog: true });
    const one = slip();
    expect((await post(one)).status).toBe(201);
    expect((await post(one)).status).toBe(200);
    expect(await reasonOf(await post({ ...one, event: 'Other' }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const declared = {
      ...one,
      handling: 'declare',
      declaredOn: today,
      insurerReference: 'SYNTH-INS-1',
    };
    expect((await put(one.id, { ...declared, version: 1 })).status).toBe(200);
    // Sent again, the same fields change nothing; other fields need the current version.
    expect((await put(one.id, { ...declared, version: 1 })).status).toBe(200);
    expect(await reasonOf(await put(one.id, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await list()).accidents).toMatchObject([
      {
        ...declared,
        activity: 'Climbing a ladder with a bucket',
        protection: ['helmet', 'shoes'],
        version: 2,
      },
    ]);
    await call(`${PATH}/${one.id}`, { method: 'DELETE', cookie: admin });
    expect(await audits('accident')).toEqual([
      ['accident.added', { version: 1 }],
      ['accident.changed', { version: 2 }],
      ['accident.removed', { version: 2 }],
    ]);
    // Reading the log is audited when it returned a line.
    expect(await audits('accident-log')).toEqual([['accident-log.viewed', { lines: 1 }]]);
  });

  it.each([
    [{ id: 'x' }, 'id', 'uuid'],
    [{ workerId: '00000000-0000-4000-8000-000000000000' }, 'workerId', 'unknown'],
    [{ worksiteId: '00000000-0000-4000-8000-000000000000' }, 'worksiteId', 'unknown'],
    [{ happenedOn: addDays(today, 1) }, 'happenedOn', 'not-after-today'],
    [{ happenedAt: '25:00' }, 'happenedAt', 'time'],
    [{ toldOn: addDays(day, -1) }, 'toldOn', 'before-accident'],
    [{ place: ' ' }, 'place', 'required'],
    [{ event: 'x'.repeat(501) }, 'event', 'length'],
    [{ protection: ['cape'] }, 'protection', 'unknown'],
    [{ witnesses: 'Jan' }, 'witnesses', 'unknown'],
    [{ handling: 'first-aid', declaredOn: today }, 'declaredOn', 'not-allowed'],
    [{ handling: 'declare', worsenedOn: addDays(day, -1) }, 'worsenedOn', 'before-accident'],
  ])('refuses %j', async (over, field, reason) => {
    await choose({ accidentLog: true });
    expect(await reasonOf(await post(slip(over)))).toEqual([422, field, reason]);
  });

  it('is for administrators only', async () => {
    await choose({ accidentLog: true });
    const one = slip();
    await post(one);
    for (const [cookie, status] of [
      [supervisor, 403],
      [employee, 403],
      [undefined, 401],
    ] as const) {
      const as = cookie === undefined ? {} : { cookie };
      expect((await call(PATH, as)).status).toBe(status);
      expect((await call(PATH, { ...as, method: 'POST', body: slip() })).status).toBe(status);
      expect((await call(`${PATH}/${one.id}`, { ...as, method: 'PUT', body: one })).status).toBe(
        status,
      );
      expect((await call(`${PATH}/${one.id}`, { ...as, method: 'DELETE' })).status).toBe(status);
    }
  });

  it('is in the person’s export and goes when they are erased, also while switched off', async () => {
    await choose({ accidentLog: true });
    expect((await post(slip())).status).toBe(201);
    await choose({ accidentLog: false });
    const exported = await json<{ sections: Record<string, Record<string, unknown>[]> }>(
      await call(`/api/v1/privacy/export?workerId=${workerId}`, { cookie: admin }),
    );
    expect(exported.sections['accidents']).toMatchObject([{ event: 'The ladder slid away' }]);

    // Nothing else holds them: a former worker without engagements, sites or plans.
    const past = '2020-01-01';
    await env.DB.batch([
      env.DB.prepare('DELETE FROM shifts WHERE worker_id = ?').bind(workerId),
      env.DB.prepare(
        'UPDATE engagements SET starts_on = ?2, ends_on = ?2 WHERE worker_id = ?1',
      ).bind(workerId, past),
      env.DB.prepare(
        'UPDATE assignments SET starts_on = ?2, ends_on = ?2 WHERE worker_id = ?1',
      ).bind(workerId, past),
      env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(workerId),
    ]);
    const person = await env.DB.prepare('SELECT display_name FROM workers WHERE id = ?')
      .bind(workerId)
      .first<{ display_name: string }>();
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: person?.display_name },
    });
    expect(erased.status).toBe(200);
    expect(await env.DB.prepare('SELECT count(*) AS n FROM accident_log').first('n')).toBe(0);
    expect(await audits('accident')).toEqual([]);
  });

  it('goes after the company’s own number of years, with no other period set', async () => {
    await choose({ accidentLog: true });
    const year = Number(today.slice(0, 4));
    for (const back of [3, 1])
      expect((await post(slip({ happenedOn: `${String(year - back)}-06-01` }))).status).toBe(201);
    const left = () => env.DB.prepare('SELECT count(*) AS n FROM accident_log').first('n');
    await runMaintenance();
    expect(await left()).toBe(2);
    await choose({ accidentLog: false, accidentYears: 2 });
    await runMaintenance();
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      accidentLog: { accidents: 1, auditEvents: 1 },
      years: { accidentYears: 2 },
    });
    expect(await left()).toBe(1);
  });
});
