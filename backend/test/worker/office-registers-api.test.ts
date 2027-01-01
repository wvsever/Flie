import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  kindState,
  PREVENTION_KINDS,
  type PreventionDocument,
} from '../../../frontend/src/app/pages/prevention-rules';
import { nextVisit } from '../../../frontend/src/app/pages/prevention-service-rules';
import { localDateIn } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import { OFFICE_DUE } from '../../src/worker/adapters/d1-office-register-store';
import { PREVENTION_VISIT_DUE } from '../../src/worker/adapters/prevention-visit-due';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  ORIGIN,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// BC67, BC72, BC73 and BC78 (ADRs 0137 to 0140): the office's plain registers.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const NOWHERE = '00000000-0000-4000-8000-000000000000';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const today = localDateIn(new Date(), 'Europe/Brussels');
const year = Number(today.slice(0, 4));

type Fields = Record<string, unknown>;
interface Stored extends Fields {
  id: string;
  version: number;
}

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
  ({ id: workerId } = await row<{ id: string }>('SELECT id FROM workers ORDER BY id LIMIT 1'));
});

const api = (method: string, path: string, body?: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
const list = async (path: string) =>
  json<{ enabled: boolean; records: Stored[] }>(await api('GET', path));
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
};
async function add(path: string, fields: Fields): Promise<Stored> {
  const response = await api('POST', path, { id: crypto.randomUUID(), ...fields });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ record: Stored }>(response)).record;
}
async function choose(choices: Record<string, boolean>): Promise<void> {
  const current = await json<Fields>(await api('GET', '/company-choices'));
  expect((await api('PUT', '/company-choices', { ...current, ...choices })).status).toBe(200);
}
async function van(): Promise<string> {
  const made = await api('POST', '/vehicles', { label: 'Van 1 (demo)', unit: 'km' });
  return (await json<{ id: string }>(made)).id;
}
async function product(over: Fields = {}): Promise<string> {
  const id = crypto.randomUUID();
  const made = await api('POST', '/hazardous-products', {
    id,
    name: 'PU foam (demo)',
    diisocyanates: 'yes',
    ...over,
  });
  expect(made.status, await made.clone().text()).toBe(201);
  return id;
}
const due = async () => json<Record<string, number>>(await api('GET', '/office-due'));
/** The first row of a query that must have one. */
async function row<T>(sql: string): Promise<T> {
  const found = await env.DB.prepare(sql).first<T>();
  if (found === null) throw new Error(sql);
  return found;
}
const count = async (table: string): Promise<number> =>
  (await row<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table}`)).n;
const nightly = (overrides: EnvOverrides = {}): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(overrides),
  );
async function keepYears(endedRecordYears: number): Promise<void> {
  const { version } = await json<{ version: number }>(await api('GET', '/retention-policy'));
  const saved = await api('PUT', '/retention-policy', { endedRecordYears, version });
  expect(saved.status).toBe(200);
}

const PAPER = { kind: 'insurance', name: 'Fleet policy (demo)' };
const DRILL = { kind: 'tool', name: 'Core drill (demo)', ownership: 'own', conformity: 'unknown' };
const HIRED = {
  ...DRILL,
  kind: 'machine',
  name: 'Mini digger (demo)',
  ownership: 'hired',
  owner: 'Example Hire (demo)',
};
const DAMAGE = {
  kind: 'theft',
  happenedOn: addDays(today, -2),
  place: 'Harbour site (demo)',
  description: 'Two drills gone.\nLock broken.',
};
const item = () => ({
  workerId,
  kind: 'protective',
  name: 'Harness (demo)',
  quantity: 1,
  givenOn: addDays(today, -20),
});

describe('office registers', () => {
  it('adds, replays, changes against the version read, removes, and audits without the text', async () => {
    const one = {
      id: crypto.randomUUID(),
      ...PAPER,
      name: ' Fleet  policy ',
      endsOn: '2027-06-30',
    };
    expect((await api('POST', '/company-papers', one)).status).toBe(201);
    expect((await api('POST', '/company-papers', one)).status).toBe(200);
    expect(await reasonOf(await api('POST', '/company-papers', { ...one, name: 'Other' }))).toEqual(
      [409, undefined, 'mutation-reused'],
    );
    const [stored] = (await list('/company-papers')).records;
    expect(stored).toMatchObject({ name: 'Fleet policy', version: 1, noticeBy: null });
    const path = `/company-papers/${one.id}`;
    const changed = { ...stored, noticeBy: '2027-03-31' };
    expect(await json(await api('PUT', path, changed))).toMatchObject({ record: { version: 2 } });
    // The retried save that arrived changes nothing; another one on the old version is refused.
    expect((await api('PUT', path, changed)).status).toBe(200);
    expect(await reasonOf(await api('PUT', path, stored))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    expect((await api('DELETE', path)).status).toBe(200);
    expect((await api('DELETE', path)).status).toBe(404);
    expect((await api('PUT', path, changed)).status).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'company-paper' ORDER BY rowid",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => r.action)).toEqual([
      'company-paper.added',
      'company-paper.changed',
      'company-paper.removed',
    ]);
    expect(JSON.parse(audit.results[1]?.metadata ?? '{}')).toEqual({
      kind: 'insurance',
      endsOn: '2027-06-30',
      noticeBy: '2027-03-31',
    });
  });

  it.each([
    '/company-papers',
    '/company-paper-copies',
    '/office-tasks',
    '/office-line-days',
    '/office-ticks',
    '/tools',
    '/worker-items',
    '/damage-files',
    '/vehicle-loads',
    '/vehicle-costs',
    '/dust-kinds',
    '/vehicle-cards',
    '/heat-pump-models',
    '/work-rules-copies',
    '/work-rules-changes',
    '/work-rules-items',
    '/prevention-notices',
    '/prevention-service-years',
  ])('%s is for administrators only', async (path) => {
    for (const [cookie, status] of [
      [supervisor, 403],
      [employee, 403],
      ['', 401],
    ] as const) {
      expect((await api('GET', path, undefined, cookie)).status).toBe(status);
      expect((await api('POST', path, {}, cookie)).status).toBe(status);
      expect((await api('PUT', `${path}/${NOWHERE}`, {}, cookie)).status).toBe(status);
      expect((await api('DELETE', `${path}/${NOWHERE}`, undefined, cookie)).status).toBe(status);
    }
    expect((await api('GET', '/office-due', undefined, supervisor)).status).toBe(403);
  });

  it.each([
    ['/company-papers', { ...PAPER, id: 'x' }, 'id', 'uuid'],
    ['/company-papers', { ...PAPER, name: ' ' }, 'name', 'required'],
    ['/company-papers', { ...PAPER, name: 'x'.repeat(101) }, 'name', 'length'],
    ['/company-papers', { ...PAPER, kind: 'boat' }, 'kind', 'unknown'],
    [
      '/company-papers',
      { ...PAPER, startsOn: '2027-02-01', endsOn: '2027-01-31' },
      'endsOn',
      'order',
    ],
    [
      '/company-papers',
      { ...PAPER, noticeBy: '2027-02-01', endsOn: '2027-01-31' },
      'endsOn',
      'order',
    ],
    ['/company-papers', { ...PAPER, endsOn: '2027-02-30' }, 'endsOn', 'date'],
    ['/company-papers', { ...PAPER, closedOn: addDays(today, 1) }, 'closedOn', 'not-after-today'],
    ['/company-paper-copies', { paperId: NOWHERE }, 'sentTo', 'required'],
    ['/company-paper-copies', { paperId: NOWHERE, sentTo: 'A' }, 'reference', 'unknown'],
    ['/company-papers', { ...PAPER, replacesId: NOWHERE }, 'reference', 'unknown'],
    ['/office-tasks', { name: 'A', firstYear: 2026, dueMonth: 2 }, 'dueDay', 'required'],
    ['/office-tasks', { name: 'A', firstYear: 2026, dueMonth: 2, dueDay: 30 }, 'dueDay', 'date'],
    ['/office-tasks', { name: 'A', firstYear: 2026, lastYear: 2025 }, 'lastYear', 'order'],
    [
      '/office-line-days',
      { line: 'action-plan', firstYear: 2026, dueMonth: 2, dueDay: 30 },
      'dueDay',
      'date',
    ],
    [
      '/office-line-days',
      { line: 'action-plan', firstYear: 2026, dueMonth: 2 },
      'dueDay',
      'required',
    ],
    ['/office-ticks', { year, outcome: 'done', doneOn: today }, 'line', 'one-of'],
    ['/tools', { ...DRILL, dayCostCents: 100 }, 'dayCostCents', 'not-allowed'],
    ['/tools', { ...DRILL, worksiteId: HARBOUR, vehicleId: NOWHERE }, 'vehicleId', 'one-of'],
    ['/tools', { ...HIRED, dayCostCents: 1.5 }, 'dayCostCents', 'range'],
    ['/tools', { ...HIRED, hiredOn: today, hireEndsOn: addDays(today, -1) }, 'hireEndsOn', 'order'],
    ['/damage-files', { ...DAMAGE, happenedAt: '24:00' }, 'happenedAt', 'time'],
    [
      '/damage-files',
      { ...DAMAGE, happenedOn: addDays(today, 1) },
      'happenedOn',
      'not-after-today',
    ],
    ['/damage-files', { ...DAMAGE, reportBy: addDays(today, -3) }, 'reportBy', 'order'],
    ['/damage-files', { ...DAMAGE, paperId: NOWHERE }, 'reference', 'unknown'],
  ])('%s refuses %j', async (path, body, field, reason) => {
    expect(await reasonOf(await api('POST', path, { id: crypto.randomUUID(), ...body }))).toEqual([
      422,
      field,
      reason,
    ]);
  });
});

describe('company papers and the office year', () => {
  it('counts a paper by its notice day before its end, not one without an end or renewed', async () => {
    const paper = (over: Fields) => add('/company-papers', { ...PAPER, ...over });
    await paper({ name: 'No end' });
    await paper({ name: 'Later', endsOn: addDays(today, 31) });
    expect([...new Set(Object.values(await due()))]).toEqual([0]);
    const ending = await paper({ name: 'Ends', endsOn: addDays(today, 30) });
    const lease = await paper({ endsOn: addDays(today, 200), noticeBy: addDays(today, 5) });
    expect((await due())['papers']).toBe(2);
    await paper({ endsOn: addDays(today, 395), replacesId: ending.id });
    expect((await due())['papers']).toBe(1);
    // One renewal per paper, and never of itself.
    expect(
      await reasonOf(
        await api('POST', '/company-papers', {
          ...PAPER,
          id: crypto.randomUUID(),
          replacesId: ending.id,
        }),
      ),
    ).toEqual([409, undefined, 'already-recorded']);
    const path = `/company-papers/${lease.id}`;
    expect(await reasonOf(await api('PUT', path, { ...lease, replacesId: lease.id }))).toEqual([
      422,
      'reference',
      'unknown',
    ]);
    expect((await api('PUT', path, { ...lease, closedOn: today })).status).toBe(200);
    expect((await due())['papers']).toBe(0);
  });

  it('keeps every copy of a paper, which go with the paper', async () => {
    const paper = await add('/company-papers', PAPER);
    for (const sentTo of ['Architect (demo)', 'Client (demo)'])
      await add('/company-paper-copies', { paperId: paper.id, sentTo, sentOn: today });
    const copies = (await list('/company-paper-copies')).records;
    expect(copies.map((copy) => copy['sentTo']).sort()).toEqual([
      'Architect (demo)',
      'Client (demo)',
    ]);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'company-paper-copy.added' LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '')).toEqual({ paperId: paper.id, sentOn: today });
    expect((await api('DELETE', `/company-papers/${paper.id}`)).status).toBe(200);
    expect(await count('company_paper_copies')).toBe(0);
  });

  it('ticks a line once a year, and a task of the company stops asking once ticked', async () => {
    const task = await add('/office-tasks', {
      name: 'Annual accounts (demo)',
      firstYear: year,
      dueMonth: Number(today.slice(5, 7)),
      dueDay: Number(today.slice(8)),
    });
    await add('/office-tasks', { name: 'Without a day (demo)', firstYear: year });
    expect((await due())['tasks']).toBe(1);
    const tick = { year, outcome: 'done', doneOn: today };
    await add('/office-ticks', { ...tick, taskId: task.id, proof: 'Green binder' });
    expect((await due())['tasks']).toBe(0);
    await add('/office-ticks', { ...tick, line: 'action-plan' });
    await add('/office-ticks', { ...tick, year: year - 1, line: 'action-plan' });
    expect(
      await reasonOf(
        await api('POST', '/office-ticks', {
          ...tick,
          id: crypto.randomUUID(),
          line: 'action-plan',
        }),
      ),
    ).toEqual([409, undefined, 'already-recorded']);
    await api('DELETE', `/office-tasks/${task.id}`);
    expect((await list('/office-ticks')).records).toHaveLength(2);
  });

  it('asks for a line of early January before the new year', async () => {
    const on = async (day: string): Promise<unknown> =>
      (await env.DB.prepare(OFFICE_DUE).bind(day).first<{ tasks: number }>())?.tasks;
    const january = { firstYear: 2025, dueMonth: 1, dueDay: 10 };
    const task = await add('/office-tasks', { name: 'Union premium (demo)', ...january });
    await add('/office-tasks', { name: 'Last year (demo)', ...january, lastYear: 2025 });
    await add('/office-ticks', {
      year: 2025,
      outcome: 'done',
      doneOn: '2025-01-09',
      taskId: task.id,
    });
    expect(await on('2025-12-10')).toBe(1);
    expect(await on('2025-12-11')).toBe(2);
    await add('/office-ticks', {
      year: 2026,
      outcome: 'done',
      doneOn: '2025-12-20',
      taskId: task.id,
    });
    expect(await on('2025-12-20')).toBe(1);
  });

  it("asks for a line of Flie's from the day the company chose, until it is ticked", async () => {
    const on = async (day: string): Promise<unknown> =>
      (await env.DB.prepare(OFFICE_DUE).bind(day).first<{ tasks: number }>())?.tasks;
    const day = { line: 'action-plan', dueMonth: 11, dueDay: 1, firstYear: 2026 };
    const chosen = await add('/office-line-days', day);
    expect(
      await reasonOf(await api('POST', '/office-line-days', { ...day, id: crypto.randomUUID() })),
    ).toEqual([409, undefined, 'already-recorded']);
    expect([await on('2025-11-01'), await on('2026-10-01'), await on('2026-10-02')]).toEqual([
      0, 0, 1,
    ]);
    // The tick of another line or year does not count.
    const tick = { outcome: 'done', doneOn: today };
    await add('/office-ticks', { ...tick, year: 2026, line: 'training-plan' });
    await add('/office-ticks', { ...tick, year: 2025, line: 'action-plan' });
    expect(await on('2026-10-02')).toBe(1);
    await add('/office-ticks', { ...tick, year: 2026, line: 'action-plan' });
    expect(await on('2026-10-02')).toBe(0);
    await api('DELETE', `/office-line-days/${chosen.id}`);
    expect(await on('2027-11-01')).toBe(0);
  });

  it('e-mails counts once a week, only while the choice is on', async () => {
    const mail: EnvOverrides = {
      MAIL_PROVIDER: 'mock',
      MAIL_FROM: 'Synthetic office <office@example.invalid>',
    };
    await add('/company-papers', { ...PAPER, endsOn: today });
    await nightly(mail);
    expect(await count('office_mails')).toBe(0);
    await choose({ officeMail: true });
    await nightly();
    expect(await count('office_mails')).toBe(0);
    await nightly(mail);
    await nightly(mail);
    const rows = await env.DB.prepare(
      'SELECT week_start, state, attempts, provider FROM office_mails',
    ).all<{ week_start: string }>();
    expect(rows.results).toEqual([
      { week_start: expect.any(String) as string, state: 'sent', attempts: 1, provider: 'mock' },
    ]);
    expect(new Date(rows.results[0]?.week_start ?? '').getUTCDay()).toBe(1);
  });

  it('also counts dossier documents, equipment inspections and recognitions, by the days the pages use', async () => {
    const counts = async () =>
      (await new D1OfficeMailLog(env.DB).open('2026-01-05', today, today)).counts;
    const before = await counts();
    const document = (kind: string, until: string, from = '2020-01-01', withdrawn = false) =>
      env.DB.prepare(
        `INSERT INTO dossier_documents (id, worker_id, kind, valid_from, valid_until, withdrawn_on, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')`,
      ).bind(crypto.randomUUID(), workerId, kind, from, until, withdrawn ? today : null);
    const inspection = (identifier: string, on: string, next: string | null) =>
      env.DB.prepare(
        `INSERT INTO equipment_inspections (id, kind, equipment, identifier, inspected_on, inspected_by, result, next_on, created_at)
         VALUES (?, 'lifting', 'Hoist', ?, ?, 'Service', 'clear', ?, '2026-01-01T00:00:00Z')`,
      ).bind(crypto.randomUUID(), identifier, on, next);
    const recognition = (category: string, provisional: number, until: string | null) =>
      env.DB.prepare(
        `INSERT INTO company_recognitions (id, category, class, provisional, valid_until, created_at)
         VALUES (?, ?, 1, ?, ?, '2026-01-01T00:00:00Z')`,
      ).bind(crypto.randomUUID(), category, provisional, until);
    await env.DB.batch([
      // Counted: ended, the thirtieth day, and a work permit's hundred and twentieth.
      document('a1', addDays(today, -1)),
      document('a1', addDays(today, 30)),
      document('work-permit', addDays(today, 120)),
      // Not counted: a day later, not started yet, and withdrawn.
      document('a1', addDays(today, 31)),
      document('work-permit', addDays(today, 121)),
      document('a1', addDays(today, 5), addDays(today, 1)),
      document('a1', addDays(today, -1), '2020-01-01', true),
      // The first hoist was inspected again, under another spelling, with a far next day.
      inspection('h1', '2020-01-01', '2020-04-01'),
      inspection('H1', '2020-04-01', addDays(today, 31)),
      inspection('H2', '2020-01-01', addDays(today, 30)),
      inspection('H3', '2020-01-01', null),
      recognition('D', 0, addDays(today, -1)),
      recognition('E', 0, addDays(today, 10)),
      recognition('F', 1, addDays(today, 100)),
      recognition('G', 1, addDays(today, 150)),
      recognition('B', 0, null),
    ]);
    const after = await counts();
    expect(after.dossier - before.dossier).toBe(3);
    // The register of equipment is a company choice; while it is off its days are left out.
    expect(after.inspections).toBe(0);
    await choose({ equipmentRegister: true });
    expect((await counts()).inspections).toBe(1);
    // The tools list holds the same day for it, so it is counted there and not twice.
    await add('/tools', {
      ...DRILL,
      name: 'hoist',
      identifier: 'h2',
      nextInspectionOn: addDays(today, 30),
    });
    const { inspections, tools } = await counts();
    expect([inspections, tools - after.tools]).toEqual([0, 1]);
    expect(after.recognitions - before.recognitions).toBe(2);
  });

  it('counts letters still to send on public works, near their last day or a month past it', async () => {
    const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
    const count = async () =>
      (await new D1OfficeMailLog(env.DB).open('2026-01-05', today, today)).counts.publicLetters;
    const contract = await call(`/api/v1/projects/${PROJECT}/public-contract`, {
      method: 'PUT',
      cookie: admin,
      body: {
        version: 0,
        authority: 'Town (synthetic)',
        guaranteeBasisPoints: 500,
        warrantyMonths: 12,
        processingDays: 30,
      },
    });
    expect(contract.status).toBe(200);
    const event = (
      kind: string,
      occurredOn: string,
      over: { answerBy?: string; sentOn?: string } = {},
    ) =>
      env.DB.prepare(
        `INSERT INTO public_events (id, project_id, kind, occurred_on, description, answer_by, sent_on, updated_at)
         VALUES (?, ?, ?, ?, 'Synthetic', ?, ?, '2026-01-01T00:00:00Z')`,
      ).bind(
        crypto.randomUUID(),
        PROJECT,
        kind,
        occurredOn,
        over.answerBy ?? null,
        over.sentOn ?? null,
      );
    await env.DB.batch([
      // Counted: an order of today, a week before the last day, a shorter day, and 30 days past.
      event('oral-order', today),
      event('circumstance', addDays(today, -23)),
      event('failure-record', today, { answerBy: addDays(today, 3) }),
      event('diary-entry', addDays(today, -45)),
      // Not counted: still eight days, answered, and longer ago.
      event('authority', addDays(today, -22)),
      event('oral-order', addDays(today, -1), { sentOn: today }),
      event('diary-entry', addDays(today, -46)),
    ]);
    expect(await count()).toBe(4);
    const overview = await call('/api/v1/office-reminders', { cookie: admin });
    expect(await json(overview)).toMatchObject({ publicLetters: 4 });
    await env.DB.prepare(`UPDATE projects SET state = 'archived' WHERE id = ?`).bind(PROJECT).run();
    expect(await count()).toBe(0);
  });

  it('counts an advance asked for 30 days ago that did not come', async () => {
    const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
    const count = async () =>
      (await new D1OfficeMailLog(env.DB).open('2026-01-05', today, today)).counts.publicAdvances;
    const contract = await call(`/api/v1/projects/${PROJECT}/public-contract`, {
      method: 'PUT',
      cookie: admin,
      body: {
        version: 0,
        authority: 'Town (synthetic)',
        guaranteeBasisPoints: 500,
        warrantyMonths: 12,
        processingDays: 30,
      },
    });
    expect(contract.status).toBe(200);
    await env.DB.prepare(
      `INSERT INTO public_advances (project_id, excluded_kind, vat, own_set_off, updated_at)
       VALUES (?, 0, '21', 0, '2026-01-01T00:00:00Z')`,
    )
      .bind(PROJECT)
      .run();
    const set = (askedOn: string, receivedOn: string | null) =>
      env.DB.prepare(
        `UPDATE public_advances SET asked_on = ?1, received_on = ?2,
           received_cents = CASE WHEN ?2 IS NULL THEN NULL ELSE 100000 END`,
      )
        .bind(askedOn, receivedOn)
        .run();
    // Not asked for yet: nothing to wait for.
    expect(await count()).toBe(0);
    await set(addDays(today, -29), null);
    expect(await count()).toBe(0);
    await set(addDays(today, -30), null);
    expect(await count()).toBe(1);
    const overview = await call('/api/v1/office-reminders', { cookie: admin });
    expect(await json(overview)).toMatchObject({ publicAdvances: 1 });
    await set(addDays(today, -30), today);
    expect(await count()).toBe(0);
    await set(addDays(today, -30), null);
    await env.DB.prepare(`UPDATE projects SET state = 'archived' WHERE id = ?`).bind(PROJECT).run();
    expect(await count()).toBe(0);
  });

  it('counts the prevention documents that end, as their page does (BC37)', async () => {
    type Line = readonly [PreventionDocument['kind'], number, number | null];
    const cases: readonly (readonly [number, readonly Line[]])[] = [
      // Nothing recorded, or only a plan that starts later, is never counted.
      [0, []],
      [0, [['action-plan', 10, 375]]],
      [0, [['external-service', -900, null]]],
      [0, [['global-plan', -100, 91]]],
      [1, [['global-plan', -100, 90]]],
      [1, [['action-plan', -365, 0]]],
      [1, [['action-plan', -366, -1]]],
      // The next one follows on, or leaves a gap of a day.
      [
        0,
        [
          ['action-plan', -335, 30],
          ['action-plan', 31, 395],
        ],
      ],
      [
        1,
        [
          ['action-plan', -335, 30],
          ['action-plan', 32, 396],
        ],
      ],
      // One that ended before a longer one did, both past.
      [
        1,
        [
          ['action-plan', -400, -5],
          ['action-plan', -300, -20],
        ],
      ],
      // Ended, with the next one still to start.
      [
        0,
        [
          ['action-plan', -400, -5],
          ['action-plan', 5, 370],
        ],
      ],
      // Each kind counts once.
      [
        2,
        [
          ['action-plan', -400, -5],
          ['external-service', -400, 20],
          ['global-plan', -9, 900],
        ],
      ],
    ];
    for (const [expected, lines] of cases) {
      const documents = lines.map(([kind, from, to]): PreventionDocument => ({
        id: crypto.randomUUID(),
        kind,
        reference: null,
        organisation: kind === 'external-service' ? 'Service (synthetic)' : null,
        startsOn: addDays(today, from),
        endsOn: to === null ? null : addDays(today, to),
      }));
      await env.DB.batch([
        env.DB.prepare('DELETE FROM prevention_documents'),
        ...documents.map((one) =>
          env.DB.prepare(
            `INSERT INTO prevention_documents (id, kind, organisation, starts_on, ends_on, created_at)
             VALUES (?, ?, ?, ?, ?, '2026-01-01T00:00:00Z')`,
          ).bind(one.id, one.kind, one.organisation, one.startsOn, one.endsOn),
        ),
      ]);
      const said = PREVENTION_KINDS.filter((kind) =>
        ['ends-soon', 'ended'].includes(kindState(documents, kind, today).state),
      );
      expect(said).toHaveLength(expected);
      const { counts } = await new D1OfficeMailLog(env.DB).open('2026-01-05', today, today);
      expect(counts.prevention, JSON.stringify(lines)).toBe(expected);
    }
    const overview = await call('/api/v1/office-reminders', { cookie: admin });
    expect(await json(overview)).toMatchObject({ preventionDue: 2 });
  });

  it('names the next visit of the prevention service on the day its page works out (BC107)', async () => {
    const seen = new Set<string>();
    const days = ['2024-02-29', '2025-08-31', '2026-01-15'];
    for (const tariffGroup of [null, 1, 5])
      for (const ownAdviser of [null, 'yes', 'no'] as const)
        for (const visitedOn of [null, ...days])
          for (const since of [null, ...days]) {
            const at = "'2026-01-01T00:00:00Z'";
            const year = env.DB.prepare(
              `INSERT INTO prevention_service_years (id, year, tariff_group, own_adviser, visited_on, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, ${at}, ${at})`,
            );
            await env.DB.batch([
              env.DB.prepare('DELETE FROM prevention_documents'),
              env.DB.prepare('DELETE FROM prevention_service_years'),
              // The facts may stand on different years.
              year.bind(crypto.randomUUID(), 2025, tariffGroup, null, visitedOn),
              year.bind(crypto.randomUUID(), 2026, null, ownAdviser, null),
              ...(since === null
                ? []
                : [
                    env.DB.prepare(
                      `INSERT INTO prevention_documents (id, kind, organisation, starts_on, created_at)
                       VALUES (?, 'external-service', 'Service (synthetic)', ?, ${at})`,
                    ).bind(crypto.randomUUID(), since),
                  ]),
            ]);
            const next = nextVisit({ tariffGroup, ownAdviser, visitedOn }, since, today);
            const facts = JSON.stringify({ tariffGroup, ownAdviser, visitedOn, since });
            const due = async (day: string) =>
              (
                await env.DB.prepare(`SELECT ${PREVENTION_VISIT_DUE} AS due`)
                  .bind(day)
                  .first<{ due: number }>()
              )?.due;
            if ('ask' in next) {
              seen.add(next.ask);
              expect(await due('2099-01-01'), facts).toBe(0);
            } else {
              seen.add(next.by);
              expect(await due(addDays(next.by, -60)), facts).toBe(1);
              expect(await due(addDays(next.by, -61)), facts).toBe(0);
            }
          }
    expect(seen.size).toBeGreaterThan(9);
    // The last facts name no visit day; a visit long ago does.
    await env.DB.prepare(
      "UPDATE prevention_service_years SET tariff_group = 5, visited_on = '2020-01-15'",
    ).run();
    const overview = await call('/api/v1/office-reminders', { cookie: admin });
    expect(await json(overview)).toMatchObject({ serviceVisit: 1 });
    const { counts } = await new D1OfficeMailLog(env.DB).open('2026-01-05', today, today);
    expect(counts.serviceVisit).toBe(1);
  });

  it('counts collective agreements the company added that end (BC30)', async () => {
    const add = (title: string, from: number, to: number | null) =>
      env.DB.prepare(
        `INSERT INTO company_agreements (id, title, concluded_on, starts_on, ends_on, created_at)
         VALUES (?, ?, ?, ?, ?, '2026-01-01T00:00:00Z')`,
      ).bind(
        crypto.randomUUID(),
        title,
        addDays(today, from),
        addDays(today, from),
        to === null ? null : addDays(today, to),
      );
    const count = async () =>
      (await new D1OfficeMailLog(env.DB).open('2026-01-05', today, today)).counts.ownAgreements;
    await env.DB.prepare('DELETE FROM company_agreements').run();
    await env.DB.batch([
      // Not counted: no last day, still far away, long past, and not started yet.
      add('Open-ended', -400, null),
      add('Far', -400, 91),
      add('Past', -400, -31),
      add('Later', 1, 60),
    ]);
    expect(await count()).toBe(0);
    await env.DB.batch([add('Shift work', -400, 90), add('Bonus', -400, -30)]);
    expect(await count()).toBe(2);
    const overview = await call('/api/v1/office-reminders', { cookie: admin });
    expect(await json(overview)).toMatchObject({ ownAgreements: 2 });
    // The next one with the same subject follows it; one that ends no later does not.
    await env.DB.batch([add('SHIFT WORK', 91, 455), add('Bonus', -40, -30)]);
    expect(await count()).toBe(2);
    await add('bonus', -29, null).run();
    expect(await count()).toBe(0);
  });

  it('e-mails nothing while nothing is due', async () => {
    await choose({ officeMail: true });
    await nightly({ MAIL_PROVIDER: 'mock', MAIL_FROM: 'Office <office@example.invalid>' });
    expect(await count('office_mails')).toBe(0);
  });
});

