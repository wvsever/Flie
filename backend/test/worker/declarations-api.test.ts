import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BE2: declarations of works per worksite, today's decision, and the official registration
// routes, through the mock provider only. Nothing is sent anywhere.

const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const MOCK = { OFFICIAL_ATTENDANCE_MOCK: 'enabled' } as const;

/** Covered cleaning: CIaO since 1 September 2024, so it applies today without a start date. */
const cleaning = {
  activity: 'cleaning',
  declarationReference: '1y1synthetxc0',
  amountExclVatEur: 40_000,
  subcontractingLevels: 0,
  startsOn: '2024-09-01',
  endsOn: null,
};

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function declare(site: string, body: unknown = cleaning, cookie = admin) {
  return call(`/api/v1/worksites/${site}/declarations`, { method: 'POST', cookie, body });
}

const arrival = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  worksiteId: HARBOUR,
  action: 'in',
  occurredAt: new Date(Date.now() - 1_000).toISOString(),
  ...overrides,
});

async function submit(body: unknown, cookie = worker, envOverrides: object = MOCK) {
  return call('/api/v1/official-submissions', {
    method: 'POST',
    cookie,
    body,
    env: envOverrides,
  });
}

async function count(table: string): Promise<number> {
  return (
    (await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first<{ n: number }>())?.n ?? -1
  );
}

describe('declarations of works', () => {
  it('are recorded by an administrator, normalised, audited and refused when they overlap', async () => {
    const created = await declare(HARBOUR);
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({
      worksiteId: HARBOUR,
      declarationReference: '1Y1SYNTHETXC0',
      amountExclVatCents: 4_000_000,
      subcontractingLevels: 0,
      version: 1,
    });
    const overlapping = await declare(HARBOUR, { ...cleaning, startsOn: '2026-01-01' });
    expect(overlapping.status).toBe(409);
    expect(await json(overlapping)).toMatchObject({ reason: 'declaration-overlaps' });
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'declaration.created'",
      ).first('n'),
    ).toBe(1);
  });

  it('are refused to supervisors and workers, and for an unknown site', async () => {
    expect((await declare(HARBOUR, cleaning, supervisor)).status).toBe(403);
    expect((await declare(HARBOUR, cleaning, worker)).status).toBe(403);
    expect((await declare(UNKNOWN)).status).toBe(404);
    for (const path of [`/worksites/${HARBOUR}/official`])
      for (const cookie of [supervisor, worker])
        expect((await call(`/api/v1${path}`, { cookie })).status).toBe(403);
    expect(await count('site_declarations')).toBe(0);
  });

  it('are checked field by field', async () => {
    const cases: [Record<string, unknown>, string, string][] = [
      [{ declarationReference: '1Y1SYNTHETIC0' }, 'declarationReference', 'format'],
      [{ activity: 'meat' }, 'activity', 'unknown-activity'],
      [{ subcontractingLevels: null }, 'subcontractingLevels', 'required-for-cleaning'],
      [
        { activity: 'construction', subcontractingLevels: 1 },
        'subcontractingLevels',
        'cleaning-only',
      ],
      [{ amountExclVatEur: -1 }, 'amountExclVatEur', 'range'],
      [{ endsOn: '2024-08-01' }, 'endsOn', 'before-start'],
    ];
    for (const [change, field, reason] of cases) {
      const response = await declare(HARBOUR, { ...cleaning, ...change });
      expect(response.status, reason).toBe(422);
      expect(await json(response)).toMatchObject({ field, reason });
    }
  });

  it('are removed by version, and only by an administrator', async () => {
    const { id, version } = await json<{ id: string; version: number }>(await declare(HARBOUR));
    const remove = (cookie: string, v: number) =>
      call(`/api/v1/declarations/${id}`, { method: 'DELETE', cookie, body: { version: v } });
    expect((await remove(worker, version)).status).toBe(403);
    expect((await remove(admin, version + 1)).status).toBe(409);
    expect((await remove(admin, version)).status).toBe(200);
    expect((await remove(admin, version)).status).toBe(404);
  });
});

