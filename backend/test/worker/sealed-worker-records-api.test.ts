import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { quarterOf } from '../../src/domain/quarters';
import { addDays, weekStart } from '../../src/domain/timesheets';
import { D1PrivacyStore } from '../../src/worker/adapters/d1-privacy-store';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADRs 0153 to 0156 and 0202: flexi-jobs, student contracts, written requests, Dimona references
// and permit renewals, stored encrypted. Every
// person and day here is invented.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const ZONE = 'Europe/Brussels';
const today = localDateIn(new Date(), ZONE);
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
/** Kim works for another company. */
const OTHER_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
type Fields = Record<string, unknown>;

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const send = (
  method: string,
  path: string,
  body?: unknown,
  { cookie = admin, key = KEY }: { cookie?: string | null; key?: string | undefined } = {},
) =>
  call(`/api/v1/${path}`, {
    method,
    cookie,
    env: { OFFICIAL_ID_KEY: key },
    ...(body === undefined ? {} : { body }),
  });
const noKey = (method: string, path: string, body?: unknown) =>
  call(`/api/v1/${path}`, { method, cookie: admin, ...(body === undefined ? {} : { body }) });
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
const count = async (from: string): Promise<number> =>
  (await env.DB.prepare(`SELECT count(*) AS n FROM ${from}`).first<{ n: number }>())?.n ?? -1;
const events = async (type: string): Promise<string[]> =>
  (
    await env.DB.prepare(
      'SELECT action || metadata AS line FROM audit_events WHERE resource_type = ? ORDER BY rowid',
    )
      .bind(type)
      .all<{ line: string }>()
  ).results.map((row) => row.line);
const shift = (date: string, startsAt: string, endsAt: string) =>
  env.DB.prepare(
    "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, '', ?, ?)",
  ).bind(crypto.randomUUID(), ROBIN, HARBOUR, date, startsAt, endsAt, DEMO.admin, `${date}T00:00Z`);
let sequence = 0;
const event = (type: string, date: string, time: string) => {
  const at = new Date(
    Date.parse(startOfLocalDay(date, ZONE)) +
      (Number(time.slice(0, 2)) * 60 + Number(time.slice(3))) * 60_000,
  ).toISOString();
  sequence += 1;
  return env.DB.prepare(
    'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
  ).bind(
    crypto.randomUUID(),
    ROBIN,
    sequence,
    type,
    at,
    at,
    type === 'start' ? HARBOUR : null,
    DEMO.employee,
  );
};
const approve = (date: string) =>
  env.DB.prepare(
    "INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at) VALUES (?, ?, 'approved', 'r', ?, ?, '{\"totalMs\":1}', 1, ?)",
  ).bind(ROBIN, weekStart(date), DEMO.admin, `${date}T20:00:00Z`, `${date}T20:00:00Z`);