describe('tools and things handed to workers', () => {
  it('counts a hire about to end and keeps one place when a tool moves', async () => {
    const digger = await add('/tools', {
      ...HIRED,
      worksiteId: HARBOUR,
      hiredOn: addDays(today, -5),
      hireEndsOn: addDays(today, 7),
      dayCostCents: 14_500,
    });
    await add('/tools', { ...DRILL, nextInspectionOn: addDays(today, 31) });
    expect((await due())['tools']).toBe(1);
    const moved = { ...digger, worksiteId: null, vehicleId: await van(), placedOn: today };
    expect((await api('PUT', `/tools/${digger.id}`, moved)).status).toBe(200);
    expect((await list('/tools')).records[1]).toMatchObject({ worksiteId: null, version: 2 });
    await api('PUT', `/tools/${digger.id}`, { ...moved, version: 2, goneOn: today });
    expect((await due())['tools']).toBe(0);
  });

  it('keeps where a tool was, and never who moved it', async () => {
    const digger = await add('/tools', { ...HIRED, worksiteId: HARBOUR, placedOn: null });
    const path = `/tools/${digger.id}`;
    const places = async (): Promise<unknown[]> =>
      (await json<{ places: Record<string, unknown>[] }>(await api('GET', `${path}/places`)))
        .places;
    const known = {
      worksiteId: HARBOUR,
      vehicleId: null,
      recordedAt: expect.any(String) as string,
    };
    expect(await places()).toEqual([{ ...known, placedOn: null }]);
    // A corrected day, another name and a refused change add no place.
    const day = addDays(today, -4);
    const dated = { ...digger, placedOn: day };
    expect((await api('PUT', path, dated)).status).toBe(200);
    expect((await api('PUT', path, { ...dated, version: 2, name: 'Big digger' })).status).toBe(200);
    const vehicleId = await van();
    const moved = { ...dated, worksiteId: null, vehicleId, placedOn: today };
    expect((await api('PUT', path, { ...moved, version: 1 })).status).toBe(409);
    expect(await places()).toEqual([{ ...known, placedOn: day }]);
    expect((await api('PUT', path, { ...moved, version: 3 })).status).toBe(200);
    expect(await places()).toEqual([
      { worksiteId: null, vehicleId, placedOn: today, recordedAt: expect.any(String) as string },
      { ...known, placedOn: day },
    ]);
    for (const [cookie, status] of [
      [supervisor, 403],
      ['', 401],
    ] as const)
      expect((await api('GET', `${path}/places`, undefined, cookie)).status).toBe(status);
    expect((await api('DELETE', path)).status).toBe(200);
    expect((await api('GET', `${path}/places`)).status).toBe(404);
    expect(await count('tool_places')).toBe(0);
  });

  it('shows a site its tools, without the hire company, cost or papers', async () => {
    await add('/tools', {
      ...HIRED,
      worksiteId: HARBOUR,
      dayCostCents: 14_500,
      hireEndsOn: addDays(today, 3),
    });
    await add('/tools', DRILL);
    await add('/tools', { ...DRILL, worksiteId: HARBOUR, goneOn: today });
    const path = `/worksites/${HARBOUR}/tools`;
    const seen = await api('GET', path, undefined, supervisor);
    expect(seen.status).toBe(200);
    const { tools } = await json<{ tools: Fields[] }>(seen);
    expect(tools).toHaveLength(1);
    expect(Object.keys(tools[0] ?? {}).sort()).toEqual([
      'hireEndsOn',
      'id',
      'identifier',
      'kind',
      'name',
      'nextInspectionOn',
      'placedOn',
    ]);
    expect((await api('GET', path)).status).toBe(200);
    expect((await api('GET', path, undefined, employee)).status).toBe(403);
    // A site this supervisor does not lead, and one that does not exist, look the same.
    await env.DB.prepare('DELETE FROM assignments WHERE worksite_id = ?').bind(HARBOUR).run();
    for (const site of [HARBOUR, NOWHERE])
      expect((await api('GET', `/worksites/${site}/tools`, undefined, supervisor)).status).toBe(
        404,
      );
  });

  it('keeps the last fifty places of a tool', async () => {
    const drill = await add('/tools', DRILL);
    const sites = [HARBOUR, null];
    for (let version = 1; version <= 52; version += 1)
      await api('PUT', `/tools/${drill.id}`, {
        ...DRILL,
        worksiteId: sites[(version + 1) % 2],
        version,
      });
    expect(await count('tool_places')).toBe(50);
  });

  it('is off until the company chooses it, and hides but keeps what is there', async () => {
    const path = '/worker-items';
    expect(await list(path)).toEqual({ enabled: false, records: [] });
    const post = () => api('POST', path, { id: crypto.randomUUID(), ...item() });
    expect(await reasonOf(await post())).toEqual([409, undefined, 'switched-off']);
    await choose({ workerItems: true });
    const harness = await add(path, item());
    await choose({ workerItems: false });
    expect(await list(path)).toEqual({ enabled: false, records: [] });
    expect((await api('PUT', `${path}/${harness.id}`, harness)).status).toBe(409);
    await choose({ workerItems: true });
    expect((await list(path)).records).toHaveLength(1);
    // Returned also after the worker left; never before it was given.
    await env.DB.prepare('UPDATE engagements SET ends_on = ? WHERE worker_id = ?')
      .bind(addDays(today, -10), workerId)
      .run();
    const back = (returnedOn: string) =>
      api('PUT', `${path}/${harness.id}`, { ...harness, returnedOn });
    expect(await reasonOf(await back(addDays(today, -21)))).toEqual([422, 'returnedOn', 'order']);
    expect((await back(today)).status).toBe(200);
    await choose({ workerItems: false });
    expect((await api('DELETE', `${path}/${harness.id}`)).status).toBe(200);
  });

  it('shows a worker their own things that are not back, only while the company chose both', async () => {
    const path = '/me/worker-items';
    const mine = async (cookie = employee) =>
      json<{ enabled: boolean; items: Fields[] }>(await api('GET', path, undefined, cookie));
    const hidden = { enabled: false, items: [] };
    await choose({ workerItems: true });
    const { id: own } = await row<{ id: string }>(
      `SELECT id FROM workers WHERE user_id = '${DEMO.employee}'`,
    );
    const { id: other } = await row<{ id: string }>(
      `SELECT id FROM workers WHERE id <> '${own}' LIMIT 1`,
    );
    const harness = await add('/worker-items', { ...item(), workerId: own });
    await add('/worker-items', { ...item(), workerId: other, name: 'Of a colleague' });
    await add('/worker-items', { ...item(), workerId: own, name: 'Back', returnedOn: today });
    expect(await mine()).toEqual(hidden);
    await choose({ workerOwnItems: true });
    const { enabled, items } = await mine();
    expect(enabled).toBe(true);
    expect(items.map(({ id }) => id)).toEqual([harness.id]);
    expect(Object.keys(items[0] ?? {}).sort()).toEqual([
      'givenOn',
      'id',
      'identifier',
      'kind',
      'name',
      'quantity',
    ]);
    // Somebody without a worker record, and nobody signed in.
    expect((await mine(admin)).items).toEqual([]);
    expect((await api('GET', path, undefined, '')).status).toBe(401);
    await choose({ workerItems: false });
    expect(await mine()).toEqual(hidden);
  });
});

