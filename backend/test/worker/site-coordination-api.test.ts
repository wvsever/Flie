import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import worker from '../../src/worker/index';
import { D1RetentionStore } from '../../src/worker/adapters/d1-retention-store';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC23, ADR 0046: prior notice and safety coordination facts per site. Administrators record
// them; the site's supervisor reads them; workers see nothing. The server keeps the facts and
// decides nothing from them: the advice is worked out in the browser.
const SITE = {
  /** Supervised by the demo supervisor. */
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  /** Not supervised by the demo supervisor. */
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  archived: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const UNKNOWN = '00000000-0000-4000-8000-000000000000';

interface Coordination {
  worksiteId: string;
  startsOn: string | null;
  surface: string | null;
  annexV: boolean | null;
  riskActivities: string[] | null;
  riskActivityDays: Record<string, number> | null;
  workingDays: number | null;
  peakWorkers: number | null;
  manDays: number | null;
  contractors: number | null;
  noticeSentOn: string | null;
  noticeReference: string | null;
  coordinatorAppointedOn: string | null;
  coordinatorCompany: string | null;
  coordinatorWorkerId: string | null;
  coordinatorMemberId: string | null;
  coordinatorName: string | null;
  version: number;
}

let admin = '';
let supervisor = '';
let employee = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

/** The ticket's synthetic site: 180 m², roof work over a 6 m fall for 8 days, one subcontractor. */
const roof = {
  startsOn: '2027-01-20',
  surface: 'under-500',
  annexV: false,
  riskActivities: ['burial-sinking-falling'],
  workingDays: 8,
  peakWorkers: 4,
  contractors: 2,
};

const path = (site: string): string => `/api/v1/worksites/${site}/coordination`;
const read = (site: string, cookie = admin): Promise<Response> => call(path(site), { cookie });
const save = (site: string, body: Record<string, unknown>, cookie = admin): Promise<Response> =>
  call(path(site), { method: 'PUT', cookie, body });
const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string; field?: string }>(response)).reason;

