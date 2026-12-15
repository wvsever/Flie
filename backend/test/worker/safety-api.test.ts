import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC8, ADR 0039: safety qualifications recorded by administrators as references and days, never
// copies; which kinds a site requires is the company's choice. Supervisors read validity for
// their own sites, workers read their own records, and nothing here blocks time or planning.
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
  kim: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03',
};
const SITE = {
  // Sam supervises Harbour Lane 12; Robin and Kim are its crew.
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  // Nobody is assigned to the yard.
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
  // Archived.
  depot: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
};
const UNKNOWN = '00000000-0000-4000-8000-000000000000';

interface Qualification {
  id: string;
  workerId: string;
  kind: string;
  label: string | null;
  issuer: string | null;
  reference: string | null;
  obtainedOn: string;
  validUntil: string | null;
  exemptionReason: string | null;
  withdrawnOn: string | null;
  version: number;
}
interface Requirements {
  worksiteId: string;
  kinds: string[];
  version: number;
}
interface SiteSafety extends Requirements {
  crew: { workerId: string; workerName: string; qualifications: Record<string, unknown>[] }[];
}

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const height = {
  workerId: WORKER.robin,
  kind: 'work-at-height',
  issuer: 'Synthetic Training Centre',
  reference: 'SYNTH-H-0001',
  obtainedOn: '2025-03-01',
  validUntil: '2028-02-29',
};

const add = (body: Record<string, unknown>, cookie = admin, id = crypto.randomUUID()) =>
  call('/api/v1/safety-qualifications', { method: 'POST', cookie, body: { id, ...body } });

async function created(response: Response, status = 201): Promise<Qualification> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ qualification: Qualification }>(response)).qualification;
}

const patch = (id: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1/safety-qualifications/${id}`, { method: 'PATCH', cookie, body });

const require_ = (site: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1/worksites/${site}/safety-requirements`, { method: 'PUT', cookie, body });

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

describe('safety qualifications', () => {
  it('records a qualification and an exemption, lists them and audits without the values', async () => {
    const record = await created(await add(height));
    expect(record).toMatchObject({ kind: 'work-at-height', version: 1, withdrawnOn: null });
    const exemption = await created(
      await add({
        workerId: WORKER.kim,
        kind: 'basic-safety',
        obtainedOn: '2026-01-05',
        exemptionReason: 'Synthetic: equivalent training abroad, per the adviser',
      }),
    );
    expect(exemption.exemptionReason).not.toBeNull();

    const all = await json<{ qualifications: Qualification[]; requirements: Requirements[] }>(
      await call('/api/v1/safety', { cookie: admin }),
    );
    expect(all.qualifications.map((q) => q.kind).sort()).toEqual([
      'basic-safety',
      'work-at-height',
    ]);
    expect(all.requirements).toEqual([]);

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'safety.qualification-added'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(2);
    const trail = audit.results.map((r) => r.metadata).join();
    expect(trail).not.toContain('SYNTH');
    expect(trail).not.toContain('Synthetic');
  });

  it('refuses an exemption with a reference, an unnamed other and dates in the wrong order', async () => {
    const invalid = async (body: Record<string, unknown>) => {
      const response = await add(body);
      expect(response.status).toBe(422);
      return (await json<{ field?: string }>(response)).field;
    };
    expect(await invalid({ ...height, exemptionReason: 'Adviser says so' })).toBe('issuer');
    expect(await invalid({ ...height, kind: 'other' })).toBe('label');
    expect(await invalid({ ...height, kind: 'welding' })).toBe('kind');
    expect(await invalid({ ...height, validUntil: '2020-01-01' })).toBe('validUntil');
    expect(await invalid({ ...height, obtainedOn: null })).toBe('obtainedOn');
  });

  it('replays a repeated create and refuses a reused id', async () => {
    const id = crypto.randomUUID();
    const first = await created(await add(height, admin, id));
    const again = await add(height, admin, id);
    expect(again.status).toBe(200);
    expect((await json<{ replayed: boolean }>(again)).replayed).toBe(true);
    expect((await add({ ...height, kind: 'first-aid' }, admin, id)).status).toBe(409);
    const count = await env.DB.prepare(
      'SELECT count(*) AS n FROM safety_qualifications WHERE worker_id = ?',
    )
      .bind(first.workerId)
      .first('n');
    expect(count).toBe(1);
  });

  it('corrects against the version read, refuses a stale one, and withdraws', async () => {
    const record = await created(await add(height));
    const changed = await patch(record.id, { version: 1, validUntil: '2027-12-31' });
    expect(changed.status).toBe(200);
    expect(await json<Qualification>(changed)).toMatchObject({
      validUntil: '2027-12-31',
      version: 2,
    });
    const stale = await patch(record.id, { version: 1, reference: 'SYNTH-H-0002' });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    expect((await patch(record.id, { version: 2, withdrawnOn: '2026-12-01' })).status).toBe(200);
    expect(await reason(await patch(record.id, { version: 3, reference: 'X' }))).toBe('withdrawn');
    const all = await json<{ qualifications: Qualification[] }>(
      await call('/api/v1/safety', { cookie: admin }),
    );
    expect(all.qualifications).toEqual([]);
  });

  it('refuses unknown workers and records with 404', async () => {
    expect((await add({ ...height, workerId: UNKNOWN })).status).toBe(404);
    expect((await patch(UNKNOWN, { version: 1 })).status).toBe(404);
    expect((await patch('not-a-uuid', { version: 1 })).status).toBe(404);
    expect((await require_(UNKNOWN, { version: 0, kinds: [] })).status).toBe(404);
    expect((await call(`/api/v1/worksites/${UNKNOWN}/safety`, { cookie: admin })).status).toBe(404);
  });

  it('keeps recording and changing records for administrators only', async () => {
    const record = await created(await add(height));
    for (const cookie of [supervisor, worker]) {
      expect((await call('/api/v1/safety', { cookie })).status).toBe(403);
      expect((await add(height, cookie)).status).toBe(403);
      expect((await patch(record.id, { version: 1, reference: 'X' }, cookie)).status).toBe(403);
      expect((await require_(SITE.harbour, { version: 0, kinds: [] }, cookie)).status).toBe(403);
    }
    expect((await call('/api/v1/safety')).status).toBe(401);
  });
});

