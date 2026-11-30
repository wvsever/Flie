/**
 * A3 local cost workload: a synthetic crew works one week through the real
 * Worker against local D1, after a year of history has been seeded. Every
 * query is metered with the rows D1 reports, so the totals can be compared
 * with the D1 and Workers free allowances. Local D1 is SQLite in workerd:
 * rows read and written follow D1's counting, but edge CPU and latency are
 * not measured here.
 *
 * Run with: npm run workload (prints a Markdown report).
 */
import { env } from 'cloudflare:workers';
import { afterAll, describe, expect, it, vi } from 'vitest';
import worker from '../../src/worker/index';
import { call, DEMO, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';
import { meteredD1, newMeter, type Meter } from './metered-d1';

const CREW = 25;
const HISTORY_WEEKS = 52;
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const OWN_EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
/** The measured week: Monday 30 November to Friday 4 December 2026, Brussels time (UTC+1). */
const WEEK = '2026-11-30';
const WORKDAYS = ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'];
/** Far above any route today (the weekly list reads about 1,450), far below a scan of the seeded history. */
const MAX_ROWS_READ_PER_REQUEST = 5_000;
const FREE = { requestsPerDay: 100_000, rowsReadPerDay: 5_000_000, rowsWrittenPerDay: 100_000 };

interface CrewMember {
  readonly userId: string;
  readonly workerId: string;
  cookie: string;
  orderId: string;
}

interface Tally {
  requests: number;
  rowsRead: number;
  rowsWritten: number;
  maxRead: number;
  maxWritten: number;
  queries: number;
}

const byRoute = new Map<string, Tally>();
const byDay = new Map<string, Tally>();
let lastSize: number | null = null;

function add(map: Map<string, Tally>, key: string, meter: Meter): void {
  const tally = map.get(key) ?? {
    requests: 0,
    rowsRead: 0,
    rowsWritten: 0,
    maxRead: 0,
    maxWritten: 0,
    queries: 0,
  };
  tally.requests += 1;
  tally.queries += meter.queries;
  tally.rowsRead += meter.rowsRead;
  tally.rowsWritten += meter.rowsWritten;
  tally.maxRead = Math.max(tally.maxRead, meter.rowsRead);
  tally.maxWritten = Math.max(tally.maxWritten, meter.rowsWritten);
  map.set(key, tally);
}

/** Calls the Worker with a metered database and books the cost to the route and the day. */
async function metered(
  day: string,
  route: string,
  path: string,
  options: { method?: string; body?: unknown; cookie: string; allowStatus?: number },
): Promise<Response> {
  const meter = newMeter();
  const response = await call(path, { ...options, env: { DB: meteredD1(env.DB, meter) } });
  if (response.status >= 400 && response.status !== options.allowStatus) {
    throw new Error(`${route} answered ${String(response.status)}: ${await response.text()}`);
  }
  add(byRoute, route, meter);
  add(byDay, day, meter);
  if (meter.sizeAfter !== null) lastSize = meter.sizeAfter;
  return response;
}

/** R2 writes and bytes stored by photo uploads (Class A operations in R2 terms). */
const r2 = { puts: 0, bytes: 0 };
const countingFiles = {
  ...env.FILES,
  put: (key: string, value: ArrayBuffer | Uint8Array, options?: R2PutOptions) => {
    r2.puts += 1;
    r2.bytes += value.byteLength;
    return env.FILES.put(key, value, options);
  },
  head: (key: string) => env.FILES.head(key),
  get: (key: string) => env.FILES.get(key),
  delete: (keys: string | string[]) => env.FILES.delete(keys),
};

/** A 150 KB photo as the device would send it after resizing (JPEG signature, filler bytes). */
const PHOTO = new Uint8Array(150 * 1024);
PHOTO.set([0xff, 0xd8, 0xff, 0xe0]);

async function uploadPhoto(day: string, cookie: string, orderId: string): Promise<void> {
  const meter = newMeter();
  const request = new Request(
    `${ORIGIN}/api/v1/work-orders/${orderId}/photos/${crypto.randomUUID()}`,
    {
      method: 'PUT',
      headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
      body: PHOTO,
    },
  );
  const response = await worker.fetch(
    request as Request<unknown, IncomingRequestCfProperties>,
    workerEnv({ DB: meteredD1(env.DB, meter), FILES: countingFiles }),
  );
  if (response.status !== 201) throw new Error(`photo upload answered ${String(response.status)}`);
  add(byRoute, 'PUT /work-orders/:id/photos/:photoId', meter);
  add(byDay, day, meter);
}

function at(day: string, time: string): string {
  // Brussels is UTC+1 in winter; the measured week has no daylight-saving change.
  return new Date(`${day}T${time}+01:00`).toISOString();
}

function setClock(iso: string): void {
  vi.setSystemTime(new Date(iso));
}

async function seedCrew(): Promise<CrewMember[]> {
  const crew: CrewMember[] = [];
  const statements: D1PreparedStatement[] = [];
  const created = '2025-11-01T08:00:00Z';
  for (let index = 0; index < CREW; index++) {
    const userId = crypto.randomUUID();
    const workerId = crypto.randomUUID();
    const name = `Crew member ${String(index + 1)} (synthetic)`;
    crew.push({ userId, workerId, cookie: '', orderId: '' });
    statements.push(
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, 'employee', 'active', ?, ?)",
      ).bind(userId, name, created, created),
      env.DB.prepare(
        'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      ).bind(workerId, name, userId, created, created),
      env.DB.prepare(
        'INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, NULL, ?, ?)',
      ).bind(crypto.randomUUID(), workerId, OWN_EMPLOYER, '2025-11-01', created, created),
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', ?, NULL, ?, ?)",
      ).bind(crypto.randomUUID(), workerId, SITE, '2025-11-01', created, created),
    );
  }
  await env.DB.batch(statements);
  return crew;
}