describe('damage files', () => {
  const photo = (file: string, id: string, bytes = JPEG, cookie = admin, type = 'image/jpeg') =>
    worker.fetch(
      new Request(`${ORIGIN}/api/v1/damage-files/${file}/photos/${id}`, {
        method: 'PUT',
        headers: { cookie, origin: ORIGIN, 'content-type': type },
        body: bytes,
      }),
      workerEnv(),
    );
  const photos = async (file: string) =>
    (await json<{ photos: string[] }>(await api('GET', `/damage-files/${file}/photos`))).photos;
  const stored = async () => (await env.FILES.list({ prefix: 'damage/' })).objects.length;

  it('keeps a file without a policy, and counts the insurer’s days while it is open', async () => {
    const file = await add('/damage-files', { ...DAMAGE, reportBy: addDays(today, 14) });
    expect(file).toMatchObject({ paperId: null, description: 'Two drills gone.\nLock broken.' });
    expect((await due())['damage']).toBe(1);
    const told = { ...file, reportedOn: today };
    await api('PUT', `/damage-files/${file.id}`, told);
    expect((await due())['damage']).toBe(0);
    await api('PUT', `/damage-files/${file.id}`, { ...told, version: 2, answerBy: today });
    expect((await due())['damage']).toBe(1);
  });

  it('stores, serves, replays and removes photos, for administrators only', async () => {
    const before = await stored();
    const file = await add('/damage-files', DAMAGE);
    const other = await add('/damage-files', DAMAGE);
    const id = crypto.randomUUID();
    expect((await photo(file.id, id, JPEG, supervisor)).status).toBe(403);
    expect(await reasonOf(await photo(file.id, id, JPEG, admin, 'image/webp'))).toEqual([
      422,
      'image',
      'type',
    ]);
    expect((await photo(NOWHERE, id)).status).toBe(404);
    expect((await photo(file.id, id)).status).toBe(200);
    expect((await photo(file.id, id)).status).toBe(200);
    expect(await reasonOf(await photo(other.id, id))).toEqual([409, undefined, 'mutation-reused']);
    expect(await photos(file.id)).toEqual([id]);
    expect(await stored()).toBe(before + 1);
    const path = `/damage-files/${file.id}/photos/${id}`;
    const image = await api('GET', path);
    expect(new Uint8Array(await image.arrayBuffer())).toEqual(JPEG);
    expect((await api('GET', `/damage-files/${other.id}/photos/${id}`)).status).toBe(404);
    expect((await api('GET', path, undefined, employee)).status).toBe(403);
    expect((await api('DELETE', path)).status).toBe(200);
    expect(await photos(file.id)).toEqual([]);
    // Removing the file takes what is left with it.
    await photo(file.id, crypto.randomUUID());
    expect((await api('DELETE', `/damage-files/${file.id}`)).status).toBe(200);
    expect(await stored()).toBe(before);
    expect(await count('damage_photos')).toBe(0);
  });

  it('keeps photos after the period of photos of work, and all of it until the file closed long ago', async () => {
    const before = await stored();
    const old = addDays(yearsBefore(today, 1), -1);
    const open = await add('/damage-files', { ...DAMAGE, happenedOn: '2020-01-06' });
    const closed = await add('/damage-files', {
      ...DAMAGE,
      happenedOn: '2020-01-06',
      closedOn: old,
    });
    await photo(open.id, crypto.randomUUID());
    await photo(closed.id, crypto.randomUUID());
    await env.DB.prepare("UPDATE damage_photos SET created_at = '2020-01-06T08:00:00.000Z'").run();
    await nightly();
    expect(await stored()).toBe(before + 2);
    await keepYears(1);
    await nightly();
    expect((await list('/damage-files')).records.map((one) => one.id)).toEqual([open.id]);
    expect(await stored()).toBe(before + 1);
  });
});