const flexi = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  agreementSignedOn: '2026-01-04',
  checkedQuarters: ['2026-Q4'],
  pensioner: 'yes',
  ...over,
});
const student = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  contractSignedOn: '2026-01-04',
  declared: [{ quarter: '2026-Q4', hours: 160 }],
  chairLetterOn: null,
  riskTalkOn: null,
  ...over,
});
const request = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  kind: 'time-credit',
  madeOn: '2026-12-01',
  size: 'up-to-10',
  answeredOn: null,
  alreadyGiven: false,
  adviserConfirmed: false,
  ...over,
});
const noticeNumber = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  month: '2026-12',
  number: 'DEMO-0001',
  ...over,
});
const dimona = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  reference: 'DIMONA-1',
  declaredOn: '2026-01-05',
  ...over,
});
const renewal = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  askedOn: '2026-11-03',
  temporaryUntil: '2027-02-15',
  ...over,
});
const fitness = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  outcome: 'adapted',
  decidedOn: '2026-11-03',
  nextOn: '2027-11-03',
  ...over,
});
const competent = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  kinds: ['demolition'],
  reason: 'Ten years of demolition',
  ...over,
});
const POINTS = 'aCompany aPerson bCompany bPerson cCompany cPerson d e f gFact gFreedom h i';
const ninePoints = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: KIM,
  engagementId: OTHER_ENGAGEMENT,
  answeredOn: '2026-12-01',
  startsOn: '2026-03-01',
  first: { through: 'self', ownEmployee: 'no', family: 'no', sector: 'yes' },
  answers: Object.fromEntries(POINTS.split(' ').map((point) => [point, 'unknown'])),
  rented: ['6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f99'],
  ...over,
});
const stay = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  from: '2026-11-02',
  to: '2026-11-06',
  days: 5,
  lodging: 'provided',
  meals: 'paid',
  ...over,
});
const contract = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  kind: 'fixed-term',
  endsOn: '2027-02-28',
  signedOn: '2026-11-03',
  ...over,
});
const service = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  engagementId: ENGAGEMENT,
  seniorityFrom: '2002-06-01',
  leaveYears: [2026],
  ...over,
});
/** Read lists that leave an event, because of what they say about somebody. */
const AUDITED: readonly string[] = [
  'wage-claim',
  'worker-request',
  'nine-points',
  'fitness-decision',
];
const claim = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  receivedOn: '2026-11-02',
  declaredOn: '2026-11-10',
  payrollOn: null,
  closedOn: '2026-12-01',
  ...over,
});
const REGISTERS = [
  {
    path: 'wage-claims',
    choice: 'wageClaims',
    type: 'wage-claim',
    section: 'wageClaims',
    make: claim,
    change: { payrollOn: '2026-11-03' },
    secret: '2026-11-',
  },
  {
    path: 'contract-kinds',
    choice: 'temporaryContracts',
    type: 'contract-kind',
    section: 'contractKinds',
    make: contract,
    change: { kind: 'no-end', endsOn: null },
    secret: 'fixed-term',
  },
  {
    path: 'long-service',
    choice: 'longService',
    type: 'long-service',
    section: 'longService',
    make: service,
    change: { seniorityFrom: '2001-06-01' },
    secret: '2002-06-01',
  },
  {
    path: 'away-stays',
    choice: 'awayStays',
    type: 'away-stay',
    section: 'awayStays',
    make: stay,
    change: { days: 4 },
    secret: '2026-11-0',
  },
  {
    path: 'competent-persons',
    choice: 'competentPersons',
    type: 'competent-person',
    section: 'competentPersons',
    make: competent,
    change: { kinds: ['scaffold'] },
    secret: 'Ten years of demolition',
  },
  {
    path: 'nine-points',
    choice: 'ninePointsAnswers',
    type: 'nine-points',
    section: 'ninePointsAnswers',
    make: ninePoints,
    change: { startsOn: '2026-04-01' },
    secret: 'ownEmployee',
  },
  {
    path: 'fitness-decisions',
    choice: 'fitnessDecisions',
    type: 'fitness-decision',
    section: 'fitnessDecisions',
    make: fitness,
    change: { outcome: 'fit', nextOn: null },
    secret: 'adapted',
  },
  {
    path: 'dimona-references',
    choice: 'dimonaReferences',
    type: 'dimona-reference',
    section: 'dimonaReferences',
    make: dimona,
    change: { reference: 'DIMONA-2' },
    secret: 'DIMONA-1',
  },
  {
    path: 'permit-renewals',
    choice: 'permitRenewals',
    type: 'permit-renewal',
    section: 'permitRenewals',
    make: renewal,
    change: { temporaryUntil: null },
    secret: '2027-02-15',
  },
  {
    path: 'flexi-jobs',
    choice: 'flexiJobs',
    type: 'flexi-job',
    section: 'flexiJobs',
    make: flexi,
    change: { pensioner: 'no' },
    secret: '2026-01-04',
  },
  {
    path: 'student-contracts',
    choice: 'studentContracts',
    type: 'student-contract',
    section: 'studentContracts',
    make: student,
    change: { chairLetterOn: '2026-02-01' },
    secret: 'declared',
  },
  {
    path: 'worker-requests',
    choice: 'workerRequests',
    type: 'worker-request',
    section: 'workerRequests',
    make: request,
    change: { answeredOn: '2026-12-10' },
    secret: 'time-credit',
  },
  {
    path: 'weather-notice-numbers',
    choice: 'weatherAbsences',
    type: 'weather-notice-number',
    section: 'weatherNoticeNumbers',
    make: noticeNumber,
    change: { number: 'DEMO-0002' },
    secret: 'DEMO-0001',
  },
] as const;

