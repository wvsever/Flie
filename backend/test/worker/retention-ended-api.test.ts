import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// REL1: retention of ended engagements and assignments, archived sites and projects, and
// former workers without a login (ADR 0012, amendment of 30 November 2026). Synthetic rows only.

const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const ZONE = 'Europe/Brussels';

const today = (): string => localDateIn(new Date(), ZONE);
/** Records ending before this day are past a one-year period; the day itself is kept. */
const cutoff = (): string => yearsBefore(today(), 1);
const on = (date: string, hours = 10): string =>
  new Date(Date.parse(startOfLocalDay(date, ZONE)) + hours * 3_600_000).toISOString();

async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}

async function exists(table: string, id: string): Promise<boolean> {
  return (await env.DB.prepare(`SELECT 1 FROM ${table} WHERE id = ?`).bind(id).first()) !== null;
}

async function setEndedYears(cookie: string, endedRecordYears: number | null): Promise<void> {
  const { version } = await json<{ version: number }>(
    await call('/api/v1/retention-policy', { cookie }),
  );
  const saved = await call('/api/v1/retention-policy', {
    method: 'PUT',
    cookie,
    body: { endedRecordYears, version },
  });
  expect(saved.status).toBe(200);
}

async function lastSweep(): Promise<Record<string, unknown> | null> {
  const row = await env.DB.prepare(
    "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
  ).first<{ metadata: string }>();
  return row === null ? null : (JSON.parse(row.metadata) as Record<string, unknown>);
}

interface Former {
  readonly worker: string;
  readonly engagement: string;
  readonly assignment: string;
  readonly site: string;
  readonly project: string;
}

/**
 * A former subcontractor's worker without a login: deactivated, with an engagement and an
 * assignment that ended on `endedOn`, at a site and project archived that day.
 */
async function former(endedOn: string, options: { active?: boolean } = {}): Promise<Former> {
  const ids: Former = {
    worker: crypto.randomUUID(),
    engagement: crypto.randomUUID(),
    assignment: crypto.randomUUID(),
    site: crypto.randomUUID(),
    project: crypto.randomUUID(),
  };
  const started = addDays(endedOn, -60);
  const at = on(endedOn);
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO projects (id, label, state, created_at, updated_at) VALUES (?, 'Old project (demo)', 'archived', ?, ?)",
    ).bind(ids.project, on(started), at),
    env.DB.prepare(
      "INSERT INTO worksites (id, project_id, label, timezone, state, created_at, updated_at) VALUES (?, ?, 'Old site (demo)', ?, 'archived', ?, ?)",
    ).bind(ids.site, ids.project, ZONE, on(started), at),
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, 'Former Roofer (demo)', NULL, ?, ?, ?)",
    ).bind(ids.worker, options.active === true ? 1 : 0, on(started), at),
    env.DB.prepare(
      'INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).bind(ids.engagement, ids.worker, EMPLOYER, started, endedOn, on(started), at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', ?, ?, ?, ?)",
    ).bind(ids.assignment, ids.worker, ids.site, started, endedOn, on(started), at),
  ]);
  return ids;
}

async function timeEvent(workerId: string, siteId: string, date: string): Promise<void> {
  await env.DB.prepare(
    "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, 1, 'start', ?, ?, ?, ?)",
  )
    .bind(crypto.randomUUID(), workerId, on(date), on(date), siteId, DEMO.admin)
    .run();
}

