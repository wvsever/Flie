import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC6 weather stops (ADR 0091): administrators at every site, a supervisor at a site they
// supervise on the stop's day; workers get 403 and everyone else 404. The server keeps the facts
// and returns planned and recorded times; the browser works out the hours lost.

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const WORKER = {
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};

interface Stop {
  id: string;
  date: string;
  kind: string;
  weather: string;
  stoppedAt: string;
  resumedAt: string | null;
  worksiteId: string;
  keptAvailable: boolean;
  withdrawn: boolean;
  version: number;
  recordedByName: string;
  workers: {
    workerId: string;
    planned: { startsAt: string; endsAt: string }[];
    recorded: { startedAt: string; endedAt: string | null; here: boolean }[];
  }[];
}
interface Day {
  crew: { workerId: string; planned: unknown[] }[];
  stops: Stop[];
  canWrite: boolean;
  absences: boolean;
}

const localDay = (offset = 0): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
    new Date(Date.now() + offset * 86_400_000),
  );
const localDayOf = (iso: string): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date(iso));
const mondayOf = (day: string): string => {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
};
const DAY = localDay(-1);
const STOPPED = `${DAY}T09:00:00.000Z`;

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  await env.DB.prepare(
    'INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (1, ?, ?, ?, ?, ?)',
  )
    .bind(
      crypto.randomUUID(),
      DEMO.admin,
      `${DAY}T05:00:00.000Z`,
      DAY,
      JSON.stringify([
        {
          id: crypto.randomUUID(),
          workerId: WORKER.robin,
          worksiteId: SITE.harbour,
          date: DAY,
          startsAt: '07:30',
          endsAt: '16:00',
          note: '',
          dayOffReason: null,
        },
      ]),
    )
    .run();
});

let sequence = 0;
async function event(workerId: string, type: string, at: string, site: string | null) {
  sequence += 1;
  await env.DB.prepare(
    'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
  )
    .bind(crypto.randomUUID(), workerId, sequence, type, at, at, site, DEMO.admin)
    .run();
}

const input = (overrides: Record<string, unknown> = {}): Record<string, unknown> => ({
  id: crypto.randomUUID(),
  date: DAY,
  weather: 'rain',
  stoppedAt: STOPPED,
  workerIds: [WORKER.robin],
  ...overrides,
});
const record = (cookie: string, body: unknown, site = SITE.harbour): Promise<Response> =>
  call(`/api/v1/worksites/${site}/weather-stops`, { method: 'POST', cookie, body });
const read = (cookie: string, date = DAY, site = SITE.harbour): Promise<Response> =>
  call(`/api/v1/worksites/${site}/weather-stops?date=${date}`, { cookie });
const act = (cookie: string, stopId: string, body: Record<string, unknown>): Promise<Response> =>
  call(`/api/v1/weather-stops/${stopId}/actions`, {
    method: 'POST',
    cookie,
    body: { mutationId: crypto.randomUUID(), ...body },
  });

