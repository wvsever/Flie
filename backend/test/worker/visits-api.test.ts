import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC18 staff visits (ADR 0028): administrators manage, a supervisor of a site of the project
// reads that site's visits, employees are refused; versions and mutation ids as for work orders.

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const OTHER = {
  project: 'c0ffee00-0000-4000-8000-000000000001',
  site: 'c0ffee00-0000-4000-8000-000000000002',
};
const CUSTOMER = 'c0ffee00-0000-4000-8000-0000000000a1';

interface Flag {
  id: string;
  customerName: string;
  note: string;
  createdAt: string;
  resolvedAt: string | null;
}
interface Visit {
  id: string;
  projectId: string;
  worksiteId: string;
  siteLabel: string;
  date: string;
  window: string;
  state: string;
  prepareNote: string | null;
  movedFrom: { date: string; window: string } | null;
  version: number;
  flags: Flag[];
}

let admin = '';
let sam = '';
let robin = '';

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-11-01T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Other project (demo)', ?, ?)",
    ).bind(OTHER.project, at, at),
    env.DB.prepare(
      "INSERT INTO worksites (id, project_id, label, address, timezone, created_at, updated_at) VALUES (?, ?, 'Other site (demo)', '9 Other Road', 'Europe/Brussels', ?, ?)",
    ).bind(OTHER.site, OTHER.project, at, at),
    env.DB.prepare(
      "INSERT INTO customers (id, display_name, email, state, created_by, created_at, updated_at) VALUES (?, 'Ann Customer (demo)', 'ann@example.invalid', 'active', ?, ?, ?)",
    ).bind(CUSTOMER, DEMO.admin, at, at),
  ]);
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

function create(
  fields: Record<string, unknown> = {},
  cookie = admin,
  project = PROJECT,
): Promise<Response> {
  return call(`/api/v1/projects/${project}/visits`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      worksiteId: SITE.harbour,
      date: '2027-01-12',
      window: 'morning',
      state: 'planned',
      ...fields,
    },
  });
}

function act(
  visit: Pick<Visit, 'id' | 'version'>,
  action: Record<string, unknown>,
  cookie = admin,
  mutationId: string = crypto.randomUUID(),
): Promise<Response> {
  return call(`/api/v1/visits/${visit.id}/actions`, {
    method: 'POST',
    cookie,
    body: { mutationId, expectedVersion: visit.version, action },
  });
}

async function expectVisit(response: Response, status = 200): Promise<Visit> {
  expect(response.status, await response.clone().text()).toBe(status);
  return json<Visit>(response);
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

function list(cookie = admin, project = PROJECT): Promise<Response> {
  return call(`/api/v1/projects/${project}/visits`, { cookie });
}

async function addFlag(visitId: string, note = 'Away that day'): Promise<string> {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    'INSERT INTO visit_flags (id, visit_id, customer_id, note, created_at) VALUES (?, ?, ?, ?, ?)',
  )
    .bind(id, visitId, CUSTOMER, note, '2026-12-03T09:00:00.000Z')
    .run();
  return id;
}

describe('creating and listing visits', () => {
  it('creates a visit with the site label and lists it by date and window', async () => {
    const created = await expectVisit(
      await create({ prepareNote: '  Clear the hall  ', state: 'confirmed' }),
      201,
    );
    expect(created).toEqual({
      id: expect.any(String) as string,
      projectId: PROJECT,
      worksiteId: SITE.harbour,
      siteLabel: 'Harbour Lane 12 (demo)',
      date: '2027-01-12',
      window: 'morning',
      state: 'confirmed',
      prepareNote: 'Clear the hall',
      movedFrom: null,
      version: 1,
      flags: [],
    });
    await expectVisit(await create({ date: '2027-01-11', window: 'day' }), 201);
    await expectVisit(await create({ date: '2027-01-12', window: 'afternoon' }), 201);
    const response = await list();
    expect(response.status).toBe(200);
    const { visits } = await json<{ visits: Visit[] }>(response);
    expect(visits.map((v) => `${v.date} ${v.window}`)).toEqual([
      '2027-01-11 day',
      '2027-01-12 morning',
      '2027-01-12 afternoon',
    ]);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'visit.create'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(3);
  });

  it('returns the same visit for a repeated id and refuses the id for another visit', async () => {
    const id = crypto.randomUUID();
    const first = await expectVisit(await create({ id }), 201);
    const again = await expectVisit(await create({ id }), 201);
    expect(again).toEqual(first);
    const other = await create({ id, date: '2027-02-01' });
    expect(other.status).toBe(409);
    expect(await reason(other)).toBe('mutation-reused');
    const rows = await env.DB.prepare('SELECT COUNT(*) AS n FROM visits').first<{ n: number }>();
    expect(rows?.n).toBe(1);
  });

  it('refuses a worksite of another project and invalid input', async () => {
    const elsewhere = await create({ worksiteId: OTHER.site });
    expect(elsewhere.status).toBe(422);
    expect(await json(elsewhere)).toMatchObject({ field: 'worksiteId', reason: 'not-in-project' });
    expect((await create({ worksiteId: SITE.depot })).status).toBe(422);
    expect((await create({ date: '2027-02-30' })).status).toBe(422);
    expect((await create({ window: 'evening' })).status).toBe(422);
    expect((await create({ state: 'done' })).status).toBe(422);
    expect((await create({ prepareNote: 'x'.repeat(501) })).status).toBe(422);
    expect((await create({}, admin, crypto.randomUUID())).status).toBe(404);
  });

  it('refuses a visit on an archived project', async () => {
    const archived = await call(`/api/v1/projects/7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02/visits`, {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        worksiteId: SITE.depot,
        date: '2027-01-12',
        window: 'day',
        state: 'planned',
      },
    });
    expect(archived.status).toBe(409);
    expect(await reason(archived)).toBe('project-archived');
  });
});

