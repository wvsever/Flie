/**
 * REL1 capacity gate, local: a 100-worker crew with 13 weeks of history.
 * Measures a shift-start burst, an outage backlog with replays, the
 * dashboard and weekly review for the whole crew, and a year of weekly
 * exports, and the nightly retention sweeps with every period set to one year
 * (time records, plans, accepted work orders and audit events), against the
 * 5,000-row guard and the free daily allowances.
 * Edge CPU and latency are not measured here.
 */
import { MATERIAL_ROWS_PER_ORDER } from '../../src/domain/materials';
import { env } from 'cloudflare:workers';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { startOfLocalDay } from '../../src/domain/dates';
import { firstKeptWeek } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, resetDatabase, signIn, workerEnv } from '../support/api';
import { MemoryRateLimiter, type LimitKind } from '../../src/worker/rate-limit';
import { meteredD1, newMeter, type Meter } from './metered-d1';

/**
 * The production limits, counted as one Worker instance would, all requests falling in the same
 * few minutes: the burst and the backlog must pass them with no refusal.
 */
const limiter = new MemoryRateLimiter();
const binding = (kind: LimitKind): RateLimit => ({
  limit: async ({ key }) => ({ success: await limiter.allow(kind, key) }),
});
const LIMITED = { AUTH_RATE_LIMIT: binding('auth'), MUTATION_RATE_LIMIT: binding('mutation') };

const CREW = 100;
const HISTORY_WEEKS = 13;
/** Five older approved weeks, more than a year back, for the retention sweep to delete. */
const EXPIRED_WEEKS = [60, 59, 58, 57, 56];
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
  const response = await call(path, {
    ...options,
    env: { DB: meteredD1(env.DB, meter), ...LIMITED },
  });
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

/** Former workers without a login, ended two years ago, at closed sites of closed projects. */
const ENDED_WORKERS = 60;
const CLOSED_SITES = 20;
const CLOSED_PROJECTS = 5;

async function seedEndedRecords(): Promise<void> {
  const at = '2024-10-31T12:00:00.000Z';
  const projects = Array.from({ length: CLOSED_PROJECTS }, () => crypto.randomUUID());
  const sites = Array.from({ length: CLOSED_SITES }, () => crypto.randomUUID());
  const statements: D1PreparedStatement[] = [];
  for (const id of projects)
    statements.push(
      env.DB.prepare(
        "INSERT INTO projects (id, label, state, created_at, updated_at) VALUES (?, 'Closed project (synthetic)', 'archived', ?, ?)",
      ).bind(id, at, at),
    );
  for (const [index, id] of sites.entries())
    statements.push(
      env.DB.prepare(
        "INSERT INTO worksites (id, project_id, label, timezone, state, created_at, updated_at) VALUES (?, ?, 'Closed site (synthetic)', 'Europe/Brussels', 'archived', ?, ?)",
      ).bind(id, projects[index % CLOSED_PROJECTS], at, at),
    );
  for (let index = 0; index < ENDED_WORKERS; index += 1) {
    const workerId = crypto.randomUUID();
    statements.push(
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, 'Former worker (synthetic)', NULL, 0, ?, ?)",
      ).bind(workerId, at, at),
      env.DB.prepare(
        "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2024-06-01', '2024-10-31', ?, ?)",
      ).bind(crypto.randomUUID(), workerId, EMPLOYER, at, at),
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2024-06-01', '2024-10-31', ?, ?)",
      ).bind(crypto.randomUUID(), workerId, sites[index % CLOSED_SITES], at, at),
    );
  }
  await env.DB.batch(statements);
}

/** Two years of old plans, work orders and audit events, for the other retention sweeps. */
const OLD_DAYS = 60;
const OLD_WORK_ORDERS = 300;
const OLD_SIGN_INS = 5_000;
const OLD_KEPT_EVENTS = 2_000;

/**
 * Plans, accepted work orders and audit events from about two years ago: a shift per worker on
 * each of 60 days with its audit event, 300 accepted orders (50 with a photo object), old sign-ins,
 * and old events about the crew's worker records, which are kept because the records are.
 */
