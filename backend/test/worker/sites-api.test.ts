import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

const EMPLOYER = {
  own: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01',
  roofing: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};
const ENGAGEMENT = {
  sam: '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f01',
  robin: '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02',
};
const PROJECT = {
  harbour: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01',
  depot: '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a02',
};
const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const ASSIGNMENT = { robinHarbour: '9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c02' };

const yesterday = (): string => localDateIn(new Date(Date.now() - 86_400_000), 'Europe/Brussels');
const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

beforeEach(resetDatabase);

describe('administration is for administrators only', () => {
  const cases = [
    { method: 'GET', path: '/api/v1/employers' },
    { method: 'POST', path: '/api/v1/employers', body: { displayName: 'New Sub (demo)' } },
    { method: 'GET', path: '/api/v1/workers' },
    {
      method: 'POST',
      path: '/api/v1/workers',
      body: { displayName: 'New (demo)', employerId: EMPLOYER.own, startsOn: '2026-02-01' },
    },
    { method: 'PATCH', path: `/api/v1/workers/${WORKER.kim}`, body: { active: false, version: 1 } },
    { method: 'GET', path: '/api/v1/projects' },
    { method: 'POST', path: '/api/v1/projects', body: { label: 'New project (demo)' } },
    { method: 'POST', path: '/api/v1/worksites', body: { label: 'New site (demo)' } },
    {
      method: 'PATCH',
      path: `/api/v1/worksites/${SITE.harbour}`,
      body: { label: 'Renamed', version: 1 },
    },
    {
      method: 'POST',
      path: `/api/v1/worksites/${SITE.yard}/assignments`,
      body: { workerId: WORKER.robin, siteRole: 'crew', startsOn: today() },
    },
    {
      method: 'POST',
      path: `/api/v1/assignments/${ASSIGNMENT.robinHarbour}/end`,
      body: { endsOn: today(), version: 1 },
    },
    {
      method: 'POST',
      path: `/api/v1/engagements/${ENGAGEMENT.robin}/end`,
      body: { endsOn: today(), version: 1 },
    },
  ] as const;

  it.each(cases)('$method $path', async ({ method, path, ...rest }) => {
    const body = 'body' in rest ? rest.body : undefined;
    expect((await call(path, { method, body })).status).toBe(401);
    expect((await call(path, { method, body, cookie: await signIn(DEMO.employee) })).status).toBe(
      403,
    );
    expect((await call(path, { method, body, cookie: await signIn(DEMO.supervisor) })).status).toBe(
      403,
    );
    expect([200, 201]).toContain(
      (await call(path, { method, body, cookie: await signIn(DEMO.admin) })).status,
    );
  });
});

describe('supervisor site scope', () => {
  it('lists only the sites the supervisor supervises today', async () => {
    const cookie = await signIn(DEMO.supervisor);
    const list = await json<{ worksites: { id: string }[] }>(
      await call('/api/v1/worksites', { cookie }),
    );
    expect(list.worksites.map((site) => site.id)).toEqual([SITE.harbour]);
  });

  it('answers 404 for an unassigned site and its crew, as for a site that does not exist', async () => {
    const cookie = await signIn(DEMO.supervisor);
    for (const path of [
      `/api/v1/worksites/${SITE.yard}`,
      `/api/v1/worksites/${SITE.yard}/assignments`,
      `/api/v1/worksites/${SITE.depot}`,
    ]) {
      const response = await call(path, { cookie });
      expect(response.status, path).toBe(404);
    }
    expect(
      (await call('/api/v1/worksites/00000000-0000-4000-8000-000000000000', { cookie })).status,
    ).toBe(404);
  });

  it('shows the crew of a supervised site, from two employers and including a worker without a login', async () => {
    const cookie = await signIn(DEMO.supervisor);
    const crew = await json<{ assignments: { workerName: string; siteRole: string }[] }>(
      await call(`/api/v1/worksites/${SITE.harbour}/assignments`, { cookie }),
    );
    expect(crew.assignments.map((a) => `${a.siteRole}:${a.workerName}`)).toEqual([
      'supervisor:Sam Supervisor (demo)',
      'crew:Kim Roofer (demo, no login)',
      'crew:Robin Worker (demo)',
    ]);
  });

  it('loses site access when the engagement ends, without rewriting assignment history', async () => {
    const admin = await signIn(DEMO.admin);
    const ended = await call(`/api/v1/engagements/${ENGAGEMENT.sam}/end`, {
      method: 'POST',
      body: { endsOn: yesterday(), version: 1 },
      cookie: admin,
    });
    expect(ended.status).toBe(200);

    const supervisor = await signIn(DEMO.supervisor);
    expect(await json(await call('/api/v1/worksites', { cookie: supervisor }))).toEqual({
      worksites: [],
    });
    expect(
      (await call(`/api/v1/worksites/${SITE.harbour}/assignments`, { cookie: supervisor })).status,
    ).toBe(404);

    const history = await env.DB.prepare(
      'SELECT starts_on, ends_on FROM assignments WHERE worker_id = ?',
    )
      .bind(WORKER.sam)
      .first();
    expect(history).toEqual({ starts_on: '2026-01-05', ends_on: null });
  });

  it('cannot change sites it supervises', async () => {
    const cookie = await signIn(DEMO.supervisor);
    const response = await call(`/api/v1/worksites/${SITE.harbour}`, {
      method: 'PATCH',
      body: { label: 'Mine now', version: 1 },
      cookie,
    });
    expect(response.status).toBe(403);
  });
});

