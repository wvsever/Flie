import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// ADRs 0141 to 0144: the office's registers about workers, each a company choice that is off by
// default. Every person, day and training here is invented.
const today = localDateIn(new Date(), 'Europe/Brussels');
const year = Number(today.slice(0, 4));
type Fields = Record<string, unknown>;

let admin = '';
let workerId = '';
let otherId = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  const rows = await env.DB.prepare('SELECT id FROM workers ORDER BY id LIMIT 2').all<{
    id: string;
  }>();
  workerId = rows.results[0]?.id ?? '';
  otherId = rows.results[1]?.id ?? '';
  expect(otherId).not.toBe('');
});

const get = async <T = Fields>(path: string) =>
  json<T>(await call(`/api/v1/${path}`, { cookie: admin }));
const send = (method: string, path: string, body?: unknown, cookie: string | null = admin) =>
  call(`/api/v1/${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(change: Fields): Promise<void> {
  const current = await get('company-choices');
  expect((await send('PUT', 'company-choices', { ...current, ...change })).status).toBe(200);
}
const runMaintenance = () =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
const count = async (table: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first<{ n: number }>())?.n ?? -1;
const events = async (type: string) =>
  (
    await env.DB.prepare(
      'SELECT action, metadata FROM audit_events WHERE resource_type = ? ORDER BY rowid',
    )
      .bind(type)
      .all<{ action: string; metadata: string }>()
  ).results.map((row) => [row.action, JSON.parse(row.metadata) as unknown]);

const claim = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId,
  firstDay: addDays(today, -10),
  kind: 'certificate',
  sentOn: null,
  confirmedOn: null,
  outcome: null,
  outcomeOn: null,
  ...over,
});
const allowance = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId,
  year,
  halfDays: 40,
  correctionHalfDays: 0,
  ...over,
});
const training = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  title: 'Working at height (demo)',
  provider: null,
  kind: 'in-company',
  formal: true,
  startsOn: addDays(today, -5),
  endsOn: addDays(today, 5),
  plannedPeople: 2,
  planSentOn: null,
  planApprovedOn: null,
  proof: null,
  askedOn: null,
  outcome: null,
  outcomeOn: null,
  attendance: [{ workerId, date: addDays(today, -5), minutes: 240 }],
  ...over,
});
const apprentice = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId,
  mentorWorkerId: otherId,
  kind: 'alternating',
  startsOn: addDays(today, -30),
  endsOn: addDays(today, 300),
  schoolDays: [1, 2],
  adultOn: null,
  ...over,
});
const REGISTERS = [
  { path: 'sick-pay-claims', choice: 'sickPayList', table: 'sick_pay_claims', make: claim },
  { path: 'leave-allowances', choice: 'leaveBalance', table: 'leave_allowances', make: allowance },
  { path: 'trainings', choice: 'trainingRecords', table: 'trainings', make: training },
  { path: 'apprentices', choice: 'apprentices', table: 'apprentices', make: apprentice },
];

describe.each(REGISTERS)('the register $path', ({ path, choice, table, make }) => {
  const listPath = path === 'leave-allowances' ? `${path}?year=${year}` : path;
  const records = async () => {
    const list = await get<{ enabled: boolean; records?: Fields[]; allowances?: Fields[] }>(
      listPath,
    );
    return [list.enabled, list.records ?? list.allowances];
  };

  it('is off until an administrator switches it on; switching off hides and keeps', async () => {
    expect(await records()).toEqual([false, []]);
    const one = make();
    expect(await reasonOf(await send('POST', path, one))).toEqual([409, undefined, 'choice-off']);
    await choose({ [choice]: true });
    const added = await send('POST', path, one);
    expect(added.status).toBe(201);
    expect(await json(added)).toEqual({ ...one, version: 1 });
    expect(await records()).toEqual([true, [{ ...one, version: 1 }]]);
    await choose({ [choice]: false });
    expect(await records()).toEqual([false, []]);
    expect(await reasonOf(await send('PUT', `${path}/${String(one['id'])}`, one))).toEqual([
      409,
      undefined,
      'choice-off',
    ]);
    expect(await count(table)).toBe(1);
    expect((await send('DELETE', `${path}/${String(one['id'])}`)).status).toBe(200);
    expect((await send('DELETE', `${path}/${String(one['id'])}`)).status).toBe(404);
    expect(await count(table)).toBe(0);
  });

  it('recognises a repeated request and refuses a stale change or an unknown worker', async () => {
    await choose({ [choice]: true });
    const one = make();
    const item = `${path}/${String(one['id'])}`;
    expect((await send('POST', path, one)).status).toBe(201);
    expect((await send('POST', path, one)).status).toBe(200);
    const other = make({ id: one['id'], workerId: otherId, mentorWorkerId: null, title: 'Other' });
    expect(await reasonOf(await send('POST', path, other))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const changed = { ...other, version: 1 };
    const updated = await send('PUT', item, changed);
    expect(updated.status).toBe(200);
    expect(await json(updated)).toMatchObject({ id: one['id'], version: 2 });
    expect(await reasonOf(await send('PUT', item, { ...one, version: 1 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const stranger = crypto.randomUUID();
    const unknown =
      path === 'trainings'
        ? make({ attendance: [{ workerId: stranger, date: today, minutes: 60 }] })
        : make({ workerId: stranger });
    expect(await reasonOf(await send('POST', path, unknown))).toEqual([
      422,
      path === 'trainings' ? 'attendance' : 'workerId',
      'unknown',
    ]);
    expect((await send('PUT', `${path}/${stranger}`, changed)).status).toBe(404);
  });

  it('is for administrators only', async () => {
    await choose({ [choice]: true });
    for (const person of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(person);
      expect((await send('GET', listPath, undefined, cookie)).status).toBe(403);
      expect((await send('POST', path, make(), cookie)).status).toBe(403);
      const item = `${path}/${crypto.randomUUID()}`;
      expect((await send('PUT', item, make(), cookie)).status).toBe(403);
      expect((await send('DELETE', item, undefined, cookie)).status).toBe(403);
    }
    expect((await send('GET', listPath, undefined, null)).status).toBe(401);
  });
});

describe('the sick-pay list', () => {
  it('audits each reading without a name, and tells the Overview only a day and a term', async () => {
    await choose({ sickPayList: true });
    const open = claim();
    const sent = claim({ firstDay: addDays(today, -9), sentOn: today });
    for (const line of [open, sent])
      expect((await send('POST', 'sick-pay-claims', line)).status).toBe(201);
    expect(await reasonOf(await send('POST', 'sick-pay-claims', claim()))).toEqual([
      409,
      undefined,
      'already-there',
    ]);
    await get('sick-pay-claims');
    expect(await events('sick-pay-claim')).toEqual([
      ['sick-pay-claim.add', {}],
      ['sick-pay-claim.add', {}],
      ['sick-pay-claim.view', { records: 2 }],
    ]);
    expect(await get('sick-pay-claims/due')).toEqual({
      certificates: [{ firstDay: open['firstDay'], kind: 'certificate' }],
    });
    await choose({ sickPayList: false });
    expect(await get('sick-pay-claims/due')).toEqual({ certificates: [] });
    const cookie = await signIn(DEMO.supervisor);
    expect((await send('GET', 'sick-pay-claims/due', undefined, cookie)).status).toBe(403);
  });

  it('deletes lines past the company’s years at night, also while it is off', async () => {
    await choose({ sickPayList: true, sickPayListYears: 1 });
    expect(
      await reasonOf(
        await send('POST', 'sick-pay-claims', claim({ firstDay: `${year - 2}-12-31` })),
      ),
    ).toEqual([422, 'firstDay', 'past-period']);
    const kept = claim({ firstDay: `${year - 1}-01-01` });
    const old = claim();
    for (const line of [kept, old])
      expect((await send('POST', 'sick-pay-claims', line)).status).toBe(201);
    await env.DB.prepare('UPDATE sick_pay_claims SET first_day = ? WHERE id = ?')
      .bind(`${year - 2}-12-31`, old['id'])
      .run();
    await choose({ sickPayList: false });
    await runMaintenance();
    const left = await env.DB.prepare('SELECT id FROM sick_pay_claims').all<{ id: string }>();
    expect(left.results).toEqual([{ id: kept['id'] }]);
    const sweep = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep'",
    ).first<{ metadata: string }>();
    expect(JSON.parse(sweep?.metadata ?? '{}')).toMatchObject({
      sickPayClaims: { claims: 1, auditEvents: 1 },
      years: { sickPayListYears: 1 },
    });
  });
});

describe('the eighteenth birthday of an apprentice (BC75)', () => {
  it('goes at night once it has passed, and stays while it is ahead', async () => {
    await choose({ apprentices: true });
    const passed = apprentice({ adultOn: addDays(today, 10) });
    const ahead = apprentice({
      workerId: otherId,
      mentorWorkerId: null,
      adultOn: addDays(today, 1),
    });
    for (const one of [passed, ahead])
      expect((await send('POST', 'apprentices', one)).status).toBe(201);
    await env.DB.prepare('UPDATE apprentices SET adult_on = ? WHERE id = ?')
      .bind(today, passed['id'])
      .run();
    await runMaintenance();
    const left = await env.DB.prepare('SELECT id, adult_on FROM apprentices').all();
    expect(left.results).toHaveLength(2);
    expect(left.results).toEqual(
      expect.arrayContaining([
        { id: passed['id'], adult_on: null },
        { id: ahead['id'], adult_on: addDays(today, 1) },
      ]),
    );
  });
});

describe('yearly leave (BC71)', () => {
  it('gives approved holiday and the company’s own engagements of that year, without a reason', async () => {
    await choose({ leaveBalance: true });
    expect((await send('POST', 'leave-allowances', allowance())).status).toBe(201);
    const next = allowance({ year: year + 1 });
    expect((await send('POST', 'leave-allowances', next)).status).toBe(201);
    expect(await reasonOf(await send('POST', 'leave-allowances', allowance()))).toEqual([
      409,
      undefined,
      'already-there',
    ]);
    const read = await get<{ allowances: Fields[]; engagements: Fields[] }>(
      `leave-allowances?year=${year}`,
    );
    expect(read.allowances).toMatchObject([{ year }]);
    expect(read.engagements.length).toBeGreaterThan(0);
    for (const engagement of read.engagements)
      expect(Object.keys(engagement).sort()).toEqual(['endsOn', 'startsOn', 'workerId']);
    expect(await reasonOf(await call('/api/v1/leave-allowances', { cookie: admin }))).toEqual([
      422,
      'year',
      'range',
    ]);
  });
});

describe('trainings (BC74)', () => {
  it('replaces the attendance with a change, and keeps it on a stale one', async () => {
    await choose({ trainingRecords: true });
    const one = training();
    const item = `trainings/${String(one['id'])}`;
    expect((await send('POST', 'trainings', one)).status).toBe(201);
    const attendance = [
      { workerId, date: addDays(today, -4), minutes: 480 },
      { workerId: otherId, date: addDays(today, -4), minutes: 480 },
    ];
    expect((await send('PUT', item, { ...one, attendance, version: 1 })).status).toBe(200);
    // The version a stale change would write is the one that is there now.
    expect((await send('PUT', item, { ...one, attendance: [], version: 1 })).status).toBe(409);
    const [stored] = (await get<{ records: { attendance: unknown[] }[] }>('trainings')).records;
    expect(stored?.attendance).toHaveLength(2);
    expect((await send('DELETE', item)).status).toBe(200);
    expect(await count('training_attendance')).toBe(0);
  });
});

describe('what happens to the records with the person', () => {
  const addAll = async (): Promise<void> => {
    await choose(Object.fromEntries(REGISTERS.map(({ choice }) => [choice, true])));
    for (const { path, make } of REGISTERS)
      expect((await send('POST', path, make())).status).toBe(201);
  };

  it('exports them, and a mentor only learns that they are one', async () => {
    await addAll();
    const sections = async (person: string) =>
      (await get<{ sections: Record<string, Fields[]> }>(`privacy/export?workerId=${person}`))
        .sections;
    const own = await sections(workerId);
    expect(own['sickPayClaims']).toMatchObject([{ kind: 'certificate' }]);
    expect(own['leaveAllowances']).toMatchObject([{ year, days: 20, correctionDays: 0 }]);
    expect(own['trainingAttendance']).toMatchObject([{ minutes: 240 }]);
    expect(own['apprenticeships']).toMatchObject([{ schoolDays: '12' }]);
    const mentor = await sections(otherId);
    expect(mentor['apprenticeships']).toEqual([]);
    expect(mentor['mentorOf']).toEqual([
      { kind: 'alternating', startsOn: addDays(today, -30), endsOn: addDays(today, 300) },
    ]);
  });

  it('deletes ended trainings and agreements, and a former worker’s last records', async () => {
    await addAll();
    await env.DB.batch([
      env.DB.prepare("UPDATE trainings SET starts_on = '2020-01-01', ends_on = '2020-01-02'"),
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, active, created_at, updated_at) VALUES ('aaaaaaaa-1111-4222-8333-0000000000f1', 'Former (demo)', 0, '2015-01-01T00:00:00.000Z', '2015-01-01T00:00:00.000Z')",
      ),
      env.DB.prepare(
        "UPDATE apprentices SET mentor_worker_id = 'aaaaaaaa-1111-4222-8333-0000000000f1'",
      ),
      env.DB.prepare(
        "UPDATE leave_allowances SET worker_id = 'aaaaaaaa-1111-4222-8333-0000000000f1'",
      ),
    ]);
    const policy = await get('retention-policy');
    expect((await send('PUT', 'retention-policy', { ...policy, endedRecordYears: 5 })).status).toBe(
      200,
    );
    await runMaintenance();
    expect(await count('trainings')).toBe(0);
    expect(await count('training_attendance')).toBe(0);
    expect(await count('leave_allowances')).toBe(0);
    const left = await env.DB.prepare('SELECT mentor_worker_id AS mentor FROM apprentices').all();
    expect(left.results).toEqual([{ mentor: null }]);
    const former = await env.DB.prepare(
      "SELECT 1 FROM workers WHERE display_name = 'Former (demo)'",
    ).first();
    expect(former).toBeNull();
    await env.DB.prepare(
      "UPDATE apprentices SET starts_on = '2020-01-01', ends_on = '2020-06-30'",
    ).run();
    await runMaintenance();
    expect(await count('apprentices')).toBe(0);
  });
});