describe('what a vehicle costs (BC45, ADR 0215)', () => {
  const COST = { kind: 'fuel', costOn: today, amountCents: 8_450, reading: 41_200, note: 'INV-1' };

  it('keeps each line, newest day first, and audits the vehicle and kind only', async () => {
    const vehicleId = await van();
    const old = await add('/vehicle-costs', {
      ...COST,
      vehicleId,
      kind: 'insurance',
      costOn: addDays(today, -20),
      reading: null,
    });
    const line = await add('/vehicle-costs', { ...COST, vehicleId });
    expect((await list('/vehicle-costs')).records.map((one) => one.id)).toEqual([line.id, old.id]);
    const changed = await api('PUT', `/vehicle-costs/${line.id}`, {
      ...COST,
      vehicleId,
      amountCents: 0,
      version: 1,
    });
    expect(changed.status).toBe(200);
    expect((await api('DELETE', `/vehicle-costs/${line.id}`)).status).toBe(200);
    const audit = await env.DB.prepare(
      'SELECT action, metadata FROM audit_events WHERE resource_id = ? ORDER BY rowid',
    )
      .bind(line.id)
      .all<{ action: string; metadata: string }>();
    expect(audit.results.map((one) => one.action)).toEqual([
      'vehicle-cost.added',
      'vehicle-cost.changed',
      'vehicle-cost.removed',
    ]);
    for (const { metadata } of audit.results)
      expect(JSON.parse(metadata)).toEqual({ vehicleId, kind: 'fuel' });
  });

  it('keeps money back apart from a cost, and reads a line without it as before', async () => {
    const vehicleId = await van();
    const cost = await add('/vehicle-costs', { ...COST, vehicleId });
    const back = await add('/vehicle-costs', { ...COST, vehicleId, entry: 'credit' });
    const { records } = await list('/vehicle-costs');
    const entries = new Map(records.map((one) => [one.id, one['entry']]));
    expect([entries.get(cost.id), entries.get(back.id)]).toEqual([null, 'credit']);
    const wrong = { id: crypto.randomUUID(), ...COST, vehicleId, entry: 'gift' };
    expect(await reasonOf(await api('POST', '/vehicle-costs', wrong))).toEqual([
      422,
      'entry',
      'unknown',
    ]);
  });

  it('refuses a later day, a negative amount, an unknown kind and an unknown vehicle', async () => {
    const vehicleId = await van();
    const refused = async (over: Fields) =>
      reasonOf(
        await api('POST', '/vehicle-costs', {
          id: crypto.randomUUID(),
          ...COST,
          vehicleId,
          ...over,
        }),
      );
    expect(await refused({ costOn: addDays(today, 1) })).toEqual([
      422,
      'costOn',
      'not-after-today',
    ]);
    expect(await refused({ amountCents: -1 })).toEqual([422, 'amountCents', 'range']);
    expect(await refused({ kind: 'coffee' })).toEqual([422, 'kind', 'unknown']);
    expect(await refused({ vehicleId: NOWHERE })).toEqual([422, 'reference', 'unknown']);
  });

  it('lets old lines go with the period of ended records, and keeps newer ones', async () => {
    const vehicleId = await van();
    const cutoff = yearsBefore(today, 1);
    await add('/vehicle-costs', { ...COST, vehicleId, costOn: addDays(cutoff, -1) });
    const kept = await add('/vehicle-costs', { ...COST, vehicleId, costOn: cutoff });
    await nightly();
    expect((await list('/vehicle-costs')).records).toHaveLength(2);
    await keepYears(1);
    await nightly();
    expect((await list('/vehicle-costs')).records.map((one) => one.id)).toEqual([kept.id]);
  });
});