describe('who may see and change visits', () => {
  it('lets a supervisor read the visits of the sites they supervise, and nothing else', async () => {
    const harbour = await expectVisit(await create(), 201);
    await expectVisit(await create({ worksiteId: SITE.yard }), 201);
    const own = await list(sam);
    expect(own.status).toBe(200);
    const { visits } = await json<{ visits: Visit[] }>(own);
    expect(visits.map((v) => v.id)).toEqual([harbour.id]);

    // A project where Sam supervises no site.
    await expectVisit(await create({ worksiteId: OTHER.site }, admin, OTHER.project), 201);
    expect((await list(sam, OTHER.project)).status).toBe(404);
    // Supervisors read only.
    expect((await create({}, sam)).status).toBe(403);
    expect((await act(harbour, { type: 'confirm' }, sam)).status).toBe(403);
  });

  it('refuses employees and anonymous requests', async () => {
    const visit = await expectVisit(await create(), 201);
    expect((await list(robin)).status).toBe(403);
    expect((await create({}, robin)).status).toBe(403);
    expect((await act(visit, { type: 'confirm' }, robin)).status).toBe(403);
    expect((await list('')).status).toBe(401);
  });

  it('answers 404 for a visit at a site the supervisor does not supervise', async () => {
    const yard = await expectVisit(await create({ worksiteId: SITE.yard }), 201);
    expect((await act(yard, { type: 'confirm' }, sam)).status).toBe(404);
    expect((await act({ id: crypto.randomUUID(), version: 1 }, { type: 'confirm' })).status).toBe(
      404,
    );
  });
});