describe('what a site requires', () => {
  it('sets the kinds with a version, replays the same set and refuses a stale one', async () => {
    const first = await require_(SITE.harbour, {
      version: 0,
      kinds: ['work-at-height', 'basic-safety'],
    });
    expect(first.status).toBe(200);
    // Kept in the fixed order.
    expect(await json<Requirements>(first)).toEqual({
      worksiteId: SITE.harbour,
      kinds: ['basic-safety', 'work-at-height'],
      version: 1,
    });
    const replay = await require_(SITE.harbour, {
      version: 0,
      kinds: ['basic-safety', 'work-at-height'],
    });
    expect((await json<Requirements>(replay)).version).toBe(1);
    expect(await reason(await require_(SITE.harbour, { version: 0, kinds: ['crane'] }))).toBe(
      'stale-version',
    );
    expect((await require_(SITE.harbour, { version: 1, kinds: ['crane'] })).status).toBe(200);
    expect((await require_(SITE.harbour, { version: 2, kinds: ['other'] })).status).toBe(422);
    expect((await require_(SITE.harbour, { version: 2, kinds: ['crane', 'crane'] })).status).toBe(
      422,
    );
    expect(await reason(await require_(SITE.depot, { version: 0, kinds: ['crane'] }))).toBe(
      'site-archived',
    );
    const audit = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'safety.requirements-set'",
    ).first('n');
    expect(audit).toBe(2);
  });

  it("shows a site's supervisor the crew's validity, not references, and nothing of other sites", async () => {
    await created(await add(height));
    await created(
      await add({
        workerId: WORKER.kim,
        kind: 'basic-safety',
        obtainedOn: '2026-01-05',
        exemptionReason: 'Synthetic: adviser',
      }),
    );
    await require_(SITE.harbour, { version: 0, kinds: ['basic-safety', 'work-at-height'] });

    const response = await call(`/api/v1/worksites/${SITE.harbour}/safety`, {
      cookie: supervisor,
    });
    expect(response.status).toBe(200);
    const site = await json<SiteSafety>(response);
    expect(site.kinds).toEqual(['basic-safety', 'work-at-height']);
    expect(site.crew.map((member) => member.workerId).sort()).toEqual(
      [WORKER.sam, WORKER.robin, WORKER.kim].sort(),
    );
    const robin = site.crew.find((member) => member.workerId === WORKER.robin);
    expect(robin?.qualifications).toEqual([
      {
        kind: 'work-at-height',
        obtainedOn: '2025-03-01',
        validUntil: '2028-02-29',
        exempt: false,
      },
    ]);
    const kim = site.crew.find((member) => member.workerId === WORKER.kim);
    expect(kim?.qualifications[0]).toMatchObject({ kind: 'basic-safety', exempt: true });
    const text = JSON.stringify(site);
    expect(text).not.toContain('SYNTH');
    expect(text).not.toContain('Synthetic');

    // An unassigned site and an unknown site look the same to the supervisor; a worker is refused.
    expect(
      (await call(`/api/v1/worksites/${SITE.yard}/safety`, { cookie: supervisor })).status,
    ).toBe(404);
    expect(
      (await call(`/api/v1/worksites/${SITE.harbour}/safety`, { cookie: worker })).status,
    ).toBe(403);
  });
});