describe("the prevention service's bill (BC107, ADR 0234)", () => {
  const BILL = {
    year: 2026,
    tariffGroup: null,
    rateCents: 11_200,
    billedCents: 149_333,
    invoiceNumber: 'SYNTH-1',
    ownAdviser: null,
    visitedOn: null,
  };

  it('keeps one line per year, newest first, and audits the year only', async () => {
    const old = await add('/prevention-service-years', { ...BILL, year: 2025, rateCents: null });
    const line = await add('/prevention-service-years', BILL);
    expect((await list('/prevention-service-years')).records.map(({ id }) => id)).toEqual([
      line.id,
      old.id,
    ]);
    expect(
      await reasonOf(
        await api('POST', '/prevention-service-years', { id: crypto.randomUUID(), ...BILL }),
      ),
    ).toEqual([409, undefined, 'already-recorded']);
    const audit = await env.DB.prepare('SELECT metadata FROM audit_events WHERE resource_id = ?')
      .bind(line.id)
      .first<string>('metadata');
    expect(JSON.parse(audit ?? '')).toEqual({ year: 2026 });
  });

  it('refuses a later visit, a sixth rate group and an unknown answer', async () => {
    const refused = async (over: Fields) =>
      reasonOf(
        await api('POST', '/prevention-service-years', {
          id: crypto.randomUUID(),
          ...BILL,
          ...over,
        }),
      );
    expect(await refused({ visitedOn: addDays(today, 1) })).toEqual([
      422,
      'visitedOn',
      'not-after-today',
    ]);
    expect(await refused({ tariffGroup: 6 })).toEqual([422, 'tariffGroup', 'range']);
    expect(await refused({ ownAdviser: 'maybe' })).toEqual([422, 'ownAdviser', 'unknown']);
  });

  it('lets an ended year go with the period of ended records', async () => {
    const year = Number(yearsBefore(today, 1).slice(0, 4));
    await add('/prevention-service-years', { ...BILL, year: year - 1 });
    const kept = await add('/prevention-service-years', { ...BILL, year });
    await keepYears(1);
    await nightly();
    expect((await list('/prevention-service-years')).records.map(({ id }) => id)).toEqual([
      kept.id,
    ]);
  });
});