describe.each(REGISTERS)('the encrypted register $path', (register) => {
  const { path, choice, type, section, make, change, secret } = register;
  const listed = async () => {
    const { enabled, records } = await get<{ enabled: boolean; records: Fields[] }>(path);
    return [enabled, records];
  };

  it('is off by default; off hides and keeps, and a record can still be removed', async () => {
    expect(await listed()).toEqual([false, []]);
    const one = make();
    expect(await reasonOf(await send('POST', path, one))).toEqual([409, undefined, 'choice-off']);
    await choose({ [choice]: true });
    expect((await send('POST', path, one)).status).toBe(201);
    expect((await send('POST', path, one)).status).toBe(200);
    expect(await reasonOf(await send('POST', path, { ...one, ...change }))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    expect(await listed()).toEqual([true, [{ ...one, version: 1 }]]);
    const changed = await send('PUT', `${path}/${String(one['id'])}`, {
      ...one,
      ...change,
      version: 1,
    });
    expect(await json(changed)).toEqual({ ...one, ...change, version: 2 });
    expect(
      await reasonOf(await send('PUT', `${path}/${String(one['id'])}`, { ...one, version: 1 })),
    ).toEqual([409, undefined, 'stale-version']);
    await choose({ [choice]: false });
    expect(await listed()).toEqual([false, []]);
    expect(await count('sealed_worker_records')).toBe(1);
    // Removing needs neither the choice nor the key.
    expect((await noKey('DELETE', `${path}/${String(one['id'])}`)).status).toBe(200);
    expect((await noKey('DELETE', `${path}/${String(one['id'])}`)).status).toBe(404);
    expect(await count('sealed_worker_records')).toBe(0);
  });

  it('stores nothing readable, and the audit says only that something changed', async () => {
    await choose({ [choice]: true });
    const one = make();
    await send('POST', path, one);
    const row = await env.DB.prepare('SELECT * FROM sealed_worker_records').first<Fields>();
    expect(row?.['sealed']).toMatch(/^v1\.[\w-]{16}\.[\w-]+$/);
    expect(JSON.stringify({ ...row, created_at: '', updated_at: '' })).not.toContain(secret);
    expect(row?.['kept_from']).toBe(
      ['worker-request', 'weather-notice-number', 'away-stay', 'wage-claim'].includes(type)
        ? '2026-12-31'
        : null,
    );
    expect(await events(type)).toEqual([`${type}.add{}`]);
    await send('GET', path);
    expect(await events(type)).toEqual(
      AUDITED.includes(type) ? [`${type}.add{}`, `${type}.view{"records":1}`] : [`${type}.add{}`],
    );
  });

  it('answers 503 without the key, with another key and for a copied text', async () => {
    await choose({ [choice]: true });
    const one = make();
    const missing = [503, undefined, 'personal-data-key-missing'];
    expect(await reasonOf(await noKey('POST', path, one))).toEqual(missing);
    expect(await count('sealed_worker_records')).toBe(0);
    await send('POST', path, one);
    expect(await reasonOf(await noKey('GET', path))).toEqual(missing);
    const unreadable = [503, undefined, 'personal-data-unreadable'];
    const other = { key: btoa('x'.repeat(32)) };
    expect(await reasonOf(await send('GET', path, undefined, other))).toEqual(unreadable);
    await env.DB.prepare('UPDATE sealed_worker_records SET id = ?').bind(crypto.randomUUID()).run();
    expect(await reasonOf(await send('GET', path))).toEqual(unreadable);
  });

  it('is for administrators only', async () => {
    await choose({ [choice]: true });
    const one = make();
    await send('POST', path, one);
    for (const member of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(member);
      for (const [method, target] of [
        ['GET', path],
        ['POST', path],
        ['PUT', `${path}/${String(one['id'])}`],
        ['DELETE', `${path}/${String(one['id'])}`],
      ] as const)
        expect(
          (await send(method, target, method === 'GET' ? undefined : one, { cookie })).status,
        ).toBe(403);
    }
    expect((await send('GET', path, undefined, { cookie: null })).status).toBe(401);
  });

  it('is opened in the person’s export and goes when they are erased, with its events', async () => {
    await choose({ [choice]: true });
    const one = make();
    const person = String(one['workerId']);
    await send('POST', path, one);
    const exported = await get<{ sections: Record<string, Fields[]> }>(
      `privacy/export?workerId=${person}`,
    );
    const { id } = one;
    const facts = Object.fromEntries(
      Object.entries(one).filter(([name]) => name !== 'workerId' && name !== 'engagementId'),
    );
    expect(exported.sections[section]).toEqual([expect.objectContaining({ id, ...facts })]);
    // Without the key the export says that there is a record it could not read.
    const sealed = await json<{ sections: Record<string, Fields[]> }>(
      await noKey('GET', `privacy/export?workerId=${person}`),
    );
    expect(sealed.sections[section]).toEqual([expect.objectContaining({ id, unreadable: true })]);
    const other = await get<{ sections: Record<string, Fields[]> }>(
      `privacy/export?workerId=${person === KIM ? ROBIN : KIM}`,
    );
    expect(other.sections[section]).toEqual([]);

    await new D1PrivacyStore(env.DB).erase(
      { userId: null, workerId: person, userName: null, workerName: 'Erased', erased: false },
      DEMO.admin,
      new Date().toISOString(),
    );
    expect(await count('sealed_worker_records')).toBe(0);
    expect(await events(type)).toEqual([]);
  });

  it('goes with the nightly run once its period has passed', async () => {
    await choose({ [choice]: true });
    const one = make();
    const engagement = one['workerId'] === KIM ? OTHER_ENGAGEMENT : ENGAGEMENT;
    await send('POST', path, one);
    const sweep = (cutoff: string) =>
      new D1RetentionStore(env.DB).deleteEndedRecords(cutoff, `${cutoff}T00:00:00Z`, 100);
    await env.DB.prepare('UPDATE engagements SET ends_on = ? WHERE id = ?')
      .bind('2026-12-31', engagement)
      .run();
    await sweep('2026-12-31');
    expect(await count('sealed_worker_records')).toBe(1);
    await sweep('2027-01-01');
    expect(await count('sealed_worker_records')).toBe(0);
    expect(await count(`engagements WHERE id = '${engagement}'`)).toBe(0);
  });
});

describe('what a record may be about', () => {
  it('takes one RVA receipt number per worker and month (BC6)', async () => {
    await choose({ weatherAbsences: true });
    const path = 'weather-notice-numbers';
    expect((await send('POST', path, noticeNumber())).status).toBe(201);
    const second = await send('POST', path, noticeNumber({ number: 'DEMO-0002' }));
    expect(await reasonOf(second)).toEqual([409, undefined, 'already-there']);
    const other = noticeNumber({ month: '2026-11' });
    expect((await send('POST', path, other)).status).toBe(201);
    const moved = { ...other, month: '2026-12', version: 1 };
    expect(await reasonOf(await send('PUT', `${path}/${String(other['id'])}`, moved))).toEqual([
      409,
      undefined,
      'already-there',
    ]);
    expect((await send('POST', path, noticeNumber({ workerId: KIM }))).status).toBe(201);
  });

  it('counts no day of a worker away from home twice, and only days that passed (BC35)', async () => {
    await choose({ awayStays: true });
    const refused = async (over: Fields) => reasonOf(await send('POST', 'away-stays', stay(over)));
    expect((await send('POST', 'away-stays', stay())).status).toBe(201);
    expect(await refused({ from: '2026-11-06', to: '2026-11-10' })).toEqual([
      409,
      undefined,
      'already-there',
    ]);
    const next = stay({ from: '2026-11-09', to: '2026-11-10', days: 2 });
    expect((await send('POST', 'away-stays', next)).status).toBe(201);
    const moved = { ...next, from: '2026-11-05', version: 1 };
    expect(await reasonOf(await send('PUT', `away-stays/${String(next['id'])}`, moved))).toEqual([
      409,
      undefined,
      'already-there',
    ]);
    expect((await send('POST', 'away-stays', stay({ workerId: KIM }))).status).toBe(201);
    expect(await refused({ to: '2026-11-01' })).toEqual([422, 'to', 'before-start']);
    expect(await refused({ to: '2026-12-01' })).toEqual([422, 'to', 'same-month']);
    expect(await refused({ days: 6 })).toEqual([422, 'days', 'days']);
    expect(await refused({ meals: undefined })).toEqual([422, 'meals', 'required']);
    const tomorrow = addDays(today, 1);
    expect(await refused({ from: tomorrow, to: tomorrow, days: 1 })).toEqual([
      422,
      'to',
      'not-after-today',
    ]);
  });

  it('keeps a claim on a wage while it runs, and takes no day before the letter (BC82)', async () => {
    await choose({ wageClaims: true });
    const refused = async (over: Fields) =>
      reasonOf(await send('POST', 'wage-claims', claim(over)));
    const running = claim({ receivedOn: '2015-03-02', declaredOn: null, closedOn: null });
    expect((await send('POST', 'wage-claims', running)).status).toBe(201);
    // Another creditor can claim the same wage on the same day.
    expect(
      (await send('POST', 'wage-claims', { ...running, id: crypto.randomUUID() })).status,
    ).toBe(201);
    const kept = await env.DB.prepare(
      "SELECT DISTINCT kept_from FROM sealed_worker_records WHERE register = 'wage-claim'",
    ).all<{ kept_from: string }>();
    expect(kept.results).toEqual([{ kept_from: '9999-12-31' }]);
    expect(await refused({ receivedOn: null })).toEqual([422, 'receivedOn', 'required']);
    expect(await refused({ receivedOn: addDays(today, 1) })).toEqual([
      422,
      'receivedOn',
      'not-after-today',
    ]);
    expect(await refused({ payrollOn: '2026-11-01' })).toEqual([
      422,
      'payrollOn',
      'before-received',
    ]);
    expect(await refused({ closedOn: addDays(today, 1) })).toEqual([
      422,
      'closedOn',
      'not-after-today',
    ]);
  });

  it('takes the nine points only for somebody at another company, no agency (BC85)', async () => {
    await choose({ ninePointsAnswers: true });
    const refused = async (over: Fields) =>
      reasonOf(await send('POST', 'nine-points', ninePoints(over)));
    const other = [422, 'engagementId', 'not-another-company'];
    expect(await refused({ workerId: ROBIN, engagementId: ENGAGEMENT })).toEqual(other);
    await env.DB.prepare(
      'UPDATE employers SET temporary_agency = 1 WHERE id = (SELECT employer_id FROM engagements WHERE id = ?)',
    )
      .bind(OTHER_ENGAGEMENT)
      .run();
    expect(await refused({})).toEqual(other);
    expect(await count('sealed_worker_records')).toBe(0);
  });

  it('takes the worker’s own engagement with the company, once', async () => {
    await choose({ flexiJobs: true, studentContracts: true });
    const refused = async (over: Fields) => reasonOf(await send('POST', 'flexi-jobs', flexi(over)));
    expect(await refused({ engagementId: crypto.randomUUID() })).toEqual([
      422,
      'engagementId',
      'unknown',
    ]);
    expect(await refused({ workerId: KIM })).toEqual([422, 'engagementId', 'unknown']);
    expect(await refused({ workerId: KIM, engagementId: OTHER_ENGAGEMENT })).toEqual([
      422,
      'engagementId',
      'other-employer',
    ]);
    expect((await send('POST', 'flexi-jobs', flexi())).status).toBe(201);
    expect(await refused({})).toEqual([409, undefined, 'already-there']);
    expect((await send('POST', 'student-contracts', student())).status).toBe(201);
    const { engagements } = await get<{ engagements: Fields[] }>('flexi-jobs');
    expect(engagements.map((one) => one['id'])).toContain(ENGAGEMENT);
    expect(engagements.map((one) => one['id'])).not.toContain(OTHER_ENGAGEMENT);
  });
});

describe('flexi-jobs beside the plan and the recorded time (BC89)', () => {
  it('says who is planned that day, what is recorded and who started', async () => {
    const day = async () => get<{ enabled: boolean; workers: Fields[] }>('flexi-jobs/day');
    expect(await day()).toMatchObject({ enabled: false, workers: [] });
    await choose({ flexiJobs: true });
    await send('POST', 'flexi-jobs', flexi());
    expect(await day()).toMatchObject({ enabled: true, workers: [] });
    await env.DB.batch([
      shift(today, '07:00', '15:00'),
      shift(addDays(today, 1), '08:00', '12:00'),
    ]);
    const [planned] = (await day()).workers;
    expect(planned).toMatchObject({
      workerId: ROBIN,
      workerName: 'Robin Worker (demo)',
      firstDay: today,
      pensioner: 'yes',
      basicSafety: false,
      shifts: [
        { worksiteId: HARBOUR, startsAt: '07:00', endsAt: '15:00', construction: 'unknown' },
      ],
      starts: [],
    });
    await event('start', today, '07:02').run();
    expect((await day()).workers[0]?.['starts']).toHaveLength(1);
    const next = await get<{ workers: Fields[] }>(`flexi-jobs/day?date=${addDays(today, 1)}`);
    expect(next.workers[0]).toMatchObject({ starts: [], shifts: [{ startsAt: '08:00' }] });
    expect(await reasonOf(await send('GET', `flexi-jobs/day?date=${addDays(today, 2)}`))).toEqual([
      422,
      'date',
      'date',
    ]);
  });

  it('tells the ready-to-start check of an administrator that there are notes', async () => {
    const check = async (cookie: string) =>
      json(await send('GET', `ready-check?date=${today}`, undefined, { cookie }));
    expect(await check(admin)).not.toHaveProperty('flexiJobs');
    await choose({ flexiJobs: true });
    expect(await check(admin)).toHaveProperty('flexiJobs', true);
    expect(await check(await signIn(DEMO.supervisor))).not.toHaveProperty('flexiJobs');
  });

  it('lists start and stop of approved weeks only', async () => {
    await choose({ flexiJobs: true });
    const one = flexi();
    await send('POST', 'flexi-jobs', one);
    const [first, second] = ['2026-11-03', '2026-11-10'];
    await env.DB.batch([
      event('start', first, '07:00'),
      event('break', first, '12:00'),
      event('resume', first, '12:30'),
      event('stop', first, '15:00'),
      event('start', second, '07:00'),
      event('stop', second, '15:00'),
      approve(first),
    ]);
    const path = `flexi-jobs/${String(one['id'])}/records`;
    const records = await get(`${path}?from=2026-10-01&to=2026-12-31`);
    expect(records).toEqual({
      workerId: ROBIN,
      sessions: [
        {
          date: first,
          startedAt: '2026-11-03T06:00:00.000Z',
          endedAt: '2026-11-03T14:00:00.000Z',
          breakMs: 1_800_000,
          corrected: false,
        },
      ],
      notApproved: 1,
    });
    expect(await reasonOf(await send('GET', `${path}?from=2026-10-01&to=2027-01-01`))).toEqual([
      422,
      'to',
      'too-long',
    ]);
    expect(
      (await send('GET', `flexi-jobs/${crypto.randomUUID()}/records?from=2026-10-01&to=2026-10-02`))
        .status,
    ).toBe(404);
  });
});

describe('student contracts beside the plan and the recorded time (BC90)', () => {
  it('counts approved and planned hours per declared quarter', async () => {
    await choose({ studentContracts: true });
    const year = Number(today.slice(0, 4)) - 1;
    const one = student({
      declared: [
        { quarter: `${year}-Q3`, hours: 8 },
        { quarter: `${year}-Q4`, hours: 8 },
      ],
    });
    await send('POST', 'student-contracts', one);
    const night = `${year}-09-30`;
    await env.DB.batch([
      event('start', night, '20:00'),
      event('stop', addDays(night, 1), '02:00'),
      approve(night),
      // Its week is approved and it is past, so it counts as worked, not as planned.
      shift(night, '20:00', '23:00'),
      shift(`${year}-11-16`, '08:00', '12:00'),
    ]);
    const path = `student-contracts/${String(one['id'])}/hours`;
    expect(await get(`${path}?year=${year}`)).toEqual({
      year,
      quarters: [
        { quarter: `${year}-Q3`, hours: 8, approvedMinutes: 240, plannedMinutes: 0 },
        { quarter: `${year}-Q4`, hours: 8, approvedMinutes: 120, plannedMinutes: 240 },
      ],
    });
    expect(await get(path)).toEqual({ year: year + 1, quarters: [] });
  });

  it('gives the plan the days of economic unemployment up to the week after', async () => {
    const week = weekStart(addDays(today, 14));
    const plan = () =>
      get<{ enabled: boolean; students: Fields[]; unemploymentDays: string[] }>(
        `student-contracts/plan?from=${week}&to=${addDays(week, 6)}`,
      );
    expect(await plan()).toMatchObject({ enabled: false, students: [] });
    await choose({ studentContracts: true });
    const absence = (date: string) =>
      env.DB.prepare(
        "INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, kind, created_by, created_at) VALUES (?, ?, ?, '00:00', '23:59', '', 'economic_unemployment', ?, ?)",
      ).bind(crypto.randomUUID(), KIM, date, DEMO.admin, `${today}T00:00:00Z`);
    await env.DB.batch([absence(addDays(week, 7)), absence(addDays(week, 14))]);
    expect(await plan()).toMatchObject({ enabled: true, students: [], unemploymentDays: [] });
    await send('POST', 'student-contracts', student());
    const answer = await plan();
    expect(answer.unemploymentDays).toEqual([addDays(week, 7)]);
    expect(answer.students).toHaveLength(1);
    expect(answer.students[0]).toMatchObject({ workerId: ROBIN, contractSignedOn: '2026-01-04' });
    expect(answer.students[0]).not.toHaveProperty('declared');
  });
});

describe('written requests on the Overview (BC91)', () => {
  it('names nobody and leaves out what is answered or was given before', async () => {
    const due = async () => (await get<{ requests: unknown[] }>('worker-requests/due')).requests;
    expect(await due()).toEqual([]);
    await choose({ workerRequests: true });
    await send('POST', 'worker-requests', request());
    await send('POST', 'worker-requests', request({ answeredOn: '2026-12-02' }));
    await send(
      'POST',
      'worker-requests',
      request({ kind: 'dismissal-reasons', alreadyGiven: true }),
    );
    expect(await due()).toEqual([
      { kind: 'time-credit', madeOn: '2026-12-01', size: 'up-to-10', adviserConfirmed: false },
    ]);
  });
});

it('uses quarters the way the calendar does', () => {
  expect(['2027-01-31', '2027-03-31', '2027-04-01', '2027-12-31'].map(quarterOf)).toEqual([
    '2027-Q1',
    '2027-Q1',
    '2027-Q2',
    '2027-Q4',
  ]);
});