describe('visit actions', () => {
  it('confirms, moves with the earlier slot recorded, edits the note and marks done', async () => {
    const planned = await expectVisit(await create(), 201);
    const confirmed = await expectVisit(await act(planned, { type: 'confirm' }));
    expect(confirmed).toMatchObject({ state: 'confirmed', version: 2 });
    const moved = await expectVisit(
      await act(confirmed, { type: 'move', date: '2027-01-14', window: 'morning' }),
    );
    expect(moved).toMatchObject({
      state: 'confirmed',
      date: '2027-01-14',
      window: 'morning',
      movedFrom: { date: '2027-01-12', window: 'morning' },
      version: 3,
    });
    const movedAgain = await expectVisit(
      await act(moved, { type: 'move', date: '2027-01-15', window: 'day' }),
    );
    expect(movedAgain.movedFrom).toEqual({ date: '2027-01-14', window: 'morning' });
    const noted = await expectVisit(
      await act(movedAgain, { type: 'editNote', prepareNote: 'Keep the gate open' }),
    );
    expect(noted.prepareNote).toBe('Keep the gate open');
    const done = await expectVisit(await act(noted, { type: 'done' }));
    expect(done).toMatchObject({ state: 'done', version: 6 });

    const history = await env.DB.prepare(
      'SELECT action, state_before, state_after, date_before, date_after, version_after FROM visit_changes WHERE visit_id = ? ORDER BY version_after',
    )
      .bind(planned.id)
      .all();
    expect(history.results.map((r) => r['action'])).toEqual([
      'create',
      'confirm',
      'move',
      'move',
      'editNote',
      'done',
    ]);
    expect(history.results[2]).toMatchObject({
      date_before: '2027-01-12',
      date_after: '2027-01-14',
    });
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE resource_type = 'visit' AND resource_id = ?",
    )
      .bind(planned.id)
      .first<{ n: number }>();
    expect(audit?.n).toBe(6);
  });

  it('refuses transitions that are not allowed and nothing from done or cancelled', async () => {
    const planned = await expectVisit(await create(), 201);
    const notConfirmed = await act(planned, { type: 'done' });
    expect(notConfirmed.status).toBe(409);
    expect(await reason(notConfirmed)).toBe('invalid-transition');
    const cancelled = await expectVisit(await act(planned, { type: 'cancel' }));
    expect(cancelled.state).toBe('cancelled');
    for (const action of [
      { type: 'confirm' },
      { type: 'move', date: '2027-01-20', window: 'day' },
      { type: 'editNote', prepareNote: 'x' },
      { type: 'done' },
      { type: 'cancel' },
    ]) {
      const refused = await act(cancelled, action);
      expect(refused.status, action.type).toBe(409);
      expect(await reason(refused)).toBe('invalid-transition');
    }
    const confirmed = await expectVisit(await create({ state: 'confirmed' }), 201);
    const reconfirm = await act(confirmed, { type: 'confirm' });
    expect(reconfirm.status).toBe(409);
    const unchanged = await act(confirmed, { type: 'move', date: '2027-01-12', window: 'morning' });
    expect(unchanged.status).toBe(422);
    expect((await act(confirmed, { type: 'teleport' })).status).toBe(422);
  });

  it('replays a repeated mutation id and refuses a stale version', async () => {
    const planned = await expectVisit(await create(), 201);
    const mutationId = crypto.randomUUID();
    const confirmed = await expectVisit(await act(planned, { type: 'confirm' }, admin, mutationId));
    const replayed = await expectVisit(await act(planned, { type: 'confirm' }, admin, mutationId));
    expect(replayed).toEqual(confirmed);
    const reused = await act(confirmed, { type: 'cancel' }, admin, mutationId);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const stale = await act(planned, { type: 'cancel' });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const rows = await env.DB.prepare('SELECT COUNT(*) AS n FROM visit_changes WHERE visit_id = ?')
      .bind(planned.id)
      .first<{ n: number }>();
    expect(rows?.n).toBe(2);
  });
});

describe('customer flags', () => {
  it('shows flags to staff and lets an administrator resolve one, once', async () => {
    const visit = await expectVisit(await create({ state: 'confirmed' }), 201);
    const flagId = await addFlag(visit.id);
    const { visits } = await json<{ visits: Visit[] }>(await list(sam));
    expect(visits[0]?.flags).toEqual([
      {
        id: flagId,
        customerName: 'Ann Customer (demo)',
        note: 'Away that day',
        createdAt: '2026-12-03T09:00:00.000Z',
        resolvedAt: null,
      },
    ]);

    const resolve = (cookie: string, mutationId: string): Promise<Response> =>
      call(`/api/v1/visit-flags/${flagId}/resolve`, {
        method: 'POST',
        cookie,
        body: { mutationId },
      });
    const mutationId = crypto.randomUUID();
    expect((await resolve(sam, mutationId)).status).toBe(403);
    expect((await resolve(robin, mutationId)).status).toBe(403);
    const resolved = await resolve(admin, mutationId);
    expect(resolved.status).toBe(200);
    const flag = await json<Flag>(resolved);
    expect(flag).toMatchObject({ id: flagId, resolvedAt: expect.any(String) as string });
    expect(await json<Flag>(await resolve(admin, mutationId))).toEqual(flag);
    const twice = await resolve(admin, crypto.randomUUID());
    expect(twice.status).toBe(409);
    expect(await reason(twice)).toBe('already-resolved');

    const other = await addFlag(visit.id, 'Second');
    const reused = await call(`/api/v1/visit-flags/${other}/resolve`, {
      method: 'POST',
      cookie: admin,
      body: { mutationId },
    });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    expect(
      (
        await call(`/api/v1/visit-flags/${crypto.randomUUID()}/resolve`, {
          method: 'POST',
          cookie: admin,
          body: { mutationId: crypto.randomUUID() },
        })
      ).status,
    ).toBe(404);
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'visit-flag.resolve'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(1);
    // Resolving changes nothing on the visit.
    const after = await json<{ visits: Visit[] }>(await list());
    expect(after.visits[0]).toMatchObject({ state: 'confirmed', version: 1 });
  });
});