describe("today's decision on the site page", () => {
  async function today(cookie = admin, envOverrides: object = {}) {
    return json<{ today: unknown; providerEnabled: boolean; declarations: unknown[] }>(
      await call(`/api/v1/worksites/${HARBOUR}/official`, { cookie, env: envOverrides }),
    );
  }

  it('asks for a person without a declaration, and names CIaO for covered cleaning', async () => {
    expect(await today()).toMatchObject({
      today: { kind: 'review', reason: 'activity-unknown' },
      providerEnabled: false,
    });
    await declare(HARBOUR);
    expect(await today()).toMatchObject({
      today: { kind: 'provider', provider: 'ciao' },
      providerEnabled: false,
    });
    expect((await today(admin, MOCK)).providerEnabled).toBe(true);
  });

  it('never guesses the construction start date', async () => {
    await declare(HARBOUR, {
      ...cleaning,
      activity: 'construction',
      amountExclVatEur: 750_000,
      subcontractingLevels: null,
    });
    expect((await today()).today).toEqual({ kind: 'review', reason: 'start-date-unknown' });
    expect((await today(admin, { CIAO_START_DATE: '2099-01-01' })).today).toMatchObject({
      provider: 'ciaw',
    });
    expect((await today(admin, { CIAO_START_DATE: '2020-01-01' })).today).toMatchObject({
      provider: 'ciao',
    });
    expect((await today(admin, { CIAO_START_DATE: 'soon' })).today).toMatchObject({
      kind: 'review',
    });
  });
});

describe('official registration from Today', () => {
  beforeEach(async () => {
    await declare(HARBOUR);
    await declare(YARD);
  });

  it('is offered only on planned sites, and only with a provider enabled', async () => {
    const off = await json(await call('/api/v1/me/official', { cookie: worker }));
    expect(off).toMatchObject({ workerId: ROBIN, sites: [], submissions: [] });
    const on = await json(await call('/api/v1/me/official', { cookie: worker, env: MOCK }));
    // The yard is declared too, but Robin is not planned there.
    expect(on).toMatchObject({
      sites: [{ worksiteId: HARBOUR, provider: 'ciao', actions: ['in', 'out'] }],
    });
  });

  it('is received with a receipt, a replay sends nothing new, and internal time is untouched', async () => {
    const body = arrival();
    const first = await submit(body);
    expect(first.status).toBe(200);
    expect(await json(first)).toMatchObject({ state: 'received', provider: 'ciao' });
    const replay = await submit(body);
    expect(await json(replay)).toMatchObject({ state: 'received', attempts: 1 });
    expect(await count('official_submissions')).toBe(1);
    expect(await count('time_events')).toBe(0);
    const status = await json<{ submissions: { id: string }[] }>(
      await call('/api/v1/me/official', { cookie: worker, env: MOCK }),
    );
    expect(status.submissions.map((s) => s.id)).toEqual([body.id]);
  });

  it('is refused for another worker, an unplanned site, a supervisor and an administrator', async () => {
    expect((await submit(arrival({ workerId: SAM }))).status).toBe(403);
    const unplanned = await submit(arrival({ worksiteId: YARD }));
    expect(unplanned.status).toBe(409);
    expect(await json(unplanned)).toMatchObject({ reason: 'official-not-planned' });
    expect((await submit(arrival(), supervisor)).status).toBe(403);
    expect((await submit(arrival(), admin)).status).toBe(403);
    expect(await count('official_submissions')).toBe(0);
  });

  it('refuses an offline tap sent later, instead of registering it late', async () => {
    const late = await submit(
      arrival({ occurredAt: new Date(Date.now() - 11 * 60_000).toISOString() }),
    );
    expect(late.status).toBe(422);
    expect(await json(late)).toMatchObject({ field: 'occurredAt', reason: 'too-old' });
    expect(await count('official_submissions')).toBe(0);
  });

  it('is unavailable without the mock, and the mock never runs on a deployed host', async () => {
    const off = await submit(arrival(), worker, {});
    expect(off.status).toBe(503);
    expect(await json(off)).toMatchObject({ reason: 'official-provider-not-enabled' });
    const deployed = await call('/api/v1/official-submissions', {
      method: 'POST',
      cookie: worker,
      body: arrival(),
      env: MOCK,
      origin: 'https://flie.example.invalid',
    });
    // The session cookie is host-bound in a browser; here the Worker sees a non-loopback host.
    expect([401, 503]).toContain(deployed.status);
    expect(await count('official_submissions')).toBe(0);
  });

  it('is reconciled by an administrator only', async () => {
    const body = arrival();
    await submit(body);
    const path = `/api/v1/official-submissions/${body.id}/reconcile`;
    expect((await call(path, { method: 'POST', cookie: worker, body: {}, env: MOCK })).status).toBe(
      403,
    );
    const done = await call(path, { method: 'POST', cookie: admin, body: {}, env: MOCK });
    expect(done.status).toBe(200);
    expect(await json(done)).toMatchObject({ state: 'received' });
    const missing = `/api/v1/official-submissions/${UNKNOWN}/reconcile`;
    expect(
      (await call(missing, { method: 'POST', cookie: admin, body: {}, env: MOCK })).status,
    ).toBe(404);
  });
});

