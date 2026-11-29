import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { weekStart } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const WORKER = {
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
  lee: 'b1c2d3e4-0000-4000-8000-0000000000b1',
};
const LEE_USER = 'b1c2d3e4-0000-4000-8000-0000000000a1';

interface Dashboard {
  asOf: string;
  workingNow: { workerId: string; worksiteId: string | null; state: string }[];
  pendingSites: { workerId: string }[];
  awaitingApproval: { workerId: string; week: string }[];
  awaitingAcceptance: { worksiteId: string; title: string }[];
}

const minutesAgo = (minutes: number): string =>
  new Date(Date.now() - minutes * 60_000).toISOString();

async function fixture(): Promise<void> {
  const at = '2026-01-05T08:00:00Z';
  const today = localDateIn(new Date(), 'Europe/Brussels');
  const event = (
    workerId: string,
    sequence: number,
    type: string,
    occurredAt: string,
    site: string | null,
  ) =>
    env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), workerId, sequence, type, occurredAt, occurredAt, site, DEMO.admin);
  const order = (site: string, title: string, state: string, assignee: string | null) =>
    env.DB.prepare(
      'INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), site, title, today, assignee, state, DEMO.admin, at, at);
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', 'employee', 'active', ?, ?)",
    ).bind(LEE_USER, at, at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, 'Lee Yard (demo)', ?, ?, ?)",
    ).bind(WORKER.lee, LEE_USER, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), WORKER.lee, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), WORKER.lee, SITE.yard, at, at),
    // Robin works at Harbour Lane and is on a break; Kim works with the site pending; Lee works at the yard.
    event(WORKER.robin, 1, 'start', minutesAgo(10), SITE.harbour),
    event(WORKER.robin, 2, 'break', minutesAgo(5), null),
    event(WORKER.kim, 1, 'start', minutesAgo(9), null),
    event(WORKER.lee, 1, 'start', minutesAgo(8), SITE.yard),
    env.DB.prepare(
      "INSERT INTO timesheets (worker_id, week_start, state, revision, submitted_at, version, updated_at) VALUES (?, ?, 'submitted', '2.0.0', ?, 1, ?)",
    ).bind(WORKER.robin, weekStart(today), at, at),
    order(SITE.harbour, 'Harbour gutter (demo)', 'completed', WORKER.robin),
    order(SITE.yard, 'Yard fence (demo)', 'completed', WORKER.lee),
    order(SITE.harbour, 'Harbour draft (demo)', 'draft', null),
  ]);
}

beforeEach(async () => {
  await resetDatabase();
  await fixture();
});

async function dashboardFor(userId: string): Promise<Dashboard> {
  const response = await call('/api/v1/dashboard', { cookie: await signIn(userId) });
  expect(response.status).toBe(200);
  return json<Dashboard>(response);
}

describe('dashboard', () => {
  it('shows an administrator every figure, matching the fixture', async () => {
    const figures = await dashboardFor(DEMO.admin);
    expect(Math.abs(Date.parse(figures.asOf) - Date.now())).toBeLessThan(5000);
    expect(figures.workingNow.map((row) => [row.workerId, row.state, row.worksiteId])).toEqual([
      [WORKER.kim, 'working', null],
      [WORKER.lee, 'working', SITE.yard],
      [WORKER.robin, 'on-break', SITE.harbour],
    ]);
    expect(figures.pendingSites.map((row) => row.workerId)).toEqual([WORKER.kim]);
    expect(figures.awaitingApproval.map((row) => row.workerId)).toEqual([WORKER.robin]);
    expect(figures.awaitingAcceptance.map((row) => row.title).sort()).toEqual([
      'Harbour gutter (demo)',
      'Yard fence (demo)',
    ]);
  });

  it("limits a supervisor to their site's crew and work, never another site's workers", async () => {
    const figures = await dashboardFor(DEMO.supervisor);
    expect(figures.workingNow.map((row) => row.workerId)).toEqual([WORKER.kim, WORKER.robin]);
    expect(JSON.stringify(figures)).not.toContain(WORKER.lee);
    expect(JSON.stringify(figures)).not.toContain('Yard fence');
    expect(figures.pendingSites.map((row) => row.workerId)).toEqual([WORKER.kim]);
    expect(figures.awaitingAcceptance.map((row) => row.worksiteId)).toEqual([SITE.harbour]);
  });

  it('keeps a pending start from before Monday midnight, and drops it after seven days', async () => {
    await env.DB.prepare(
      "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 2, 'stop', ?, ?, NULL, ?), (?, ?, 3, 'start', ?, ?, NULL, ?)",
    )
      .bind(
        crypto.randomUUID(),
        WORKER.kim,
        minutesAgo(8),
        minutesAgo(8),
        DEMO.admin,
        crypto.randomUUID(),
        WORKER.kim,
        minutesAgo(7),
        minutesAgo(7),
        DEMO.admin,
      )
      .run();
    await env.DB.prepare(
      'UPDATE time_events SET occurred_at = ? WHERE worker_id = ? AND sequence = 1',
    )
      .bind(minutesAgo(7 * 24 * 60 + 5), WORKER.kim)
      .run();
    const figures = await dashboardFor(DEMO.admin);
    expect(figures.pendingSites.map((row) => row.workerId)).toEqual([WORKER.kim]);
  });

  it('drops a pending site once it is linked', async () => {
    const start = await env.DB.prepare(
      "SELECT id FROM time_events WHERE worker_id = ? AND event_type = 'start'",
    )
      .bind(WORKER.kim)
      .first<{ id: string }>();
    const cookie = await signIn(DEMO.admin);
    await env.DB.prepare(
      "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at) VALUES (?, ?, 'link-site', ?, ?, 'demo', ?)",
    )
      .bind(crypto.randomUUID(), start?.id, SITE.harbour, DEMO.admin, minutesAgo(1))
      .run();
    const figures = await json<Dashboard>(await call('/api/v1/dashboard', { cookie }));
    expect(figures.pendingSites).toEqual([]);
    expect(figures.workingNow.find((row) => row.workerId === WORKER.kim)?.worksiteId).toBe(
      SITE.harbour,
    );
  });

  it('is refused to workers and anonymous callers', async () => {
    expect((await call('/api/v1/dashboard', { cookie: await signIn(DEMO.employee) })).status).toBe(
      403,
    );
    expect((await call('/api/v1/dashboard')).status).toBe(401);
  });
});