describe('loads of dangerous products', () => {
  it('lists products per van, without a sheet and in mixed units, and none for an empty van', async () => {
    const [vehicleId, empty] = [await van(), await van()];
    const line = 'UN 1950 AEROSOLS, 2.1 (demo)';
    const foam = await product({ transportLine: ` ${line} ` });
    const fuel = await product({ name: 'Fuel mix (demo)', diisocyanates: 'no' });
    const products = await json<{ products: Fields[] }>(await api('GET', '/hazardous-products'));
    expect(products.products.map((one) => one['transportLine'])).toEqual([null, line]);
    const load = { vehicleId, packages: 6, amountThousandths: 750, unit: 'l', countedOn: today };
    await add('/vehicle-loads', { ...load, productId: foam });
    await add('/vehicle-loads', { ...load, productId: fuel, unit: 'kg' });
    const { records } = await list('/vehicle-loads');
    expect(records.map((one) => one['unit'])).toEqual(['l', 'kg']);
    expect(records.filter((one) => one['vehicleId'] === empty)).toEqual([]);
    expect(
      await reasonOf(
        await api('POST', '/hazardous-products', {
          id: crypto.randomUUID(),
          name: 'X',
          diisocyanates: 'no',
          transportLine: 'x'.repeat(161),
        }),
      ),
    ).toEqual([422, 'transportLine', 'length']);
  });
});

