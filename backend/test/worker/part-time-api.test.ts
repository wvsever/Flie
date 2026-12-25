import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC55, ADR 0124: part-time terms on an engagement, how the published plan came about and what was
// recorded. Synthetic data only.
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02';
/** Kim works for another company. */
const OTHER_ENGAGEMENT = '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PERIOD = '/api/v1/part-time?from=2027-01-18&to=2027-01-31';
const TERMS = { schedule: 'variable', weeklyMinutes: 1440, referenceMonths: 3 };

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

async function choose(partTime: boolean): Promise<void> {
  const choices = await json(await call('/api/v1/company-choices', { cookie: admin }));
  const saved = await call('/api/v1/company-choices', {
    method: 'PUT',
    cookie: admin,
    body: { ...choices, partTime },
  });
  expect(saved.status).toBe(200);
}
const put = (body: unknown, id = ENGAGEMENT, cookie = admin) =>
  call(`/api/v1/engagements/${id}/part-time`, { method: 'PUT', cookie, body });
const publish = (number: number, at: string, shifts: unknown[]) =>
  env.DB.prepare(
    'INSERT INTO schedule_revisions (number, mutation_id, published_by, published_at, from_date, shifts) VALUES (?, ?, ?, ?, ?, ?)',
  )
    .bind(number, crypto.randomUUID(), DEMO.admin, at, at.slice(0, 10), JSON.stringify(shifts))
    .run();
const shift = (date: string, startsAt: string, endsAt: string, workerId = ROBIN) => ({
  id: crypto.randomUUID(),
  workerId,
  worksiteId: HARBOUR,
  date,
  startsAt,
  endsAt,
  note: '',
});

