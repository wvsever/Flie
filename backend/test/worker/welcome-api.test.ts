import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC44, ADR 0065: a new worker's welcome, recorded by an administrator or a supervisor of a site
// where the newcomer is planned in the published plan, and an agency worker's workstation sheet,
// recorded by an administrator. Audited without the content; in the person's export; gone with
// the person on erasure and with the engagement under retention.
const SITE = {
  /** Supervised by the demo supervisor. */
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  /** Supervised by Lee in these tests. */
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const AGENCY = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d44';
/** A newcomer with the company, starting tomorrow at the harbour. */
const NEWBIE = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e44';
const NEWBIE_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f44';
/** An agency worker, starting tomorrow at the yard, which the demo supervisor does not supervise. */
const TEMP = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e45';
const TEMP_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f45';
const ROBIN_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
/** Lee supervises the yard. */
const LEE_USER = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a44';
const LEE = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e46';
const ZONE = 'Europe/Brussels';

interface Welcome {
  workerId: string;
  engagementId: string;
  startsOn: string;
  agency: boolean;
  record: {
    id: string;
    welcomedOn: string;
    accompaniedById: string | null;
    accompaniedByName: string;
    organiserName: string;
    version: number;
  } | null;
  sheet?: { sheetNumber: string | null; healthSurveillance: string; version: number } | null;
}

const today = (): string => localDateIn(new Date(), ZONE);
const tomorrow = (): string => addDays(today(), 1);

let admin = '';
let supervisor = '';
let employee = '';
let lee = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO employers (id, display_name, own_company, temporary_agency, created_at, updated_at)
       VALUES (?, 'Synthetic Temp Agency (demo)', 0, 1, ?, ?)`,
    ).bind(AGENCY, at, at),
    env.DB.prepare(
      `INSERT INTO workers (id, display_name, user_id, created_at, updated_at)
       VALUES (?, 'Noa Newcomer (synthetic)', NULL, ?, ?), (?, 'Tex Temp (synthetic)', NULL, ?, ?)`,
    ).bind(NEWBIE, at, at, TEMP, at, at),
    env.DB.prepare(
      `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at)
       VALUES (?, ?, ?, ?, NULL, ?, ?), (?, ?, ?, ?, NULL, ?, ?)`,
    ).bind(
      NEWBIE_ENGAGEMENT,
      NEWBIE,
      OWN,
      tomorrow(),
      at,
      at,
      TEMP_ENGAGEMENT,
      TEMP,
      AGENCY,
      tomorrow(),
      at,
      at,
    ),
    // Lee supervises the yard: a site the demo supervisor does not.
    env.DB.prepare(
      `INSERT INTO users (id, display_name, role, status, created_at, updated_at)
       VALUES (?, 'Lee Lead (synthetic)', 'supervisor', 'active', ?, ?)`,
    ).bind(LEE_USER, at, at),
    env.DB.prepare(
      `INSERT INTO workers (id, display_name, user_id, created_at, updated_at)
       VALUES (?, 'Lee Lead (synthetic)', ?, ?, ?)`,
    ).bind(LEE, LEE_USER, at, at),
    env.DB.prepare(
      `INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at)
       VALUES ('6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f46', ?, ?, '2026-01-05', NULL, ?, ?)`,
    ).bind(LEE, OWN, at, at),
    env.DB.prepare(
      `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at)
       VALUES ('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c99', ?, ?, 'supervisor', '2026-01-05', NULL, ?, ?)`,
    ).bind(LEE, SITE.yard, at, at),
    // Crew assignments, so the shifts can be planned.
    env.DB.prepare(
      `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at)
       VALUES (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?), (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?),
         (?, ?, ?, 'crew', '2026-01-05', NULL, ?, ?)`,
    ).bind(
      crypto.randomUUID(),
      NEWBIE,
      SITE.harbour,
      at,
      at,
      crypto.randomUUID(),
      TEMP,
      SITE.yard,
      at,
      at,
      crypto.randomUUID(),
      KIM,
      SITE.yard,
      at,
      at,
    ),
  ]);
  lee = await signIn(LEE_USER);
});

const post = (path: string, body: Record<string, unknown>) =>
  call(`/api/v1${path}`, { method: 'POST', cookie: admin, body });

async function plan(workerId: string, worksiteId: string): Promise<void> {
  const response = await post('/plan/shifts', {
    id: crypto.randomUUID(),
    workerId,
    worksiteId,
    date: tomorrow(),
    startsAt: '07:00',
    endsAt: '15:00',
  });
  expect(response.status, await response.clone().text()).toBe(201);
}

async function publish(): Promise<void> {
  const response = await post('/plan/publish', { mutationId: crypto.randomUUID(), basedOn: null });
  expect(response.status, await response.clone().text()).toBe(201);
}

/** Noa and Robin at the harbour, Tex and Kim at the yard, tomorrow, published. */
async function planTomorrow(): Promise<void> {
  await plan(NEWBIE, SITE.harbour);
  await plan(ROBIN, SITE.harbour);
  await plan(TEMP, SITE.yard);
  await plan(KIM, SITE.yard);
  await publish();
}

const welcomeOf = async (cookie: string, workerId: string): Promise<Welcome | undefined> =>
  (
    await json<{ welcome: Welcome[] }>(
      await call(`/api/v1/ready-check?date=${tomorrow()}`, { cookie }),
    )
  ).welcome.find((entry) => entry.workerId === workerId);

const record = (cookie: string, body: Record<string, unknown>, id = crypto.randomUUID()) =>
  call('/api/v1/welcome-records', {
    method: 'POST',
    cookie,
    body: {
      id,
      engagementId: NEWBIE_ENGAGEMENT,
      accompaniedByWorkerId: ROBIN,
      welcomedOn: today(),
      informationGiven: true,
      ...body,
    },
  });

const sheet = (cookie: string, body: Record<string, unknown>, engagement = TEMP_ENGAGEMENT) =>
  call(`/api/v1/workstation-sheets/${engagement}`, { method: 'PUT', cookie, body });

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

describe("a new worker's welcome", () => {
  it('lets the site supervisor record it under their own name, once, and replays it', async () => {
    await planTomorrow();
    expect(await welcomeOf(supervisor, NEWBIE)).toMatchObject({
      engagementId: NEWBIE_ENGAGEMENT,
      startsOn: tomorrow(),
      agency: false,
      record: null,
    });
    const id = crypto.randomUUID();
    const created = await record(supervisor, {}, id);
    expect(created.status, await created.clone().text()).toBe(201);
    const replay = await record(supervisor, {}, id);
    expect(replay.status).toBe(200);
    expect(await reason(await record(supervisor, { welcomedOn: addDays(today(), -1) }, id))).toBe(
      'mutation-reused',
    );
    const second = await record(admin, {});
    expect(second.status).toBe(409);
    expect(await reason(second)).toBe('welcome-exists');

    const seen = await welcomeOf(admin, NEWBIE);
    expect(seen?.record).toMatchObject({
      id,
      welcomedOn: today(),
      accompaniedById: ROBIN,
      accompaniedByName: 'Robin Worker (demo)',
      organiserName: 'Sam Supervisor (demo)',
      version: 1,
    });
    // An own-company engagement has no workstation sheet.
    expect(seen && 'sheet' in seen).toBe(false);

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'welcome-record'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual(['welcome.recorded']);
    for (const value of [ROBIN, NEWBIE, today()])
      expect(audit.results[0]?.metadata ?? '').not.toContain(value);
  });

  it('refuses workers, other supervisors and unpublished shifts', async () => {
    await plan(NEWBIE, SITE.harbour);
    await plan(ROBIN, SITE.harbour);
    // Not published yet: the draft is the office's, so the supervisor's scope is empty.
    expect((await record(supervisor, {})).status).toBe(404);
    await publish();
    expect((await record(employee, {})).status).toBe(403);
    expect((await call('/api/v1/welcome-records', { method: 'POST', body: {} })).status).toBe(401);
    // Lee supervises only the yard.
    expect((await record(lee, {})).status).toBe(404);
    // An engagement outside the demo supervisor's sites answers like an unknown one.
    expect((await record(supervisor, { engagementId: TEMP_ENGAGEMENT })).status).toBe(404);
    expect((await record(supervisor, { engagementId: crypto.randomUUID() })).status).toBe(404);
    expect(
      await json<{ field?: string }>(await record(supervisor, { engagementId: 'nope', id: 'x' })),
    ).toMatchObject({ field: 'id' });
  });

  it('checks the colleague, the day and the tick', async () => {
    await planTomorrow();
    const field = async (response: Response) => {
      expect(response.status).toBe(422);
      return (await json<{ field?: string; reason?: string }>(response)).reason;
    };
    expect(await field(await record(admin, { accompaniedByWorkerId: NEWBIE }))).toBe('same-worker');
    expect(await field(await record(admin, { accompaniedByWorkerId: crypto.randomUUID() }))).toBe(
      'unknown-worker',
    );
    // Kim is planned at the yard, not at the demo supervisor's site.
    expect(await field(await record(supervisor, { accompaniedByWorkerId: KIM }))).toBe(
      'unknown-worker',
    );
    expect(await field(await record(admin, { welcomedOn: tomorrow() }))).toBe('in-future');
    expect(await field(await record(admin, { informationGiven: false }))).toBe('required');
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(KIM).run();
    const inactive = await record(admin, { accompaniedByWorkerId: KIM });
    expect(inactive.status).toBe(409);
    expect(await reason(inactive)).toBe('colleague-inactive');
  });

  it('withdraws against the version, within the same scope', async () => {
    await planTomorrow();
    const id = crypto.randomUUID();
    expect((await record(supervisor, {}, id)).status).toBe(201);
    const remove = (cookie: string, version: number) =>
      call(`/api/v1/welcome-records/${id}`, { method: 'DELETE', cookie, body: { version } });
    expect((await remove(employee, 1)).status).toBe(403);
    expect(await reason(await remove(supervisor, 2))).toBe('stale-version');
    expect((await remove(supervisor, 1)).status).toBe(200);
    expect((await remove(supervisor, 1)).status).toBe(404);
    expect((await welcomeOf(admin, NEWBIE))?.record).toBeNull();
  });
});

describe("an agency worker's workstation sheet", () => {
  it('takes a number and "health surveillance: unknown" and stores nothing else', async () => {
    await planTomorrow();
    expect((await welcomeOf(admin, TEMP))?.sheet).toBeNull();
    const saved = await sheet(admin, {
      version: 0,
      sheetNumber: 'SYNTH-WS-0001',
      note: 'Works at height on the roof (synthetic)',
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    const stored = await env.DB.prepare('SELECT * FROM workstation_sheets WHERE engagement_id = ?')
      .bind(TEMP_ENGAGEMENT)
      .first();
    expect(stored).toMatchObject({
      sheet_number: 'SYNTH-WS-0001',
      sheet_date: null,
      health_surveillance: 'unknown',
      version: 1,
    });
    expect(JSON.stringify(stored)).not.toContain('roof');
    // The same request again returns the stored sheet; an older version is refused.
    expect((await sheet(admin, { version: 0, sheetNumber: 'SYNTH-WS-0001' })).status).toBe(200);
    expect(await reason(await sheet(admin, { version: 0, sheetNumber: 'SYNTH-WS-0002' }))).toBe(
      'stale-version',
    );
    const changed = await sheet(admin, {
      version: 1,
      sheetNumber: 'SYNTH-WS-0001',
      sheetDate: today(),
      healthSurveillance: 'no',
    });
    expect(changed.status).toBe(200);
    expect((await welcomeOf(admin, TEMP))?.sheet).toMatchObject({
      sheetNumber: 'SYNTH-WS-0001',
      healthSurveillance: 'no',
      version: 2,
    });

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'workstation-sheet'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual([
      'workstation-sheet.recorded',
      'workstation-sheet.changed',
    ]);
    for (const row of audit.results) {
      expect(row.metadata).not.toContain('SYNTH-WS');
      expect(row.metadata).not.toContain('"no"');
    }
  });

  it('records "health surveillance: no" without a sheet number (migration 0097)', async () => {
    await planTomorrow();
    const saved = await sheet(admin, { version: 0, healthSurveillance: 'no' });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect((await welcomeOf(admin, TEMP))?.sheet).toMatchObject({
      sheetNumber: null,
      healthSurveillance: 'no',
      version: 1,
    });
    const stored = await env.DB.prepare(
      'SELECT sheet_number FROM workstation_sheets WHERE engagement_id = ?',
    )
      .bind(TEMP_ENGAGEMENT)
      .first<{ sheet_number: string | null }>();
    expect(stored?.sheet_number).toBeNull();
    // A number, when given, still keeps its length.
    expect(await reason(await sheet(admin, { version: 1, sheetNumber: 'x'.repeat(41) }))).toBe(
      'length',
    );
  });

  it('is for administrators and agency engagements only, and hidden from supervisors', async () => {
    await planTomorrow();
    expect((await sheet(supervisor, { version: 0, sheetNumber: 'WS-1' })).status).toBe(403);
    expect((await sheet(employee, { version: 0, sheetNumber: 'WS-1' })).status).toBe(403);
    const own = await sheet(admin, { version: 0, sheetNumber: 'WS-1' }, ROBIN_ENGAGEMENT);
    expect(own.status).toBe(409);
    expect(await reason(own)).toBe('not-an-agency');
    expect(
      (await sheet(admin, { version: 0, sheetNumber: 'WS-1' }, crypto.randomUUID())).status,
    ).toBe(404);
    expect((await sheet(admin, { version: 0, sheetNumber: 'WS-1' })).status).toBe(200);
    // Lee supervises the yard: a supervisor sees the agency worker's welcome, never the sheet.
    const answer = await call(`/api/v1/ready-check?date=${tomorrow()}`, { cookie: lee });
    const text = await answer.text();
    expect(text).toContain(TEMP_ENGAGEMENT);
    expect(text).not.toContain('WS-1');
    expect(text).not.toContain('healthSurveillance');
    const removed = await call(`/api/v1/workstation-sheets/${TEMP_ENGAGEMENT}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: 1 },
    });
    expect(removed.status).toBe(200);
  });
});

