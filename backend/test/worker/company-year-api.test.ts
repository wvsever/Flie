import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  openDays,
  type PayDay,
  type PayLineOn,
} from '../../../frontend/src/app/pages/pay-day-rules';
import {
  dayMark,
  premiseDays,
  yearsLater,
  type FireDrill,
  type Premise,
  type PremiseCheck,
} from '../../../frontend/src/app/pages/premise-rules';
import { localDateIn } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import { OFFICE_DUE } from '../../src/worker/adapters/d1-office-register-store';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC100, BC105, BC115 and BC120 (ADRs 0230 to 0233), with synthetic yards, amounts and workers.
const today = localDateIn(new Date(), 'Europe/Brussels');
const NOWHERE = '00000000-0000-4000-8000-000000000000';
type Fields = Record<string, unknown>;
interface Stored extends Fields {
  id: string;
  version: number;
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const api = (method: string, path: string, body?: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
const list = async <T = Stored>(path: string) =>
  (await json<{ enabled: boolean; records: T[] }>(await api('GET', path))).records;
async function add(path: string, fields: Fields): Promise<Stored> {
  const response = await api('POST', path, { id: crypto.randomUUID(), ...fields });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ record: Stored }>(response)).record;
}
async function refused(path: string, fields: Fields): Promise<unknown[]> {
  const response = await api('POST', path, { id: crypto.randomUUID(), ...fields });
  const problem = await json<{ field?: string; reason?: string }>(response);
  return [response.status, problem.field, problem.reason];
}
async function choose(choices: Record<string, boolean>): Promise<void> {
  const current = await json<Fields>(await api('GET', '/company-choices'));
  expect((await api('PUT', '/company-choices', { ...current, ...choices })).status).toBe(200);
}
/** The counts on a given day, as the Overview and the weekly e-mail read them. */
const dueOn = async (day: string) =>
  (await env.DB.prepare(OFFICE_DUE).bind(day).first<Record<string, number>>()) ?? {};
const YARD = { name: 'Yard in Aalst (demo)', region: 'flanders' };

const PATHS = [
  '/own-premises',
  '/premise-checks',
  '/pay-lines',
  '/pay-days',
  '/headcount-ticks',
  '/fire-parts',
  '/fire-drills',
  '/headcount',
];
describe('who may open them', () => {
  it('is an administrator, never a supervisor, a worker or somebody signed out', async () => {
    const [supervisor, employee] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    for (const path of PATHS) {
      expect((await api('GET', path)).status, path).toBe(200);
      for (const cookie of [supervisor, employee])
        expect((await api('GET', path, undefined, cookie)).status, path).toBe(403);
      expect((await call(`/api/v1${path}`)).status, path).toBe(401);
    }
    const body = { id: crypto.randomUUID(), ...YARD };
    expect((await api('POST', '/own-premises', body, supervisor)).status).toBe(403);
  });
});