describe('a worker sees their own day and company site labels only', () => {
  it('returns the assigned site with its address', async () => {
    const day = await json<{
      date: string;
      worker: { id: string };
      assignments: { siteRole: string; worksite: { id: string; address: string } }[];
    }>(await call('/api/v1/me/day', { cookie: await signIn(DEMO.employee) }));
    expect(day.date).toBe(today());
    expect(day.worker.id).toBe(WORKER.robin);
    // The depot assignment ended in March and the depot is archived: only Harbour Lane remains.
    expect(day.assignments.map((a) => a.worksite.id)).toEqual([SITE.harbour]);
    expect(day.assignments[0]?.worksite.address).toBe('12 Harbour Lane, 9999 Exampletown');
  });

  it('lists labels and coordinates of open sites without addresses, excluding archived ones', async () => {
    const labels = await json<{ sites: Record<string, unknown>[] }>(
      await call('/api/v1/site-labels', { cookie: await signIn(DEMO.employee) }),
    );
    expect(labels.sites.map((site) => site['id']).sort()).toEqual([SITE.harbour, SITE.yard].sort());
    expect(
      labels.sites.every(
        (site) => Object.keys(site).sort().join() === 'id,label,latitude,longitude',
      ),
    ).toBe(true);
  });

  it('cannot read site records or other crews', async () => {
    const cookie = await signIn(DEMO.employee);
    for (const path of [
      '/api/v1/worksites',
      `/api/v1/worksites/${SITE.harbour}`,
      `/api/v1/worksites/${SITE.harbour}/assignments`,
      '/api/v1/workers',
    ]) {
      expect((await call(path, { cookie })).status, path).toBe(403);
    }
  });

  it('reports no worker for an administrator without a worker record', async () => {
    const day = await json(await call('/api/v1/me/day', { cookie: await signIn(DEMO.admin) }));
    expect(day).toMatchObject({ worker: null, assignments: [] });
  });

  it('drops the site from the day when the assignment ends, the worker is deactivated or the site is archived', async () => {
    const admin = await signIn(DEMO.admin);
    const worker = await signIn(DEMO.employee);
    const assignments = async () =>
      (await json<{ assignments: unknown[] }>(await call('/api/v1/me/day', { cookie: worker })))
        .assignments.length;

    await call(`/api/v1/assignments/${ASSIGNMENT.robinHarbour}/end`, {
      method: 'POST',
      body: { endsOn: yesterday(), version: 1 },
      cookie: admin,
    });
    expect(await assignments()).toBe(0);

    await resetDatabase();
    const admin2 = await signIn(DEMO.admin);
    const worker2 = await signIn(DEMO.employee);
    await call(`/api/v1/workers/${WORKER.robin}`, {
      method: 'PATCH',
      body: { active: false, version: 1 },
      cookie: admin2,
    });
    expect(
      (await json<{ assignments: unknown[] }>(await call('/api/v1/me/day', { cookie: worker2 })))
        .assignments,
    ).toEqual([]);

    await resetDatabase();
    const admin3 = await signIn(DEMO.admin);
    const worker3 = await signIn(DEMO.employee);
    await call(`/api/v1/worksites/${SITE.harbour}`, {
      method: 'PATCH',
      body: { state: 'archived', version: 1 },
      cookie: admin3,
    });
    expect(
      (await json<{ assignments: unknown[] }>(await call('/api/v1/me/day', { cookie: worker3 })))
        .assignments,
    ).toEqual([]);
  });
});

