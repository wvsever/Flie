import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { anniversary } from '../../src/domain/long-service';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC121 and BC126, ADRs 0240 and 0241, and the people BC109 lists apart (ADR 0239). Every person
// and day here is invented.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const today = localDateIn(new Date(), 'Europe/Brussels');
const year = Number(today.slice(0, 4));
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
const SAMS = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f01';
type Fields = Record<string, unknown>;

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (method: string, path: string, body?: unknown, cookie: string | null = admin) =>
  call(`/api/v1/${path}`, {
    method,
    cookie,
    env: { OFFICIAL_ID_KEY: KEY },
    ...(body === undefined ? {} : { body }),
  });
const get = async <T = Fields>(path: string): Promise<T> => {
  const response = await send('GET', path);
  expect(response.status).toBe(200);
  return json<T>(response);
};
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function choose(change: Fields): Promise<void> {
  const current = await get('company-choices');
  expect((await send('PUT', 'company-choices', { ...current, ...change })).status).toBe(200);
}
const run = (sql: string, ...values: unknown[]) =>
  env.DB.prepare(sql)
    .bind(...values)
    .run();
const startsOn = (day: string, id = ENGAGEMENT) =>
  run('UPDATE engagements SET starts_on = ? WHERE id = ?', day, id);
const category = (value: string, id = ENGAGEMENT) =>
  run('UPDATE engagements SET worker_category = ? WHERE id = ?', value, id);
const started = (at: string) =>
  run(
    "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01', ?)",
    crypto.randomUUID(),
    ROBIN,
    at,
    at,
    DEMO.employee,
  );
interface Year {
  enabled: boolean;
  committee: string | null;
  records: Fields[];
  engagements: { id: string; workerId: string; category: string }[];
  worked: string[];
  allowances: { id: string; version: number; halfDays: number }[] | null;
}
const service = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  seniorityFrom: `${String(year - 25)}-06-01`,
  leaveYears: [],
  ...over,
});

describe('the year of long service (BC126)', () => {
  it('gives manual and unknown workers of the company itself, never office staff', async () => {
    await choose({ longService: true });
    await category('manual');
    await category('other', SAMS);
    const read = await get<Year>('long-service');
    expect(read).toMatchObject({ enabled: true, year, committee: null, allowances: null });
    expect(read.engagements.map(({ workerId }) => workerId)).toEqual([ROBIN]);
    await category('unknown', SAMS);
    const { engagements } = await get<Year>(`long-service?year=${String(year)}`);
    // Kim works for another company.
    expect(engagements.map(({ workerId }) => workerId).sort()).toEqual([SAM, ROBIN]);
    expect(await reasonOf(await send('GET', 'long-service?year=1999'))).toEqual([
      422,
      'year',
      'range',
    ]);
    await run(
      "INSERT INTO joint_committees (id, staff_group, committee, starts_on, created_at) VALUES (?, 'manual', '124', '2020-01-01', '2020-01-01T00:00:00Z')",
      crypto.randomUUID(),
    );
    expect((await get<Year>('long-service')).committee).toBe('124');
  });

  it('leaves out who left before the year, and shows an earlier contract of who is there', async () => {
    await choose({ longService: true });
    await startsOn('2001-01-01', SAMS);
    await run('UPDATE engagements SET ends_on = ? WHERE id = ?', `${String(year - 1)}-12-31`, SAMS);
    await run(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) SELECT 'aaaaaaaa-1111-4222-8333-0000000000e1', worker_id, employer_id, '2001-06-01', '2005-05-31', created_at, updated_at FROM engagements WHERE id = ?",
      ENGAGEMENT,
    );
    const { engagements } = await get<Year>('long-service');
    expect(engagements.map(({ workerId }) => workerId)).toEqual([ROBIN, ROBIN]);
  });

  it('says whether a day was worked in the year before a bonus', async () => {
    await choose({ longService: true });
    const from = `${String(year - 25)}-06-01`;
    await startsOn(from);
    expect((await get<Year>('long-service')).worked).toEqual([]);
    // The day the 25 years are reached is no longer in the year before.
    await started(`${String(year)}-06-01T06:00:00Z`);
    expect((await get<Year>('long-service')).worked).toEqual([]);
    await run('UPDATE time_events SET occurred_at = ?', `${String(year)}-05-31T06:00:00Z`);
    expect((await get<Year>('long-service')).worked).toEqual([ENGAGEMENT]);
    // A start that was corrected away does not count; one added by a correction does.
    await run(
      "INSERT INTO time_adjustments (id, worker_id, kind, occurred_at, target_event_id, reason, actor_user_id, created_at) SELECT ?, worker_id, 'void', occurred_at, id, 'Demo', ?, occurred_at FROM time_events",
      crypto.randomUUID(),
      DEMO.admin,
    );
    expect((await get<Year>('long-service')).worked).toEqual([]);
    await run(
      "INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, reason, actor_user_id, created_at) SELECT ?, worker_id, 'add', 'start', occurred_at, worksite_id, 'Demo', ?, occurred_at FROM time_events",
      crypto.randomUUID(),
      DEMO.admin,
    );
    expect((await get<Year>('long-service')).worked).toEqual([ENGAGEMENT]);
    // A confirmed day moves the window.
    expect(
      (await send('POST', 'long-service', service({ seniorityFrom: `${String(year - 25)}-01-01` })))
        .status,
    ).toBe(201);
    expect((await get<Year>('long-service')).worked).toEqual([]);
  });
});