describe('own buildings (BC100, BC120)', () => {
  it('keeps counts, changes them against the version read, and audits no name', async () => {
    const yard = await add('/own-premises', { ...YARD, vehicleCount: 3, dieselFlame: 'yes' });
    expect(yard).toMatchObject({ vehicleCount: 3, dieselKg: null, dieselFlame: 'yes' });
    const change = (gasLitres: number) =>
      api('PUT', `/own-premises/${yard.id}`, { ...YARD, gasLitres, version: 1 });
    expect((await change(300)).status).toBe(200);
    expect((await change(299)).status).toBe(409);
    expect((await api('DELETE', `/own-premises/${yard.id}`)).status).toBe(200);
    const audit = await env.DB.prepare('SELECT metadata FROM audit_events WHERE resource_id = ?')
      .bind(yard.id)
      .all<{ metadata: string }>();
    expect(audit.results).toHaveLength(3);
    expect(JSON.stringify(audit.results)).not.toContain('Aalst');
  });

  it('refuses a day without a day, a wrong order and an unknown place', async () => {
    const { id: premiseId } = await add('/own-premises', YARD);
    const tank = { premiseId, kind: 'tank' };
    expect(await refused('/premise-checks', tank)).toEqual([422, 'nextOn', 'required']);
    expect(
      await refused('/premise-checks', { ...tank, lastOn: today, nextOn: addDays(today, -1) }),
    ).toEqual([422, 'nextOn', 'order']);
    expect(
      await refused('/premise-checks', { ...tank, premiseId: NOWHERE, nextOn: today }),
    ).toEqual([422, 'reference', 'unknown']);
    expect(await refused('/own-premises', { ...YARD, paperId: NOWHERE })).toEqual([
      422,
      'reference',
      'unknown',
    ]);
  });

  it('reminds of a Walloon declaration of 1 March 2017 before 1 March 2027', async () => {
    const yard = await add('/own-premises', { name: 'Yard in Namur (demo)', region: 'wallonia' });
    const declared = { premiseId: yard.id, kind: 'declaration', lastOn: '2017-03-01' };
    const line = await add('/premise-checks', { ...declared, nextOn: '2027-03-01' });
    expect((await dueOn('2027-01-29'))['premises']).toBe(0);
    expect((await dueOn('2027-01-30'))['premises']).toBe(1);
    expect((await dueOn('2027-04-01'))['premises']).toBe(1);
    // A newer one of the same kind takes over; a place the company left asks for nothing.
    await add('/premise-checks', { ...declared, lastOn: '2026-12-01', nextOn: '2036-12-01' });
    expect((await dueOn('2027-02-28'))['premises']).toBe(0);
    expect((await api('DELETE', `/premise-checks/${line.id}`)).status).toBe(200);
  });

  it('counts the same days as the browser marks', async () => {
    const yard = await add('/own-premises', YARD);
    const depot = await add('/own-premises', { ...YARD, name: 'Depot (demo)' });
    const left = await add('/own-premises', { ...YARD, name: 'Old depot', closedOn: '2026-01-01' });
    const check = (premiseId: string, kind: string, over: Fields) =>
      add('/premise-checks', { premiseId, kind, ...over });
    await check(yard.id, 'extinguishers', { lastOn: '2025-03-01', nextOn: '2026-03-01' });
    await check(yard.id, 'extinguishers', { lastOn: '2026-03-10', nextOn: '2027-03-10' });
    await check(yard.id, 'tank', { name: 'Big', lastOn: '2024-02-01', nextOn: '2027-02-01' });
    await check(yard.id, 'tank', { name: 'BIG', lastOn: '2025-02-01', nextOn: '2028-02-01' });
    await check(yard.id, 'tank', { name: 'Small', lastOn: '2024-02-01', nextOn: '2027-02-01' });
    await check(yard.id, 'separator', { nextOn: '2026-12-20' });
    await check(yard.id, 'separator', { nextOn: '2027-06-20' });
    await check(depot.id, 'heating', { lastOn: '2026-01-05' });
    await check(left.id, 'soil', { nextOn: '2026-02-01' });
    await add('/fire-drills', { premiseId: yard.id, heldOn: '2025-05-05' });
    await add('/fire-drills', { premiseId: yard.id, heldOn: '2026-05-05', people: 12 });
    await add('/fire-drills', { premiseId: depot.id, heldOn: '2024-02-29' });
    await add('/fire-drills', { premiseId: left.id, heldOn: '2024-05-05' });
    const [premises, checks, drills] = await Promise.all([
      list<Premise>('/own-premises'),
      list<PremiseCheck>('/premise-checks'),
      list<FireDrill>('/fire-drills'),
    ]);
    const days = premiseDays(premises, checks, drills);
    const seen = new Set<number>();
    for (const day of [
      '2025-01-29',
      '2025-01-30',
      '2026-11-19',
      '2026-11-20',
      '2027-01-02',
      '2027-02-07',
      '2027-02-08',
      '2027-04-05',
      '2027-06-30',
      '2028-03-01',
    ]) {
      const marked = days.filter((one) => dayMark(one.day, day) !== null).length;
      expect((await dueOn(day))['premises'], day).toBe(marked);
      seen.add(marked);
    }
    expect(seen.size).toBeGreaterThan(4);
    expect(yearsLater('2024-02-29', 1)).toBe('2025-03-01');
  });

  it('keeps a part’s place or the reason why it is not for the company, once per part', async () => {
    const { id: premiseId } = await add('/own-premises', YARD);
    const part = { premiseId, part: 'derogations' };
    expect(await refused('/fire-parts', part)).toEqual([422, 'notForUs', 'one-of']);
    expect(await refused('/fire-parts', { ...part, keptAt: 'Red folder', notForUs: 'x' })).toEqual([
      422,
      'notForUs',
      'one-of',
    ]);
    expect(await refused('/fire-parts', { ...part, notForUs: 'None', updatedOn: today })).toEqual([
      422,
      'updatedOn',
      'not-allowed',
    ]);
    await add('/fire-parts', { ...part, notForUs: 'We never asked for one' });
    expect((await refused('/fire-parts', { ...part, keptAt: 'Red folder' }))[0]).toBe(409);
    // Everything about a building goes with it.
    await add('/fire-drills', { premiseId, heldOn: today });
    expect((await api('DELETE', `/own-premises/${premiseId}`)).status).toBe(200);
    expect(await list('/fire-parts')).toEqual([]);
    expect(await list('/fire-drills')).toEqual([]);
  });
});