describe("a worker's own records", () => {
  it('shows each member their own records in full and nobody else’s', async () => {
    await created(await add(height));
    await created(
      await add({
        workerId: WORKER.kim,
        kind: 'first-aid',
        reference: 'SYNTH-FA-KIM',
        obtainedOn: '2026-01-05',
      }),
    );
    const mine = await json<{ qualifications: Qualification[] }>(
      await call('/api/v1/me/safety-qualifications', { cookie: worker }),
    );
    expect(mine.qualifications).toHaveLength(1);
    expect(mine.qualifications[0]).toMatchObject({ reference: 'SYNTH-H-0001' });
    expect(JSON.stringify(mine)).not.toContain('SYNTH-FA-KIM');
    const sams = await json<{ qualifications: Qualification[] }>(
      await call('/api/v1/me/safety-qualifications', { cookie: supervisor }),
    );
    expect(sams.qualifications).toEqual([]);
    // The administrator has no worker record in the demo: an empty list.
    const admins = await json<{ qualifications: Qualification[] }>(
      await call('/api/v1/me/safety-qualifications', { cookie: admin }),
    );
    expect(admins.qualifications).toEqual([]);
  });
});

describe('BC8 acceptance: a warning never blocks', () => {
  it('plans a worker without the required qualification and records their hours', async () => {
    // Harbour Lane requires working at height; Robin's training ended.
    await require_(SITE.harbour, { version: 0, kinds: ['work-at-height'] });
    await created(await add({ ...height, obtainedOn: '2020-01-01', validUntil: '2023-01-01' }));

    const tomorrow = addDays(localDateIn(new Date(), 'Europe/Brussels'), 1);
    const planned = await call('/api/v1/plan/shifts', {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        workerId: WORKER.robin,
        worksiteId: SITE.harbour,
        date: tomorrow,
        startsAt: '07:00',
        endsAt: '12:00',
      },
    });
    expect(planned.status).toBe(201);

    const started = await call('/api/v1/me/time-events', {
      method: 'POST',
      cookie: worker,
      body: {
        id: crypto.randomUUID(),
        type: 'start',
        occurredAt: new Date(Date.now() - 10 * 60_000).toISOString(),
        worksiteId: SITE.harbour,
      },
    });
    expect(started.status).toBe(201);
  });
});

