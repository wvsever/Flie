/**
 * REL1 capacity gate, local: a 100-worker crew with 13 weeks of history.
 * Measures a shift-start burst, an outage backlog with replays, the
 * dashboard and weekly review for the whole crew, and a year of weekly
 * exports, against the 5,000-row guard and the free daily allowances.
 * Edge CPU and latency are not measured here.
 */
import { env } from 'cloudflare:workers';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, resetDatabase, signIn } from '../support/api';
import { meteredD1, newMeter, type Meter } from './metered-d1';

const CREW = 100;
const HISTORY_WEEKS = 13;
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const MONDAY = '2026-11-30';
const MAX_ROWS_READ_PER_REQUEST = 5_000;
/**
 * D1 calls one request may make. Cloudflare limits the D1 queries of one Worker invocation, with
 * a much lower limit on the free plan; check the current D1 limits page before production. Keeping
 * every request far below 50 means the number of calls cannot grow with the crew.
 */
const MAX_D1_CALLS_PER_REQUEST = 50;
/** Free daily allowances, as in the cost acceptance model. */
const FREE = { requestsPerDay: 100_000, rowsReadPerDay: 5_000_000, rowsWrittenPerDay: 100_000 };

interface Tally {
  requests: number;
  rowsRead: number;
  rowsWritten: number;
  maxRead: number;
  maxCalls: number;
  refused: number;
}
const scenarios = new Map<string, Tally>();

async function metered(
  scenario: string,
  path: string,
  options: { method?: string; body?: unknown; cookie: string },
): Promise<Response> {
  const meter: Meter = newMeter();
  const response = await call(path, { ...options, env: { DB: meteredD1(env.DB, meter) } });
  const tally = scenarios.get(scenario) ?? {
    requests: 0,
    rowsRead: 0,
    rowsWritten: 0,
    maxRead: 0,
    maxCalls: 0,
    refused: 0,
  };
  tally.requests += 1;
  tally.rowsRead += meter.rowsRead;
  tally.rowsWritten += meter.rowsWritten;
  tally.maxRead = Math.max(tally.maxRead, meter.rowsRead);
  tally.maxCalls = Math.max(tally.maxCalls, meter.calls);
  if (response.status >= 400) tally.refused += 1;
  scenarios.set(scenario, tally);
  return response;
}

const brussels = (day: string, time: string): string =>
  new Date(`${day}T${time}+01:00`).toISOString();