describe('the period of ended records', () => {
  it('removes what ended before it, and keeps what is open or still named', async () => {
    await choose({ workerItems: true });
    const old = addDays(yearsBefore(today, 1), -1);
    const start = '2020-01-06';
    const policy = await add('/company-papers', { ...PAPER, startsOn: start, endsOn: old });
    await add('/company-papers', { ...PAPER, name: 'Ended', startsOn: start, endsOn: old });
    await add('/company-papers', { ...PAPER, name: 'Open' });
    const saw = await add('/tools', { ...DRILL, name: 'Saw', goneOn: old });
    await add('/tools', { ...DRILL, name: 'Gone', goneOn: old });
    await add('/tools', DRILL);
    await add('/damage-files', {
      ...DAMAGE,
      happenedOn: start,
      paperId: policy.id,
      toolId: saw.id,
    });
    await add('/office-ticks', {
      year: 2020,
      line: 'action-plan',
      outcome: 'done',
      doneOn: '2020-10-01',
    });
    await add('/worker-items', { ...item(), givenOn: start, returnedOn: old });
    const kept = await add('/worker-items', { ...item(), name: 'Still out', givenOn: start });
    await nightly();
    expect(await count('company_papers')).toBe(3);
    await keepYears(1);
    await nightly();
    const names = async (path: string) =>
      (await list(path)).records.map((one) => one['name']).sort();
    expect(await names('/company-papers')).toEqual(['Fleet policy (demo)', 'Open']);
    expect(await names('/tools')).toEqual(['Core drill (demo)', 'Saw']);
    expect(await count('office_ticks')).toBe(0);
    expect((await list('/worker-items')).records.map((one) => one.id)).toEqual([kept.id]);
    // Never returned by somebody who left before the period.
    await env.DB.prepare('UPDATE engagements SET starts_on = ?1, ends_on = ?2 WHERE worker_id = ?3')
      .bind(start, old, workerId)
      .run();
    await nightly();
    expect(await count('worker_items')).toBe(0);
  });
});