let admin = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('retention of ended and archived records', () => {
  it('keeps everything while the period is unset', async () => {
    const old = await former(addDays(cutoff(), -400));
    await runMaintenance();
    for (const [table, id] of [
      ['workers', old.worker],
      ['engagements', old.engagement],
      ['assignments', old.assignment],
      ['worksites', old.site],
      ['projects', old.project],
    ] as const)
      expect(await exists(table, id), table).toBe(true);
    expect(await lastSweep()).toBeNull();
  });

  it('deletes a former worker with their ended engagement and assignment, and the archived site and project, in one run', async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -1));
    await runMaintenance();
    expect(await exists('assignments', old.assignment)).toBe(false);
    expect(await exists('engagements', old.engagement)).toBe(false);
    expect(await exists('workers', old.worker)).toBe(false);
    expect(await exists('worksites', old.site)).toBe(false);
    expect(await exists('projects', old.project)).toBe(false);
    expect(await lastSweep()).toMatchObject({
      ended: { assignments: 1, engagements: 1, workers: 1, worksites: 1, projects: 1 },
      years: { endedRecordYears: 1 },
    });
    // The demo installation's own current records stay.
    expect(
      (await env.DB.prepare('SELECT count(*) AS n FROM workers').first<{ n: number }>())?.n,
    ).toBeGreaterThan(0);
  });

  it("deletes an archived site's declarations of works with the site", async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -1));
    const declaration = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO site_declarations (id, worksite_id, starts_on, ends_on, activity, declaration_reference,
         amount_excl_vat_cents, subcontracting_levels, created_by, created_at, updated_at)
       VALUES (?, ?, '2020-01-01', NULL, 'construction', '1Y1SYNTHETXC0', 75000000, NULL, ?, ?, ?)`,
    )
      .bind(declaration, old.site, DEMO.admin, on(cutoff()), on(cutoff()))
      .run();
    await runMaintenance();
    expect(await exists('site_declarations', declaration)).toBe(false);
    expect(await exists('worksites', old.site)).toBe(false);
    expect(await exists('projects', old.project)).toBe(false);
  });

  it('keeps records that ended on the cutoff day, and a worker who is still active', async () => {
    await setEndedYears(admin, 1);
    const boundary = await former(cutoff());
    const active = await former(addDays(cutoff(), -30), { active: true });
    await runMaintenance();
    expect(await exists('engagements', boundary.engagement)).toBe(true);
    expect(await exists('assignments', boundary.assignment)).toBe(true);
    expect(await exists('workers', boundary.worker)).toBe(true);
    expect(await exists('worksites', boundary.site)).toBe(true);
    // The active worker's ended engagement and assignment go, but the worker stays.
    expect(await exists('engagements', active.engagement)).toBe(false);
    expect(await exists('workers', active.worker)).toBe(true);
  });

  it('keeps what kept time still refers to, and lets it go once that time is gone', async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -10));
    // Time records have no period here, so this start before the cutoff is kept.
    await timeEvent(old.worker, old.site, addDays(cutoff(), -20));
    await runMaintenance();
    expect(await exists('engagements', old.engagement)).toBe(true);
    expect(await exists('assignments', old.assignment)).toBe(true);
    expect(await exists('workers', old.worker)).toBe(true);
    expect(await exists('worksites', old.site)).toBe(true);
    expect(await exists('projects', old.project)).toBe(true);

    await env.DB.prepare('DELETE FROM time_events WHERE worker_id = ?').bind(old.worker).run();
    await runMaintenance();
    expect(await exists('workers', old.worker)).toBe(false);
    expect(await exists('projects', old.project)).toBe(false);
  });

  it('never deletes an engagement or assignment that has not ended, however old', async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -10));
    await env.DB.batch([
      env.DB.prepare('UPDATE engagements SET ends_on = NULL WHERE id = ?').bind(old.engagement),
      env.DB.prepare('UPDATE assignments SET ends_on = NULL WHERE id = ?').bind(old.assignment),
    ]);
    await runMaintenance();
    expect(await exists('engagements', old.engagement)).toBe(true);
    expect(await exists('assignments', old.assignment)).toBe(true);
    expect(await exists('workers', old.worker)).toBe(true);
    expect(await exists('worksites', old.site)).toBe(true);
  });

  it('keeps an archived site named in a kept published schedule', async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -10));
    await env.DB.prepare(
      'INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (1, ?, ?, ?, ?, ?)',
    )
      .bind(
        crypto.randomUUID(),
        DEMO.admin,
        on(addDays(cutoff(), -40)),
        addDays(cutoff(), -40),
        JSON.stringify([{ worksiteId: old.site }]),
      )
      .run();
    await runMaintenance();
    expect(await exists('workers', old.worker)).toBe(false);
    expect(await exists('worksites', old.site)).toBe(true);
    expect(await exists('projects', old.project)).toBe(true);
  });

  it('is safe to repeat: a second run finds nothing more', async () => {
    await setEndedYears(admin, 1);
    await former(addDays(cutoff(), -5));
    await runMaintenance();
    await runMaintenance();
    expect(await lastSweep()).toMatchObject({
      ended: { assignments: 0, engagements: 0, workers: 0, worksites: 0, projects: 0 },
    });
  });

  it('lets only administrators set the period, from 1 to 30 whole years', async () => {
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      const refused = await call('/api/v1/retention-policy', {
        method: 'PUT',
        cookie,
        body: { endedRecordYears: 1, version: 0 },
      });
      expect(refused.status).toBe(403);
    }
    for (const value of [0, 31, 1.5, '2']) {
      const refused = await call('/api/v1/retention-policy', {
        method: 'PUT',
        cookie: admin,
        body: { endedRecordYears: value, version: 0 },
      });
      expect(refused.status).toBe(422);
    }
    await setEndedYears(admin, 30);
    await setEndedYears(admin, null);
  });

  it('never gives an erased label number out again after the erased worker is deleted', async () => {
    const old = addDays(cutoff(), -30);
    const first = await former(old);
    const second = await former(addDays(today(), -1));
    const erase = async (workerId: string): Promise<string> => {
      const response = await call('/api/v1/privacy/erase', {
        method: 'POST',
        cookie: admin,
        body: { workerId, confirmName: 'Former Roofer (demo)' },
      });
      expect(response.status).toBe(200);
      return (await json<{ workerLabel: string }>(response)).workerLabel;
    };
    expect(await erase(first.worker)).toBe('Former worker 1');
    expect(await erase(second.worker)).toBe('Former worker 2');
    // Erasure is a change; make the first look as it did before, past the period, and sweep it.
    await env.DB.prepare('UPDATE workers SET updated_at = ? WHERE id = ?')
      .bind(on(old), first.worker)
      .run();
    await setEndedYears(admin, 1);
    await runMaintenance();
    expect(await exists('workers', first.worker)).toBe(false);
    expect(await exists('workers', second.worker)).toBe(true);
    // Counting erased rows would now give "Former worker 2" a second time.
    expect(await erase((await former(old)).worker)).toBe('Former worker 3');
  });
});