async function seed(): Promise<{ userId: string; workerId: string; cookie: string }[]> {
  const crew = Array.from({ length: CREW }, () => ({
    userId: crypto.randomUUID(),
    workerId: crypto.randomUUID(),
    cookie: '',
  }));
  const at = '2026-01-05T08:00:00Z';
  const people: D1PreparedStatement[] = [];
  crew.forEach((member, index) => {
    const name = `Capacity worker ${String(index + 1)} (synthetic)`;
    people.push(
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, 'employee', 'active', ?, ?)",
      ).bind(member.userId, name, at, at),
      env.DB.prepare(
        'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      ).bind(member.workerId, name, member.userId, at, at),
      env.DB.prepare(
        "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
      ).bind(crypto.randomUUID(), member.workerId, EMPLOYER, at, at),
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?)",
      ).bind(crypto.randomUUID(), member.workerId, SITE, at, at),
    );
  });
  await env.DB.batch(people);

  // History: finished shifts, and every past week approved, so the year of exports has content.
  for (const member of crew) {
    const rows: D1PreparedStatement[] = [];
    let sequence = 0;
    for (let week = HISTORY_WEEKS; week >= 1; week -= 1) {
      const monday = addDays(MONDAY, -7 * week);
      for (let weekday = 0; weekday < 5; weekday += 1) {
        const day = addDays(monday, weekday);
        for (const [type, time] of [
          ['start', '07:00'],
          ['stop', '15:30'],
        ] as const) {
          sequence += 1;
          const instant = brussels(day, `${time}:00`);
          rows.push(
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
    for (let week = 52; week >= 1; week -= 1) {
      rows.push(
        env.DB.prepare(
          "INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at) VALUES (?, ?, 'approved', '1.0.0', ?, ?, ?, 1, ?)",
        ).bind(
          member.workerId,
          addDays(MONDAY, -7 * week),
          DEMO.admin,
          '2026-11-01T08:00:00Z',
          JSON.stringify({
            dailyMs: [30_600_000, 30_600_000, 30_600_000, 30_600_000, 30_600_000, 0, 0],
            totalMs: 153_000_000,
            workerName: 'Capacity worker (synthetic)',
          }),
          '2026-11-01T08:00:00Z',
        ),
      );
    }
    for (let offset = 0; offset < rows.length; offset += 400)
      await env.DB.batch(rows.slice(offset, offset + 400));
  }
  return crew;
}

const report: string[] = [];

describe('REL1 capacity', () => {
  afterAll(() => {
    vi.useRealTimers();
  });

  it('handles a shift-start burst, an outage backlog, the crew dashboard and a year of exports', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(brussels(MONDAY, '06:30:00')));
    await resetDatabase();
    const crew = await seed();
    for (const member of crew) member.cookie = await signIn(member.userId);
    const admin = await signIn(DEMO.admin);
    const supervisor = await signIn(DEMO.supervisor);

    // 1. Shift-start burst: everyone opens Today and starts within the same minute.
    vi.setSystemTime(new Date(brussels(MONDAY, '07:00:30')));
    for (const [index, member] of crew.entries()) {
      await metered('burst: open Today', '/api/v1/me/time', { cookie: member.cookie });
      await metered('burst: start', '/api/v1/me/time-events', {
        method: 'POST',
        cookie: member.cookie,
        body: {
          id: crypto.randomUUID(),
          type: 'start',
          occurredAt: brussels(MONDAY, `07:00:${String(index % 60).padStart(2, '0')}`),
          worksiteId: SITE,
        },
      });
    }

    // 2. Outage backlog on Tuesday: each phone sends break, resume and stop from Monday, then a
    // start; half the phones repeat their first two because the answers were lost.
    vi.setSystemTime(new Date(brussels(addDays(MONDAY, 1), '07:30:00')));
    for (const [index, member] of crew.entries()) {
      const actions = [
        {
          id: crypto.randomUUID(),
          type: 'break',
          occurredAt: brussels(MONDAY, '11:00:00'),
          worksiteId: null,
        },
        {
          id: crypto.randomUUID(),
          type: 'resume',
          occurredAt: brussels(MONDAY, '11:30:00'),
          worksiteId: null,
        },
        {
          id: crypto.randomUUID(),
          type: 'stop',
          occurredAt: brussels(MONDAY, '15:30:00'),
          worksiteId: null,
        },
        {
          id: crypto.randomUUID(),
          type: 'start',
          occurredAt: brussels(addDays(MONDAY, 1), '07:00:00'),
          worksiteId: SITE,
        },
      ];
      const sends = index % 2 === 0 ? [actions[0], actions[1], ...actions] : actions;
      for (const body of sends) {
        const response = await metered('backlog: send', '/api/v1/me/time-events', {
          method: 'POST',
          cookie: member.cookie,
          body,
        });
        expect([200, 201]).toContain(response.status);
      }
    }

    // 3. The crew's supervisor and the administrator look at the dashboard and the week.
    for (const cookie of [supervisor, admin]) {
      await metered('dashboard (100 workers)', '/api/v1/dashboard', { cookie });
      await metered('weekly review (100 workers)', `/api/v1/timesheets?week=${MONDAY}`, { cookie });
    }

    // 4. A year of exports: every approved week of the last 52.
    for (let week = 52; week >= 1; week -= 1) {
      const response = await metered(
        'export: one week',
        `/api/v1/timesheets/export?week=${addDays(MONDAY, -7 * week)}`,
        {
          cookie: admin,
        },
      );
      expect(response.status).toBe(200);
    }

    const fmt = (value: number): string => value.toLocaleString('en');
    report.push(
      `## REL1 capacity: ${String(CREW)} workers, ${String(HISTORY_WEEKS)} weeks of history`,
      '',
      '| Scenario | Requests | Refused | Rows read (total / max per request) | Rows written | D1 calls (max per request) |',
      '|---|---:|---:|---:|---:|---:|',
      ...[...scenarios.entries()].map(
        ([name, t]) =>
          `| ${name} | ${fmt(t.requests)} | ${fmt(t.refused)} | ${fmt(t.rowsRead)} / ${fmt(t.maxRead)} | ${fmt(t.rowsWritten)} | ${fmt(t.maxCalls)} |`,
      ),
    );
    const total = [...scenarios.values()].reduce(
      (sum, t) => ({
        requests: sum.requests + t.requests,
        rowsRead: sum.rowsRead + t.rowsRead,
        rowsWritten: sum.rowsWritten + t.rowsWritten,
      }),
      { requests: 0, rowsRead: 0, rowsWritten: 0 },
    );
    const pct = (part: number, whole: number): string => `${((100 * part) / whole).toFixed(2)} %`;
    report.push(
      '',
      `All scenarios together, as if on one day: ${fmt(total.requests)} requests (${pct(total.requests, FREE.requestsPerDay)} of the free daily requests), ` +
        `${fmt(total.rowsRead)} rows read (${pct(total.rowsRead, FREE.rowsReadPerDay)}), ${fmt(total.rowsWritten)} rows written (${pct(total.rowsWritten, FREE.rowsWrittenPerDay)}).`,
    );
    console.log(`\n${report.join('\n')}\n`);

    for (const [name, tally] of scenarios) {
      expect(tally.maxRead, name).toBeLessThan(MAX_ROWS_READ_PER_REQUEST);
      expect(tally.maxCalls, name).toBeLessThan(MAX_D1_CALLS_PER_REQUEST);
      expect(tally.refused, name).toBe(0);
    }
  }, 900_000);
});