describe('the company’s own pay days (BC105)', () => {
  it('reminds of the advance of 5 January, not when it is switched off or ticked', async () => {
    const advance = { kind: 'advance', dueOn: '2027-01-05', amountCents: 420_000 };
    // The office only typed the amount: without the line nothing is asked.
    const typed = await add('/pay-days', advance);
    expect((await dueOn('2026-12-29'))['payDays']).toBe(0);
    const line = await add('/pay-lines', { line: 'advance', firstOn: '2026-12-10' });
    expect((await dueOn('2026-12-28'))['payDays']).toBe(0);
    expect((await dueOn('2026-12-29'))['payDays']).toBe(1);
    expect((await dueOn('2027-01-06'))['payDays']).toBe(1);
    const ticked = { ...advance, outcome: 'done', doneOn: today, version: typed.version };
    expect((await api('PUT', `/pay-days/${typed.id}`, ticked)).status).toBe(200);
    expect((await dueOn('2027-01-06'))['payDays']).toBe(0);
    expect((await dueOn('2027-02-06'))['payDays']).toBe(1);
    expect((await api('DELETE', `/pay-lines/${line.id}`)).status).toBe(200);
    expect((await dueOn('2027-02-06'))['payDays']).toBe(0);
  });

  it('counts the same days as the browser lists, for every line and a payment plan', async () => {
    for (const [line, firstOn] of [
      ['advance', '2026-11-20'],
      ['balance', '2026-05-01'],
      ['stamps', '2026-10-31'],
      ['vat-month', '2026-12-20'],
      ['vat-quarter', '2026-10-26'],
    ] as const)
      await add('/pay-lines', { line, firstOn });
    await add('/pay-days', {
      kind: 'balance',
      dueOn: '2026-07-31',
      outcome: 'not-needed',
      doneOn: '2026-07-20',
    });
    for (let month = 1; month <= 12; month += 1)
      await add('/pay-days', { kind: 'plan', dueOn: `2027-${String(month).padStart(2, '0')}-28` });
    const [lines, records] = await Promise.all([
      list<PayLineOn>('/pay-lines'),
      list<PayDay>('/pay-days'),
    ]);
    const seen = new Set<number>();
    for (const day of [
      '2026-04-30',
      '2026-07-25',
      '2026-10-24',
      '2026-12-13',
      '2026-12-29',
      '2027-01-24',
      '2027-02-21',
      '2027-04-23',
      '2027-12-31',
    ]) {
      const marked = openDays(lines, records, day).filter(({ mark }) => mark !== null).length;
      expect((await dueOn(day))['payDays'], day).toBe(marked);
      seen.add(marked);
    }
    expect(seen.size).toBeGreaterThan(5);
  });

  it('refuses a day the line does not have, half a tick, and the same day twice', async () => {
    const advance = { kind: 'advance', dueOn: '2027-01-05' };
    expect(await refused('/pay-days', { ...advance, dueOn: '2027-01-06' })).toEqual([
      422,
      'dueOn',
      'not-allowed',
    ]);
    expect(await refused('/pay-days', { ...advance, outcome: 'done' })).toEqual([
      422,
      'doneOn',
      'required',
    ]);
    expect(await refused('/pay-lines', { line: 'stamps', firstOn: '2019-12-31' })).toEqual([
      422,
      'firstOn',
      'range',
    ]);
    await add('/pay-days', advance);
    expect((await refused('/pay-days', advance))[0]).toBe(409);
    // Two instalments may fall on one day.
    await add('/pay-days', { kind: 'plan', dueOn: '2027-01-05' });
    await add('/pay-days', { kind: 'plan', dueOn: '2027-01-05' });
  });
});

