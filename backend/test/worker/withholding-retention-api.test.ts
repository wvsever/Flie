import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// ADR 0045 follow-up: withholding checks are deleted by the nightly retention run once the years
// the company chose on Company choices have passed, counted to 31 December of the year.
const ZONE = 'Europe/Brussels';
const ROOFER = '0876543270';
const ELECTRICIAN = '0102030439';
const FACADE = '0203040596';

const year = (): number => Number(localDateIn(new Date(), ZONE).slice(0, 4));
/** An instant `hours` after the start of a company day. */
const at = (date: string, hours = 10): string =>
  new Date(Date.parse(startOfLocalDay(date, ZONE)) + hours * 3_600_000).toISOString();

async function runMaintenance(): Promise<void> {
  await worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );
}

async function check(
  companyNumber: string,
  checkedAt: string,
  options: { projectId?: string; by?: string } = {},
): Promise<string> {
  const id = crypto.randomUUID();
  const by = options.by ?? DEMO.admin;
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO withholding_checks (id, company_number, counterparty_name, checked_at, outcome,
         evidence_reference, project_id, checked_by, recorded_at)
       VALUES (?, ?, 'Synthetic company (demo)', ?, 'no-obligation', 'SYNTH-CHECK', ?, ?, ?)`,
    ).bind(id, companyNumber, checkedAt, options.projectId ?? null, by, checkedAt),
    env.DB.prepare(
      `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
       VALUES (?, ?, 'withholding-check.recorded', 'withholding-check', ?, ?, '{}')`,
    ).bind(crypto.randomUUID(), by, id, checkedAt),
  ]);
  return id;
}

async function project(state: 'active' | 'archived'): Promise<string> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  await env.DB.prepare(
    'INSERT INTO projects (id, label, state, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
  )
    .bind(id, `Synthetic project ${id.slice(0, 4)} (demo)`, state, now, now)
    .run();
  return id;
}

async function exists(id: string): Promise<boolean> {
  return (
    (await env.DB.prepare('SELECT 1 FROM withholding_checks WHERE id = ?').bind(id).first()) !==
    null
  );
}

async function auditCount(id: string): Promise<number> {
  const row = await env.DB.prepare(
    "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'withholding-check' AND resource_id = ?",
  )
    .bind(id)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

async function lastSweep(): Promise<Record<string, unknown> | null> {
  const row = await env.DB.prepare(
    "SELECT metadata FROM audit_events WHERE action = 'retention.records-sweep' ORDER BY rowid DESC LIMIT 1",
  ).first<{ metadata: string }>();
  return row === null ? null : (JSON.parse(row.metadata) as Record<string, unknown>);
}

async function setYears(cookie: string, withholdingYears: number): Promise<void> {
  const current = await json(await call('/api/v1/company-choices', { cookie }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie,
    body: {
      subcontractorCounting: current['subcontractorCounting'],
      agencyAttendance: current['agencyAttendance'],
      withholdingYears,
      withholdingEvidence: current['withholdingEvidence'],
      invoiceArchive: current['invoiceArchive'],
      version: current['version'],
    },
  });
  expect(saved.status, await saved.clone().text()).toBe(200);
}

interface Preview {
  today: string;
  years: number;
  deletable: number[];
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('nightly retention of withholding checks', () => {
  it('deletes checks consulted before 1 January seven years back by default, with their audit events, and keeps the boundary', async () => {
    const y = year();
    // The last company day of the year eight years back goes; the first of seven years back stays,
    // although in UTC it is still the evening before.
    const lastDayGone = await check(ROOFER, at(`${y - 8}-12-31`, 23.5));
    const firstDayKept = await check(ELECTRICIAN, at(`${y - 7}-01-01`, 0.5));
    expect(at(`${y - 7}-01-01`, 0.5).startsWith(`${y - 8}-12-31`)).toBe(true);
    const recent = await check(FACADE, at(`${y}-01-02`));

    await runMaintenance();

    expect(await exists(lastDayGone)).toBe(false);
    expect(await auditCount(lastDayGone)).toBe(0);
    expect(await exists(firstDayKept)).toBe(true);
    expect(await auditCount(firstDayKept)).toBe(1);
    expect(await exists(recent)).toBe(true);
    // No other period is set, and the sweep is still recorded, with counts only.
    expect(await lastSweep()).toMatchObject({
      withholdingChecks: { checks: 1, auditEvents: 1 },
      plans: null,
      years: { withholdingCheckYears: 7, planYears: null },
    });
  });

  it('is safe to repeat: a second run deletes nothing and records nothing', async () => {
    const y = year();
    const old = await check(ROOFER, at(`${y - 10}-06-01`));
    await runMaintenance();
    expect(await exists(old)).toBe(false);
    const before = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'retention.records-sweep'",
    ).first<{ n: number }>();
    await runMaintenance();
    const after = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'retention.records-sweep'",
    ).first<{ n: number }>();
    expect(after?.n).toBe(before?.n);
  });

  it('follows the years chosen on Company choices at the next run, lowered or raised', async () => {
    const y = year();
    const threeYearsBack = await check(ROOFER, at(`${y - 3}-03-03`));
    const twelveYearsBack = await check(ELECTRICIAN, at(`${y - 12}-03-03`));

    await setYears(admin, 15);
    await runMaintenance();
    expect(await exists(twelveYearsBack)).toBe(true);

    await setYears(admin, 2);
    // Saving deletes nothing by itself: only the next run does.
    expect(await exists(threeYearsBack)).toBe(true);
    await runMaintenance();
    expect(await exists(threeYearsBack)).toBe(false);
    expect(await exists(twelveYearsBack)).toBe(false);
    expect(await lastSweep()).toMatchObject({
      withholdingChecks: { checks: 2 },
      years: { withholdingCheckYears: 2 },
    });
  });

  it('keeps the latest check of a company while it names an active project, and lets it go once archived', async () => {
    const y = year();
    const active = await project('active');
    const older = await check(ROOFER, at(`${y - 12}-01-10`), { projectId: active });
    const latest = await check(ROOFER, at(`${y - 9}-01-10`), { projectId: active });
    // The latest of another company names an archived project: nothing holds it.
    const archived = await project('archived');
    const unheld = await check(ELECTRICIAN, at(`${y - 9}-01-10`), { projectId: archived });
    // The latest of a third company names no project.
    const noProject = await check(FACADE, at(`${y - 9}-01-10`));

    await runMaintenance();
    expect(await exists(older)).toBe(false);
    expect(await exists(latest)).toBe(true);
    expect(await exists(unheld)).toBe(false);
    expect(await exists(noProject)).toBe(false);
    // The listing still shows the held check as the company's latest.
    const listing = await json<{ checks: { id: string }[] }>(
      await call('/api/v1/withholding-checks', { cookie: admin }),
    );
    expect(listing.checks.map((row) => row.id)).toContain(latest);

    await env.DB.prepare("UPDATE projects SET state = 'archived' WHERE id = ?").bind(active).run();
    await runMaintenance();
    expect(await exists(latest)).toBe(false);
  });

  it('deletes at most 100 checks a night, oldest first, and drains the rest later', async () => {
    const y = year();
    const statements: D1PreparedStatement[] = [];
    for (let i = 0; i < 105; i += 1)
      statements.push(
        env.DB.prepare(
          `INSERT INTO withholding_checks (id, company_number, checked_at, outcome, checked_by, recorded_at)
           VALUES (?, ?, ?, 'unavailable', ?, ?)`,
        ).bind(
          crypto.randomUUID(),
          ROOFER,
          at(`${y - 9}-01-01`, 1 + i / 100),
          DEMO.admin,
          at(`${y - 9}-01-01`, 2),
        ),
      );
    await env.DB.batch(statements);
    await runMaintenance();
    expect(await lastSweep()).toMatchObject({ withholdingChecks: { checks: 100 } });
    await runMaintenance();
    expect(await lastSweep()).toMatchObject({ withholdingChecks: { checks: 5 } });
  });

  it("deletes an erased member's checks like any other, and the member stays erased", async () => {
    const y = year();
    const old = await check(ROOFER, at(`${y - 9}-05-05`), { by: DEMO.deactivated });
    const kept = await check(ELECTRICIAN, at(`${y}-01-05`), { by: DEMO.deactivated });
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { userId: DEMO.deactivated, confirmName: 'Jo Former (demo)' },
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    await runMaintenance();
    expect(await exists(old)).toBe(false);
    expect(await exists(kept)).toBe(true);
    const user = await env.DB.prepare('SELECT erased_at FROM users WHERE id = ?')
      .bind(DEMO.deactivated)
      .first<{ erased_at: string | null }>();
    expect(user?.erased_at).not.toBeNull();
    // A person's export never held checks: company finance, not about the member.
    const exported = await call(`/api/v1/privacy/export?userId=${DEMO.admin}`, { cookie: admin });
    expect(exported.status).toBe(200);
    expect(await exported.text()).not.toContain('SYNTH-CHECK');
  });
});

describe('what the next run would delete', () => {
  it('counts, for each number of years, the checks the next run would delete', async () => {
    const y = year();
    await check(ROOFER, at(`${y - 3}-03-03`));
    await check(ELECTRICIAN, at(`${y - 12}-03-03`));
    const active = await project('active');
    // Held: the latest of its company, naming an active project.
    await check(FACADE, at(`${y - 20}-03-03`), { projectId: active });

    const preview = await json<Preview>(
      await call('/api/v1/withholding-check-retention', { cookie: admin }),
    );
    expect(preview.today).toBe(localDateIn(new Date(), ZONE));
    expect(preview.years).toBe(7);
    expect(preview.deletable).toHaveLength(30);
    expect(preview.deletable[0]).toBe(2); // 1 year
    expect(preview.deletable[2]).toBe(1); // 3 years: the check of three years back is kept
    expect(preview.deletable[6]).toBe(1); // 7 years
    expect(preview.deletable[11]).toBe(0); // 12 years
    // Nothing was written.
    expect(await lastSweep()).toBeNull();

    await setYears(admin, 2);
    const after = await json<Preview>(
      await call('/api/v1/withholding-check-retention', { cookie: admin }),
    );
    expect(after.years).toBe(2);
  });

  it('is for administrators only', async () => {
    const [supervisor, employee] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    expect((await call('/api/v1/withholding-check-retention', { cookie: supervisor })).status).toBe(
      403,
    );
    expect((await call('/api/v1/withholding-check-retention', { cookie: employee })).status).toBe(
      403,
    );
    expect((await call('/api/v1/withholding-check-retention')).status).toBe(401);
  });
});
