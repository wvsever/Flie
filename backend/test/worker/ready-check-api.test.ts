import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC11, ADR 0032 amendment: what the ready-to-start check reads for one day. Administrators read
// the draft for every site; a supervisor the published plan for the sites they supervise only,
// scoped by their own assignments; workers nothing. The dossier comes without references.
const SITE = {
  /** Supervised by the demo supervisor. */
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  /** Supervised by someone else in these tests. */
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const ZONE = 'Europe/Brussels';

interface Answer {
  date: string;
  plan: 'draft' | 'published';
  unpublished: boolean;
  shifts: { workerId: string; workerName: string; worksiteId: string; worksiteLabel: string }[];
  workers: { id: string; engagements: { postingStatus: string; ownCompany: boolean }[] }[];
  documents: Record<string, unknown>[];
  worksites: { id: string }[];
  permits: { worksiteId: string }[];
}

const today = (): string => localDateIn(new Date(), ZONE);
const tomorrow = (): string => addDays(today(), 1);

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
  // Kim also works at the yard, and supervises it: a site the demo supervisor does not.
  await env.DB.prepare(
    `INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at)
     VALUES (?1, ?2, ?3, 'supervisor', '2026-01-05', NULL, '2026-01-05T08:00:00Z', '2026-01-05T08:00:00Z')`,
  )
    .bind('9d6a5b8f-2c7e-4f4a-8b5d-6e7f8a9b0c99', KIM, SITE.yard)
    .run();
});

const post = (path: string, body: Record<string, unknown>) =>
  call(`/api/v1${path}`, { method: 'POST', cookie: admin, body });

async function plan(workerId: string, worksiteId: string, startsAt = '07:00'): Promise<void> {
  const response = await post('/plan/shifts', {
    id: crypto.randomUUID(),
    workerId,
    worksiteId,
    date: tomorrow(),
    startsAt,
    endsAt: startsAt === '07:00' ? '12:00' : '17:00',
  });
  expect(response.status, await response.clone().text()).toBe(201);
}

async function publish(): Promise<void> {
  const response = await post('/plan/publish', { mutationId: crypto.randomUUID(), basedOn: null });
  expect(response.status, await response.clone().text()).toBe(201);
}

const read = (cookie: string, date = tomorrow()) =>
  call(`/api/v1/ready-check?date=${date}`, { cookie });

