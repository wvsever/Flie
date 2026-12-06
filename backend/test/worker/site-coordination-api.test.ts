import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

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
  workingDays: number | null;
  peakWorkers: number | null;
  manDays: number | null;
  contractors: number | null;
  noticeSentOn: string | null;
  noticeReference: string | null;
  coordinatorAppointedOn: string | null;
  coordinatorCompany: string | null;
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
      workingDays: null,
      peakWorkers: null,
      manDays: null,
      contractors: null,
      noticeSentOn: null,
      noticeReference: null,
      coordinatorAppointedOn: null,
      coordinatorCompany: null,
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
    // No risk activity at all is recorded as an empty list, not as unknown.
    const none = await json<Coordination>(
      await save(SITE.harbour, { version: 2, riskActivities: [] }),
    );
    expect(none.riskActivities).toEqual([]);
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