describe('archiving', () => {
  it('removes a site from new selections but keeps it readable for administrators', async () => {
    const admin = await signIn(DEMO.admin);
    await call(`/api/v1/worksites/${SITE.yard}`, {
      method: 'PATCH',
      body: { state: 'archived', version: 1 },
      cookie: admin,
    });
    const labels = await json<{ sites: { id: string }[] }>(
      await call('/api/v1/site-labels', { cookie: admin }),
    );
    expect(labels.sites.map((site) => site.id)).toEqual([SITE.harbour]);
    const site = await json(await call(`/api/v1/worksites/${SITE.yard}`, { cookie: admin }));
    expect(site).toMatchObject({ id: SITE.yard, state: 'archived', version: 2 });
    const assign = await call(`/api/v1/worksites/${SITE.yard}/assignments`, {
      method: 'POST',
      body: { workerId: WORKER.robin, siteRole: 'crew', startsOn: today() },
      cookie: admin,
    });
    expect(assign.status).toBe(409);
    expect(await json(assign)).toMatchObject({ reason: 'site-archived' });
  });

  it('refuses new work at a site whose project is archived', async () => {
    const admin = await signIn(DEMO.admin);
    await call(`/api/v1/projects/${PROJECT.harbour}`, {
      method: 'PATCH',
      body: { state: 'archived', version: 1 },
      cookie: admin,
    });
    const assign = await call(`/api/v1/worksites/${SITE.yard}/assignments`, {
      method: 'POST',
      body: { workerId: WORKER.robin, siteRole: 'crew', startsOn: today() },
      cookie: admin,
    });
    expect(await json(assign)).toMatchObject({ reason: 'project-archived' });
    expect(await json(await call('/api/v1/site-labels', { cookie: admin }))).toEqual({ sites: [] });
  });
});