describe('extra days in the leave figure (BC126, BC71)', () => {
  async function prepared(): Promise<{ id: string; press: Fields }> {
    await choose({ longService: true, leaveBalance: true });
    const one = service();
    const figure = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      year,
      halfDays: 40,
      correctionHalfDays: 0,
    };
    expect((await send('POST', 'long-service', one)).status).toBe(201);
    expect((await send('POST', 'leave-allowances', figure)).status).toBe(201);
    return { id: String(one['id']), press: { year, days: 2, version: 1, allowanceVersion: 1 } };
  }
  const halfDays = async () => (await get<Year>('long-service')).allowances?.[0]?.halfDays;

  it('adds them once, also when the button is pressed twice', async () => {
    const { id, press } = await prepared();
    const path = `long-service/${id}/leave`;
    const first = await send('POST', path, press);
    expect(first.status).toBe(200);
    expect(await json(first)).toMatchObject({ id, version: 2, leaveYears: [year] });
    expect(await halfDays()).toBe(44);
    expect((await send('POST', path, press)).status).toBe(200);
    expect(await halfDays()).toBe(44);
    expect(
      await reasonOf(await send('POST', path, { ...press, version: 2, allowanceVersion: 2 })),
    ).toEqual([409, undefined, 'already-there']);
    expect((await get<Year>('long-service')).records).toMatchObject([{ leaveYears: [year] }]);
    const { results } = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE action IN ('leave-allowance.update', 'long-service.update')",
    ).all();
    expect(results).toHaveLength(2);
  });

  it('changes nothing for a figure that changed, that is missing, or while a choice is off', async () => {
    const { id, press } = await prepared();
    const path = `long-service/${id}/leave`;
    expect(await reasonOf(await send('POST', path, { ...press, allowanceVersion: 9 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(await reasonOf(await send('POST', path, { ...press, version: 9 }))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect(await reasonOf(await send('POST', path, { ...press, days: 4 }))).toEqual([
      422,
      'days',
      'range',
    ]);
    expect(await reasonOf(await send('POST', path, { ...press, year: year + 1 }))).toEqual([
      422,
      'year',
      'required',
    ]);
    expect((await send('POST', `long-service/${crypto.randomUUID()}/leave`, press)).status).toBe(
      404,
    );
    for (const member of [DEMO.supervisor, DEMO.employee])
      expect((await send('POST', path, press, await signIn(member))).status).toBe(403);
    expect(await halfDays()).toBe(40);
    await choose({ leaveBalance: false });
    expect(await reasonOf(await send('POST', path, press))).toEqual([409, undefined, 'choice-off']);
  });
});

describe('the Overview’s dates (BC121, BC126)', () => {
  const contract = (over: Fields = {}): Fields => ({
    id: crypto.randomUUID(),
    workerId: ROBIN,
    engagementId: ENGAGEMENT,
    kind: 'fixed-term',
    endsOn: addDays(today, 10),
    signedOn: null,
    ...over,
  });

  it('names no person, and only what is not over', async () => {
    expect(await get('contract-dates/due')).toEqual({ contracts: [], service: [], closures: [] });
    await choose({ temporaryContracts: true, longService: true });
    await category('other', SAMS);
    const soon = addDays(today, 5);
    const from = anniversary(soon, -25);
    await startsOn(from);
    const one = contract();
    expect((await send('POST', 'contract-kinds', one)).status).toBe(201);
    expect(await get('contract-dates/due')).toEqual({
      contracts: [
        {
          kind: 'fixed-term',
          endsOn: one['endsOn'],
          signedOn: null,
          startsOn: from,
          engagedUntil: null,
        },
      ],
      service: [anniversary(from, 25)],
      closures: [],
    });
    await run('UPDATE engagements SET ends_on = ? WHERE id = ?', addDays(today, -1), ENGAGEMENT);
    expect(await get('contract-dates/due')).toEqual({ contracts: [], service: [], closures: [] });
  });

  it('names the day of an earlier contract until the office confirms a day', async () => {
    await choose({ longService: true });
    await category('other', SAMS);
    const from = anniversary(addDays(today, 5), -15);
    await startsOn(addDays(from, 4000));
    await run(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, worker_category, created_at, updated_at) SELECT ?, worker_id, employer_id, ?, ?, 'manual', created_at, updated_at FROM engagements WHERE id = ?",
      crypto.randomUUID(),
      from,
      addDays(from, 3000),
      ENGAGEMENT,
    );
    expect(await get('contract-dates/due')).toEqual({
      contracts: [],
      service: [anniversary(from, 15)],
      closures: [],
    });
    const one = service({ seniorityFrom: addDays(from, 4000) });
    expect((await send('POST', 'long-service', one)).status).toBe(201);
    expect(await get('contract-dates/due')).toEqual({ contracts: [], service: [], closures: [] });
  });

  it('leaves out a contract without an end and another committee, and is for administrators', async () => {
    await choose({ temporaryContracts: true, longService: true });
    await startsOn(anniversary(addDays(today, 5), -15));
    await category('other', SAMS);
    await send('POST', 'contract-kinds', contract({ kind: 'no-end', endsOn: null }));
    await run(
      "INSERT INTO joint_committees (id, staff_group, committee, starts_on, created_at) VALUES (?, 'manual', '121', '2020-01-01', '2020-01-01T00:00:00Z')",
      crypto.randomUUID(),
    );
    expect(await get('contract-dates/due')).toEqual({ contracts: [], service: [], closures: [] });
    for (const member of [DEMO.supervisor, DEMO.employee])
      expect(
        (await send('GET', 'contract-dates/due', undefined, await signIn(member))).status,
      ).toBe(403);
  });

  it('gives the first day of a building holiday in the two weeks before the six-week day (BC109)', async () => {
    const closed = (from: number, to: number, over: Fields = {}) =>
      run(
        "INSERT INTO calendar_entries (id, kind, name, starts_on, ends_on, worksite_id, region, created_at) VALUES (?, ?, 'Closure (demo)', ?, ?, ?, ?, '2026-01-01T00:00:00Z')",
        crypto.randomUUID(),
        over['kind'] ?? 'building-holiday',
        addDays(today, from),
        addDays(today, to),
        over['site'] ?? null,
        over['region'] ?? null,
      );
    const listed = async () => (await get<{ closures: string[] }>('contract-dates/due')).closures;
    await run('DELETE FROM calendar_entries');
    await closed(41, 43);
    await closed(57, 60);
    await closed(47, 47, { kind: 'rest-day' });
    await closed(48, 48, { region: 'flanders' });
    await closed(48, 48, { site: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01' });
    await choose({ leaveBalance: true });
    expect(await listed()).toEqual([]);
    // The second week goes on after a weekend, so it is the same closure.
    await closed(49, 53);
    await closed(56, 56);
    expect(await listed()).toEqual([addDays(today, 49)]);
    await choose({ leaveBalance: false, temporaryContracts: true });
    expect(await listed()).toEqual([]);
  });

  it('refuses the engagement of another company', async () => {
    await choose({ temporaryContracts: true });
    const other = contract({
      workerId: KIM,
      engagementId: '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03',
    });
    expect((await reasonOf(await send('POST', 'contract-kinds', other)))[2]).toBe('other-employer');
  });
});

describe('who a closure lists apart (BC109)', () => {
  it('gives agency workers, and students and flexi-jobs while those lists are on', async () => {
    await choose({ leaveBalance: true, studentContracts: true });
    await run('UPDATE employers SET temporary_agency = 1 WHERE own_company = 0');
    const student = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      engagementId: ENGAGEMENT,
      contractSignedOn: null,
      declared: [],
      chairLetterOn: null,
      riskTalkOn: null,
    };
    expect((await send('POST', 'student-contracts', student)).status).toBe(201);
    const apart = async () =>
      (
        await get<{ apart: { workerId: string; kind: string }[] }>(`leave-allowances?year=2027`)
      ).apart
        .map(({ workerId, kind }) => `${workerId} ${kind}`)
        .sort();
    expect(await apart()).toEqual([`${ROBIN} student-contract`, `${KIM} agency`].sort());
    await choose({ studentContracts: false });
    expect(await apart()).toEqual([`${KIM} agency`]);
  });
});