// ADR 0039, amendment of 5 December 2026: whether a site is a temporary or mobile construction
// site, set in one tap by an administrator or the site's supervisor, unknown until then.
describe('temporary or mobile construction site', () => {
  const answer = (site: string, value: unknown, cookie = admin) =>
    call(`/api/v1/worksites/${site}/temporary-mobile`, {
      method: 'PUT',
      cookie,
      body: { answer: value },
    });
  const siteView = async (site: string) =>
    json<SiteSafety & { temporaryMobile: string }>(
      await call(`/api/v1/worksites/${site}/safety`, { cookie: admin }),
    );
  const audits = () =>
    env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'safety.temporary-mobile-set'",
    ).first('n');

  it('is unknown by default, set by an administrator and replayed without a change', async () => {
    expect((await siteView(SITE.yard)).temporaryMobile).toBe('unknown');
    const set = await answer(SITE.yard, 'yes');
    expect(set.status).toBe(200);
    expect(await json(set)).toEqual({ worksiteId: SITE.yard, answer: 'yes' });
    expect((await answer(SITE.yard, 'yes')).status).toBe(200);
    expect(await audits()).toBe(1);
    expect((await siteView(SITE.yard)).temporaryMobile).toBe('yes');
    const all = await json<{ temporaryMobile: unknown[] }>(
      await call('/api/v1/safety', { cookie: admin }),
    );
    expect(all.temporaryMobile).toEqual([{ worksiteId: SITE.yard, answer: 'yes' }]);

    // Back to unknown removes the answer.
    expect((await answer(SITE.yard, 'unknown')).status).toBe(200);
    expect((await siteView(SITE.yard)).temporaryMobile).toBe('unknown');
    expect(await audits()).toBe(2);
    expect((await answer(SITE.yard, 'maybe')).status).toBe(422);
    expect((await answer(UNKNOWN, 'yes')).status).toBe(404);
    expect(await reason(await answer(SITE.depot, 'no'))).toBe('site-archived');
  });

  it("lets the site's supervisor set it, and refuses another site's supervisor and a worker", async () => {
    expect((await answer(SITE.harbour, 'no', supervisor)).status).toBe(200);
    expect((await siteView(SITE.harbour)).temporaryMobile).toBe('no');
    // Sam supervises Harbour Lane only: the yard is refused, as it is for a worker everywhere.
    expect((await answer(SITE.yard, 'yes', supervisor)).status).toBe(403);
    expect((await answer(SITE.harbour, 'yes', worker)).status).toBe(403);
    expect((await answer(SITE.yard, 'yes', worker)).status).toBe(403);
    expect((await siteView(SITE.harbour)).temporaryMobile).toBe('no');
    expect((await siteView(SITE.yard)).temporaryMobile).toBe('unknown');
    expect(
      (
        await call(`/api/v1/worksites/${SITE.yard}/temporary-mobile`, {
          method: 'PUT',
          body: { answer: 'yes' },
        })
      ).status,
    ).toBe(401);
  });

  it("gives each crew member's first day on a construction site, from planned and recorded days", async () => {
    const tomorrow = addDays(localDateIn(new Date(), 'Europe/Brussels'), 1);
    const plan = (date: string) =>
      call('/api/v1/plan/shifts', {
        method: 'POST',
        cookie: admin,
        body: {
          id: crypto.randomUUID(),
          workerId: WORKER.robin,
          worksiteId: SITE.harbour,
          date,
          startsAt: '07:00',
          endsAt: '12:00',
        },
      });
    expect((await plan(tomorrow)).status).toBe(201);
    const robin = async () =>
      (await siteView(SITE.harbour)).crew.find((member) => member.workerId === WORKER.robin);
    // Not a construction site yet: no first day.
    expect(await robin()).toMatchObject({ firstSiteDay: null });
    await answer(SITE.harbour, 'yes');
    expect(await robin()).toMatchObject({ firstSiteDay: tomorrow });

    // A recorded start today comes before the planned day.
    const started = await call('/api/v1/me/time-events', {
      method: 'POST',
      cookie: worker,
      body: {
        id: crypto.randomUUID(),
        type: 'start',
        occurredAt: new Date(Date.now() - 10 * 60_000).toISOString(),
        worksiteId: SITE.harbour,
      },
    });
    expect(started.status).toBe(201);
    const today = localDateIn(new Date(Date.now() - 10 * 60_000), 'Europe/Brussels');
    expect(await robin()).toMatchObject({ firstSiteDay: today });

    // A site the company requires basic safety training on counts as well.
    await answer(SITE.harbour, 'unknown');
    expect(await robin()).toMatchObject({ firstSiteDay: null });
    await require_(SITE.harbour, { version: 0, kinds: ['basic-safety'] });
    expect(await robin()).toMatchObject({ firstSiteDay: today });
    expect(await robin()).toMatchObject({ firstDayHere: today });

    // Owner decision of 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4): a first day
    // per worker and site as well, for the site information of art. 50bis, § 4 on each new site.
    // A later shift at another construction site keeps the worker's first day, with its own.
    const later = addDays(tomorrow, 7);
    await answer(SITE.yard, 'yes');
    await env.DB.prepare(
      `INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
       SELECT ?1, ?2, ?3, ?4, '07:00', '12:00', id, '2026-01-01T00:00:00.000Z' FROM users LIMIT 1`,
    )
      .bind(crypto.randomUUID(), WORKER.robin, SITE.yard, later)
      .run();
    expect(await robin()).toMatchObject({ firstSiteDay: today, firstDayHere: today });
    const all = await json<{ firstSiteDays: unknown[]; siteFirstDays: unknown[] }>(
      await call('/api/v1/safety', { cookie: admin }),
    );
    expect(all.firstSiteDays).toEqual([{ workerId: WORKER.robin, firstDay: today }]);
    expect(all.siteFirstDays).toEqual(
      [
        { workerId: WORKER.robin, worksiteId: SITE.harbour, firstDay: today },
        { workerId: WORKER.robin, worksiteId: SITE.yard, firstDay: later },
      ].sort((a, b) => a.worksiteId.localeCompare(b.worksiteId)),
    );
  });
});