/** A year of finished shifts before the measured week, inserted directly (not metered). */
async function seedHistory(crew: readonly CrewMember[]): Promise<number> {
  const firstMonday = Date.parse(`${WEEK}T00:00:00Z`) - HISTORY_WEEKS * 7 * 86_400_000;
  let rows = 0;
  for (const member of crew) {
    const statements: D1PreparedStatement[] = [];
    let sequence = 0;
    for (let week = 0; week < HISTORY_WEEKS; week++) {
      for (let weekday = 0; weekday < 5; weekday++) {
        const day = new Date(firstMonday + (week * 7 + weekday) * 86_400_000)
          .toISOString()
          .slice(0, 10);
        for (const [type, time] of [
          ['start', '06:00'],
          ['break', '10:00'],
          ['resume', '10:30'],
          ['stop', '14:30'],
        ] as const) {
          sequence += 1;
          const instant = `${day}T${time}:00.000Z`;
          statements.push(
            env.DB.prepare(
              'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            ).bind(
              crypto.randomUUID(),
              member.workerId,
              sequence,
              type,
              instant,
              instant,
              type === 'start' ? SITE : null,
              member.userId,
            ),
          );
        }
      }
    }
    for (let offset = 0; offset < statements.length; offset += 500) {
      await env.DB.batch(statements.slice(offset, offset + 500));
    }
    rows += statements.length;
  }
  return rows;
}

async function databaseSize(): Promise<number | null> {
  const result = await env.DB.prepare('SELECT 1').run();
  return typeof result.meta.size_after === 'number' ? result.meta.size_after : null;
}

/** What the Today screen loads each time the worker opens the app. */
async function openToday(day: string, cookie: string): Promise<void> {
  await metered(day, 'GET /session', '/api/v1/session', { cookie });
  await metered(day, 'GET /company', '/api/v1/company', { cookie });
  await metered(day, 'GET /me/day', '/api/v1/me/day', { cookie });
  // A member without a worker record (the administrator here) is told so with 409 no-worker.
  await metered(day, 'GET /me/time', '/api/v1/me/time', { cookie, allowStatus: 409 });
}

