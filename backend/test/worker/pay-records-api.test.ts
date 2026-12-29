import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC35, ADR 0118: hours with a sector supplement and own tools, each recorded by administrators
// only while the company switched it on.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HOURS = '/api/v1/payroll/supplement-hours';
const TOOLS = '/api/v1/payroll/own-tools';
const CHOICES = '/api/v1/company-choices';

const hours = (overrides: Readonly<Record<string, unknown>> = {}) => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  date: '2025-06-10',
  supplement: 'trenches',
  caseNo: 0,
  minutes: 90,
  ...overrides,
});
const tools = (overrides: Readonly<Record<string, unknown>> = {}) => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  trade: 'bricklaying',
  startsOn: '2025-06-01',
  ...overrides,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (path: string, body: unknown, cookie = admin) =>
  call(path, { method: 'POST', cookie, body });
const drop = (path: string, id: string, cookie = admin) =>
  call(`${path}/${id}`, { method: 'DELETE', cookie });
const month = async () => json(await call(`${HOURS}?month=2025-06`, { cookie: admin }));
const choose = async (values: Readonly<Record<string, unknown>>): Promise<void> => {
  const current = await json<object>(await call(CHOICES, { cookie: admin }));
  const saved = await call(CHOICES, {
    method: 'PUT',
    cookie: admin,
    body: { ...current, ...values },
  });
  expect(saved.status).toBe(200);
};
const refusal = async (response: Response): Promise<unknown[]> => {
  const { reason } = await json<{ reason: string }>(response);
  return [response.status, reason];
};