describe('site coordination facts', () => {
  it('reads unknown facts before the first save, then saves them with version 1', async () => {
    const before = await read(SITE.harbour);
    expect(before.status).toBe(200);
    expect(await json<Coordination>(before)).toEqual({
      worksiteId: SITE.harbour,
      startsOn: null,
      surface: null,
      annexV: null,
      riskActivities: null,
      riskActivityDays: null,
      workingDays: null,
      peakWorkers: null,
      manDays: null,
      contractors: null,
      noticeSentOn: null,
      noticeReference: null,
      coordinatorAppointedOn: null,
      coordinatorCompany: null,
      coordinatorWorkerId: null,
      coordinatorMemberId: null,
      coordinatorName: null,
      version: 0,
    });
    const saved = await save(SITE.harbour, { ...roof, version: 0 });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json<Coordination>(saved)).toMatchObject({ ...roof, version: 1 });
    expect(await json<Coordination>(await read(SITE.harbour))).toMatchObject({
      ...roof,
      manDays: null,
      noticeSentOn: null,
      version: 1,
    });
  });

  it('keeps fields left out, clears a field sent as null, and orders the risk activities', async () => {
    await save(SITE.harbour, { ...roof, version: 0 });
    const changed = await json<Coordination>(
      await save(SITE.harbour, {
        version: 1,
        annexV: null,
        riskActivities: ['heavy-prefabricated', 'burial-sinking-falling'],
        noticeSentOn: '2027-01-04',
        noticeReference: '  SYNTH-NOTICE   0001 ',
        coordinatorAppointedOn: '2027-01-10',
        coordinatorCompany: 'Example Safety Coordination (demo)',
      }),
    );
    expect(changed).toMatchObject({
      startsOn: roof.startsOn,
      workingDays: 8,
      annexV: null,
      riskActivities: ['burial-sinking-falling', 'heavy-prefabricated'],
      noticeReference: 'SYNTH-NOTICE 0001',
      version: 2,
    });
    // The planned days per activity (amendment of 23 December 2026), read back by the supervisor.
    const timed = await json<Coordination>(
      await save(SITE.harbour, {
        version: 2,
        riskActivityDays: { 'heavy-prefabricated': 2, 'burial-sinking-falling': 4 },
      }),
    );
    expect(timed.riskActivityDays).toEqual({
      'burial-sinking-falling': 4,
      'heavy-prefabricated': 2,
    });
    expect(
      (await json<Coordination>(await read(SITE.harbour, supervisor))).riskActivityDays,
    ).toEqual(timed.riskActivityDays);
    // No risk activity at all is recorded as an empty list, not as unknown.
    const none = await json<Coordination>(
      await save(SITE.harbour, { version: 3, riskActivities: [] }),
    );
    expect(none.riskActivities).toEqual([]);
    expect(none.riskActivityDays).toBeNull();
  });

  it('audits each save without the reference, the company or the dates', async () => {
    await save(SITE.harbour, { ...roof, version: 0 });
    await save(SITE.harbour, {
      version: 1,
      noticeSentOn: '2027-01-04',
      noticeReference: 'SYNTH-NOTICE-0001',
      coordinatorCompany: 'Example Safety Coordination (demo)',
    });
    const audit = await env.DB.prepare(
      "SELECT action, resource_type, resource_id, metadata FROM audit_events WHERE action = 'site-coordination.set' ORDER BY rowid",
    ).all<{ action: string; resource_type: string; resource_id: string; metadata: string }>();
    expect(audit.results).toHaveLength(2);
    expect(audit.results[1]).toMatchObject({
      resource_type: 'worksite',
      resource_id: SITE.harbour,
    });
    expect(JSON.parse(audit.results[1]?.metadata ?? '{}')).toEqual({
      version: 2,
      noticeRecorded: true,
      coordinatorRecorded: false,
      personLinked: false,
    });
    const metadata = audit.results.map((row) => row.metadata).join();
    for (const value of ['SYNTH-NOTICE-0001', 'Example Safety', '2027-01-04', '2027-01-20'])
      expect(metadata).not.toContain(value);
  });

  it('refuses a stale version, and replays the same facts without a change', async () => {
    const first = await json<Coordination>(await save(SITE.harbour, { ...roof, version: 0 }));
    const replay = await save(SITE.harbour, { ...roof, version: 0 });
    expect(replay.status).toBe(200);
    expect(await json<Coordination>(replay)).toEqual(first);
    const stale = await save(SITE.harbour, { ...roof, workingDays: 9, version: 0 });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const count = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'site-coordination.set'",
    ).first<{ n: number }>();
    expect(count?.n).toBe(1);
  });

  it('refuses invalid facts with the field named', async () => {
    const cases: [Record<string, unknown>, string][] = [
      [{ surface: '200' }, 'surface'],
      [{ annexV: 'yes' }, 'annexV'],
      [{ riskActivities: ['roofing'] }, 'riskActivities'],
      [{ riskActivities: 'burial-sinking-falling' }, 'riskActivities'],
      [{ riskActivityDays: { roofing: 4 } }, 'riskActivityDays'],
      [{ riskActivityDays: { diving: 0 } }, 'riskActivityDays'],
      [{ workingDays: 0 }, 'workingDays'],
      [{ workingDays: 2.5 }, 'workingDays'],
      [{ peakWorkers: 10_001 }, 'peakWorkers'],
      [{ manDays: -1 }, 'manDays'],
      [{ contractors: 1000 }, 'contractors'],
      [{ startsOn: '2027-02-30' }, 'startsOn'],
      [{ noticeSentOn: 'tomorrow' }, 'noticeSentOn'],
      [{ noticeReference: 'x'.repeat(61) }, 'noticeReference'],
      [{ coordinatorAppointedOn: 20270110 }, 'coordinatorAppointedOn'],
      [{ coordinatorCompany: 'x'.repeat(121) }, 'coordinatorCompany'],
      [{ version: undefined }, 'version'],
      [{ version: -1 }, 'version'],
    ];
    for (const [body, field] of cases) {
      const response = await save(SITE.harbour, { version: 0, ...body });
      expect(response.status, JSON.stringify(body)).toBe(422);
      expect((await json<{ field?: string }>(response)).field).toBe(field);
    }
  });

  it('answers 404 for an unknown site and 409 for an archived one', async () => {
    expect((await save(UNKNOWN, { ...roof, version: 0 })).status).toBe(404);
    expect((await save('not-an-id', { ...roof, version: 0 })).status).toBe(404);
    expect((await read(UNKNOWN)).status).toBe(404);
    const archived = await save(SITE.archived, { ...roof, version: 0 });
    expect(archived.status).toBe(409);
    expect(await reason(archived)).toBe('site-archived');
    // An archived site's facts can still be read.
    expect((await read(SITE.archived)).status).toBe(200);
  });
});