// Amendment of 5 December 2026, points 4 and 5: the ground picked for an exemption from basic
// safety training, and whether the company marked a worker as a PC 124 blue-collar worker.
describe('exemption grounds and the PC 124 profile', () => {
  const exemption = {
    workerId: WORKER.kim,
    kind: 'basic-safety',
    obtainedOn: '2026-01-05',
    exemptionReason: 'Five years of site experience in the last ten',
  };
  const profile = (id: string, body: Record<string, unknown>, cookie = admin) =>
    call(`/api/v1/workers/${id}/safety-profile`, { method: 'PUT', cookie, body });
  const profiles = async () =>
    (await json<{ profiles: unknown[] }>(await call('/api/v1/safety', { cookie: admin }))).profiles;
  const audits = () =>
    env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'safety.profile-set'",
    ).first('n');

  it('records the ground of an exemption, and refuses an unknown one or one without an exemption', async () => {
    const record = await created(await add({ ...exemption, exemptionGround: 'experience' }));
    expect(record).toMatchObject({ exemptionGround: 'experience' });
    const invalid = async (body: Record<string, unknown>) => {
      const response = await add(body);
      expect(response.status).toBe(422);
      return (await json<{ field?: string }>(response)).field;
    };
    expect(await invalid({ ...exemption, exemptionGround: 'adviser-says-so' })).toBe(
      'exemptionGround',
    );
    expect(await invalid({ ...height, exemptionGround: 'experience' })).toBe('exemptionGround');
    expect(await invalid({ ...exemption, kind: 'first-aid', exemptionGround: 'experience' })).toBe(
      'exemptionGround',
    );
    // A record without a ground keeps none.
    const plain = await created(await add({ ...exemption, workerId: WORKER.robin }));
    expect(plain).toMatchObject({ exemptionGround: null });
  });

  // Owner decision of 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4): art. 6's fifth
  // ground (agency workers, agreement of 4 December 2014, art. 3), stored past migration 0090.
  it('records the agency-work ground of the PC 124 agreement, art. 6', async () => {
    const record = await created(
      await add({ ...exemption, exemptionGround: 'agency-safety-pass' }),
    );
    expect(record).toMatchObject({ exemptionGround: 'agency-safety-pass' });
    expect(
      await env.DB.prepare('SELECT exemption_ground AS g FROM safety_qualifications WHERE id = ?')
        .bind((record as { id: string }).id)
        .first('g'),
    ).toBe('agency-safety-pass');
  });

  it('marks a worker as PC 124 blue-collar for administrators only, idempotently', async () => {
    expect(await profiles()).toEqual([]);
    const marked = { pc124BlueCollar: true, sectorEntryOn: '2012-09-03' };
    const set = await profile(WORKER.robin, marked);
    expect(set.status).toBe(200);
    expect(await json(set)).toEqual({ workerId: WORKER.robin, ...marked });
    expect((await profile(WORKER.robin, marked)).status).toBe(200);
    expect(await audits()).toBe(1);
    expect(await profiles()).toEqual([{ workerId: WORKER.robin, ...marked }]);
    // The day of entry is optional.
    const without = await profile(WORKER.robin, { pc124BlueCollar: true, sectorEntryOn: '' });
    expect(without.status).toBe(200);
    expect(await audits()).toBe(2);

    const bad = { pc124BlueCollar: true, sectorEntryOn: '3 May' };
    expect((await profile(WORKER.robin, { pc124BlueCollar: 'yes' })).status).toBe(422);
    expect((await profile(WORKER.robin, bad)).status).toBe(422);
    expect((await profile(UNKNOWN, { pc124BlueCollar: true })).status).toBe(404);
    expect((await profile(WORKER.robin, { pc124BlueCollar: false }, supervisor)).status).toBe(403);
    expect((await profile(WORKER.robin, { pc124BlueCollar: false }, worker)).status).toBe(403);
    expect(await profiles()).toEqual([
      { workerId: WORKER.robin, pc124BlueCollar: true, sectorEntryOn: null },
    ]);
  });
});