describe('the ready-to-start check reads', () => {
  it('gives an administrator the draft for every site, with whether it is published', async () => {
    await plan(ROBIN, SITE.harbour);
    await plan(KIM, SITE.yard);
    const response = await read(admin);
    expect(response.status).toBe(200);
    const answer = await json<Answer>(response);
    expect(answer).toMatchObject({ date: tomorrow(), plan: 'draft', unpublished: true });
    expect(answer.shifts.map((shift) => [shift.workerId, shift.worksiteId]).sort()).toEqual(
      [
        [KIM, SITE.yard],
        [ROBIN, SITE.harbour],
      ].sort(),
    );
    expect(answer.worksites.map((site) => site.id).sort()).toEqual(
      [SITE.harbour, SITE.yard].sort(),
    );
    // Kim works for the roofing subcontractor: the posting question stays open for the office.
    expect(
      answer.workers.map((worker) => [worker.id, worker.engagements[0]?.ownCompany]).sort(),
    ).toEqual(
      [
        [KIM, false],
        [ROBIN, true],
      ].sort(),
    );
    await publish();
    expect((await json<Answer>(await read(admin))).unpublished).toBe(false);
  });

  it("gives a supervisor only the published plan at their own sites, never another supervisor's", async () => {
    await plan(ROBIN, SITE.harbour);
    await plan(KIM, SITE.yard);
    // Nothing published yet: the draft is the office's.
    const before = await json<Answer>(await read(supervisor));
    expect(before).toMatchObject({ plan: 'published', unpublished: false, shifts: [] });
    expect(before.workers).toEqual([]);
    await publish();
    // A shift planned after publishing stays in the draft.
    await plan(KIM, SITE.harbour, '13:00');
    const answer = await json<Answer>(await read(supervisor));
    expect(answer.shifts).toEqual([
      expect.objectContaining({ workerId: ROBIN, worksiteId: SITE.harbour }),
    ]);
    expect(answer.workers.map((worker) => worker.id)).toEqual([ROBIN]);
    expect(answer.worksites.map((site) => site.id)).toEqual([SITE.harbour]);
    const text = JSON.stringify(answer);
    expect(text).not.toContain(SITE.yard);
    expect(text).not.toContain(KIM);
  });

  it('gives a supervisor the dossier entries the check needs, without references or notes', async () => {
    for (const document of [
      {
        kind: 'limosa',
        reference: 'SYNTH-LIMOSA-0001',
        issuingCountry: null,
        validFrom: '2026-10-01',
        validUntil: '2027-03-31',
        note: 'Synthetic note',
      },
      {
        kind: 'qualification',
        label: 'VCA basic (synthetic)',
        reference: 'SYNTH-VCA-0001',
        validFrom: '2025-01-01',
        validUntil: '2026-06-30',
      },
      {
        kind: 'work-permit',
        reference: 'SYNTH-WP-0001',
        validFrom: '2026-01-01',
        validUntil: null,
      },
    ]) {
      const response = await post('/dossier-documents', {
        id: crypto.randomUUID(),
        workerId: ROBIN,
        ...document,
      });
      expect(response.status, await response.clone().text()).toBe(201);
    }
    await plan(ROBIN, SITE.harbour);
    await publish();
    const answer = await json<Answer>(await read(supervisor));
    expect(answer.documents).toHaveLength(2);
    expect(answer.documents).toContainEqual(
      expect.objectContaining({ workerId: ROBIN, kind: 'limosa', validUntil: '2027-03-31' }),
    );
    expect(answer.documents).toContainEqual(
      expect.objectContaining({ kind: 'qualification', label: 'VCA basic (synthetic)' }),
    );
    for (const document of answer.documents)
      expect(Object.keys(document).sort()).toEqual(
        ['kind', 'label', 'validFrom', 'validUntil', 'workerId'].sort(),
      );
    const text = JSON.stringify(answer);
    for (const secret of ['SYNTH-LIMOSA-0001', 'SYNTH-VCA-0001', 'SYNTH-WP-0001', 'Synthetic note'])
      expect(text).not.toContain(secret);
    // Robin works for the company itself: recorded as unknown before new engagements started as
    // domestic, and flagged as its own so the check asks nothing (amendment of 4 December 2026).
    expect(answer.workers[0]?.engagements).toEqual([
      { startsOn: '2026-01-05', endsOn: null, postingStatus: 'unknown', ownCompany: true },
    ]);
  });

  it("gives an A1 entry's issuing country to an administrator only (BC28, ADR 0048)", async () => {
    const response = await post('/dossier-documents', {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      kind: 'a1',
      reference: 'SYNTH-A1-0001',
      issuingCountry: 'BE',
      validFrom: '2026-01-01',
      validUntil: '2027-12-31',
    });
    expect(response.status, await response.clone().text()).toBe(201);
    await plan(ROBIN, SITE.harbour);
    await publish();
    const office = await json<Answer>(await read(admin));
    expect(office.documents).toEqual([
      expect.objectContaining({ workerId: ROBIN, kind: 'a1', issuingCountry: 'BE' }),
    ]);
    expect(office.worksites[0]).toMatchObject({ country: 'BE' });
    expect(JSON.stringify(office)).not.toContain('SYNTH-A1-0001');
    const crew = await json<Answer>(await read(supervisor));
    expect(crew.documents).toHaveLength(1);
    expect(crew.documents[0]).not.toHaveProperty('issuingCountry');
  });

  it("gives a supervisor the safety records and requirements of their own plan only, never another site's crew (BC8)", async () => {
    for (const body of [
      {
        workerId: ROBIN,
        kind: 'work-at-height',
        issuer: 'Synthetic Training Centre',
        reference: 'SYNTH-H-0001',
        obtainedOn: '2025-03-01',
        validUntil: '2026-06-30',
      },
      {
        workerId: KIM,
        kind: 'forklift',
        issuer: 'Synthetic Training Centre',
        reference: 'SYNTH-F-0001',
        obtainedOn: '2025-03-01',
        validUntil: null,
      },
    ]) {
      const response = await post('/safety-qualifications', { id: crypto.randomUUID(), ...body });
      expect(response.status, await response.clone().text()).toBe(201);
    }
    for (const [site, kinds] of [
      [SITE.harbour, ['work-at-height']],
      [SITE.yard, ['forklift']],
    ] as const) {
      const response = await call(`/api/v1/worksites/${site}/safety-requirements`, {
        method: 'PUT',
        cookie: admin,
        body: { kinds, version: 0 },
      });
      expect(response.status, await response.clone().text()).toBe(200);
    }
    await plan(ROBIN, SITE.harbour);
    await plan(KIM, SITE.yard);
    await publish();
    const answer = await json<
      Answer & {
        safety: {
          qualifications: Record<string, unknown>[];
          requirements: { worksiteId: string; kinds: string[] }[];
        };
      }
    >(await read(supervisor));
    expect(answer.safety.qualifications).toEqual([
      {
        workerId: ROBIN,
        kind: 'work-at-height',
        obtainedOn: '2025-03-01',
        validUntil: '2026-06-30',
      },
    ]);
    expect(answer.safety.requirements).toEqual([
      expect.objectContaining({ worksiteId: SITE.harbour, kinds: ['work-at-height'] }),
    ]);
    const text = JSON.stringify(answer);
    for (const hidden of [
      'SYNTH-H-0001',
      'SYNTH-F-0001',
      'Synthetic Training Centre',
      'forklift',
      KIM,
    ])
      expect(text).not.toContain(hidden);
    // The administrator's draft names both crews and both sites' requirements.
    const office = await json<typeof answer>(await read(admin));
    expect(office.safety.qualifications).toHaveLength(2);
    expect(office.safety.requirements).toHaveLength(2);
  });

  it('refuses workers, anonymous callers and any day but today or tomorrow', async () => {
    expect((await read(employee)).status).toBe(403);
    expect((await call(`/api/v1/ready-check?date=${tomorrow()}`)).status).toBe(401);
    for (const date of [addDays(today(), -1), addDays(today(), 2), 'tomorrow', '']) {
      const response = await read(supervisor, date);
      expect(response.status, date).toBe(422);
    }
    expect((await call('/api/v1/ready-check', { cookie: admin })).status).toBe(422);
    expect((await read(admin, today())).status).toBe(200);
  });

  it('ignores any scope the request tries to give', async () => {
    await plan(KIM, SITE.yard);
    await publish();
    const response = await call(
      `/api/v1/ready-check?date=${tomorrow()}&worksiteId=${SITE.yard}&role=admin`,
      { cookie: supervisor },
    );
    expect(response.status).toBe(200);
    expect((await json<Answer>(response)).shifts).toEqual([]);
  });
});