describe('pay records per worker', () => {
  it('takes, shows and removes nothing while its own choice is off, and deletes nothing', async () => {
    const special = hours();
    const night = hours({ supplement: 'night' });
    for (const [path, body] of [
      [HOURS, special],
      [HOURS, night],
      [TOOLS, tools()],
    ] as const)
      expect(await refusal(await post(path, body))).toEqual([409, 'choice-off']);
    expect(await json(await call(TOOLS, { cookie: admin }))).toEqual({ enabled: false, tools: [] });

    // Special work and shifts are two choices.
    await choose({ paySpecialWork: true });
    expect((await post(HOURS, special)).status).toBe(201);
    expect(await refusal(await post(HOURS, night))).toEqual([409, 'choice-off']);
    await choose({ payShiftHours: true });
    expect((await post(HOURS, night)).status).toBe(201);
    await choose({ paySpecialWork: false });
    expect(await month()).toEqual({
      month: '2025-06',
      specialWork: false,
      shiftHours: true,
      hours: [night],
      approved: [],
      fromSite: [],
    });
    expect(await refusal(await drop(HOURS, special.id))).toEqual([409, 'choice-off']);
    await choose({ paySpecialWork: true });
    expect(await month()).toMatchObject({ hours: [night, special] });
  });

  it('keeps one total per day and case, and audits neither the work nor the time', async () => {
    await choose({ paySpecialWork: true });
    const value = hours({ supplement: 'high-rise', caseNo: 1 });
    expect((await post(HOURS, value)).status).toBe(201);
    expect((await post(HOURS, value)).status).toBe(200);
    expect(await refusal(await post(HOURS, { ...value, minutes: 91 }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect(await refusal(await post(HOURS, { ...value, id: crypto.randomUUID() }))).toEqual([
      409,
      'kind-taken',
    ]);
    // Another height on the same day is another case.
    expect((await post(HOURS, hours({ supplement: 'high-rise', caseNo: 2 }))).status).toBe(201);
    expect(await refusal(await post(HOURS, hours({ date: '2099-01-01' })))).toEqual([
      422,
      'future',
    ]);
    expect(await refusal(await post(HOURS, hours({ workerId: crypto.randomUUID() })))).toEqual([
      422,
      'unknown',
    ]);
    expect((await drop(HOURS, value.id)).status).toBe(200);
    expect((await drop(HOURS, value.id)).status).toBe(404);
    const audit = await env.DB.prepare(
      'SELECT action, metadata FROM audit_events WHERE resource_id = ? ORDER BY occurred_at, action',
    )
      .bind(value.id)
      .all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => [r.action, JSON.parse(r.metadata) as unknown])).toEqual([
      ['supplement-hours.add', { workerId: ROBIN, date: '2025-06-10' }],
      ['supplement-hours.remove', { workerId: ROBIN, date: '2025-06-10' }],
    ]);
    expect((await call(HOURS, { cookie: admin })).status).toBe(422);
  });

  it('records whose tools from a date, and that they stopped', async () => {
    await choose({ payOwnTools: true });
    const first = tools();
    const stopped = tools({ trade: null, startsOn: '2025-09-01' });
    for (const value of [first, stopped]) expect((await post(TOOLS, value)).status).toBe(201);
    expect((await post(TOOLS, first)).status).toBe(200);
    expect(await refusal(await post(TOOLS, tools({ trade: 'joinery' })))).toEqual([
      409,
      'date-taken',
    ]);
    expect(await json(await call(TOOLS, { cookie: admin }))).toEqual({
      enabled: true,
      tools: [first, stopped],
    });
    expect((await drop(TOOLS, first.id)).status).toBe(200);
    expect((await drop(TOOLS, first.id)).status).toBe(404);
  });

  it('refuses supervisors, workers and visitors on every route', async () => {
    await choose({ paySpecialWork: true, payOwnTools: true });
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      for (const response of [
        await call(`${HOURS}?month=2025-06`, { cookie }),
        await post(HOURS, hours(), cookie),
        await drop(HOURS, crypto.randomUUID(), cookie),
        await call(TOOLS, { cookie }),
        await post(TOOLS, tools(), cookie),
        await drop(TOOLS, crypto.randomUUID(), cookie),
      ])
        expect(response.status).toBe(403);
    }
    expect((await call(`${HOURS}?month=2025-06`)).status).toBe(401);
    expect((await call(TOOLS)).status).toBe(401);
  });

  it('shows a worker their own hours of two months, once the company chose it', async () => {
    const today = localDateIn(new Date(), 'Europe/Brussels');
    const thisMonth = `${today.slice(0, 7)}-01`;
    const lastMonth = addDays(thisMonth, -1);
    const older = addDays(`${lastMonth.slice(0, 7)}-01`, -1);
    const colleague = await env.DB.prepare('SELECT id FROM workers WHERE id <> ? LIMIT 1')
      .bind(ROBIN)
      .first<{ id: string }>();
    await choose({ paySpecialWork: true, payShiftHours: true });
    for (const value of [
      hours({ date: lastMonth }),
      hours({ date: thisMonth, supplement: 'night', minutes: 60 }),
      hours({ date: thisMonth }),
      hours({ date: older }),
      hours({ date: thisMonth, workerId: colleague?.id }),
    ])
      expect((await post(HOURS, value)).status).toBe(201);
    const mine = async (who: string) =>
      json(await call('/api/v1/me/supplement-hours', { cookie: await signIn(who) }));
    const nothing = { enabled: false, hours: [] };
    expect(await mine(DEMO.employee)).toEqual(nothing);

    await choose({ workerOwnSupplements: true });
    const trenches = { supplement: 'trenches', caseNo: 0, minutes: 90 };
    const special = [
      { date: thisMonth, ...trenches },
      { date: lastMonth, ...trenches },
    ];
    expect(await mine(DEMO.employee)).toEqual({
      enabled: true,
      hours: [{ date: thisMonth, supplement: 'night', caseNo: 0, minutes: 60 }, ...special],
    });
    expect(await mine(DEMO.admin)).toEqual(nothing);
    expect((await call('/api/v1/me/supplement-hours')).status).toBe(401);
    // A kind the company no longer records is not shown either.
    await choose({ payShiftHours: false });
    expect(await mine(DEMO.employee)).toEqual({ enabled: true, hours: special });
  });

  it('sends the payroll week what was recorded in it, by the kinds the company records', async () => {
    interface Sent {
      workers: { workerId: string; timesheet: string; supplements: unknown[]; travel: unknown[] }[];
    }
    const week = async (): Promise<Sent['workers'][number] | undefined> => {
      const answer = await call('/api/v1/payroll/week?week=2025-06-09', { cookie: admin });
      return (await json<Sent>(answer)).workers.find((one) => one.workerId === ROBIN);
    };
    expect(await week()).toBeUndefined();
    await choose({ paySpecialWork: true, payShiftHours: true });
    for (const body of [
      hours(),
      hours({ supplement: 'night', minutes: 60 }),
      hours({ date: '2025-06-16' }),
    ])
      expect((await post(HOURS, body)).status).toBe(201);
    const travel = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      date: '2025-06-15',
      role: 'driver-staff',
      kilometres: 42.5,
    };
    expect((await post('/api/v1/payroll/travel-days', travel)).status).toBe(201);
    const night = { date: '2025-06-10', supplement: 'night', caseNo: 0, minutes: 60 };
    const special = { date: '2025-06-10', supplement: 'trenches', caseNo: 0, minutes: 90 };
    const driven = [{ date: '2025-06-15', role: 'driver-staff', kilometres: 42.5 }];
    // Without any time that week the person is still sent, so the page can name the days.
    expect(await week()).toMatchObject({
      timesheet: 'no-time',
      supplements: [night, special],
      travel: driven,
    });
    await choose({ payShiftHours: false });
    expect(await week()).toMatchObject({ supplements: [special], travel: driven });
  });
});