describe("the administrator's official attendance day", () => {
  const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
  const CIAW = { ...MOCK, CIAO_START_DATE: '2099-01-01' } as const;
  const today = (): string =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
  const noon = (date: string): string => `${date}T11:00:00.000Z`;
  const shift = (date: string, days: number): string =>
    new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
  const presence = (overrides: Record<string, unknown> = {}) => ({
    id: crypto.randomUUID(),
    workerId: ROBIN,
    worksiteId: HARBOUR,
    action: 'presence',
    occurredAt: noon(today()),
    ...overrides,
  });

  beforeEach(async () => {
    await declare(HARBOUR, {
      ...cleaning,
      activity: 'construction',
      amountExclVatEur: 750_000,
      subcontractingLevels: null,
    });
  });

  it('lists declared sites with the planned crew, for administrators only', async () => {
    const day = await call('/api/v1/official-attendance', { cookie: admin, env: CIAW });
    expect(day.status).toBe(200);
    const body = await json<{
      date: string;
      sites: { worksiteId: string; workerIds: string[] }[];
      submissions: unknown[];
    }>(day);
    expect(body.date).toBe(today());
    expect(body.sites).toEqual([
      {
        worksiteId: HARBOUR,
        decision: { kind: 'provider', provider: 'ciaw', model: 'daily-presence' },
        providerEnabled: true,
        workerIds: expect.arrayContaining([SAM, ROBIN, KIM]) as unknown,
      },
    ]);
    for (const cookie of [supervisor, worker])
      expect((await call('/api/v1/official-attendance', { cookie, env: CIAW })).status).toBe(403);
    expect(
      (await call('/api/v1/official-attendance?date=tomorrow', { cookie: admin })).status,
    ).toBe(422);
  });

  it('takes a CIAW presence from an administrator for today only, never tomorrow or yesterday', async () => {
    const sent = await submit(presence(), admin, CIAW);
    expect(await json(sent)).toMatchObject({ provider: 'ciaw', state: 'received' });
    const tomorrow = await submit(presence({ occurredAt: noon(shift(today(), 1)) }), admin, CIAW);
    expect(tomorrow.status).toBe(422);
    expect(await json(tomorrow)).toMatchObject({ reason: 'date-not-allowed' });
    const yesterday = await submit(presence({ occurredAt: noon(shift(today(), -1)) }), admin, CIAW);
    expect(yesterday.status).toBe(422);
    expect(await json(yesterday)).toMatchObject({ reason: 'date-not-allowed' });
    const unplanned = await submit(presence({ worksiteId: YARD }), admin, CIAW);
    expect(await json(unplanned)).toMatchObject({ reason: 'official-not-planned' });
    expect((await submit(presence(), supervisor, CIAW)).status).toBe(403);
    expect((await submit(presence(), worker, CIAW)).status).toBe(403);

    const day = await json<{ submissions: { state: string }[] }>(
      await call('/api/v1/official-attendance', { cookie: admin, env: CIAW }),
    );
    expect(day.submissions.map((s) => s.state)).toEqual(['received']);
  });

  it('lists an unknown outcome of any day until a lookup settles it', async () => {
    const id = crypto.randomUUID();
    const at = '2026-06-01T07:00:00.000Z';
    await env.DB.prepare(
      `INSERT INTO official_submissions (id, provider, worker_id, worksite_id, declaration_reference, action,
         occurred_at, registration_date, state, attempts, problems, created_by, created_at, updated_at)
       VALUES (?, 'ciao', ?, ?, '1Y1SYNTHETXC0', 'in', ?, '2026-06-01', 'outcome-unknown', 1, '["time-out"]', ?, ?, ?)`,
    )
      .bind(id, ROBIN, HARBOUR, at, DEMO.employee, at, at)
      .run();
    const day = await json<{ unsettled: { id: string }[] }>(
      await call('/api/v1/official-attendance', { cookie: admin, env: CIAW }),
    );
    expect(day.unsettled.map((s) => s.id)).toEqual([id]);
    // The mock's lookup finds nothing: it stays unknown, and nothing is sent again.
    const checked = await call(`/api/v1/official-submissions/${id}/reconcile`, {
      method: 'POST',
      cookie: admin,
      body: {},
      env: CIAW,
    });
    expect(await json(checked)).toMatchObject({ state: 'outcome-unknown', attempts: 1 });
  });
});