// BC27, ADR 0069: the day's work orders marked as mechanical ground works, in the caller's
// scope, with the site's region and whether a plans-received day is recorded; never the day,
// the KLIP reference or a finding.
describe('the ready-to-start check reads the ground works planned that day', () => {
  interface Ground {
    workOrderId: string;
    title: string;
    worksiteId: string;
    worksiteLabel: string;
    region: string | null;
    country: string;
    plansReceived: boolean;
  }

  async function order(worksiteId: string, title: string, plannedOn = tomorrow()): Promise<string> {
    const id = crypto.randomUUID();
    const response = await call(`/api/v1/worksites/${worksiteId}/work-orders`, {
      method: 'POST',
      cookie: admin,
      body: { id, title, plannedOn },
    });
    expect(response.status, await response.clone().text()).toBe(201);
    return id;
  }

  async function mark(id: string, fields: Record<string, unknown>, version = 0): Promise<void> {
    const response = await call(`/api/v1/work-orders/${id}/ground-works`, {
      method: 'PUT',
      cookie: admin,
      body: { version, flagged: true, klipReference: 'SYNTH-KLIP-0001', ...fields },
    });
    expect(response.status, await response.clone().text()).toBe(200);
  }

  const region = (site: string, value: string | null) =>
    env.DB.prepare('UPDATE worksites SET region = ? WHERE id = ?').bind(value, site).run();

  it('gives an administrator every site, with the region and whether the plans arrived', async () => {
    await region(SITE.harbour, 'flanders');
    await region(SITE.yard, null);
    const trench = await order(SITE.harbour, 'Trench (synthetic)');
    const cable = await order(SITE.yard, 'Cable route (synthetic)');
    await order(SITE.harbour, 'Painting (synthetic)');
    const later = await order(SITE.harbour, 'Next week (synthetic)', addDays(today(), 7));
    await mark(trench, { requestedOn: today(), plansReceivedOn: null });
    await mark(cable, {});
    await mark(later, {});
    const answer = await json<{ groundWorks: Ground[] }>(await read(admin));
    expect(answer.groundWorks.sort((a, b) => a.title.localeCompare(b.title))).toEqual([
      {
        workOrderId: cable,
        title: 'Cable route (synthetic)',
        worksiteId: SITE.yard,
        worksiteLabel: expect.any(String) as string,
        region: null,
        country: 'BE',
        plansReceived: false,
      },
      {
        workOrderId: trench,
        title: 'Trench (synthetic)',
        worksiteId: SITE.harbour,
        worksiteLabel: expect.any(String) as string,
        region: 'flanders',
        country: 'BE',
        plansReceived: false,
      },
    ]);
    expect(JSON.stringify(answer)).not.toContain('SYNTH-KLIP-0001');
    // Recording the day the plans arrived is read as true, never as the day.
    await mark(trench, { requestedOn: today(), plansReceivedOn: today() }, 1);
    const after = await json<{ groundWorks: Ground[] }>(await read(admin));
    expect(after.groundWorks.find((entry) => entry.workOrderId === trench)?.plansReceived).toBe(
      true,
    );
    // The work order itself carries the same flag.
    const listed = await json<{ workOrders: { id: string; groundPlansReceived: boolean }[] }>(
      await call(`/api/v1/worksites/${SITE.harbour}/work-orders`, { cookie: admin }),
    );
    expect(listed.workOrders.find((each) => each.id === trench)?.groundPlansReceived).toBe(true);
  });

  it("gives a supervisor their own sites only, never another supervisor's, and workers nothing", async () => {
    await region(SITE.harbour, 'flanders');
    await region(SITE.yard, 'flanders');
    const trench = await order(SITE.harbour, 'Trench (synthetic)');
    const cable = await order(SITE.yard, 'Cable route (synthetic)');
    await mark(trench, {});
    await mark(cable, {});
    // No shift is planned: the order's own day is what counts.
    const answer = await json<{ groundWorks: Ground[] }>(await read(supervisor));
    expect(answer.groundWorks.map((entry) => entry.workOrderId)).toEqual([trench]);
    const text = JSON.stringify(answer);
    expect(text).not.toContain(cable);
    expect(text).not.toContain(SITE.yard);
    expect((await read(employee)).status).toBe(403);
  });
});
