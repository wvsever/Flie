import { env } from 'cloudflare:workers';
import { afterEach, describe, expect, it, vi } from 'vitest';
import snapshotSql from '../../../database/seed/demo-company.sql?raw';
import worker from '../../src/worker/demo-entry';
import { resetDemoData, type DemoReset } from '../../src/worker/demo';
import {
  localParts,
  parseSnapshot,
  shiftDays,
  snapshotStatements,
} from '../../src/worker/demo-snapshot';
import { weekStart } from '../../src/domain/timesheets';
import { call, json, workerEnv } from '../support/api';

const { header } = parseSnapshot(snapshotSql);
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Brussels',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

async function resetAt(iso: string): Promise<DemoReset> {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(iso));
  return resetDemoData(env.DB, undefined, snapshotStatements(snapshotSql, Date.now()));
}

async function column<T>(sql: string): Promise<T[]> {
  const rows = await env.DB.prepare(sql).raw<[T]>();
  return rows.map(([value]) => value);
}

async function signInAs(role: string): Promise<string> {
  const [id] = await column<string>(
    `SELECT id FROM users WHERE role = '${role}' AND status = 'active' ORDER BY display_name LIMIT 1`,
  );
  const response = await call('/api/v1/dev/sign-in', { method: 'POST', body: { userId: id } });
  expect(response.status).toBe(204);
  return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

afterEach(() => {
  vi.useRealTimers();
});

/**
 * Most tests here load the whole public demo company (about 4,000 rows in some 70 statements)
 * once or twice, and one compares about 11,000 local times with the time-zone database. Each
 * takes 0.1 to 0.25 s on an idle 4-core machine; while other checks share the machine they took
 * several times that and passed the default 5 s, so the file allows 20 s.
 */
const SNAPSHOT_TIMEOUT_MS = 20_000;

describe('the public demo snapshot', { timeout: SNAPSHOT_TIMEOUT_MS }, () => {
  it('moves by whole weeks and never past today', () => {
    expect(shiftDays('2026-11-30', '2026-11-30')).toBe(0);
    expect(shiftDays('2026-11-30', '2026-12-06')).toBe(0);
    expect(shiftDays('2026-11-30', '2026-12-07')).toBe(7);
    expect(shiftDays('2026-11-30', '2027-07-08')).toBe(217);
    expect(shiftDays('2026-11-30', '2026-11-29')).toBe(-7);
  });

  it('computes Brussels local time like the time-zone database, around every change', () => {
    const reference = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Brussels',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    for (let day = Date.UTC(2026, 0, 1); day < Date.UTC(2031, 0, 1); day += 86_400_000) {
      for (const minutes of [30, 59, 60, 90, 22 * 60 + 30, 23 * 60 + 30]) {
        const ms = day + minutes * 60_000;
        const p = Object.fromEntries(reference.formatToParts(ms).map((x) => [x.type, x.value]));
        expect(localParts(ms, 'Europe/Brussels')).toEqual({
          date: `${p['year'] ?? ''}-${p['month'] ?? ''}-${p['day'] ?? ''}`,
          minutes: Number(p['hour']) * 60 + Number(p['minute']),
        });
      }
    }
  });

  it('records its reference day, time zone, tables and days', () => {
    expect(header.reference).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(header.timezone).toBe('Europe/Brussels');
    expect(header.tables).toContain('time_events');
    expect(header.tables).not.toContain('sessions');
    expect(header.tables).not.toContain('customer_sessions');
    for (const date of header.dates) expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('loads in its own week with work waiting, and stored revisions still approve', async () => {
    const now = `${header.reference}T09:00:00Z`;
    await resetAt(now);
    expect(await column<string>('SELECT display_name FROM company_settings')).toEqual([
      'Flie Demo',
    ]);
    const [latest] = await column<string>('SELECT max(occurred_at) FROM time_events');
    expect(latest !== undefined && latest < now).toBe(true);
    expect(await column<number>('SELECT count(*) FROM work_order_photos')).toEqual([0]);

    const admin = await signInAs('admin');
    const dashboard = await json<{
      awaitingApproval: unknown[];
      awaitingAcceptance: unknown[];
    }>(await call('/api/v1/dashboard', { cookie: admin }));
    expect(dashboard.awaitingApproval.length).toBeGreaterThan(0);
    expect(dashboard.awaitingAcceptance.length).toBeGreaterThanOrEqual(2);

    // The Monday of the week before the snapshot's reference day, whatever weekday that is.
    const lastWeek = weekStart(addDays(header.reference, -7));
    const { timesheets } = await json<{
      timesheets: { workerId: string; state: string; revision: string }[];
    }>(await call(`/api/v1/timesheets?week=${lastWeek}`, { cookie: admin }));
    const waiting = timesheets.find((t) => t.state === 'submitted');
    expect(waiting).toBeDefined();
    const approved = await call('/api/v1/timesheets/approve', {
      method: 'POST',
      cookie: admin,
      body: { workerId: waiting?.workerId, week: lastWeek, revision: waiting?.revision },
    });
    expect(approved.status).toBe(200);
  });

  it('shows the office a customer with visits and an open flag, and no usable invitation', async () => {
    await resetAt(`${header.reference}T09:00:00Z`);
    expect(
      await column<number>("SELECT count(*) FROM customer_invitations WHERE state = 'pending'"),
    ).toEqual([0]);
    const admin = await signInAs('admin');
    const { customers } = await json<{
      customers: { state: string; erased: boolean; projects: { projectId: string }[] }[];
    }>(await call('/api/v1/customers', { cookie: admin }));
    // The homeowner, and a former customer whose access ended, to export or erase.
    expect(customers.map((customer) => customer.state).sort()).toEqual(['active', 'deactivated']);
    expect(customers.every((customer) => !customer.erased)).toBe(true);
    const active = customers.find((customer) => customer.state === 'active');
    const projectId = active?.projects[0]?.projectId ?? '';
    const { visits } = await json<{
      visits: {
        state: string;
        date: string;
        movedFrom: unknown;
        flags: { resolvedAt: unknown }[];
      }[];
    }>(await call(`/api/v1/projects/${projectId}/visits`, { cookie: admin }));
    expect(visits.map((visit) => visit.state).sort()).toEqual(['confirmed', 'done', 'planned']);
    const moved = visits.find((visit) => visit.movedFrom !== null);
    expect(moved?.flags.filter((flag) => flag.resolvedAt === null)).toHaveLength(1);
    // Moved with the rest of the company: the confirmed visit is still ahead.
    expect((moved?.date ?? '') > header.reference).toBe(true);
  });

  it('keeps local clock times when moved into summer time, and moves every kind of date', async () => {
    await resetAt(`${header.reference}T09:00:00Z`);
    const winterStarts = (
      await column<string>("SELECT occurred_at FROM time_events WHERE event_type = 'start'")
    ).map((at) => clock.format(new Date(at)));

    const weeks = 31;
    const summerNow = `${addDays(header.reference, weeks * 7 + 3)}T07:00:00Z`;
    await resetAt(summerNow);
    const summerStarts = (
      await column<string>("SELECT occurred_at FROM time_events WHERE event_type = 'start'")
    ).map((at) => clock.format(new Date(at)));
    expect(summerStarts).toEqual(winterStarts);
    const [latest] = await column<string>('SELECT max(occurred_at) FROM time_events');
    expect(latest !== undefined && latest < summerNow).toBe(true);

    // Dates inside JSON and identifiers move with the records they belong to.
    const planDates = await column<string>(
      `SELECT DISTINCT json_extract(j.value, '$.date') FROM schedule_revisions, json_each(shifts) AS j`,
    );
    const shiftDates = new Set(await column<string>('SELECT DISTINCT shift_date FROM shifts'));
    for (const date of planDates) expect(shiftDates.has(date)).toBe(true);
    const added = await column<string>(
      `SELECT json_extract(metadata, '$.occurredAt') FROM audit_events WHERE action = 'time.added'`,
    );
    const adjustments = new Set(await column<string>('SELECT occurred_at FROM time_adjustments'));
    expect(added.length).toBeGreaterThan(0);
    for (const at of added) expect(adjustments.has(at)).toBe(true);
    const weekIds = await column<string>(
      `SELECT DISTINCT resource_id FROM audit_events WHERE resource_type = 'timesheet'`,
    );
    const weekKeys = new Set(
      await column<string>("SELECT worker_id || '/' || week_start FROM timesheets"),
    );
    expect(weekIds.length).toBeGreaterThan(0);
    for (const id of weekIds) expect(weekKeys.has(id)).toBe(true);
    expect(
      await column<number>(`SELECT count(*) FROM sqlite_master WHERE name = 'demo_shift'`),
    ).toEqual([0]);
  });

  it('gives the same company on every reset, within the free daily writes', async () => {
    const first = await resetAt(`${header.reference}T09:00:00Z`);
    const counts = async (): Promise<number[]> =>
      Promise.all(
        header.tables.map(
          async (table) => (await column<number>(`SELECT count(*) FROM "${table}"`))[0] ?? 0,
        ),
      );
    const before = await counts();
    const second = await resetAt(`${header.reference}T09:00:00Z`);
    expect(await counts()).toEqual(before);
    expect(second.rowsWritten).toBe(first.rowsWritten);
    // The free plan allows 100,000 rows written a day; leave most of it for visitors.
    expect(second.rowsWritten).toBeLessThan(50_000);
    console.log(
      `demo reset: ${String(second.statements)} statements, ${String(second.rowsWritten)} rows written`,
    );
  });

  it("is what the demo entry's nightly run loads in a public demo", async () => {
    await env.DB.prepare(
      `UPDATE company_settings SET display_name = 'Changed by a reviewer'`,
    ).run();
    await worker.scheduled(
      { scheduledTime: Date.now(), cron: '17 3 * * *', noRetry: () => undefined },
      workerEnv({ DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined, FILES: undefined }),
    );
    expect(await column<string>('SELECT display_name FROM company_settings')).toEqual([
      'Flie Demo',
    ]);
  });
});
