import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays, weekStart } from '../../src/domain/timesheets';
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

  it('gives administrators alone the contracts a customer may still withdraw from (BC79)', async () => {
    expect(await json(await read(admin))).toMatchObject({ withdrawals: [] });
    await publish();
    expect(await json(await read(supervisor))).not.toHaveProperty('withdrawals');
  });

  it('tells administrators alone that the company keeps apprentices, while it does (ADR 0180)', async () => {
    expect(await json(await read(admin))).not.toHaveProperty('apprentices');
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, apprentices: true },
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    expect(await json(await read(admin))).toMatchObject({ apprentices: true });
    await publish();
    expect(await json(await read(supervisor))).not.toHaveProperty('apprentices');
  });

  it('gives a supervisor the notes about apprentices at their own sites, once both choices are on', async () => {
    const choose = async (fields: Record<string, unknown>): Promise<void> => {
      const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
      const saved = await call('/api/v1/company-choices', {
        method: 'PUT',
        cookie: admin,
        body: { ...current, ...fields },
      });
      expect(saved.status, await saved.clone().text()).toBe(200);
    };
    await choose({ apprentices: true });
    for (const workerId of [ROBIN, KIM]) {
      const added = await post('/apprentices', {
        id: crypto.randomUUID(),
        workerId,
        mentorWorkerId: null,
        kind: 'alternating',
        startsOn: addDays(today(), -30),
        endsOn: addDays(today(), 400),
        schoolDays: [],
        adultOn: addDays(today(), 300),
      });
      expect(added.status, await added.clone().text()).toBe(201);
    }
    await plan(ROBIN, SITE.harbour);
    await plan(KIM, SITE.yard);
    await publish();
    expect(await json(await read(supervisor))).not.toHaveProperty('apprenticeNotes');
    await choose({ apprenticeSiteNotes: true });
    const answer = await json<{ apprenticeNotes: { workerId: string; kind: string }[] }>(
      await read(supervisor),
    );
    expect(answer.apprenticeNotes).toContainEqual({ workerId: ROBIN, kind: 'no-mentor' });
    // Not the yard's apprentice, and nothing of the record: no birthday, agreement or school.
    expect(answer.apprenticeNotes.every(({ workerId }) => workerId === ROBIN)).toBe(true);
    const text = JSON.stringify(answer);
    for (const secret of ['adultOn', 'schoolDays', 'alternating', addDays(today(), 300)])
      expect(text).not.toContain(secret);
    expect(await json(await read(admin))).not.toHaveProperty('apprenticeNotes');
    expect((await call('/api/v1/apprentices', { cookie: supervisor })).status).toBe(403);
    await choose({ apprentices: false });
    expect(await json(await read(supervisor))).not.toHaveProperty('apprenticeNotes');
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
      // A work permit is stored encrypted (ADR 0209).
      const response = await call('/api/v1/dossier-documents', {
        method: 'POST',
        cookie: admin,
        env: { OFFICIAL_ID_KEY: btoa('k'.repeat(32)) },
        body: { id: crypto.randomUUID(), workerId: ROBIN, ...document },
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

  it("gives the planned sites' coordination facts, without the reference, the company or the person (BC23)", async () => {
    const facts = (site: string, appointed: string | null) =>
      env.DB.prepare(
        `INSERT INTO site_coordination (worksite_id, starts_on, surface, risk_activities, working_days,
           contractors, notice_reference, coordinator_appointed_on, coordinator_company,
           coordinator_worker_id, updated_at)
         VALUES (?, ?, 'under-500', '["burial-sinking-falling"]', 8, 2, 'PN-DEMO-7', ?,
           'Example Safety Coordination (demo)', ?, '2026-12-01T08:00:00Z')`,
      ).bind(site, tomorrow(), appointed, KIM);
    await env.DB.batch([facts(SITE.harbour, null), facts(SITE.yard, today())]);
    await plan(ROBIN, SITE.harbour);
    await plan(KIM, SITE.yard);
    await publish();
    type WithFacts = Answer & { coordination: Record<string, unknown>[] };
    const office = await json<WithFacts>(await read(admin));
    expect(office.coordination.map((entry) => entry['worksiteId']).sort()).toEqual(
      [SITE.harbour, SITE.yard].sort(),
    );
    expect(office.coordination.find((entry) => entry['worksiteId'] === SITE.harbour)).toEqual({
      worksiteId: SITE.harbour,
      startsOn: tomorrow(),
      surface: 'under-500',
      annexV: null,
      riskActivities: ['burial-sinking-falling'],
      riskActivityDays: null,
      workingDays: 8,
      peakWorkers: null,
      manDays: null,
      contractors: 2,
      noticeSentOn: null,
      coordinatorAppointedOn: null,
    });
    for (const answer of [office, await json<WithFacts>(await read(supervisor))]) {
      const text = JSON.stringify(answer.coordination);
      for (const hidden of ['PN-DEMO-7', 'Example Safety', KIM]) expect(text).not.toContain(hidden);
    }
    // The supervisor reads the facts of their own planned site only.
    const own = await json<WithFacts>(await read(supervisor));
    expect(own.coordination.map((entry) => entry['worksiteId'])).toEqual([SITE.harbour]);
  });

  it('gives an administrator the days planned and worked abroad of own workers planned abroad (BC28, ADR 0048 amendment)', async () => {
    const site = await json<{ version: number }>(
      await call(`/api/v1/worksites/${SITE.harbour}`, { cookie: admin }),
    );
    const moved = await call(`/api/v1/worksites/${SITE.harbour}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: site.version, country: 'NL' },
    });
    expect(moved.status, await moved.clone().text()).toBe(200);
    await plan(ROBIN, SITE.harbour);
    await plan(KIM, SITE.harbour, '13:00');
    const approvedWeek = weekStart(addDays(today(), -60));
    const openWeek = weekStart(addDays(today(), -30));
    const at = (date: string): string => `${date}T07:00:00.000Z`;
    const start = (id: string, date: string, worksiteId: string | null, sequence: number) =>
      env.DB.prepare(
        "INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, 'start', ?, ?, ?, ?)",
      ).bind(id, ROBIN, sequence, at(date), at(date), worksiteId, DEMO.employee);
    const linked = crypto.randomUUID();
    const voided = crypto.randomUUID();
    const shift = (date: string) =>
      env.DB.prepare(
        "INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at) VALUES (?, ?, ?, ?, '07:00', '15:00', ?, ?)",
      ).bind(crypto.randomUUID(), ROBIN, SITE.harbour, date, DEMO.admin, at(date));
    await env.DB.batch([
      // Worked at the Dutch site in an approved week: counted.
      start(crypto.randomUUID(), addDays(approvedWeek, 1), SITE.harbour, 1),
      // At the Belgian site the next day: not abroad.
      start(crypto.randomUUID(), addDays(approvedWeek, 2), SITE.yard, 2),
      // Started without a site and linked to the Dutch one later: counted.
      start(linked, addDays(approvedWeek, 3), null, 3),
      env.DB.prepare(
        "INSERT INTO time_corrections (id, event_id, kind, worksite_id, actor_user_id, reason, created_at) VALUES (?, ?, 'link-site', ?, ?, '', ?)",
      ).bind(crypto.randomUUID(), linked, SITE.harbour, DEMO.admin, at(addDays(approvedWeek, 3))),
      // Voided by the office: not counted.
      start(voided, addDays(approvedWeek, 4), SITE.harbour, 4),
      env.DB.prepare(
        "INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, worksite_id, target_event_id, reason, actor_user_id, created_at) VALUES (?, ?, 'void', NULL, ?, NULL, ?, 'Wrong day (demo)', ?, ?)",
      ).bind(
        crypto.randomUUID(),
        ROBIN,
        at(addDays(approvedWeek, 4)),
        voided,
        DEMO.admin,
        at(addDays(approvedWeek, 4)),
      ),
      // In a week not approved: not counted.
      start(crypto.randomUUID(), addDays(openWeek, 1), SITE.harbour, 5),
      env.DB.prepare(
        "INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at) VALUES (?, ?, 'approved', '1.1.1', ?, ?, '{}', 1, ?)",
      ).bind(ROBIN, approvedWeek, DEMO.admin, at(approvedWeek), at(approvedWeek)),
      // Planned there 400 days ago (in the window) and 800 days ago (before it).
      shift(addDays(today(), -400)),
      shift(addDays(today(), -800)),
    ]);
    const office = await json<
      Answer & { abroad: { from: string; days: unknown[]; stays: unknown[] } }
    >(await read(admin));
    expect(office.abroad.from <= addDays(today(), -400)).toBe(true);
    expect(office.abroad.from > addDays(today(), -800)).toBe(true);
    expect(office.abroad.days).toEqual(
      expect.arrayContaining([
        { workerId: ROBIN, country: 'NL', date: tomorrow(), source: 'planned' },
        { workerId: ROBIN, country: 'NL', date: addDays(today(), -400), source: 'planned' },
        { workerId: ROBIN, country: 'NL', date: addDays(approvedWeek, 1), source: 'worked' },
        { workerId: ROBIN, country: 'NL', date: addDays(approvedWeek, 3), source: 'worked' },
      ]),
    );
    // Kim works for another employer: nothing of theirs; nothing outside the window, in Belgium,
    // voided or in a week not approved.
    expect(office.abroad.days).toHaveLength(4);
    // Robin's first and last planned day there within the window; Kim is not an own worker.
    expect(office.abroad.stays).toEqual([
      {
        worksiteId: SITE.harbour,
        workerId: ROBIN,
        workerName: 'Robin Worker (demo)',
        firstOn: addDays(today(), -400),
        lastOn: tomorrow(),
      },
    ]);
    // More planned days than one planning read returns, all at a Belgian site before tomorrow,
    // change nothing: the newest days abroad are not cut off.
    await env.DB.prepare(
      `WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 2099)
       INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
       SELECT 'many-' || i, ?1, ?2, date(?3, '-' || (i % 300) || ' days'), '07:00', '15:00', ?4, ?5 FROM n`,
    )
      .bind(KIM, SITE.yard, today(), DEMO.admin, at(today()))
      .run();
    const busy = await json<{ abroad: { days: unknown[]; stays: unknown[] } }>(await read(admin));
    expect(busy.abroad.days).toHaveLength(4);
    expect(busy.abroad.days).toEqual(expect.arrayContaining(office.abroad.days));
    expect(busy.abroad.stays).toEqual(office.abroad.stays);
    // Without that old shift, the first day worked in an approved week counts, not only the plan.
    await env.DB.prepare('DELETE FROM shifts WHERE worker_id = ? AND shift_date < ?')
      .bind(ROBIN, addDays(today(), -300))
      .run();
    const later = await json<{ abroad: { stays: unknown[] } }>(await read(admin));
    expect(later.abroad.stays).toMatchObject([
      { workerId: ROBIN, firstOn: addDays(approvedWeek, 1), lastOn: tomorrow() },
    ]);
    // A supervisor reads none of it.
    await publish();
    const crew = await json<Answer>(await read(supervisor));
    expect(crew).not.toHaveProperty('abroad');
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

  // ADR 0032 amendment of 24 December 2026: the countdown of notices before a site starts.
  it('gives the office the coming starts with their permits, and a supervisor none', async () => {
    const start = addDays(today(), 20);
    const shiftOn = (worksiteId: string, date: string) =>
      post('/plan/shifts', {
        id: crypto.randomUUID(),
        workerId: ROBIN,
        worksiteId,
        date,
        startsAt: '07:00',
        endsAt: '12:00',
      });
    const starts = async (cookie = admin) =>
      (await json<{ starts?: Record<string, unknown>[] }>(await read(cookie))).starts;
    expect((await shiftOn(SITE.harbour, start)).status).toBe(201);
    expect((await shiftOn(SITE.harbour, addDays(start, 1))).status).toBe(201);
    const permit = await post('/site-permits', {
      id: crypto.randomUUID(),
      worksiteId: SITE.harbour,
      kind: 'other',
      label: 'Planning permit (synthetic)',
      authority: null,
      reference: null,
      validFrom: today(),
      validUntil: addDays(today(), 90),
      conditions: null,
    });
    expect(permit.status, await permit.clone().text()).toBe(201);

    // Without a recorded region no regional term applies.
    await env.DB.prepare('UPDATE worksites SET region = NULL WHERE id = ?')
      .bind(SITE.harbour)
      .run();
    expect(await starts()).toEqual([]);
    await env.DB.prepare("UPDATE worksites SET region = 'wallonia' WHERE id = ?")
      .bind(SITE.harbour)
      .run();
    expect(await starts()).toMatchObject([
      {
        worksiteId: SITE.harbour,
        region: 'wallonia',
        firstOn: start,
        permits: [{ kind: 'other', startLetterSentOn: null }],
      },
    ]);
    // The state of the street (BC54, ADR 0127) is asked about only while the company records it.
    expect((await starts())?.[0]).not.toHaveProperty('condition');
    await env.DB.prepare(
      "INSERT INTO company_choices (id, version, updated_at) VALUES (1, 1, '2026-01-05T08:00:00Z')",
    ).run();
    await env.DB.prepare(
      "INSERT INTO company_choice_values (name, value) VALUES ('neighbourPhotos', 1)",
    ).run();
    expect((await starts())?.[0]?.['condition']).toEqual({ beforeOn: null, accessToSend: 0 });
    // The rest of the check stays about the day itself.
    expect((await json<Answer>(await read(admin))).permits).toEqual([]);
    await publish();
    expect(await starts(supervisor)).toBeUndefined();

    // Someone was planned there before: the site has already started.
    await env.DB.prepare('UPDATE shifts SET shift_date = ? WHERE shift_date = ?')
      .bind(addDays(today(), -30), addDays(start, 1))
      .run();
    expect(await starts()).toEqual([]);
  });

  // ADR 0090: near a transport pipeline, from the checked day to two weeks later.
  it('gives the coming orders near a transport pipeline in scope, as steps and never days', async () => {
    const near = { nearPipeline: true, operatorsNotifiedOn: addDays(today(), -20) };
    const soon = await order(SITE.harbour, 'Soon (synthetic)', addDays(today(), 4));
    const elsewhere = await order(SITE.yard, 'Elsewhere (synthetic)');
    const far = await order(SITE.harbour, 'Far (synthetic)', addDays(today(), 40));
    const plain = await order(SITE.harbour, 'Plain (synthetic)');
    await mark(soon, { ...near, operatorsAnsweredOn: today() });
    await mark(elsewhere, near);
    await mark(far, near);
    await mark(plain, {});
    interface Pipeline {
      workOrderId: string;
    }
    const office = await json<{ pipelineWorks: Pipeline[] }>(await read(admin));
    expect(office.pipelineWorks.map((entry) => entry.workOrderId)).toEqual([elsewhere, soon]);
    expect(office.pipelineWorks[1]).toEqual({
      workOrderId: soon,
      title: 'Soon (synthetic)',
      worksiteId: SITE.harbour,
      worksiteLabel: expect.any(String) as string,
      country: 'BE',
      plannedOn: addDays(today(), 4),
      answered: true,
      startConfirmed: false,
      findingsSigned: false,
    });
    const crew = await json<{ pipelineWorks: Pipeline[] }>(await read(supervisor));
    expect(crew.pipelineWorks.map((entry) => entry.workOrderId)).toEqual([soon]);
  });

  it("follows the company's choice about the note on plans, on until switched off", async () => {
    expect((await json<{ groundPlansNote: boolean }>(await read(admin))).groundPlansNote).toBe(
      true,
    );
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, groundPlansNote: false },
    });
    expect(saved.status, await saved.clone().text()).toBe(200);
    for (const reader of [admin, supervisor])
      expect((await json<{ groundPlansNote: boolean }>(await read(reader))).groundPlansNote).toBe(
        false,
      );
  });

  // BC36, ADR 0031 amendment: for administrators, while the company's choice is on.
  it('names direct subcontractors in Flanders with nothing recorded, only while switched on', async () => {
    const site = await env.DB.prepare('SELECT project_id FROM worksites WHERE id = ?')
      .bind(SITE.harbour)
      .first<{ project_id: string }>();
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(SITE.harbour)
      .run();
    const add = async (body: Record<string, unknown>): Promise<string> => {
      const response = await post(`/projects/${site?.project_id ?? ''}/chain`, {
        id: crypto.randomUUID(),
        ...body,
      });
      expect(response.status, await response.clone().text()).toBe(201);
      return (await json<{ party: { id: string } }>(response)).party.id;
    };
    const client = await add({ role: 'client', name: 'Owner (synthetic)' });
    const own = await add({
      role: 'main-contractor',
      parentId: client,
      name: 'Own (synthetic)',
      ownCompany: true,
    });
    const hire = (name: string, over: Record<string, unknown> = {}, parentId = own) =>
      add({ role: 'subcontractor', parentId, name, ...over });
    const open = await hire('Open (synthetic)');
    await hire('Deeper (synthetic)', {}, open);
    await hire('Ended (synthetic)', { endsOn: addDays(today(), -1) });
    await hire('Later (synthetic)', { startsOn: addDays(today(), 9) });
    const days = async (id: string, set: string) =>
      env.DB.prepare(`UPDATE project_chain_parties SET ${set} WHERE id = ?`).bind(id).run();
    const asked = await hire('Asked (synthetic)');
    await days(asked, "statement_received_on = '2026-01-05', evidence_asked_on = '2026-01-05'");
    const settled = await hire('Settled (synthetic)');
    await days(
      settled,
      "statement_received_on = '2026-01-05', evidence_reported_on = '2026-01-06'",
    );
    await plan(ROBIN, SITE.harbour);
    await publish();

    interface WithChain {
      chainChecks?: Record<string, unknown>[];
    }
    expect(await json<WithChain>(await read(admin))).not.toHaveProperty('chainChecks');
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const choose = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, chainCheck: true },
    });
    expect(choose.status, await choose.clone().text()).toBe(200);
    expect((await json<WithChain>(await read(admin))).chainChecks).toEqual([
      {
        partyId: asked,
        name: 'Asked (synthetic)',
        worksiteIds: [SITE.harbour],
        statementReceived: true,
        documentsSettled: false,
      },
      {
        partyId: open,
        name: 'Open (synthetic)',
        worksiteIds: [SITE.harbour],
        statementReceived: false,
        documentsSettled: false,
      },
    ]);
    // The chain is the office's to read.
    const crew = await read(supervisor);
    expect(crew.status).toBe(200);
    expect(await crew.text()).not.toContain('chainChecks');
    // Only sites in Flanders.
    await env.DB.prepare("UPDATE worksites SET region = 'wallonia' WHERE id = ?")
      .bind(SITE.harbour)
      .run();
    expect((await json<WithChain>(await read(admin))).chainChecks).toEqual([]);
  });

  it("carries the day a Limosa receipt was seen only while the company's choice is on", async () => {
    await env.DB.prepare(
      "UPDATE engagements SET posting_status = 'posted', limosa_seen_on = '2026-01-05' WHERE worker_id = ?",
    )
      .bind(ROBIN)
      .run();
    await plan(ROBIN, SITE.harbour);
    await publish();
    const engagementOf = async (cookie: string): Promise<unknown> =>
      (await json<Answer>(await read(cookie))).workers[0]?.engagements[0];
    const crewOf = async (cookie: string): Promise<unknown> =>
      (
        await json<{ crew: { workerId: string; engagement: unknown }[] }>(
          await call(`/api/v1/worksites/${SITE.harbour}/dossier`, { cookie }),
        )
      ).crew.find((member) => member.workerId === ROBIN)?.engagement;
    for (const cookie of [admin, supervisor]) {
      expect(await engagementOf(cookie)).not.toHaveProperty('limosaSeenOn');
      expect(await crewOf(cookie)).not.toHaveProperty('limosaSeenOn');
    }
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, limosaSeen: true },
    });
    for (const cookie of [admin, supervisor]) {
      expect(await engagementOf(cookie)).toMatchObject({ limosaSeenOn: '2026-01-05' });
      expect(await crewOf(cookie)).toMatchObject({ limosaSeenOn: '2026-01-05' });
    }
  });
});