describe('who sees site coordination facts', () => {
  it("lets a supervisor read their own site's facts, and answers 404 for another site", async () => {
    await save(SITE.harbour, { ...roof, version: 0 });
    await save(SITE.yard, { ...roof, version: 0 });
    const own = await read(SITE.harbour, supervisor);
    expect(own.status).toBe(200);
    expect(await json<Coordination>(own)).toMatchObject({ ...roof, version: 1 });
    expect((await read(SITE.yard, supervisor)).status).toBe(404);
    expect((await read(UNKNOWN, supervisor)).status).toBe(404);
  });

  it('refuses workers every read and change, supervisors every change, and anonymous callers', async () => {
    await save(SITE.harbour, { ...roof, version: 0 });
    expect((await read(SITE.harbour, employee)).status).toBe(403);
    for (const cookie of [supervisor, employee]) {
      const refused = await save(SITE.harbour, { ...roof, workingDays: 20, version: 1 }, cookie);
      expect(refused.status).toBe(403);
    }
    expect((await call(path(SITE.harbour))).status).toBe(401);
    expect((await call(path(SITE.harbour), { method: 'PUT', body: { version: 1 } })).status).toBe(
      401,
    );
    const stored = await json<Coordination>(await read(SITE.harbour));
    expect(stored).toMatchObject({ workingDays: 8, version: 1 });
  });
});

// ADR 0046 amendment of 6 December 2026 (owner decision D-a7dc4e58): the coordinator may be
// linked to a worker or member already in Flie, by record identifier only.
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

