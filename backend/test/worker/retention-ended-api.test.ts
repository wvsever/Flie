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
    // The project's certificate checklist (BC40) goes with it.
    await env.DB.prepare(
      "INSERT INTO project_certificates (id, project_id, kind, state, created_at) VALUES (?, ?, 'asbestos', 'not-applicable', ?)",
    )
      .bind(crypto.randomUUID(), old.project, on(cutoff()))
      .run();
    // So does what was declared in Catena about a company of its chain (BC33).
    const [client, hired] = [crypto.randomUUID(), crypto.randomUUID()];
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO project_chain_parties (id, project_id, parent_id, role, name, created_at, updated_at) VALUES (?1, ?2, NULL, 'client', 'Client (synthetic)', ?3, ?3)",
      ).bind(client, old.project, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO project_chain_parties (id, project_id, parent_id, role, name, declaration_status, created_at, updated_at) VALUES (?1, ?2, ?3, 'main-contractor', 'Builder (synthetic)', 'not-declared', ?4, ?4)",
      ).bind(hired, old.project, client, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO catena_submissions (id, project_id, party_id, contract_reference, parent_id, company_number, starts_on, activities, risks, state, created_at, updated_at) VALUES (?1, ?2, ?3, '1SYNTH0000001/1', 'a1', '0100000001', '2020-01-02', '[]', '[]', 'unconfirmed', ?4, ?4)",
      ).bind(crypto.randomUUID(), old.project, hired, on(cutoff())),
    ]);
    // So do its public contract and claims (BC25), its acceptance dates (BC65) and the money held
    // back with a request to release it (BC68); and a maintenance contract that ended (BC76).
    const held = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        'INSERT INTO project_acceptances (project_id, created_at, updated_at) VALUES (?1, ?2, ?2)',
      ).bind(old.project, on(cutoff())),
      env.DB.prepare(
        'INSERT INTO project_energy_declarations (project_id, created_at, updated_at) VALUES (?1, ?2, ?2)',
      ).bind(old.project, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO project_roof_premiums (project_id, facts, created_at, updated_at) VALUES (?1, '{}', ?2, ?2)",
      ).bind(old.project, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO held_amounts (id, project_id, side, party, form, amount_cents, rule, created_at, updated_at) VALUES (?1, ?2, 'ours', 'Bank (synthetic)', 'deposit', 100, 'breyne', ?3, ?3)",
      ).bind(held, old.project, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO held_releases (id, held_id, part, amount_cents, asked_on, created_at) VALUES (?1, ?1, 'final', 100, '2020-01-02', ?2)",
      ).bind(held, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO maintenance_contracts (id, worksite_id, label, starts_on, ends_on, created_at, updated_at) VALUES (?1, ?2, 'Service (synthetic)', '2019-01-02', '2020-01-02', ?3, ?3)",
      ).bind(crypto.randomUUID(), old.site, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO public_contracts (project_id, authority, guarantee_basis_points, warranty_months, processing_days, updated_at) VALUES (?, 'Town (synthetic)', 500, 12, 30, ?)",
      ).bind(old.project, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO public_claims (id, project_id, label, amount_cents, received_on, updated_at) VALUES (?, ?, '1', 100, '2020-01-02', ?)",
      ).bind(crypto.randomUUID(), old.project, on(cutoff())),
    ]);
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

  it("deletes a former worker's national number, dossier, safety records and an archived site's place and requirements with them", async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -1));
    const at = on(cutoff());
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO worker_official_ids (worker_id, national_number_ciphertext, national_number_last4, updated_by, updated_at) VALUES (?, 'v1.c3ludGhldGlj.c2VhbGVk', '0172', ?, ?)",
      ).bind(old.worker, DEMO.admin, at),
      env.DB.prepare(
        "INSERT INTO dossier_documents (id, worker_id, kind, reference, valid_from, created_at, updated_at) VALUES (?, ?, 'limosa', 'SYNTH-L1', '2025-01-06', ?, ?)",
      ).bind(crypto.randomUUID(), old.worker, at, at),
      env.DB.prepare(
        "INSERT INTO site_official_places (worksite_id, kind, latitude, longitude, updated_by, updated_at) VALUES (?, 'coordinates', 51.05, 3.72, ?, ?)",
      ).bind(old.site, DEMO.admin, at),
      env.DB.prepare(
        "INSERT INTO safety_qualifications (id, worker_id, kind, obtained_on, exemption_reason, created_at, updated_at) VALUES (?, ?, 'basic-safety', '2025-01-06', 'Synthetic exemption', ?, ?)",
      ).bind(crypto.randomUUID(), old.worker, at, at),
      env.DB.prepare(
        `INSERT INTO worksite_safety_requirements (worksite_id, kinds, updated_at) VALUES (?, '["basic-safety"]', ?)`,
      ).bind(old.site, at),
      env.DB.prepare(
        "INSERT INTO worksite_temporary_mobile (worksite_id, answer, updated_at) VALUES (?, 'yes', ?)",
      ).bind(old.site, at),
      // Its prior notice and coordination facts (BC23, ADR 0046) go with it.
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, surface, contractors, updated_at) VALUES (?, 'under-500', 2, ?)",
      ).bind(old.site, at),
      // So do its risk assessments and toolbox talks (BC37, ADR 0089).
      env.DB.prepare(
        "INSERT INTO site_safety_records (id, worksite_id, kind, subject, done_on, created_at) VALUES (?, ?, 'toolbox-talk', 'Synthetic talk', '2025-01-06', ?)",
      ).bind(crypto.randomUUID(), old.site, at),
      env.DB.prepare(
        'INSERT INTO worker_safety_profiles (worker_id, pc124_blue_collar, sector_entry_on, updated_at) VALUES (?, 1, NULL, ?)',
      ).bind(old.worker, at),
    ]);
    await runMaintenance();
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM site_coordination WHERE worksite_id = ?')
        .bind(old.site)
        .first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM site_safety_records WHERE worksite_id = ?')
        .bind(old.site)
        .first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM worker_official_ids WHERE worker_id = ?')
        .bind(old.worker)
        .first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM dossier_documents WHERE worker_id = ?')
        .bind(old.worker)
        .first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM safety_qualifications WHERE worker_id = ?')
        .bind(old.worker)
        .first('n'),
    ).toBe(0);
    expect(await exists('workers', old.worker)).toBe(false);
    expect(await exists('worksites', old.site)).toBe(false);
    expect(await lastSweep()).toMatchObject({ ended: { workers: 1, worksites: 1 } });
  });

  it("deletes a former worker's overtime agreement and wage category with them", async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -1));
    const agreement = crypto.randomUUID();
    const category = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO working_time_arrangements (id, kind, worker_id, starts_on, created_at) VALUES (?, 'overtime-agreement', ?, '2020-01-06', ?)",
      ).bind(agreement, old.worker, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO wage_categories (id, worker_id, category, starts_on, created_at) VALUES (?, ?, 'III', '2020-01-06', ?)",
      ).bind(category, old.worker, on(cutoff())),
      env.DB.prepare(
        "INSERT INTO own_tools (id, worker_id, trade, starts_on, created_at) VALUES (?, ?, 'joinery', '2020-01-06', ?)",
      ).bind(category, old.worker, on(cutoff())),
    ]);
    await runMaintenance();
    expect(await exists('working_time_arrangements', agreement)).toBe(false);
    expect(await exists('wage_categories', category)).toBe(false);
    expect(await exists('own_tools', category)).toBe(false);
    expect(await exists('workers', old.worker)).toBe(false);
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

  it('deletes settled official submissions past their period, and never an unknown outcome', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { officialSubmissionYears: 1, version },
        })
      ).status,
    ).toBe(200);
    const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
    const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
    const old = on(addDays(cutoff(), -1));
    const kept = on(cutoff());
    const rows: [string, string, string][] = [
      [crypto.randomUUID(), 'received', old],
      [crypto.randomUUID(), 'rejected', old],
      [crypto.randomUUID(), 'outcome-unknown', old],
      [crypto.randomUUID(), 'received', kept],
    ];
    for (const [id, state, at] of rows)
      await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO official_submissions (id, provider, worker_id, worksite_id, declaration_reference, action,
             occurred_at, registration_date, state, receipt_reference, created_by, created_at, updated_at)
           VALUES (?, 'ciao', ?, ?, '1Y1SYNTHETXC0', 'in', ?, ?, ?, ?, ?, ?, ?)`,
        ).bind(
          id,
          ROBIN,
          HARBOUR,
          at,
          at.slice(0, 10),
          state,
          state === 'received' ? 'MOCK-1' : null,
          DEMO.employee,
          at,
          at,
        ),
        env.DB.prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           VALUES (?, ?, 'official-submission.prepared', 'official-submission', ?, ?, '{}')`,
        ).bind(crypto.randomUUID(), DEMO.employee, id, at),
      ]);
    await runMaintenance();
    const left = await env.DB.prepare('SELECT id FROM official_submissions ORDER BY id').all<{
      id: string;
    }>();
    expect(left.results.map((r) => r.id).sort()).toEqual([rows[2]?.[0], rows[3]?.[0]].sort());
    expect(await lastSweep()).toMatchObject({
      officialSubmissions: { submissions: 2, auditEvents: 2 },
      years: { officialSubmissionYears: 1 },
    });
  });

  it('deletes kept compliance evaluations past the submission period, with their audit events', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { officialSubmissionYears: 1, version },
    });
    const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
    const rows: [string, string][] = [
      [crypto.randomUUID(), on(addDays(cutoff(), -1))],
      [crypto.randomUUID(), on(cutoff())],
    ];
    for (const [id, at] of rows)
      await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO compliance_evidence (id, worksite_id, evaluation_date, obligation, party, rule_version,
             state, reason, next_action, inputs, recorded_by, recorded_at, updated_at)
           VALUES (?, ?, ?, 'attendance-ciaw', 'company', 1, 'unknown', 'activity-unknown',
             'record-declaration', '{}', ?, ?, ?)`,
        ).bind(id, HARBOUR, at.slice(0, 10), DEMO.admin, at, at),
        env.DB.prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           VALUES (?, ?, 'compliance-evidence.kept', 'compliance-evidence', ?, ?, '{}')`,
        ).bind(crypto.randomUUID(), DEMO.admin, id, at),
      ]);
    await runMaintenance();
    expect(await exists('compliance_evidence', rows[0]?.[0] ?? '')).toBe(false);
    expect(await exists('compliance_evidence', rows[1]?.[0] ?? '')).toBe(true);
    expect(await lastSweep()).toMatchObject({
      officialSubmissions: { complianceEvidence: 1, auditEvents: 1 },
    });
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
    // A large plan continues in further parts (migration 0120), which keep a site just the same.
    const later = await former(addDays(cutoff(), -10));
    await env.DB.prepare(
      'INSERT INTO schedule_revision_parts (revision_number, position, shifts) VALUES (1, 2, ?)',
    )
      .bind(JSON.stringify([{ worksiteId: later.site }]))
      .run();
    await runMaintenance();
    expect(await exists('workers', old.worker)).toBe(false);
    expect(await exists('worksites', old.site)).toBe(true);
    expect(await exists('projects', old.project)).toBe(true);
    expect(await exists('worksites', later.site)).toBe(true);
  });

  it('keeps an archived site whose customer visit is not yet past the period', async () => {
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -10));
    await env.DB.prepare(
      "INSERT INTO visits (id, project_id, worksite_id, visit_date, time_window, state, version, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, 'morning', 'done', 1, ?, ?, ?)",
    )
      .bind(
        crypto.randomUUID(),
        old.project,
        old.site,
        cutoff(),
        DEMO.admin,
        on(addDays(cutoff(), -40)),
        on(addDays(cutoff(), -40)),
      )
      .run();
    await runMaintenance();
    expect(await exists('workers', old.worker)).toBe(false);
    expect(await exists('worksites', old.site)).toBe(true);
    expect(await exists('projects', old.project)).toBe(true);
  });

  it('keeps an archived project that a kept withholding check names as its purpose', async () => {
    // ADR 0041 update of 5 December 2026: a kept check keeps the project it justifies.
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -10));
    await env.DB.prepare(
      "INSERT INTO withholding_checks (id, company_number, checked_at, outcome, project_id, checked_by, recorded_at) VALUES (?, '0876543270', ?, 'no-obligation', ?, ?, ?)",
    )
      .bind(
        crypto.randomUUID(),
        on(addDays(cutoff(), -40)),
        old.project,
        DEMO.admin,
        on(addDays(cutoff(), -40)),
      )
      .run();
    await runMaintenance();
    expect(await exists('worksites', old.site)).toBe(false);
    expect(await exists('projects', old.project)).toBe(true);
  });

  it('keeps an archived project that an invoice names', async () => {
    // B3, ADR 0068: Flie deletes no invoice, so the project an invoice was drafted for stays.
    await setEndedYears(admin, 1);
    const old = await former(addDays(cutoff(), -10));
    await env.DB.prepare(
      "INSERT INTO invoices (id, kind, project_id, bill_to_name, state, created_by, created_at, updated_at) VALUES (?, 'invoice', ?, 'Example Client (demo)', 'draft', ?, ?, ?)",
    )
      .bind(
        crypto.randomUUID(),
        old.project,
        DEMO.admin,
        on(addDays(cutoff(), -40)),
        on(addDays(cutoff(), -40)),
      )
      .run();
    await runMaintenance();
    expect(await exists('worksites', old.site)).toBe(false);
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