describe('recording a weather stop', () => {
  it('keeps the crew with the planned times of that day, once for a resend', async () => {
    await event(WORKER.robin, 'start', `${DAY}T06:30:00.000Z`, SITE.harbour);
    await event(WORKER.robin, 'stop', STOPPED, null);
    const before = await json<Day>(await read(sam));
    expect(before.canWrite).toBe(true);
    expect(before.crew.find((member) => member.workerId === WORKER.robin)?.planned).toEqual([
      { startsAt: '07:30', endsAt: '16:00' },
    ]);

    const body = input();
    const first = await record(sam, body);
    expect(first.status).toBe(201);
    const stop = await json<Stop>(first);
    expect(stop).toMatchObject({
      weather: 'rain',
      stoppedAt: STOPPED,
      resumedAt: null,
      keptAvailable: false,
      withdrawn: false,
      version: 1,
      recordedByName: 'Sam Supervisor (demo)',
      workers: [
        {
          workerId: WORKER.robin,
          planned: [{ startsAt: '07:30', endsAt: '16:00' }],
          recorded: [{ startedAt: `${DAY}T06:30:00.000Z`, endedAt: STOPPED, here: true }],
        },
      ],
    });
    // The plan changes later: the stop keeps the times it was recorded with.
    await env.DB.prepare("UPDATE schedule_revisions SET shifts = '[]'").run();
    const again = await record(sam, body);
    expect(again.status).toBe(200);
    expect((await json<Stop>(again)).workers[0]?.planned).toHaveLength(1);
    expect((await record(sam, { ...body, weather: 'wind' })).status).toBe(409);
    expect((await json<Day>(await read(sam))).stops).toHaveLength(1);

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'weather-stop'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual(['weather-stop.record']);
    expect(JSON.parse(audit.results[0]?.metadata ?? '')).toEqual({ version: 1, workers: 1 });
  });

  it('takes the plan and the recorded time as the crew when the phone names nobody', async () => {
    expect((await record(admin, input({ workerIds: undefined }), SITE.yard)).status).toBe(422);
    await event(WORKER.kim, 'start', `${DAY}T06:30:00.000Z`, SITE.harbour);
    const stop = await json<Stop>(await record(sam, input({ workerIds: undefined })));
    expect(stop.workers.map((worker) => worker.workerId).sort()).toEqual(
      [WORKER.robin, WORKER.kim].sort(),
    );
  });

  it('is for administrators and the supervisor of the site on that day', async () => {
    expect((await record(robin, input())).status).toBe(403);
    expect((await call(`/api/v1/worksites/${SITE.harbour}/weather-stops`, {})).status).toBe(401);
    expect((await record(sam, input(), SITE.yard)).status).toBe(404);
    expect((await read(sam, DAY, SITE.yard)).status).toBe(404);
    expect((await read(robin)).status).toBe(403);
    expect((await record(admin, input())).status).toBe(201);
  });

  it('refuses a crew member who was not at the site, a future time and an old day', async () => {
    expect((await record(sam, input({ workerIds: [crypto.randomUUID()] }))).status).toBe(422);
    const future = new Date(Date.now() + 3_600_000).toISOString();
    expect((await record(sam, input({ date: localDay(), stoppedAt: future }))).status).toBe(422);
    const old = localDay(-8);
    expect(
      (await record(sam, input({ date: old, stoppedAt: `${old}T09:00:00.000Z` }))).status,
    ).toBe(422);
  });
});

describe('changing a weather stop', () => {
  it('resumes, records who stayed available and withdraws, one version at a time', async () => {
    const stop = await json<Stop>(await record(sam, input()));
    const resumedAt = `${DAY}T10:00:00.000Z`;
    const mutationId = crypto.randomUUID();
    const resume = { mutationId, version: 1, action: 'resume', resumedAt };
    const resumed = await json<Stop>(await act(sam, stop.id, resume));
    expect(resumed).toMatchObject({ resumedAt, version: 2 });
    expect((await json<Stop>(await act(sam, stop.id, resume))).version).toBe(2);
    expect(
      (await act(sam, stop.id, { version: 1, action: 'keep-available', keptAvailable: true }))
        .status,
    ).toBe(409);
    expect(
      await json<Stop>(
        await act(admin, stop.id, { version: 2, action: 'keep-available', keptAvailable: true }),
      ),
    ).toMatchObject({ keptAvailable: true, version: 3 });
    expect((await act(robin, stop.id, { version: 3, action: 'withdraw' })).status).toBe(403);
    expect((await act(sam, stop.id, { version: 3, action: 'withdraw' })).status).toBe(200);
    expect((await act(sam, stop.id, { version: 4, action: 'withdraw' })).status).toBe(409);

    const list = await call(`/api/v1/weather-stops?from=${DAY}&to=${DAY}`, { cookie: admin });
    expect(await json<{ stops: Stop[] }>(list)).toEqual({ stops: [] });
  });
});

describe('what the office reads', () => {
  it('lists a month, with time at another site unnamed for the office only', async () => {
    await record(sam, input());
    await event(WORKER.robin, 'start', `${DAY}T10:00:00.000Z`, SITE.yard);
    await event(WORKER.robin, 'stop', `${DAY}T11:00:00.000Z`, null);
    const path = `/api/v1/weather-stops?from=${DAY}&to=${DAY}`;
    expect((await call(path, { cookie: robin })).status).toBe(403);
    const { stops } = await json<{ stops: Stop[] }>(await call(path, { cookie: admin }));
    expect(stops[0]?.workers[0]?.recorded).toEqual([
      { startedAt: `${DAY}T10:00:00.000Z`, endedAt: `${DAY}T11:00:00.000Z`, here: false },
    ]);
    // A supervisor gets the sites they supervise, with the time there only.
    expect((await record(admin, input(), SITE.yard)).status).toBe(201);
    const own = await json<{ stops: Stop[] }>(await call(path, { cookie: sam }));
    expect(own.stops.map((stop) => [stop.worksiteId, stop.workers[0]?.recorded])).toEqual([
      [SITE.harbour, []],
    ]);
    // The supervisor sees time at this site only, as in the diary.
    expect((await json<Day>(await read(sam))).stops[0]?.workers[0]?.recorded).toEqual([]);
    expect(
      (await call('/api/v1/weather-stops?from=2026-01-01&to=2026-03-01', { cookie: admin })).status,
    ).toBe(422);
  });

  it('is part of the payroll week with the answer about the 1981 list', async () => {
    await record(sam, input());
    const monday = new Date(`${DAY}T00:00:00Z`);
    monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
    const week = await json<{ weatherStops: Stop[]; weatherListActivity: string | null }>(
      await call(`/api/v1/payroll/week?week=${monday.toISOString().slice(0, 10)}`, {
        cookie: admin,
      }),
    );
    expect(week.weatherStops.map((stop) => stop.date)).toEqual([DAY]);
    expect(week.weatherListActivity).toBeNull();
  });
});