describe('export, erasure and retention', () => {
  /** A former newcomer whose engagement ended long ago, with a welcome and a sheet. */
  async function former(endsOn: string): Promise<{ welcomeId: string }> {
    const at = new Date().toISOString();
    const welcomeId = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare('UPDATE engagements SET starts_on = ?, ends_on = ? WHERE id = ?').bind(
        addDays(endsOn, -30),
        endsOn,
        TEMP_ENGAGEMENT,
      ),
      env.DB.prepare('UPDATE assignments SET starts_on = ?, ends_on = ? WHERE worker_id = ?').bind(
        addDays(endsOn, -30),
        endsOn,
        TEMP,
      ),
      env.DB.prepare(
        `INSERT INTO welcome_records (id, engagement_id, accompanied_by_worker_id, welcomed_on, organiser_user_id, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ).bind(welcomeId, TEMP_ENGAGEMENT, KIM, addDays(endsOn, -30), DEMO.supervisor, at, at),
      env.DB.prepare(
        `INSERT INTO workstation_sheets (engagement_id, sheet_number, health_surveillance, created_at, updated_at)
         VALUES (?, 'SYNTH-WS-OLD', 'yes', ?, ?)`,
      ).bind(TEMP_ENGAGEMENT, at, at),
      env.DB.prepare(
        "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata) VALUES (?, ?, 'welcome.recorded', 'welcome-record', ?, ?, '{}')",
      ).bind(crypto.randomUUID(), DEMO.supervisor, welcomeId, at),
    ]);
    return { welcomeId };
  }

  const count = async (table: string): Promise<number> =>
    (await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first<{ n: number }>())?.n ?? 0;

  it("lists them in the newcomer's, the colleague's and the organiser's export", async () => {
    await former('2026-06-30');
    const exported = async (query: string) =>
      json(await call(`/api/v1/privacy/export?${query}`, { cookie: admin }));
    const temp = (await exported(`workerId=${TEMP}`))['sections'] as Record<string, unknown[]>;
    expect(temp['welcomeRecords']).toEqual([
      expect.objectContaining({ accompaniedBy: 'Kim Roofer (demo, no login)' }),
    ]);
    expect(temp['workstationSheets']).toEqual([
      expect.objectContaining({ sheetNumber: 'SYNTH-WS-OLD', healthSurveillance: 'yes' }),
    ]);
    const sections = async (query: string) =>
      (await exported(query))['sections'] as Record<string, unknown[]>;
    expect((await sections(`workerId=${KIM}`))['welcomesAccompanied']).toHaveLength(1);
    expect((await sections(`userId=${DEMO.supervisor}`))['welcomesOrganised']).toHaveLength(1);
  });

  it('goes with the newcomer on erasure, and stays for the colleague', async () => {
    await former('2026-06-30');
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: TEMP, confirmName: 'Tex Temp (synthetic)' },
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect(await count('welcome_records')).toBe(0);
    expect(await count('workstation_sheets')).toBe(0);
  });

  it('goes with its engagement under the ended-record period', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { endedRecordYears: 1, version },
        })
      ).status,
    ).toBe(200);
    const { welcomeId } = await former(addDays(today(), -800));
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await count('welcome_records')).toBe(0);
    expect(await count('workstation_sheets')).toBe(0);
    expect(
      await env.DB.prepare('SELECT 1 FROM engagements WHERE id = ?').bind(TEMP_ENGAGEMENT).first(),
    ).toBeNull();
    // Its audit event is now about a record that is gone, so the audit period alone keeps it.
    expect(
      await env.DB.prepare('SELECT 1 FROM welcome_records WHERE id = ?').bind(welcomeId).first(),
    ).toBeNull();
  });

  it("lets Lee record the agency worker's welcome at the yard, with a colleague planned there", async () => {
    await planTomorrow();
    const created = await record(lee, {
      engagementId: TEMP_ENGAGEMENT,
      accompaniedByWorkerId: KIM,
    });
    expect(created.status, await created.clone().text()).toBe(201);
    expect((await welcomeOf(lee, TEMP))?.record?.organiserName).toBe('Lee Lead (synthetic)');
  });
});

describe('the welcome of one engagement, for the Workers page', () => {
  const readOne = (cookie: string | undefined, engagement: string) =>
    call(`/api/v1/engagements/${engagement}/welcome`, cookie === undefined ? {} : { cookie });

  it('lets an administrator record and read a welcome for someone not planned at all', async () => {
    // Nothing is planned or published here.
    const before = await readOne(admin, NEWBIE_ENGAGEMENT);
    expect(before.status).toBe(200);
    expect(await json<Welcome>(before)).toEqual({
      workerId: NEWBIE,
      engagementId: NEWBIE_ENGAGEMENT,
      startsOn: tomorrow(),
      agency: false,
      record: null,
    });
    expect((await record(admin, {})).status).toBe(201);
    expect((await json<Welcome>(await readOne(admin, NEWBIE_ENGAGEMENT))).record).toMatchObject({
      welcomedOn: today(),
      accompaniedById: ROBIN,
      accompaniedByName: 'Robin Worker (demo)',
      organiserName: 'Alex Admin (demo)',
      version: 1,
    });
  });

  it('holds the workstation sheet of an agency engagement only', async () => {
    expect(await json<Welcome>(await readOne(admin, TEMP_ENGAGEMENT))).toMatchObject({
      agency: true,
      sheet: null,
    });
    const saved = await sheet(admin, {
      version: 0,
      sheetNumber: 'WPF-7',
      healthSurveillance: 'no',
    });
    expect(saved.status).toBe(200);
    expect((await json<Welcome>(await readOne(admin, TEMP_ENGAGEMENT))).sheet).toEqual({
      sheetNumber: 'WPF-7',
      sheetDate: null,
      healthSurveillance: 'no',
      version: 1,
    });
  });

  it('refuses supervisors, workers and strangers, and does not find an unknown engagement', async () => {
    await planTomorrow();
    expect((await readOne(supervisor, NEWBIE_ENGAGEMENT)).status).toBe(403);
    expect((await readOne(employee, ROBIN_ENGAGEMENT)).status).toBe(403);
    expect((await readOne(undefined, NEWBIE_ENGAGEMENT)).status).toBe(401);
    expect((await readOne(admin, crypto.randomUUID())).status).toBe(404);
  });
});