describe('assignment and engagement rules over HTTP', () => {
  it('creates an assignment and records an audit event', async () => {
    const admin = await signIn(DEMO.admin);
    const response = await call(`/api/v1/worksites/${SITE.yard}/assignments`, {
      method: 'POST',
      body: {
        workerId: WORKER.kim,
        siteRole: 'crew',
        startsOn: '2026-02-01',
        endsOn: '2026-02-28',
      },
      cookie: admin,
    });
    expect(response.status).toBe(201);
    const created = await json<{ id: string }>(response);
    const audit = await env.DB.prepare(
      'SELECT action, actor_user_id FROM audit_events WHERE resource_id = ?',
    )
      .bind(created.id)
      .first();
    expect(audit).toEqual({ action: 'assignment.created', actor_user_id: DEMO.admin });
  });

  it.each([
    [
      { workerId: WORKER.robin, siteRole: 'crew', startsOn: '2026-02-01' },
      409,
      'overlapping-assignment',
      SITE.harbour,
    ],
    [
      { workerId: WORKER.robin, siteRole: 'crew', startsOn: '2025-12-01' },
      409,
      'no-engagement',
      SITE.yard,
    ],
    [
      { workerId: WORKER.robin, siteRole: 'crew', startsOn: '2026-03-02', endsOn: '2026-03-01' },
      422,
      'invalid-range',
      SITE.yard,
    ],
    [
      { workerId: WORKER.robin, siteRole: 'boss', startsOn: '2026-03-01' },
      422,
      'unknown-role',
      SITE.yard,
    ],
    [{ workerId: WORKER.robin, siteRole: 'crew', startsOn: '2026-02-30' }, 422, 'date', SITE.yard],
    [
      {
        workerId: '00000000-0000-4000-8000-000000000000',
        siteRole: 'crew',
        startsOn: '2026-03-01',
      },
      422,
      'unknown',
      SITE.yard,
    ],
  ])('refuses %j with %i %s', async (body, status, reason, site) => {
    const response = await call(`/api/v1/worksites/${site}/assignments`, {
      method: 'POST',
      body,
      cookie: await signIn(DEMO.admin),
    });
    expect(response.status).toBe(status);
    expect(await json(response)).toMatchObject({ reason });
  });

  it('keeps one engagement per day per worker and lets a worker change employer over time', async () => {
    const admin = await signIn(DEMO.admin);
    const overlap = await call(`/api/v1/workers/${WORKER.robin}/engagements`, {
      method: 'POST',
      body: { employerId: EMPLOYER.roofing, startsOn: '2026-06-01' },
      cookie: admin,
    });
    expect(await json(overlap)).toMatchObject({ reason: 'overlapping-engagement' });

    await call(`/api/v1/engagements/${ENGAGEMENT.robin}/end`, {
      method: 'POST',
      body: { endsOn: '2026-05-31', version: 1 },
      cookie: admin,
    });
    const next = await call(`/api/v1/workers/${WORKER.robin}/engagements`, {
      method: 'POST',
      body: { employerId: EMPLOYER.roofing, startsOn: '2026-06-01' },
      cookie: admin,
    });
    expect(next.status).toBe(201);
    const end = await call(`/api/v1/engagements/${ENGAGEMENT.robin}/end`, {
      method: 'POST',
      body: { endsOn: '2026-07-01', version: 2 },
      cookie: admin,
    });
    expect(await json(end)).toMatchObject({ reason: 'already-ended' });
  });

  it('adds a subcontractor worker without a login and refuses to link a member twice', async () => {
    const admin = await signIn(DEMO.admin);
    const created = await call('/api/v1/workers', {
      method: 'POST',
      body: {
        displayName: 'Lee Scaffolder (demo)',
        employerId: EMPLOYER.roofing,
        startsOn: '2026-02-01',
      },
      cookie: admin,
    });
    expect(created.status).toBe(201);
    expect(await json(created)).toMatchObject({
      userId: null,
      active: true,
      engagements: [{ employerId: EMPLOYER.roofing, endsOn: null }],
    });

    const duplicate = await call('/api/v1/workers', {
      method: 'POST',
      body: {
        displayName: 'Robin again',
        employerId: EMPLOYER.own,
        startsOn: '2026-02-01',
        userId: DEMO.employee,
      },
      cookie: admin,
    });
    expect(await json(duplicate)).toMatchObject({ reason: 'user-already-linked' });

    const relink = await call(`/api/v1/workers/${WORKER.kim}`, {
      method: 'PATCH',
      body: { userId: DEMO.employee, version: 1 },
      cookie: admin,
    });
    expect(await json(relink)).toMatchObject({ reason: 'user-already-linked' });
  });

  it("starts the company's own employees as employed here, and asks about other employers' (amendment of 4 December 2026)", async () => {
    const admin = await signIn(DEMO.admin);
    const hire = async (employerId: string) =>
      json<{ id: string; engagements: { id: string; version: number; postingStatus: string }[] }>(
        await call('/api/v1/workers', {
          method: 'POST',
          body: { displayName: 'Hired (demo)', employerId, startsOn: '2026-02-01' },
          cookie: admin,
        }),
      );
    const own = await hire(EMPLOYER.own);
    const theirs = await hire(EMPLOYER.roofing);
    expect(own.engagements[0]?.postingStatus).toBe('domestic');
    expect(theirs.engagements[0]?.postingStatus).toBe('unknown');

    // A later engagement follows its own employer, whichever came before.
    const first = theirs.engagements[0];
    if (first === undefined) throw new Error('fixture');
    await call(`/api/v1/engagements/${first.id}/end`, {
      method: 'POST',
      body: { endsOn: '2026-05-31', version: first.version },
      cookie: admin,
    });
    const moved = await call(`/api/v1/workers/${theirs.id}/engagements`, {
      method: 'POST',
      body: { employerId: EMPLOYER.own, startsOn: '2026-06-01' },
      cookie: admin,
    });
    expect(moved.status).toBe(201);
    expect(await json(moved)).toMatchObject({ postingStatus: 'domestic' });

    // Only an administrator adds people or engagements; the body names no posting status.
    const supervisor = await signIn(DEMO.supervisor);
    const refused = await call('/api/v1/workers', {
      method: 'POST',
      body: { displayName: 'Hired (demo)', employerId: EMPLOYER.own, startsOn: '2026-02-01' },
      cookie: supervisor,
    });
    expect(refused.status).toBe(403);
  });

  it('rejects stale versions, bad coordinates and unknown time zones', async () => {
    const admin = await signIn(DEMO.admin);
    expect(
      (
        await call(`/api/v1/worksites/${SITE.yard}`, {
          method: 'PATCH',
          body: { label: 'A', version: 1 },
          cookie: admin,
        })
      ).status,
    ).toBe(200);
    expect(
      (
        await call(`/api/v1/worksites/${SITE.yard}`, {
          method: 'PATCH',
          body: { label: 'B', version: 1 },
          cookie: admin,
        })
      ).status,
    ).toBe(409);
    for (const body of [
      { label: 'X', latitude: 95, longitude: 3 },
      { label: 'X', latitude: 51 },
      { label: 'X', timezone: 'Mars/Base' },
    ]) {
      expect(
        (await call('/api/v1/worksites', { method: 'POST', body, cookie: admin })).status,
      ).toBe(422);
    }
  });

  it('refuses to archive the company itself as an employer', async () => {
    const admin = await signIn(DEMO.admin);
    const response = await call(`/api/v1/employers/${EMPLOYER.own}`, {
      method: 'PATCH',
      body: { state: 'archived', version: 1 },
      cookie: admin,
    });
    expect(await json(response)).toMatchObject({ reason: 'own-company' });
  });

  it('defaults a new site to the company time zone', async () => {
    const admin = await signIn(DEMO.admin);
    const site = await json(
      await call('/api/v1/worksites', {
        method: 'POST',
        body: { label: 'Fresh site (demo)', projectId: PROJECT.harbour },
        cookie: admin,
      }),
    );
    expect(site).toMatchObject({
      timezone: 'Europe/Brussels',
      state: 'active',
      projectId: PROJECT.harbour,
    });
    const archivedProject = await call('/api/v1/worksites', {
      method: 'POST',
      body: { label: 'Late site', projectId: PROJECT.depot },
      cookie: admin,
    });
    expect(await json(archivedProject)).toMatchObject({ reason: 'project-archived' });
  });
});