describe('a whole day not worked, as the company chooses (ADR 0091 amendment)', () => {
  const month = `/api/v1/weather-stops?from=${DAY}&to=${DAY}`;
  let version = 0;
  beforeEach(() => {
    version = 0;
  });
  const choose = async (weatherAbsences: boolean): Promise<void> => {
    const response = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: {
        subcontractorCounting: 'every-level',
        agencyAttendance: 'rsz-service',
        withholdingYears: 7,
        withholdingEvidence: 'optional',
        invoiceArchive: false,
        weatherAbsences,
        version,
      },
    });
    expect(response.status).toBe(200);
    version += 1;
  };
  const absent = (kind: string): Record<string, unknown> =>
    input({ kind, stoppedAt: undefined, workerIds: undefined });

  it('is refused while the choice is off, and stores nothing', async () => {
    const response = await record(sam, absent('told-not-to-come'));
    expect(response.status).toBe(409);
    expect(await json(response)).toMatchObject({ reason: 'choice-off' });
    expect(await json<Day>(await read(sam))).toMatchObject({ absences: false, stops: [] });
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM weather_stops').first<{ n: number }>(),
    ).toEqual({ n: 0 });
  });

  it('keeps who was planned with the planned times, once for a resend, and only withdraws', async () => {
    await choose(true);
    // Someone with time at the site did start, so they are not taken along.
    await event(WORKER.kim, 'start', `${DAY}T06:30:00.000Z`, SITE.harbour);
    const body = absent('could-not-start');
    const first = await record(sam, body);
    expect(first.status).toBe(201);
    const stop = await json<Stop>(first);
    expect(stop).toMatchObject({
      kind: 'could-not-start',
      resumedAt: null,
      keptAvailable: false,
      workers: [{ workerId: WORKER.robin, planned: [{ startsAt: '07:30', endsAt: '16:00' }] }],
    });
    expect(stop.workers).toHaveLength(1);
    expect(localDayOf(stop.stoppedAt)).toBe(DAY);
    expect((await record(sam, body)).status).toBe(200);
    expect((await record(sam, { ...body, kind: 'told-not-to-come' })).status).toBe(409);
    expect((await record(robin, absent('told-not-to-come'))).status).toBe(403);
    expect((await record(sam, absent('told-not-to-come'), SITE.yard)).status).toBe(404);

    for (const change of [
      { action: 'resume', resumedAt: `${DAY}T10:00:00.000Z` },
      { action: 'keep-available', keptAvailable: true },
    ])
      expect((await act(sam, stop.id, { version: 1, ...change })).status).toBe(409);
    expect((await act(sam, stop.id, { version: 1, action: 'withdraw' })).status).toBe(200);
  });

  it('is listed for the office, never in the payroll week, and hidden once switched off', async () => {
    await choose(true);
    const stop = await json<Stop>(await record(sam, absent('told-not-to-come')));
    await record(sam, input());
    const kinds = async (): Promise<string[]> =>
      (await json<{ stops: Stop[] }>(await call(month, { cookie: admin }))).stops.map(
        ({ kind }) => kind,
      );
    expect(await kinds()).toEqual(['told-not-to-come', 'stopped']);
    const payroll = await json<{ weatherStops: Stop[] }>(
      await call(`/api/v1/payroll/week?week=${mondayOf(DAY)}`, { cookie: admin }),
    );
    expect(payroll.weatherStops.map(({ kind }) => kind)).toEqual(['stopped']);

    await choose(false);
    expect(await kinds()).toEqual(['stopped']);
    expect((await json<Day>(await read(sam))).stops.map(({ kind }) => kind)).toEqual(['stopped']);
    expect((await act(sam, stop.id, { version: 1, action: 'withdraw' })).status).toBe(409);
    await choose(true);
    expect(await kinds()).toEqual(['told-not-to-come', 'stopped']);
  });
});