describe('keeping the work rules up to date (BC108, ADR 0236)', () => {
  const CHANGE = {
    name: 'Working hours',
    procedure: 'posting',
    postedOn: addDays(today, -15),
    remarks: 'no',
    startsOn: null,
    sentOn: null,
    handedOn: null,
  };
  const workRules = async () => (await due())['workRules'];

  it('asks for the copy from the day a change takes effect, not before and not after a remark', async () => {
    await add('/work-rules-changes', { ...CHANGE, postedOn: addDays(today, -14) });
    await add('/work-rules-changes', { ...CHANGE, remarks: 'yes' });
    expect(await workRules()).toBe(0);
    const open = await add('/work-rules-changes', CHANGE);
    const exempt = await add('/work-rules-changes', {
      ...CHANGE,
      procedure: 'exempt',
      postedOn: null,
      remarks: null,
      startsOn: today,
    });
    expect(await workRules()).toBe(2);
    for (const one of [open, exempt])
      expect(
        (await api('PUT', `/work-rules-changes/${one.id}`, { ...one, sentOn: today })).status,
      ).toBe(200);
    expect(await workRules()).toBe(0);
  });

  it('asks for the day each procedure needs, in the right order', async () => {
    const refused = async (over: Fields) =>
      reasonOf(
        await api('POST', '/work-rules-changes', {
          id: crypto.randomUUID(),
          ...CHANGE,
          ...over,
        }),
      );
    expect(await refused({ postedOn: null })).toEqual([422, 'postedOn', 'required']);
    expect(await refused({ procedure: 'exempt' })).toEqual([422, 'startsOn', 'required']);
    expect(await refused({ startsOn: addDays(today, -20) })).toEqual([422, 'startsOn', 'order']);
    // Posted fifteen days ago, it can start today, not yesterday; after a remark another day counts.
    expect(await refused({ startsOn: addDays(today, -1) })).toEqual([422, 'startsOn', 'order']);
    await add('/work-rules-changes', { ...CHANGE, startsOn: today });
    await add('/work-rules-changes', { ...CHANGE, remarks: 'yes', startsOn: addDays(today, -1) });
    expect(await refused({ sentOn: addDays(today, 1) })).toEqual([
      422,
      'sentOn',
      'not-after-today',
    ]);
  });

  it('keeps one answer per content and reminds a year after the last look', async () => {
    const line = { item: 'review', answer: 'yes', checkedOn: addDays(yearsBefore(today, 1), 1) };
    const review = await add('/work-rules-items', line);
    expect(await workRules()).toBe(0);
    expect(
      await reasonOf(await api('POST', '/work-rules-items', { id: crypto.randomUUID(), ...line })),
    ).toEqual([409, undefined, 'already-recorded']);
    const path = `/work-rules-items/${review.id}`;
    const old = { ...review, checkedOn: yearsBefore(today, 1) };
    expect((await api('PUT', path, old)).status).toBe(200);
    expect(await workRules()).toBe(1);
  });

  it('keeps one copy per site and refuses a site that does not exist', async () => {
    expect(
      await reasonOf(
        await api('POST', '/work-rules-copies', {
          id: crypto.randomUUID(),
          worksiteId: crypto.randomUUID(),
          placedOn: today,
        }),
      ),
    ).toEqual([422, 'reference', 'unknown']);
  });
});

describe('remembered fuel cards (BC45, ADR 0215)', () => {
  it('keeps one vehicle per fingerprint, and never a number', async () => {
    const [first, other] = [await van(), await van()];
    const fingerprint = 'a1'.repeat(32);
    const card = await add('/vehicle-cards', { vehicleId: first, fingerprint });
    const refused = async (fields: Fields): Promise<number> =>
      (await api('POST', '/vehicle-cards', { id: crypto.randomUUID(), ...fields })).status;
    expect(await refused({ vehicleId: other, fingerprint })).toBe(409);
    expect(await refused({ vehicleId: first, fingerprint: 'SYNTH-CARD-7' })).toBe(422);
    expect(await refused({ vehicleId: first, fingerprint: 'G'.repeat(64) })).toBe(422);
    expect(await refused({ vehicleId: NOWHERE, fingerprint: 'b2'.repeat(32) })).toBe(422);
    const path = `/vehicle-cards/${card.id}`;
    expect((await api('PUT', path, { ...card, vehicleId: other })).status).toBe(200);
    expect((await list('/vehicle-cards')).records).toMatchObject([
      { id: card.id, vehicleId: other, fingerprint, version: 2 },
    ]);
    await env.DB.prepare('DELETE FROM vehicles WHERE id = ?').bind(other).run();
    expect((await list('/vehicle-cards')).records).toEqual([]);
  });
});

describe('heat pump models (BC98, ADR 0219)', () => {
  it('keeps one line per name, with what is not known left open', async () => {
    const model = { name: 'Split 8 (demo)', kind: 'air-water', powerW: 8000, gwp: 675 };
    const line = await add('/heat-pump-models', { ...model, refrigerant: 'R-32' });
    await add('/heat-pump-models', { name: 'A monobloc (demo)', kind: 'other-pump', gwp: 0 });
    expect((await list('/heat-pump-models')).records).toMatchObject([
      { name: 'A monobloc (demo)', powerW: null, refrigerant: null, gwp: 0 },
      { ...model, id: line.id, refrigerant: 'R-32' },
    ]);
    const refused = async (fields: Fields): Promise<number> =>
      (await api('POST', '/heat-pump-models', { id: crypto.randomUUID(), ...fields })).status;
    expect(await refused({ ...model, name: 'SPLIT 8 (DEMO)' })).toBe(409);
    expect(await refused({ ...model, name: 'B', kind: 'oil' })).toBe(422);
    expect(await refused({ ...model, name: 'B', powerW: 0 })).toBe(422);
    expect(await refused({ ...model, name: 'B', gwp: -1 })).toBe(422);
  });
});

describe('dust the work makes (BC94, ADR 0238)', () => {
  it('has one line per kind and asks for a new risk analysis before a year has passed', async () => {
    const dust = async () => (await due())['dust'];
    const line = async (fields: Fields) =>
      (await api('POST', '/dust-kinds', { id: crypto.randomUUID(), ...fields })).status;
    expect(await line({ kind: 'quartz', water: 'yes', mask: 'ffp3' })).toBe(201);
    // Not recorded is not late.
    expect(await dust()).toBe(0);
    expect(await line({ kind: 'quartz' })).toBe(409);
    expect(await line({ kind: 'softwood' })).toBe(422);
    expect(await line({ kind: 'diesel', analysisOn: addDays(today, -300) })).toBe(201);
    expect(await dust()).toBe(0);
    expect(await line({ kind: 'hardwood', analysisOn: addDays(today, -340) })).toBe(201);
    expect(await dust()).toBe(1);
  });
});