async function seedOldRecords(crew: readonly { userId: string; workerId: string }[]): Promise<{
  shifts: number;
}> {
  const rows: D1PreparedStatement[] = [];
  const audit = (action: string, type: string, id: string, at: string): D1PreparedStatement =>
    env.DB.prepare(
      "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, ?, ?, ?, ?, '{}')",
    ).bind(crypto.randomUUID(), DEMO.admin, action, type, id, at);
  for (let day = 0; day < OLD_DAYS; day += 1) {
    const date = addDays(MONDAY, -730 - day);
    for (const member of crew) {
      const id = crypto.randomUUID();
      rows.push(
        env.DB.prepare(
          "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at) VALUES (?, ?, ?, ?, '07:00', '15:30', ?, ?)",
        ).bind(id, member.workerId, SITE, date, DEMO.admin, brussels(date, '06:00:00')),
        audit('shift.add', 'shift', id, brussels(date, '06:00:00')),
      );
    }
  }
  for (let index = 0; index < OLD_WORK_ORDERS; index += 1) {
    const id = crypto.randomUUID();
    const at = brussels(addDays(MONDAY, -730 - (index % OLD_DAYS)), '16:00:00');
    const member = crew[index % crew.length];
    rows.push(
      env.DB.prepare(
        "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Old order (synthetic)', ?, ?, 'accepted', ?, ?, ?)",
      ).bind(id, SITE, at.slice(0, 10), member?.workerId ?? null, DEMO.admin, at, at),
      env.DB.prepare(
        "INSERT INTO work_order_changes (id, work_order_id, action, actor_user_id, version_after, note, occurred_at) VALUES (?, ?, 'accept', ?, 5, NULL, ?)",
      ).bind(crypto.randomUUID(), id, DEMO.supervisor, at),
      audit('work-order.accept', 'work-order', id, at),
    );
    // The worst case for materials: orders holding the most rows one may, each with its audit
    // event, half of them reversals (E1, ADR 0026).
    if (index >= 50 && index < 55) {
      let booked = '';
      for (let row = 0; row < MATERIAL_ROWS_PER_ORDER; row += 1) {
        const rowId = crypto.randomUUID();
        const reversal = row % 2 === 1;
        rows.push(
          env.DB.prepare(
            "INSERT INTO work_order_materials (id, work_order_id, item, quantity_thousandths, unit, reverses_id, booked_by, booked_at) VALUES (?, ?, 'Tile adhesive (synthetic)', ?, 'bag', ?, ?, ?)",
          ).bind(rowId, id, reversal ? -2000 : 2000, reversal ? booked : null, DEMO.employee, at),
          audit('work-order.material', 'work-order-material', rowId, at),
        );
        booked = rowId;
      }
    }
    if (index < 50) {
      const key = `photos/${crypto.randomUUID()}`;
      await env.FILES.put(key, new Uint8Array([0xff, 0xd8, 0xff]));
      rows.push(
        env.DB.prepare(
          "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', 3, ?, 'stored', ?, ?)",
        ).bind(
          crypto.randomUUID(),
          id,
          member?.userId ?? DEMO.employee,
          key,
          'd'.repeat(64),
          at,
          at,
        ),
      );
    }
  }
  for (let index = 0; index < OLD_SIGN_INS + OLD_KEPT_EVENTS; index += 1) {
    const member = crew[index % crew.length];
    const at = new Date(Date.parse(brussels(addDays(MONDAY, -800), '08:00:00')) + index * 60_000);
    rows.push(
      index < OLD_SIGN_INS
        ? audit('session.created', 'user', member?.userId ?? DEMO.employee, at.toISOString())
        : audit('worker.updated', 'worker', member?.workerId ?? '', at.toISOString()),
    );
  }
  for (let start = 0; start < rows.length; start += 500)
    await env.DB.batch(rows.slice(start, start + 500));
  return { shifts: OLD_DAYS * crew.length };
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
    const weeks = [
      ...EXPIRED_WEEKS,
      ...Array.from({ length: HISTORY_WEEKS }, (_, i) => HISTORY_WEEKS - i),
    ];
    for (const week of weeks) {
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
    for (let week = 60; week >= 1; week -= 1) {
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

    // 5. The nightly run with every period set to one year, repeated until each backlog is gone.
    const old = await seedOldRecords(crew);
    await seedEndedRecords();
    await env.DB.prepare(
      'INSERT INTO retention_policy (id, time_record_years, plan_years, work_order_years, audit_years, ended_record_years, version, updated_by, updated_at) VALUES (1, 1, 1, 1, 1, 1, 1, ?, ?)',
    )
      .bind(DEMO.admin, new Date().toISOString())
      .run();
    const eventsBefore = await env.DB.prepare('SELECT count(*) AS n FROM time_events').first<{
      n: number;
    }>();
    const cutoff = startOfLocalDay(firstKeptWeek(addDays(MONDAY, 1), 1), 'Europe/Brussels');
    const expiredEvents = () =>
      env.DB.prepare('SELECT count(*) AS n FROM time_events WHERE occurred_at < ?')
        .bind(cutoff)
        .first<number>('n');
    expect(await expiredEvents()).toBe(CREW * EXPIRED_WEEKS.length * 10);
    let nights = 0;
    let timeNights = 0;
    let worstNightWritten = 0;
    let recordNights = 0;
    for (;;) {
      const meter = newMeter();
      await worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv({ DB: meteredD1(env.DB, meter) }),
      );
      const tally = scenarios.get('nightly run, all periods set') ?? {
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
      scenarios.set('nightly run, all periods set', tally);
      worstNightWritten = Math.max(worstNightWritten, meter.rowsWritten);
      nights += 1;
      const records = await env.DB.prepare(
        "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
      ).first<{ metadata: string }>();
      const swept = JSON.parse(records?.metadata ?? '{}') as {
        plans?: { shifts: number };
        workOrders?: { workOrders: number; materials?: number };
        audit?: { deleted: number; passComplete: boolean };
        ended?: Record<string, number>;
      };
      const recordsLeft =
        Object.values(swept.ended ?? {}).some((deleted) => deleted > 0) ||
        (swept.plans?.shifts ?? 0) > 0 ||
        (swept.workOrders?.workOrders ?? 0) > 0 ||
        (swept.workOrders?.materials ?? 0) > 0 ||
        (swept.audit?.deleted ?? 0) > 0 ||
        swept.audit?.passComplete !== true;
      if (recordsLeft) recordNights = nights;
      // The production sweep samples a bounded random worker window. An empty sample does
      // not prove that the entire backlog is gone. Check the actual expired fixture rows
      // outside the metered invocation, without weakening any retention or cost assertion.
      const timeDone = (await expiredEvents()) === 0;
      if (timeDone && timeNights === 0) timeNights = nights;
      if (timeDone && !recordsLeft) break;
      expect(nights).toBeLessThan(120);
    }
    expect(await env.DB.prepare('SELECT count(*) AS n FROM shifts').first('n')).toBe(0);
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM work_orders WHERE title = 'Old order (synthetic)'",
      ).first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'session.created' AND occurred_at < '2025-01-01'",
      ).first('n'),
    ).toBe(0);
    // Former workers, their ended engagements and assignments, and archived sites and projects.
    for (const [table, where] of [
      ['workers', "display_name = 'Former worker (synthetic)'"],
      ['engagements', "ends_on < '2025-01-01'"],
      ['assignments', "ends_on < '2025-01-01'"],
      ['worksites', "label = 'Closed site (synthetic)'"],
      ['projects', "label = 'Closed project (synthetic)'"],
    ] as const)
      expect(
        await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${where}`).first('n'),
        table,
      ).toBe(0);
    // Events about the crew's worker records stay, because the records are kept.
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'worker.updated'",
      ).first('n'),
    ).toBe(OLD_KEPT_EVENTS);
    const eventsAfter = await env.DB.prepare('SELECT count(*) AS n FROM time_events').first<{
      n: number;
    }>();
    // Each expired week held 10 events per worker; nothing newer was touched.
    expect((eventsBefore?.n ?? 0) - (eventsAfter?.n ?? 0)).toBe(CREW * EXPIRED_WEEKS.length * 10);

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
    // The sweep's runs are on separate nights, so they stay out of the one-day total.
    const total = [...scenarios.entries()]
      .filter(([name]) => !name.startsWith('nightly'))
      .map(([, tally]) => tally)
      .reduce(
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
      `The time-record sweep took ${String(timeNights)} nightly runs to delete ${fmt(CREW * EXPIRED_WEEKS.length)} expired worker-weeks.`,
      `The other sweeps took ${String(recordNights)} nightly runs to delete ${fmt(old.shifts)} shifts with their audit events, ${fmt(OLD_WORK_ORDERS)} accepted work orders and ${fmt(OLD_SIGN_INS)} old sign-ins, keeping ${fmt(OLD_KEPT_EVENTS)} old events about kept worker records.`,
    );
    console.log(`\n${report.join('\n')}\n`);

    // The nightly run must never use up the free daily allowance and leave the crew unable to
    // work the next day: a full working day plus the heaviest night stays under 10 % of it.
    const worstNight = scenarios.get('nightly run, all periods set');
    expect(total.rowsRead + (worstNight?.maxRead ?? 0)).toBeLessThan(FREE.rowsReadPerDay / 10);
    expect(total.rowsWritten + worstNightWritten).toBeLessThan(FREE.rowsWrittenPerDay / 10);
    expect(total.requests + 1).toBeLessThan(FREE.requestsPerDay / 10);
    for (const [name, tally] of scenarios) {
      expect(tally.maxRead, name).toBeLessThan(MAX_ROWS_READ_PER_REQUEST);
      expect(tally.maxCalls, name).toBeLessThan(MAX_D1_CALLS_PER_REQUEST);
      expect(tally.refused, name).toBe(0);
    }
  }, 900_000);
});