describe('how many people (BC115)', () => {
  /** Replaces every engagement by the given ones: starts, ends, weekly minutes when part-time. */
  async function people(rows: readonly (readonly [string, string | null, number | null])[]) {
    const employer = await env.DB.prepare(
      'SELECT id FROM employers WHERE own_company = 1 LIMIT 1',
    ).first<{ id: string }>();
    const now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE engagements SET starts_on = ?1, ends_on = ?1').bind('2001-01-01'),
      ...rows.flatMap(([starts, ends, minutes], index) => {
        const id = `00000000-0000-4000-8000-${String(index + 1).padStart(12, '0')}`;
        return [
          env.DB.prepare(
            'INSERT INTO workers (id, display_name, created_at, updated_at) VALUES (?1, ?2, ?3, ?3)',
          ).bind(id, `Worker ${String(index)} (demo)`, now),
          env.DB.prepare(
            `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on,
               part_time_weekly_minutes, created_at, updated_at) VALUES (?1, ?1, ?2, ?3, ?4, ?5, ?6, ?6)`,
          ).bind(id, employer?.id ?? '', starts, ends, minutes, now),
        ];
      }),
    ]);
  }
  const full = (count: number, from = '2020-01-01', until: string | null = null) =>
    Array.from({ length: count }, () => [from, until, null] as const);
  const estimate = async () =>
    json<{ enabled: boolean; average: number; today: number; limits: unknown[] }>(
      await api('GET', '/headcount'),
    );
  const due = async () =>
    (await json<Record<string, number>>(await api('GET', '/office-due')))['headcount'];

  it('is off until the company chooses it, and hides the ticks again', async () => {
    await people(full(20));
    expect(await estimate()).toEqual({ enabled: false, average: 0, today: 0, limits: [] });
    expect(await due()).toBe(0);
    const tick = { line: 'disconnection', outcome: 'done', doneOn: today };
    expect(await refused('/headcount-ticks', tick)).toEqual([409, undefined, 'switched-off']);
    await choose({ headcountNotice: true });
    expect(await due()).toBe(2);
    await add('/headcount-ticks', tick);
    expect(await due()).toBe(1);
    await choose({ headcountNotice: false });
    expect(await list('/headcount-ticks')).toEqual([]);
    expect(await due()).toBe(0);
  });

  it('estimates 19 from 18 full-time and 2 half-time workers: near 20', async () => {
    await choose({ headcountNotice: true });
    await people([...full(18), ['2020-01-01', null, 1200], ['2020-01-01', null, 1200]]);
    expect(await estimate()).toEqual({
      enabled: true,
      average: 19,
      today: 20,
      limits: [
        { limit: 20, state: 'near' },
        { limit: 50, state: 'below' },
      ],
    });
  });

  it('shows no list for twenty on one day but sixteen over the year', async () => {
    await choose({ headcountNotice: true });
    await people([...full(16), ...full(4, today)]);
    const found = await estimate();
    expect(found).toMatchObject({ average: 16, today: 20 });
    expect(found.limits[0]).toEqual({ limit: 20, state: 'below' });
    expect(await due()).toBe(0);
  });

  it('counts somebody who left until the day they left, and closes nothing below 20', async () => {
    await choose({ headcountNotice: true });
    await people([...full(20), ...full(1, '2020-01-01', addDays(today, -200))]);
    expect((await estimate()).average).toBe(20.4);
    const tick = await add('/headcount-ticks', {
      line: 'own-adviser',
      outcome: 'done',
      doneOn: today,
    });
    await env.DB.prepare("UPDATE engagements SET ends_on = '2020-02-01'")
      .run()
      .catch(() => null);
    expect((await list('/headcount-ticks')).map(({ id }) => id)).toEqual([tick.id]);
  });
});

it('lets old days go with the period of ended records, and keeps what is open', async () => {
  const cutoff = yearsBefore(today, 1);
  const old = addDays(cutoff, -40);
  const { id: premiseId } = await add('/own-premises', YARD);
  await add('/own-premises', { ...YARD, name: 'Left (demo)', closedOn: old });
  await add('/premise-checks', { premiseId, kind: 'tank', lastOn: old, nextOn: today });
  await add('/fire-drills', { premiseId, heldOn: old });
  await add('/pay-days', { kind: 'other', dueOn: old, outcome: 'done', doneOn: old });
  await add('/pay-days', { kind: 'other', dueOn: old });
  const nightly = () =>
    worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv({}),
    );
  const { version } = await json<{ version: number }>(await api('GET', '/retention-policy'));
  await api('PUT', '/retention-policy', { endedRecordYears: 1, version });
  await nightly();
  expect((await list('/own-premises')).map(({ name }) => name)).toEqual([YARD.name]);
  expect((await list('/pay-days')).map(({ outcome }) => outcome)).toEqual([null]);
  // The last check and exercise of a building in use still give the next day.
  expect(await list('/premise-checks')).toHaveLength(1);
  expect(await list('/fire-drills')).toHaveLength(1);
});