describe("the coordinator's link to a person in Flie", () => {
  it('links a worker, shows the name, and replaces it with a member', async () => {
    const saved = await save(SITE.harbour, {
      ...roof,
      coordinatorCompany: 'Example Safety Coordination (demo)',
      coordinatorWorkerId: KIM,
      version: 0,
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json<Coordination>(saved)).toMatchObject({
      coordinatorCompany: 'Example Safety Coordination (demo)',
      coordinatorWorkerId: KIM,
      coordinatorMemberId: null,
      coordinatorName: 'Kim Roofer (demo, no login)',
      version: 1,
    });
    // A member link sent alone replaces the worker link; the company stays.
    const member = await json<Coordination>(
      await save(SITE.harbour, { coordinatorMemberId: DEMO.supervisor, version: 1 }),
    );
    expect(member).toMatchObject({
      coordinatorCompany: 'Example Safety Coordination (demo)',
      coordinatorWorkerId: null,
      coordinatorMemberId: DEMO.supervisor,
      version: 2,
    });
    expect(member.coordinatorName).toBe(
      (
        await env.DB.prepare('SELECT display_name FROM users WHERE id = ?')
          .bind(DEMO.supervisor)
          .first<{ display_name: string }>()
      )?.display_name,
    );
    const cleared = await json<Coordination>(
      await save(SITE.harbour, { coordinatorMemberId: null, version: 2 }),
    );
    expect(cleared).toMatchObject({
      coordinatorWorkerId: null,
      coordinatorMemberId: null,
      coordinatorName: null,
      coordinatorCompany: 'Example Safety Coordination (demo)',
    });
  });

  it('refuses an unknown, erased or malformed person, and both kinds at once', async () => {
    await env.DB.prepare(
      "UPDATE workers SET display_name = 'Former worker 1', erased_at = '2026-11-01T00:00:00.000Z', active = 0 WHERE id = ?",
    )
      .bind(KIM)
      .run();
    const cases: [Record<string, unknown>, string, string][] = [
      [{ coordinatorWorkerId: UNKNOWN }, 'coordinatorWorkerId', 'unknown-person'],
      [{ coordinatorWorkerId: KIM }, 'coordinatorWorkerId', 'unknown-person'],
      [{ coordinatorMemberId: UNKNOWN }, 'coordinatorMemberId', 'unknown-person'],
      // A worker's identifier is not a member's.
      [{ coordinatorMemberId: ROBIN }, 'coordinatorMemberId', 'unknown-person'],
      [{ coordinatorWorkerId: 'Kim Roofer' }, 'coordinatorWorkerId', 'record-id'],
      [{ coordinatorMemberId: 42 }, 'coordinatorMemberId', 'record-id'],
      [
        { coordinatorWorkerId: ROBIN, coordinatorMemberId: DEMO.employee },
        'coordinatorMemberId',
        'one-person',
      ],
    ];
    for (const [body, field, why] of cases) {
      const response = await save(SITE.harbour, { version: 0, ...body });
      expect(response.status, JSON.stringify(body)).toBe(422);
      expect(await json<{ field?: string; reason?: string }>(response)).toMatchObject({
        field,
        reason: why,
      });
    }
    expect((await read(SITE.harbour)).status).toBe(200);
    expect((await json<Coordination>(await read(SITE.harbour))).version).toBe(0);
  });

  it("gives the site's supervisor the name only, another site 404 and a worker 403", async () => {
    await save(SITE.harbour, { coordinatorWorkerId: ROBIN, version: 0 });
    await save(SITE.yard, { coordinatorWorkerId: KIM, version: 0 });
    const own = await json<Coordination>(await read(SITE.harbour, supervisor));
    expect(own).toMatchObject({
      coordinatorWorkerId: null,
      coordinatorMemberId: null,
      coordinatorName: 'Robin Worker (demo)',
    });
    expect(JSON.stringify(own)).not.toContain(ROBIN);
    expect((await read(SITE.yard, supervisor)).status).toBe(404);
    // Robin, the linked worker, reads nothing either.
    expect((await read(SITE.harbour, employee)).status).toBe(403);
    for (const cookie of [supervisor, employee]) {
      const refused = await save(SITE.harbour, { coordinatorWorkerId: KIM, version: 1 }, cookie);
      expect(refused.status).toBe(403);
    }
    expect((await json<Coordination>(await read(SITE.harbour))).coordinatorWorkerId).toBe(ROBIN);
  });

  it('replays the same link without a change, refuses a stale one, and audits without the person', async () => {
    const first = await json<Coordination>(
      await save(SITE.harbour, { coordinatorWorkerId: KIM, version: 0 }),
    );
    const replay = await save(SITE.harbour, { coordinatorWorkerId: KIM, version: 0 });
    expect(replay.status).toBe(200);
    expect(await json<Coordination>(replay)).toEqual(first);
    const stale = await save(SITE.harbour, { coordinatorWorkerId: ROBIN, version: 0 });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'site-coordination.set'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(JSON.parse(audit.results[0]?.metadata ?? '{}')).toEqual({
      version: 1,
      noticeRecorded: false,
      coordinatorRecorded: false,
      personLinked: true,
    });
    expect(audit.results[0]?.metadata).not.toContain(KIM);
    expect(audit.results[0]?.metadata).not.toContain('Kim');
  });

  it('clears the link a year after the site was archived, keeping the company', async () => {
    const at = '2025-01-01T00:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "UPDATE worksites SET updated_at = '2025-06-01T00:00:00.000Z' WHERE id = ?",
      ).bind(SITE.archived),
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_worker_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', ?, ?), (?, 'Example Safety Coordination (demo)', ?, ?)",
      ).bind(SITE.archived, KIM, at, SITE.harbour, KIM, at),
    ]);
    const store = new D1RetentionStore(env.DB);
    const now = '2026-12-06T02:00:00.000Z';
    // Archived on 1 June 2025: kept on 31 May 2026, cleared on 2 June 2026.
    expect(await store.clearSpentCoordinatorLinks('2025-05-31T00:00:00.000Z', now, 500)).toBe(0);
    expect(await store.clearSpentCoordinatorLinks('2025-06-02T00:00:00.000Z', now, 500)).toBe(1);
    const rows = await env.DB.prepare(
      'SELECT worksite_id, coordinator_company, coordinator_worker_id, version FROM site_coordination ORDER BY worksite_id',
    ).all();
    expect(rows.results).toEqual([
      {
        worksite_id: SITE.harbour,
        coordinator_company: 'Example Safety Coordination (demo)',
        coordinator_worker_id: KIM,
        version: 1,
      },
      {
        worksite_id: SITE.archived,
        coordinator_company: 'Example Safety Coordination (demo)',
        coordinator_worker_id: null,
        version: 2,
      },
    ]);
  });

  it('keeps the link the days the company chose under Record retention (ADR 0012 amendment of 7 December 2026)', async () => {
    const putPolicy = (cookie: string, body: Record<string, unknown>): Promise<Response> =>
      call('/api/v1/retention-policy', { method: 'PUT', cookie, body });
    expect(await json(await call('/api/v1/retention-policy', { cookie: admin }))).toMatchObject({
      coordinatorLinkDays: 365,
      version: 0,
    });
    expect((await putPolicy(supervisor, { coordinatorLinkDays: 30, version: 0 })).status).toBe(403);
    expect((await putPolicy(employee, { coordinatorLinkDays: 30, version: 0 })).status).toBe(403);
    for (const value of [0, 366, 30.5, '30', null, true]) {
      const refused = await putPolicy(admin, { coordinatorLinkDays: value, version: 0 });
      expect(refused.status).toBe(422);
      expect(await json(refused)).toMatchObject({ field: 'coordinatorLinkDays' });
    }
    // Archived 40 days ago: kept under the default year, cleared once the company chose 30 days.
    const archivedAt = new Date(Date.now() - 40 * 86_400_000).toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE worksites SET updated_at = ? WHERE id = ?').bind(
        archivedAt,
        SITE.archived,
      ),
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_worker_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', ?, ?)",
      ).bind(SITE.archived, KIM, archivedAt),
    ]);
    const linked = async (): Promise<unknown> =>
      env.DB.prepare('SELECT coordinator_worker_id FROM site_coordination WHERE worksite_id = ?')
        .bind(SITE.archived)
        .first('coordinator_worker_id');
    const nightly = (): Promise<void> =>
      worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv(),
      );
    await nightly();
    expect(await linked()).toBe(KIM);
    const saved = await putPolicy(admin, { coordinatorLinkDays: 30, version: 0 });
    expect(await json(saved)).toMatchObject({
      coordinatorLinkDays: 30,
      receiptYears: 7,
      version: 1,
    });
    // Another period saved later keeps the chosen days.
    expect(await json(await putPolicy(admin, { planYears: 2, version: 1 }))).toMatchObject({
      coordinatorLinkDays: 30,
    });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention-policy.update' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(
      audit.results.map(
        (row) => (JSON.parse(row.metadata) as { coordinatorLinkDays: number }).coordinatorLinkDays,
      ),
    ).toEqual([30, 30]);
    await nightly();
    expect(await linked()).toBeNull();
  });

  it('deletes a former worker who is both linked as coordinator and named in a lending note', async () => {
    const formerId = crypto.randomUUID();
    const note = crypto.randomUUID();
    const old = '2020-01-01T00:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, 'Alex Former (demo)', NULL, 0, ?, ?)",
      ).bind(formerId, old, old),
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_worker_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', ?, ?)",
      ).bind(SITE.harbour, formerId, old),
      env.DB.prepare(
        "INSERT INTO lending_notes (id, worker_id, borrower_company_number, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, '0812345603', '2019-06-03', '2019-06-07', ?, ?)",
      ).bind(note, formerId, old, old),
    ]);
    const store = new D1RetentionStore(env.DB);
    await store.deleteEndedRecords('2024-01-01', '2024-01-01T00:00:00.000Z', 50);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM workers WHERE id = ?')
        .bind(formerId)
        .first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare('SELECT worker_id FROM lending_notes WHERE id = ?').bind(note).first(),
    ).toEqual({ worker_id: null });
    expect(
      await env.DB.prepare(
        'SELECT coordinator_worker_id FROM site_coordination WHERE worksite_id = ?',
      )
        .bind(SITE.harbour)
        .first(),
    ).toEqual({ coordinator_worker_id: null });
  });

  it('lets ended-record retention delete a linked former worker, clearing the link first', async () => {
    const formerId = crypto.randomUUID();
    const old = '2020-01-01T00:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, 'Alex Former (demo)', NULL, 0, ?, ?)",
      ).bind(formerId, old, old),
      env.DB.prepare(
        "INSERT INTO site_coordination (worksite_id, coordinator_company, coordinator_worker_id, updated_at) VALUES (?, 'Example Safety Coordination (demo)', ?, ?)",
      ).bind(SITE.harbour, formerId, old),
    ]);
    const store = new D1RetentionStore(env.DB);
    const deleted = await store.deleteEndedRecords('2024-01-01', '2024-01-01T00:00:00.000Z', 50);
    expect(deleted.workers).toBeGreaterThanOrEqual(1);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM workers WHERE id = ?')
        .bind(formerId)
        .first<{ n: number }>(),
    ).toEqual({ n: 0 });
    expect(
      await env.DB.prepare(
        'SELECT coordinator_company, coordinator_worker_id FROM site_coordination WHERE worksite_id = ?',
      )
        .bind(SITE.harbour)
        .first(),
    ).toEqual({
      coordinator_company: 'Example Safety Coordination (demo)',
      coordinator_worker_id: null,
    });
  });
});