const report: string[] = [];

describe('A3 crew week', () => {
  afterAll(() => {
    vi.useRealTimers();
  });

  it('runs a week for the crew and stays within the free daily allowances', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    setClock('2026-11-29T12:00:00Z');
    await resetDatabase();
    const emptySize = await databaseSize();
    const crew = await seedCrew();
    const seeded = await seedHistory(crew);
    const historySize = await databaseSize();

    const supervisor = await signIn(DEMO.supervisor);
    const admin = await signIn(DEMO.admin);

    for (const [dayIndex, day] of WORKDAYS.entries()) {
      // Sessions last 14 days, so each phone signs in once, on Monday.
      if (dayIndex === 0) {
        setClock(at(day, '06:30:00'));
        for (const member of crew) {
          const meter = newMeter();
          const response = await call('/api/v1/dev/sign-in', {
            method: 'POST',
            body: { userId: member.userId },
            env: { DB: meteredD1(env.DB, meter) },
          });
          expect(response.status).toBe(204);
          add(byRoute, 'POST sign-in (dev; OIDC callback in production)', meter);
          add(byDay, day, meter);
          member.cookie = (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
        }
        // One work order per worker for the week, which they start and add photos to.
        for (const member of crew) {
          const created = await (
            await metered(
              day,
              'POST /worksites/:id/work-orders',
              `/api/v1/worksites/${SITE}/work-orders`,
              {
                method: 'POST',
                cookie: admin,
                body: { id: crypto.randomUUID(), title: 'Weekly task (synthetic)', plannedOn: day },
              },
            )
          ).json<{ workOrder: { id: string; version: number } }>();
          const assigned = await (
            await metered(
              day,
              'POST /work-orders/:id/actions',
              `/api/v1/work-orders/${created.workOrder.id}/actions`,
              {
                method: 'POST',
                cookie: admin,
                body: {
                  mutationId: crypto.randomUUID(),
                  action: 'assign',
                  version: 1,
                  workerId: member.workerId,
                },
              },
            )
          ).json<{ workOrder: { id: string; version: number } }>();
          await metered(
            day,
            'POST /work-orders/:id/actions',
            `/api/v1/work-orders/${assigned.workOrder.id}/actions`,
            {
              method: 'POST',
              cookie: member.cookie,
              body: {
                mutationId: crypto.randomUUID(),
                action: 'start',
                version: assigned.workOrder.version,
              },
            },
          );
          member.orderId = assigned.workOrder.id;
        }
      }
      for (const [type, time] of [
        ['start', '07:00:00'],
        ['break', '11:00:00'],
        ['resume', '11:30:00'],
        ['stop', '15:30:00'],
      ] as const) {
        setClock(at(day, time));
        for (const member of crew) {
          await openToday(day, member.cookie);
          if (type === 'start') {
            await metered(day, 'GET /site-labels', '/api/v1/site-labels', {
              cookie: member.cookie,
            });
          }
          await metered(day, 'POST /me/time-events', '/api/v1/me/time-events', {
            method: 'POST',
            cookie: member.cookie,
            body: {
              id: crypto.randomUUID(),
              type,
              occurredAt: at(day, time),
              worksiteId: type === 'start' ? SITE : null,
            },
          });
          await metered(day, 'GET /me/time', '/api/v1/me/time', { cookie: member.cookie });
        }
      }
      // Two photos per worker per day on their work order.
      setClock(at(day, '14:00:00'));
      for (const member of crew) {
        for (let photo = 0; photo < 2; photo += 1)
          await uploadPhoto(day, member.cookie, member.orderId);
      }
      // Monday: every worker asks for a week of holiday after New Year (E2), and the administrator
      // answers each one from the list on the plan page, which reloads after every answer.
      if (dayIndex === 0) {
        setClock(at(day, '12:30:00'));
        for (const member of crew) {
          await metered(day, 'POST /me/absence-requests', '/api/v1/me/absence-requests', {
            method: 'POST',
            cookie: member.cookie,
            body: {
              id: crypto.randomUUID(),
              category: 'holiday',
              days: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08'].map(
                (date) => ({ date }),
              ),
            },
          });
          await metered(day, 'GET /me/absence-requests', '/api/v1/me/absence-requests', {
            cookie: member.cookie,
          });
        }
        for (let answered = 0; answered < crew.length; answered += 1) {
          const list = await (
            await metered(day, 'GET /absence-requests', '/api/v1/absence-requests', {
              cookie: admin,
            })
          ).json<{ requests: { id: string; version: number; state: string }[] }>();
          const next = list.requests.find((request) => request.state === 'pending');
          expect(next).toBeDefined();
          await metered(
            day,
            'POST /absence-requests/:id/actions',
            `/api/v1/absence-requests/${next?.id ?? ''}/actions`,
            {
              method: 'POST',
              cookie: admin,
              body: { action: 'approve', mutationId: crypto.randomUUID(), version: next?.version },
            },
          );
        }
      }
      // The supervisor checks the crew's week once a day and looks at two workers' entries.
      setClock(at(day, '16:00:00'));
      await openToday(day, supervisor);
      await metered(day, 'GET /dashboard', '/api/v1/dashboard', { cookie: supervisor });
      await metered(day, 'GET /timesheets', `/api/v1/timesheets?week=${WEEK}`, {
        cookie: supervisor,
      });
      for (const member of crew.slice(0, 2)) {
        await metered(
          day,
          'GET /timesheets/entries',
          `/api/v1/timesheets/entries?workerId=${member.workerId}&week=${WEEK}`,
          { cookie: supervisor },
        );
      }
      if (dayIndex === WORKDAYS.length - 1) {
        setClock(at(day, '16:30:00'));
        for (const member of crew) {
          await metered(day, 'POST /me/timesheets/submit', '/api/v1/me/timesheets/submit', {
            method: 'POST',
            cookie: member.cookie,
            body: { week: WEEK },
          });
        }
      }
    }

    // Monday after: the administrator approves every week, reloading the list each time, and exports once.
    const approvalDay = '2026-12-07';
    setClock(at(approvalDay, '09:00:00'));
    await openToday(approvalDay, admin);
    await metered(approvalDay, 'GET /dashboard', '/api/v1/dashboard', { cookie: admin });
    for (const member of crew) {
      const response = await metered(
        approvalDay,
        'GET /timesheets',
        `/api/v1/timesheets?week=${WEEK}`,
        {
          cookie: admin,
        },
      );
      const list = await response.json<{ timesheets: { workerId: string; revision: string }[] }>();
      const row = list.timesheets.find((candidate) => candidate.workerId === member.workerId);
      expect(row).toBeDefined();
      await metered(approvalDay, 'POST /timesheets/approve', '/api/v1/timesheets/approve', {
        method: 'POST',
        cookie: admin,
        body: { workerId: member.workerId, week: WEEK, revision: row?.revision },
      });
    }
    const csv = await (
      await metered(
        approvalDay,
        'GET /timesheets/export',
        `/api/v1/timesheets/export?week=${WEEK}`,
        {
          cookie: admin,
        },
      )
    ).text();
    expect(csv.split('\n').filter((line) => line.includes('(synthetic)'))).toHaveLength(CREW);
    // The payroll export (E2, ADR 0021): one mapping version, then the week the browser builds the file from.
    await metered(approvalDay, 'POST /payroll/mappings', '/api/v1/payroll/mappings', {
      method: 'POST',
      cookie: admin,
      body: {
        mutationId: crypto.randomUUID(),
        basedOnVersion: 0,
        effectiveFrom: WEEK,
        formatName: 'Example payroll CSV',
        codes: { worked: 'EX-100', holiday: 'EX-200' },
      },
    });
    const payroll = await (
      await metered(approvalDay, 'GET /payroll/week', `/api/v1/payroll/week?week=${WEEK}`, {
        cookie: admin,
      })
    ).json<{ mapping: { version: number } | null; workers: { timesheet: string }[] }>();
    expect(payroll.mapping?.version).toBe(1);
    expect(payroll.workers.filter((w) => w.timesheet === 'approved').length).toBeGreaterThanOrEqual(
      CREW,
    );
    // The nightly maintenance run (photos, sessions, invitations; time retention unset), measured like a request.
    {
      const meter = newMeter();
      const controller: ScheduledController = {
        cron: '17 3 * * *',
        scheduledTime: Date.now(),
        noRetry: () => undefined,
      };
      await worker.scheduled(
        controller,
        workerEnv({ DB: meteredD1(env.DB, meter), FILES: countingFiles }),
      );
      add(byRoute, 'scheduled maintenance (photos; retention unset)', meter);
      add(byDay, approvalDay, meter);
    }
    const weekSize = await databaseSize();

    const fmt = (value: number): string => value.toLocaleString('en');
    const pct = (value: number, limit: number): string => `${((value / limit) * 100).toFixed(2)} %`;
    report.push(
      `## A3 local workload: ${String(CREW)} workers, ${String(HISTORY_WEEKS)} weeks of history`,
      '',
      `Photos: ${fmt(r2.puts)} R2 writes (Class A) and ${fmt(r2.bytes)} bytes stored in the week; at this rate about ${fmt(Math.round((r2.bytes * 44) / 1e6))} MB a year (44 working weeks), before backups.`,
      '',
      `Seeded history: ${fmt(seeded)} time events. Database size: ${fmt(emptySize ?? 0)} bytes empty with the demo seed, ${fmt(historySize ?? 0)} bytes after the history, ${fmt(weekSize ?? lastSize ?? 0)} bytes after the measured week.`,
      '',
      '| Day | Worker requests | D1 queries | Rows read | Rows written | Share of free requests / reads / writes |',
      '|---|---:|---:|---:|---:|---|',
      ...[...byDay.entries()].map(
        ([day, t]) =>
          `| ${day} | ${fmt(t.requests)} | ${fmt(t.queries)} | ${fmt(t.rowsRead)} | ${fmt(t.rowsWritten)} | ${pct(t.requests, FREE.requestsPerDay)} / ${pct(t.rowsRead, FREE.rowsReadPerDay)} / ${pct(t.rowsWritten, FREE.rowsWrittenPerDay)} |`,
      ),
      '',
      '| Route | Requests | Rows read per request (mean / max) | Rows written per request (mean / max) |',
      '|---|---:|---:|---:|',
      ...[...byRoute.entries()]
        .sort((a, b) => b[1].rowsRead - a[1].rowsRead)
        .map(
          ([route, t]) =>
            `| ${route} | ${fmt(t.requests)} | ${fmt(Math.round(t.rowsRead / t.requests))} / ${fmt(t.maxRead)} | ${fmt(Math.round(t.rowsWritten / t.requests))} / ${fmt(t.maxWritten)} |`,
        ),
    );

    console.log(`\n${report.join('\n')}\n`);
    // A request that scans a whole table of a year's events would read tens of thousands of rows.
    for (const [route, tally] of byRoute) {
      expect(tally.maxRead, route).toBeLessThan(MAX_ROWS_READ_PER_REQUEST);
    }
    for (const tally of byDay.values()) {
      expect(tally.requests).toBeLessThan(FREE.requestsPerDay);
      expect(tally.rowsRead).toBeLessThan(FREE.rowsReadPerDay);
      expect(tally.rowsWritten).toBeLessThan(FREE.rowsWrittenPerDay);
    }
  }, 600_000);
});
