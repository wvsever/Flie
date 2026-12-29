import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC37 (from BC7), ADR 0110: an inspection dossier per site and period. The server decides what
// each kind of inspector's dossier holds, and none is made without an audit event.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const UNKNOWN = '00000000-0000-4000-8000-000000000000';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const today = localDateIn(new Date(), 'Europe/Brussels');
const day = addDays(today, -1);

interface Dossier {
  people: { workerId: string; name: string; active: boolean; engagements: unknown[] }[];
  employers: { employerId: string; ownCompany: boolean }[];
  qualifications: { kind: string; exempt: boolean }[];
  riskAssessments: { subject: string }[];
  social: {
    sessions: { workerId: string; workedMs: number }[];
    documents: { kind: string; reference: string }[];
    declarations: { reference: string }[];
    registrations: Record<string, unknown>[];
  } | null;
  wellBeing: {
    toolboxTalks: { subject: string }[];
    noticeReference: string | null;
    prevention: Record<string, string | null>[];
  } | null;
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const make = (body: unknown, cookie = admin, site = HARBOUR) =>
  call(`/api/v1/worksites/${site}/inspection-dossiers`, { method: 'POST', cookie, body });
const ask = async (inspector: string): Promise<Dossier> => {
  const response = await make({ inspector, from: addDays(day, -6), to: day });
  expect(response.status).toBe(200);
  return json<Dossier>(response);
};
const audits = async (): Promise<{ resource_id: string; metadata: string }[]> =>
  (
    await env.DB.prepare(
      "SELECT resource_id, metadata FROM audit_events WHERE action = 'inspection-dossier.made' ORDER BY rowid",
    ).all<{ resource_id: string; metadata: string }>()
  ).results;

async function records(): Promise<void> {
  const at = `${day}T06:00:00.000Z`;
  const event = (worker: string, sequence: number, type: string, when: string, site: string) =>
    env.DB.prepare(
      'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(crypto.randomUUID(), worker, sequence, type, when, when, site, DEMO.admin);
  await env.DB.batch([
    event(ROBIN, 1, 'start', at, HARBOUR),
    event(ROBIN, 2, 'stop', `${day}T14:00:00.000Z`, HARBOUR),
    event(KIM, 1, 'start', at, YARD),
    event(KIM, 2, 'stop', `${day}T10:00:00.000Z`, YARD),
    ...(['limosa', 'qualification'] as const).map((kind) =>
      env.DB.prepare(
        "INSERT INTO dossier_documents (id, worker_id, kind, label, reference, valid_from, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, '2025-01-06', 'Office note', ?, ?)",
      ).bind(
        crypto.randomUUID(),
        ROBIN,
        kind,
        kind === 'limosa' ? null : 'Synthetic course',
        `SYNTH-${kind}`,
        at,
        at,
      ),
    ),
    ...(['basic-safety', 'crane'] as const).map((kind) =>
      env.DB.prepare(
        "INSERT INTO safety_qualifications (id, worker_id, kind, obtained_on, exemption_reason, created_at, updated_at) VALUES (?, ?, ?, '2025-01-06', ?, ?, ?)",
      ).bind(
        crypto.randomUUID(),
        ROBIN,
        kind,
        kind === 'crane' ? 'Confidential reason' : null,
        at,
        at,
      ),
    ),
    env.DB.prepare(
      "INSERT INTO site_coordination (worksite_id, notice_sent_on, notice_reference, coordinator_worker_id, coordinator_company, updated_at) VALUES (?, '2025-01-06', 'SYNTH-NOTICE', ?, 'Example (demo)', ?)",
    ).bind(HARBOUR, KIM, at),
  ]);
  for (const [kind, subject, doneOn] of [
    ['risk-assessment', 'Roof', '2025-01-06'],
    ['risk-assessment', 'Made after the period', today],
    ['toolbox-talk', 'Ladders', day],
    ['toolbox-talk', 'Before the period', '2025-01-06'],
  ])
    expect(
      (
        await call(`/api/v1/worksites/${HARBOUR}/safety-records`, {
          method: 'POST',
          cookie: admin,
          body: { id: crypto.randomUUID(), kind, subject, doneOn },
        })
      ).status,
    ).toBe(201);
}

/** The office's prevention plans: the period's, an ended one and one that starts later. */
async function preventionPlans(): Promise<void> {
  for (const [kind, reference, startsOn, endsOn] of [
    ['global-plan', 'SYNTH-GPP', '2025-01-01', addDays(day, 400)],
    ['action-plan', 'SYNTH-ENDED', '2020-01-01', '2020-12-31'],
    ['action-plan', 'SYNTH-LATER', addDays(day, 1), addDays(day, 300)],
  ])
    expect(
      (
        await call('/api/v1/prevention-documents', {
          method: 'POST',
          cookie: admin,
          body: { id: crypto.randomUUID(), kind, reference, startsOn, endsOn },
        })
      ).status,
    ).toBe(201);
}

describe('inspection dossiers', () => {
  it('lists the prevention plans of the period for the well-being inspection only', async () => {
    await preventionPlans();
    const { wellBeing } = await ask('well-being');
    expect(wellBeing?.prevention).toEqual([
      {
        kind: 'global-plan',
        reference: 'SYNTH-GPP',
        organisation: null,
        startsOn: '2025-01-01',
        endsOn: addDays(day, 400),
      },
    ]);
    expect(JSON.stringify(await ask('social'))).not.toContain('SYNTH-GPP');
  });

  it('gives the social inspection hours and papers, and no other safety facts', async () => {
    await records();
    const dossier = await ask('social');
    expect(dossier.wellBeing).toBeNull();
    // Kim's hours at another site are not in it.
    expect(dossier.social?.sessions).toMatchObject([{ workerId: ROBIN, workedMs: 8 * 3_600_000 }]);
    expect(dossier.social?.documents.map((d) => [d.kind, d.reference])).toEqual([
      ['limosa', 'SYNTH-limosa'],
    ]);
    expect(dossier.qualifications.map((q) => q.kind)).toEqual(['basic-safety']);
    expect(dossier.riskAssessments.map((r) => r.subject)).toEqual(['Roof']);
    expect(dossier.people.find((p) => p.workerId === ROBIN)?.engagements).toHaveLength(1);
    const text = JSON.stringify(dossier);
    for (const hidden of ['Office note', 'Ladders', 'SYNTH-NOTICE', 'nationalNumber'])
      expect(text).not.toContain(hidden);
  });

  it('gives the well-being inspection safety facts, and no hours, papers or reasons', async () => {
    await records();
    const dossier = await ask('well-being');
    expect(dossier.social).toBeNull();
    expect(dossier.wellBeing).toMatchObject({
      toolboxTalks: [{ subject: 'Ladders' }],
      noticeReference: 'SYNTH-NOTICE',
      coordinatorCompany: 'Example (demo)',
      temporaryMobile: 'unknown',
    });
    expect(dossier.qualifications.map((q) => [q.kind, q.exempt])).toEqual(
      expect.arrayContaining([
        ['basic-safety', false],
        ['crane', true],
      ]),
    );
    const text = JSON.stringify(dossier);
    for (const hidden of ['workedMs', 'SYNTH-limosa', 'Confidential reason', 'coordinatorWorkerId'])
      expect(text).not.toContain(hidden);
  });

  it('gives the social inspection the registrations of the site and days, refused ones too', async () => {
    const send = (
      worker: string,
      site: string,
      on: string,
      state: string,
      reference: string | null,
    ) =>
      env.DB.prepare(
        `INSERT INTO official_submissions (id, provider, worker_id, worksite_id, declaration_reference, action,
           occurred_at, registration_date, state, receipt_reference, problems, created_by, created_at, updated_at)
         VALUES (?, 'ciao', ?, ?, 'SYNTH-D', 'in', ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).bind(
        crypto.randomUUID(),
        worker,
        site,
        `${on}T06:00:00.000Z`,
        on,
        state,
        reference,
        state === 'rejected' ? '["SYNTH-CODE"]' : '[]',
        DEMO.admin,
        `${on}T06:00:00.000Z`,
        `${on}T06:00:00.000Z`,
      );
    await env.DB.prepare('DELETE FROM official_submissions').run();
    await env.DB.batch([
      send(ROBIN, HARBOUR, day, 'received', 'SYNTH-RECEIPT'),
      send(ROBIN, HARBOUR, addDays(day, -1), 'rejected', null),
      send(ROBIN, HARBOUR, addDays(day, -7), 'received', 'SYNTH-BEFORE'),
      send(ROBIN, HARBOUR, today, 'received', 'SYNTH-AFTER'),
      send(KIM, YARD, day, 'received', 'SYNTH-ELSEWHERE'),
    ]);
    const dossier = await ask('social');
    expect(dossier.social?.registrations).toEqual([
      {
        workerId: ROBIN,
        provider: 'ciao',
        action: 'in',
        occurredAt: `${addDays(day, -1)}T06:00:00.000Z`,
        registrationDate: addDays(day, -1),
        state: 'rejected',
        receiptReference: null,
        problems: ['SYNTH-CODE'],
      },
      expect.objectContaining({ state: 'received', receiptReference: 'SYNTH-RECEIPT' }),
    ]);
    expect(dossier.people.map((p) => p.workerId)).toContain(ROBIN);
    expect(JSON.stringify(await ask('well-being'))).not.toContain('SYNTH-RECEIPT');
  });

  it('names a former worker who was there, as not active', async () => {
    await records();
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(ROBIN).run();
    const dossier = await ask('social');
    expect(dossier.people.find((p) => p.workerId === ROBIN)?.active).toBe(false);
    expect(dossier.social?.documents).toEqual([]);
  });

  it('audits each dossier with its kind, days and number of people, and no name', async () => {
    const made = await ask('social');
    await ask('well-being');
    const rows = await audits();
    expect(rows.map((row) => row.resource_id)).toEqual([HARBOUR, HARBOUR]);
    expect(JSON.parse(rows[0]?.metadata ?? '')).toEqual({
      inspector: 'social',
      from: addDays(day, -6),
      to: day,
      people: made.people.length,
    });
  });

  it('lists the ones made before for the site, newest first, to administrators', async () => {
    const list = (cookie: string | null, site = HARBOUR) =>
      call(`/api/v1/worksites/${site}/inspection-dossiers`, { cookie });
    expect(await json(await list(admin))).toEqual({ dossiers: [] });
    const { people } = await ask('social');
    await ask('well-being');
    expect((await make({ inspector: 'social', from: day, to: day }, admin, YARD)).status).toBe(200);
    const { dossiers } = await json<{ dossiers: Record<string, unknown>[] }>(await list(admin));
    expect(dossiers.map((one) => one['inspector'])).toEqual(['well-being', 'social']);
    expect(dossiers[1]).toEqual({
      madeAt: expect.any(String) as string,
      inspector: 'social',
      from: addDays(day, -6),
      to: day,
      people: people.length,
      byName: 'Alex Admin (demo)',
    });
    // Reading the list makes no dossier.
    expect(await audits()).toHaveLength(3);
    for (const person of [DEMO.supervisor, DEMO.employee])
      expect((await list(await signIn(person))).status).toBe(403);
    expect((await list(null)).status).toBe(401);
    expect((await list(admin, UNKNOWN)).status).toBe(404);
  });

  it.each([
    [{ inspector: 'tax' }, 'inspector', 'unknown'],
    [{ from: 'x' }, 'from', 'date'],
    [{ to: null }, 'to', 'date'],
    [{ to: addDays(day, -1) }, 'to', 'order'],
    [{ to: addDays(today, 1) }, 'to', 'not-after-today'],
    [{ from: addDays(day, -31) }, 'to', 'too-long'],
  ])('refuses %j, and audits nothing', async (over, field, reason) => {
    const response = await make({ inspector: 'social', from: day, to: day, ...over });
    expect(response.status).toBe(422);
    expect(await json(response)).toMatchObject({ field, reason });
    expect(await audits()).toEqual([]);
  });

  it('is for administrators, and an unknown site is 404', async () => {
    const body = { inspector: 'social', from: day, to: day };
    for (const person of [DEMO.supervisor, DEMO.employee])
      expect((await make(body, await signIn(person))).status).toBe(403);
    for (const site of [UNKNOWN, 'nonsense'])
      expect((await make(body, admin, site)).status).toBe(404);
    expect(
      (
        await call(`/api/v1/worksites/${HARBOUR}/inspection-dossiers`, {
          method: 'POST',
          body,
        })
      ).status,
    ).toBe(401);
    expect(await audits()).toEqual([]);
  });
});