describe('part-time workers', () => {
  it('reads nothing and records nothing while the choice is off, but still clears', async () => {
    expect(await json(await call(PERIOD, { cookie: admin }))).toMatchObject({
      enabled: false,
      noticeDays: 7,
      engagements: [],
      planned: [],
    });
    const refused = await put({ ...TERMS, version: 1 });
    expect(refused.status).toBe(409);
    expect(await json(refused)).toMatchObject({ reason: 'choice-off' });
    await choose(true);
    expect((await put({ ...TERMS, version: 1 })).status).toBe(200);
    await choose(false);
    const cleared = await put({ schedule: null, version: 2 });
    expect(await json(cleared)).toEqual({ engagementId: ENGAGEMENT, terms: null, version: 3 });
  });

  it('stores the terms against the version read and audits without the hours', async () => {
    await choose(true);
    const first = await put({ ...TERMS, version: 1 });
    expect(await json(first)).toEqual({ engagementId: ENGAGEMENT, terms: TERMS, version: 2 });
    expect((await put({ ...TERMS, version: 1 })).status).toBe(200);
    const stale = await put({ ...TERMS, weeklyMinutes: 1200, version: 1 });
    expect(await json(stale)).toMatchObject({ status: 409, reason: 'stale-version' });
    const other = await put({ ...TERMS, version: 1 }, OTHER_ENGAGEMENT);
    expect(await json(other)).toMatchObject({ status: 409, reason: 'other-employer' });
    expect((await put({ ...TERMS, version: 1 }, crypto.randomUUID())).status).toBe(404);
    const range = await put({ ...TERMS, weeklyMinutes: 0, version: 2 });
    expect(await json(range)).toMatchObject({ status: 422, field: 'weeklyMinutes' });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'engagement.part-time.set'",
    ).all<{ metadata: string }>();
    expect(audit.results).toEqual([{ metadata: '{}' }]);
  });

  it('shows how the published plan of a part-time worker’s day came about', async () => {
    await choose(true);
    await put({ ...TERMS, version: 1 });
    // The last plan before the history starts is the one the first change is compared with.
    await publish(4, '2026-10-01T08:00:00.000Z', []);
    await publish(5, '2027-01-08T08:00:00.000Z', [
      shift('2027-01-21', '08:00', '14:00'),
      shift('2027-01-21', '08:00', '16:00', '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01'),
    ]);
    await publish(6, '2027-01-18T08:00:00.000Z', [shift('2027-01-20', '08:00', '12:00')]);
    // The rest of a large plan sits in parts.
    await env.DB.prepare(
      'INSERT INTO schedule_revision_parts (revision_number, position, shifts) VALUES (6, 2, ?)',
    )
      .bind(JSON.stringify([shift('2027-01-21', '09:00', '14:00')]))
      .run();
    const read = await json(await call(PERIOD, { cookie: admin }));
    expect(read).toMatchObject({
      enabled: true,
      historyComplete: true,
      planned: [
        {
          workerId: ROBIN,
          date: '2027-01-20',
          versions: [
            {
              publishedAt: '2027-01-18T08:00:00.000Z',
              shifts: [{ startsAt: '08:00', endsAt: '12:00', worksiteId: HARBOUR }],
            },
          ],
        },
        {
          workerId: ROBIN,
          date: '2027-01-21',
          versions: [{ shifts: [{ startsAt: '08:00' }] }, { shifts: [{ startsAt: '09:00' }] }],
        },
      ],
    });
    // The company's own engagements only, each with its terms or none.
    expect(
      (read['engagements'] as { workerName: string; terms: unknown }[]).map((e) => [
        e.workerName,
        e.terms,
      ]),
    ).toEqual([
      ['Robin Worker (demo)', TERMS],
      ['Sam Supervisor (demo)', null],
    ]);
    await env.DB.prepare('DELETE FROM schedule_revisions WHERE number = 4').run();
    expect(await json(await call(PERIOD, { cookie: admin }))).toMatchObject({
      historyComplete: false,
    });
  });

  it('marks each recorded entry as live, received later or added by a reviewer', async () => {
    await choose(true);
    await put({ ...TERMS, version: 1 });
    const event = (sequence: number, type: string, at: string, received: string) =>
      env.DB.prepare(
        'INSERT INTO time_events (id, worker_id, sequence, event_type, occurred_at, received_at, worksite_id, recorded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      ).bind(
        crypto.randomUUID(),
        ROBIN,
        sequence,
        type,
        at,
        received,
        type === 'start' ? HARBOUR : null,
        DEMO.employee,
      );
    await env.DB.batch([
      event(1, 'start', '2026-06-02T06:00:00.000Z', '2026-06-02T06:00:02.000Z'),
      // Tapped at the moment itself without a connection: received the next day.
      event(2, 'break', '2026-06-02T10:00:00.000Z', '2026-06-03T05:00:00.000Z'),
      event(3, 'resume', '2026-06-02T10:30:00.000Z', '2026-06-03T05:00:00.000Z'),
      env.DB.prepare(
        "INSERT INTO time_adjustments (id, worker_id, kind, event_type, occurred_at, reason, actor_user_id, created_at) VALUES (?, ?, 'add', 'stop', '2026-06-02T13:30:00.000Z', 'Forgot to stop (demo)', ?, '2026-06-03T08:00:00.000Z')",
      ).bind(crypto.randomUUID(), ROBIN, DEMO.admin),
    ]);
    const records = (query: string, cookie = admin) =>
      call(`/api/v1/part-time/records?${query}`, { cookie });
    const june = `workerId=${ROBIN}&from=2026-06-01&to=2026-06-30`;
    expect(await json(await records(june))).toMatchObject({
      workerId: ROBIN,
      voided: 0,
      sessions: [
        {
          date: '2026-06-02',
          worksiteId: HARBOUR,
          workedMs: 7 * 3_600_000,
          breakMs: 1_800_000,
          events: [
            { type: 'start', origin: 'live' },
            { type: 'break', origin: 'later' },
            { type: 'resume', origin: 'later' },
            { type: 'stop', origin: 'correction' },
          ],
        },
      ],
    });
    // Only for someone recorded as part-time, and at most a month at a time.
    const sam = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
    expect((await records(`workerId=${sam}&from=2026-06-01&to=2026-06-30`)).status).toBe(404);
    expect((await records(`workerId=${ROBIN}&from=2026-06-01&to=2026-07-02`)).status).toBe(422);
    await choose(false);
    expect((await records(june)).status).toBe(409);
  });

  it('refuses supervisors, workers and visitors on every route', async () => {
    const paths = [
      PERIOD,
      `/api/v1/part-time/records?workerId=${ROBIN}&from=2026-06-01&to=2026-06-02`,
    ];
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      for (const path of paths) expect((await call(path, { cookie })).status).toBe(403);
      expect((await put({ ...TERMS, version: 1 }, ENGAGEMENT, cookie)).status).toBe(403);
    }
    for (const path of paths) expect((await call(path)).status).toBe(401);
    for (const query of [
      '',
      '?from=2027-01-01',
      '?from=2027-01-02&to=2027-01-01',
      '?from=2027-01-01&to=2027-04-01',
    ])
      expect((await call(`/api/v1/part-time${query}`, { cookie: admin })).status).toBe(422);
  });
});
