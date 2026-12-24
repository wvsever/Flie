import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC42 Part B, ADR 0064 (accepted by the owner on 16 December 2026): economic unemployment on the
// plan, per worker. Synthetic rows only; nothing is sent to the RVA.

const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const ZONE = 'Europe/Brussels';
const AT = '2026-03-03T07:00:00.000Z';

const today = (): string => localDateIn(new Date(), ZONE);
const tomorrow = (): string => addDays(today(), 1);

interface View {
  workers: { id: string }[];
  days: { id: string; workerId: string; date: string }[];
  notices: { id: string; workerIds: string[]; rvaNumber: string | null; version: number }[];
  worksites: { id: string; address: string }[];
  engagements: { workerId: string; employerName: string }[];
}

let admin = '';
let supervisor = '';
let employee = '';
let yardWorker = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  // A worker on the yard only, a site the demo supervisor does not supervise.
  yardWorker = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO workers (id, display_name, created_at, updated_at) VALUES (?, 'Yard Hand (synthetic)', ?, ?)",
    ).bind(yardWorker, AT, AT),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', ?, ?)",
    ).bind(crypto.randomUUID(), yardWorker, EMPLOYER, AT, AT),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', ?, ?)",
    ).bind(crypto.randomUUID(), yardWorker, YARD, AT, AT),
  ]);
});

const send = (method: string, path: string, body: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method, cookie, body });
const read = async (cookie = admin, from = today(), to = addDays(today(), 60)): Promise<View> => {
  const response = await call(`/api/v1/economic-unemployment?from=${from}&to=${to}`, { cookie });
  expect(response.status).toBe(200);
  return json<View>(response);
};
const day = (workerId: string, date = tomorrow()) => ({ id: crypto.randomUUID(), workerId, date });
const notice = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  kind: 'full',
  firstDay: addDays(today(), 10),
  lastDay: addDays(today(), 14),
  form: 'posting-site',
  worksiteId: HARBOUR,
  workerIds: [ROBIN, KIM],
  noticeDate: addDays(today(), 3),
  rvaNumber: 'SYNTH-RVA-0042',
  rvaDate: addDays(today(), 10),
  ...overrides,
});
async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}
const count = async (sql: string, ...values: unknown[]): Promise<number> =>
  (
    await env.DB.prepare(`SELECT count(*) AS n FROM ${sql}`)
      .bind(...values)
      .first<{ n: number }>()
  )?.n ?? 0;

describe('economic-unemployment days on the plan', () => {
  it('lets an administrator plan a day for anyone, replays a repeat and refuses a reused id', async () => {
    const yard = day(yardWorker);
    const created = await send('POST', '/economic-unemployment/days', yard);
    expect(created.status).toBe(201);
    const again = await send('POST', '/economic-unemployment/days', yard);
    expect(again.status).toBe(200);
    expect((await json<{ replayed: boolean }>(again)).replayed).toBe(true);
    const reused = await send('POST', '/economic-unemployment/days', {
      ...yard,
      date: addDays(tomorrow(), 1),
    });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    // On the plan it is an absence of its own kind, a whole day, and blocks a shift that day.
    const plan = await json<{ absences: { id: string; kind: string; startsAt: string }[] }>(
      await call(`/api/v1/plan?from=${tomorrow()}&to=${tomorrow()}`, { cookie: admin }),
    );
    expect(plan.absences.find((a) => a.id === yard.id)).toMatchObject({
      kind: 'economic-unemployment',
      startsAt: '00:00',
    });
    const shift = await send('POST', '/plan/shifts', {
      id: crypto.randomUUID(),
      workerId: yardWorker,
      worksiteId: YARD,
      date: tomorrow(),
      startsAt: '07:00',
      endsAt: '12:00',
    });
    expect(await reason(shift)).toBe('worker-absent');
    expect(
      await count("audit_events WHERE action = 'absence.add' AND resource_id = ?", yard.id),
    ).toBe(1);
  });

  it('keeps a supervisor to the workers of their sites and refuses workers', async () => {
    const robin = day(ROBIN);
    expect((await send('POST', '/economic-unemployment/days', robin, supervisor)).status).toBe(201);
    // Another site's worker reads as unknown, and their day as not found.
    const yard = day(yardWorker);
    const refused = await send('POST', '/economic-unemployment/days', yard, supervisor);
    expect(refused.status).toBe(422);
    expect(await count('absences WHERE worker_id = ?', yardWorker)).toBe(0);
    expect((await send('POST', '/economic-unemployment/days', yard)).status).toBe(201);
    expect(
      (await send('DELETE', `/economic-unemployment/days/${yard.id}`, undefined, supervisor))
        .status,
    ).toBe(404);
    // Replaying another site's id gives nothing away either.
    expect(await reason(await send('POST', '/economic-unemployment/days', yard, supervisor))).toBe(
      'mutation-reused',
    );

    const own = await read(supervisor);
    expect(own.workers.map((w) => w.id)).not.toContain(yardWorker);
    expect(own.days.map((d) => d.id)).toEqual([robin.id]);
    expect((await read()).days.map((d) => d.id).sort()).toEqual([robin.id, yard.id].sort());

    // A worker gets no access at all; a stranger must sign in.
    expect((await send('POST', '/economic-unemployment/days', day(ROBIN), employee)).status).toBe(
      403,
    );
    expect(
      (
        await call(`/api/v1/economic-unemployment?from=${today()}&to=${today()}`, {
          cookie: employee,
        })
      ).status,
    ).toBe(403);
    expect((await call(`/api/v1/economic-unemployment?from=${today()}&to=${today()}`)).status).toBe(
      401,
    );
    // The plan's own absence routes stay for administrators.
    expect(
      (
        await send(
          'POST',
          '/plan/absences',
          { ...day(ROBIN), startsAt: '00:00', endsAt: '23:59', kind: 'economic-unemployment' },
          supervisor,
        )
      ).status,
    ).toBe(403);

    expect(
      (await send('DELETE', `/economic-unemployment/days/${robin.id}`, undefined, supervisor))
        .status,
    ).toBe(200);
  });

  it('never removes another kind of absence', async () => {
    const plain = { ...day(ROBIN), startsAt: '08:00', endsAt: '12:00', reason: 'Doctor (demo)' };
    expect((await send('POST', '/plan/absences', plain)).status).toBe(201);
    expect(
      (await send('DELETE', `/economic-unemployment/days/${plain.id}`, undefined)).status,
    ).toBe(404);
    expect(await count('absences WHERE id = ?', plain.id)).toBe(1);
  });

  it('refuses a range that is too long or malformed', async () => {
    const response = await call(
      `/api/v1/economic-unemployment?from=${today()}&to=${addDays(today(), 600)}`,
      { cookie: admin },
    );
    expect(response.status).toBe(422);
  });
});

describe('economic-unemployment days for a crew or a site in one action', () => {
  interface CrewAnswer {
    planned: { workerId: string; days: number }[];
    alreadyPlanned: string[];
    leftOut: { workerId: string; reason: string; dates: string[] }[];
  }
  const week = (): string[] => [1, 2, 3].map((offset) => addDays(today(), offset));
  const crew = (overrides: Record<string, unknown> = {}) => ({
    worksiteId: HARBOUR,
    workerIds: [ROBIN, KIM],
    dates: week(),
    ...overrides,
  });
  const plan = (body: unknown, cookie = admin) =>
    send('POST', '/economic-unemployment/crew-days', body, cookie);
  const economicRows = (workerId: string) =>
    count("absences WHERE kind = 'economic_unemployment' AND worker_id = ?", workerId);
  const crewEvents = () => count("audit_events WHERE action = 'absence.add-crew'");
  const sorted = <T extends { workerId: string }>(rows: readonly T[]): T[] =>
    [...rows].sort((a, b) => a.workerId.localeCompare(b.workerId));

  it('plans the crew of a supervisor’s own site with one audit event per worker, once', async () => {
    const body = crew({ reason: ' No material (demo) ' });
    const created = await plan(body, supervisor);
    expect(created.status).toBe(201);
    const answer = await json<CrewAnswer>(created);
    expect(sorted(answer.planned)).toEqual(
      sorted([
        { workerId: ROBIN, days: 3 },
        { workerId: KIM, days: 3 },
      ]),
    );
    expect(answer).toMatchObject({ alreadyPlanned: [], leftOut: [] });
    expect((await read(supervisor)).days).toHaveLength(6);
    const events = await env.DB.prepare(
      `SELECT e.metadata, a.worker_id, a.absence_date, a.reason FROM audit_events e
       JOIN absences a ON a.id = e.resource_id
       WHERE e.action = 'absence.add-crew' AND e.resource_type = 'absence' ORDER BY a.worker_id`,
    ).all<{ metadata: string; worker_id: string; absence_date: string; reason: string }>();
    expect(events.results.map((event) => event.worker_id)).toEqual([ROBIN, KIM].sort());
    for (const event of events.results) {
      expect(event).toMatchObject({ absence_date: week()[2], reason: 'No material (demo)' });
      expect(JSON.parse(event.metadata)).toEqual({
        kind: 'economic_unemployment',
        worksiteId: HARBOUR,
        days: 3,
        firstDay: week()[0],
        lastDay: week()[2],
      });
    }

    // The same request again writes nothing twice; one day more adds only that day.
    const again = await plan(body, supervisor);
    expect(again.status).toBe(200);
    expect(await json<CrewAnswer>(again)).toEqual({
      planned: [],
      alreadyPlanned: [ROBIN, KIM].sort(),
      leftOut: [],
    });
    expect(await economicRows(ROBIN)).toBe(3);
    expect(await crewEvents()).toBe(2);
    const longer = await plan(
      crew({ workerIds: [ROBIN], dates: [...week(), addDays(today(), 4)] }),
      supervisor,
    );
    expect((await json<CrewAnswer>(longer)).planned).toEqual([{ workerId: ROBIN, days: 1 }]);
  });

  it('writes each day once when the same request arrives twice at the same time', async () => {
    const answers = await Promise.all([plan(crew()), plan(crew())]);
    for (const answer of answers) expect([200, 201]).toContain(answer.status);
    expect(await economicRows(ROBIN)).toBe(3);
    expect(await economicRows(KIM)).toBe(3);
    expect(await crewEvents()).toBe(2);
  });

  it('refuses workers, strangers and another supervisor’s site', async () => {
    expect((await plan(crew(), employee)).status).toBe(403);
    expect(
      (await call('/api/v1/economic-unemployment/crew-days', { method: 'POST', body: crew() }))
        .status,
    ).toBe(401);
    // A site the supervisor does not supervise answers exactly as one that does not exist.
    const yard = await plan(crew({ worksiteId: YARD, workerIds: [yardWorker] }), supervisor);
    const unknown = await plan(crew({ worksiteId: crypto.randomUUID() }), supervisor);
    expect([yard.status, unknown.status]).toEqual([422, 422]);
    expect(await reason(yard)).toBe('unknown');
    expect(await reason(unknown)).toBe('unknown');
    // Another site's worker, named for the supervisor's own site, is left out like an unknown one.
    const stranger = crypto.randomUUID();
    const mixed = await plan(crew({ workerIds: [ROBIN, yardWorker, stranger] }), supervisor);
    expect(mixed.status).toBe(201);
    const answer = await json<CrewAnswer>(mixed);
    expect(answer.planned).toEqual([{ workerId: ROBIN, days: 3 }]);
    expect(sorted(answer.leftOut)).toEqual(
      sorted([
        { workerId: yardWorker, reason: 'not-on-site', dates: [] },
        { workerId: stranger, reason: 'not-on-site', dates: [] },
      ]),
    );
    expect(await economicRows(yardWorker)).toBe(0);
    expect((await plan(crew({ worksiteId: YARD, workerIds: [yardWorker] }))).status).toBe(201);
  });

  it('leaves out a worker with a shift or another absence on one of the days, and plans the rest', async () => {
    const [first, second] = week();
    await env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', ?, ?)",
    )
      .bind(crypto.randomUUID(), yardWorker, HARBOUR, AT, AT)
      .run();
    // A shift at any site stands in the way, as for one worker.
    expect(
      (
        await send('POST', '/plan/shifts', {
          id: crypto.randomUUID(),
          workerId: yardWorker,
          worksiteId: YARD,
          date: second,
          startsAt: '07:00',
          endsAt: '12:00',
        })
      ).status,
    ).toBe(201);
    const leave = { ...day(KIM, first), startsAt: '08:00', endsAt: '12:00', reason: 'Leave' };
    expect((await send('POST', '/plan/absences', leave)).status).toBe(201);

    const response = await plan(crew({ workerIds: [ROBIN, KIM, yardWorker] }), supervisor);
    expect(response.status).toBe(201);
    const answer = await json<CrewAnswer>(response);
    expect(answer.planned).toEqual([{ workerId: ROBIN, days: 3 }]);
    expect(sorted(answer.leftOut)).toEqual(
      sorted([
        { workerId: KIM, reason: 'worker-absent', dates: [first] },
        { workerId: yardWorker, reason: 'overlapping-shift', dates: [second] },
      ]),
    );
    // None of their other days was planned either.
    expect(await economicRows(KIM)).toBe(0);
    expect(await economicRows(yardWorker)).toBe(0);
    expect(await crewEvents()).toBe(1);

    // Once the absence is gone, the same request plans Kim and leaves Robin as they are.
    expect((await send('DELETE', `/plan/absences/${leave.id}`, undefined)).status).toBe(200);
    const retried = await json<CrewAnswer>(await plan(crew(), supervisor));
    expect(retried).toMatchObject({
      planned: [{ workerId: KIM, days: 3 }],
      alreadyPlanned: [ROBIN],
    });
  });

  it('plans only the days the worker is on the site, and nobody who left the company', async () => {
    await env.DB.batch([
      env.DB.prepare(
        'UPDATE assignments SET ends_on = ? WHERE worker_id = ? AND worksite_id = ?',
      ).bind(week()[1], ROBIN, HARBOUR),
      env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(KIM),
    ]);
    const answer = await json<CrewAnswer>(await plan(crew()));
    expect(answer.planned).toEqual([{ workerId: ROBIN, days: 2 }]);
    expect(answer.leftOut).toEqual([{ workerId: KIM, reason: 'worker-inactive', dates: [] }]);
  });

  it('refuses malformed and oversized requests', async () => {
    const many = (n: number) => Array.from({ length: n }, () => crypto.randomUUID());
    const days = (n: number) => Array.from({ length: n }, (_, i) => addDays(today(), i));
    for (const bad of [
      { worksiteId: 'harbour' },
      { workerIds: [] },
      { workerIds: 'all' },
      { workerIds: ['robin'] },
      { workerIds: many(201) },
      { dates: [] },
      { dates: ['2026-02-30'] },
      { dates: days(71) },
      { workerIds: many(29), dates: days(70) },
      { reason: 'x'.repeat(201) },
    ])
      expect((await plan(crew(bad))).status, Object.keys(bad).join()).toBe(422);
    expect(await crewEvents()).toBe(0);
  });

  it('counts every day of a large crew, past the plan’s own list limit', async () => {
    const dates = Array.from({ length: 55 }, (_, i) => addDays(today(), i));
    const ids = Array.from({ length: 20 }, () => crypto.randomUUID());
    await env.DB.batch(
      ids.flatMap((id) => [
        env.DB.prepare(
          "INSERT INTO workers (id, display_name, created_at, updated_at) VALUES (?, 'Crew (synthetic)', ?, ?)",
        ).bind(id, AT, AT),
        env.DB.prepare(
          "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', '2026-01-05', ?, ?)",
        ).bind(crypto.randomUUID(), id, YARD, AT, AT),
      ]),
    );
    expect((await plan({ worksiteId: YARD, workerIds: ids, dates })).status).toBe(201);
    expect((await read()).days).toHaveLength(1100);
  });
});

describe('economic-unemployment notices', () => {
  it('records what the office states, with an audit event, and replays a repeat', async () => {
    const body = notice();
    const created = await send('POST', '/economic-unemployment/notices', body);
    expect(created.status).toBe(201);
    expect(await json<{ notice: { workerIds: string[] } }>(created)).toMatchObject({
      notice: { workerIds: [ROBIN, KIM].sort(), rvaNumber: 'SYNTH-RVA-0042', version: 1 },
    });
    const again = await send('POST', '/economic-unemployment/notices', body);
    expect(again.status).toBe(200);
    const reused = await send('POST', '/economic-unemployment/notices', {
      ...body,
      rvaNumber: 'SYNTH-RVA-9999',
    });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'economic-notice.create' AND resource_id = ?",
    )
      .bind(body.id)
      .first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toEqual({
      kind: 'full',
      firstDay: body.firstDay,
      lastDay: body.lastDay,
      form: 'posting_site',
      workers: 2,
    });
    expect(audit?.metadata).not.toContain('SYNTH-RVA');
  });

  it('refuses malformed notices, unknown workers and sites', async () => {
    for (const bad of [
      { kind: 'half' },
      { lastDay: addDays(today(), 5) },
      { form: 'posting-site', worksiteId: null },
      { form: 'letter', worksiteId: HARBOUR },
      { workerIds: [] },
      { workerIds: [crypto.randomUUID()] },
      { worksiteId: crypto.randomUUID() },
      { rvaNumber: 'x'.repeat(41) },
      { noticeDate: '2026-02-30' },
    ])
      expect(
        (await send('POST', '/economic-unemployment/notices', notice(bad))).status,
        JSON.stringify(bad),
      ).toBe(422);
  });

  it('corrects against the version read and removes with an audit event', async () => {
    const body = notice();
    await send('POST', '/economic-unemployment/notices', body);
    const corrected = await send('PUT', `/economic-unemployment/notices/${body.id}`, {
      ...body,
      workerIds: [ROBIN],
      rvaNumber: 'SYNTH-RVA-0043',
      version: 1,
    });
    expect(corrected.status).toBe(200);
    expect(await json<{ workerIds: string[]; version: number }>(corrected)).toMatchObject({
      workerIds: [ROBIN],
      version: 2,
    });
    // The same correction again answers the stored notice; a stale one changes nothing.
    expect(
      (
        await send('PUT', `/economic-unemployment/notices/${body.id}`, {
          ...body,
          workerIds: [ROBIN],
          rvaNumber: 'SYNTH-RVA-0043',
          version: 1,
        })
      ).status,
    ).toBe(200);
    const stale = await send('PUT', `/economic-unemployment/notices/${body.id}`, {
      ...body,
      workerIds: [KIM],
      version: 1,
    });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    expect(
      await count(
        'economic_unemployment_notice_workers WHERE notice_id = ? AND worker_id = ?',
        body.id,
        ROBIN,
      ),
    ).toBe(1);
    expect(await count('economic_unemployment_notice_workers WHERE notice_id = ?', body.id)).toBe(
      1,
    );

    expect(
      (await send('DELETE', `/economic-unemployment/notices/${body.id}`, undefined)).status,
    ).toBe(200);
    expect(
      (await send('DELETE', `/economic-unemployment/notices/${body.id}`, undefined)).status,
    ).toBe(404);
    expect(
      await count(
        "audit_events WHERE resource_type = 'economic-notice' AND resource_id = ? AND action IN ('economic-notice.correct', 'economic-notice.remove')",
        body.id,
      ),
    ).toBe(2);
  });

  it('lets only administrators write, and a supervisor read only notices of their sites', async () => {
    const harbour = notice();
    const yard = notice({ worksiteId: YARD, workerIds: [yardWorker] });
    const mixed = notice({
      form: 'posting-company',
      worksiteId: null,
      workerIds: [ROBIN, yardWorker],
    });
    for (const body of [harbour, yard, mixed])
      expect((await send('POST', '/economic-unemployment/notices', body)).status).toBe(201);
    for (const cookie of [supervisor, employee]) {
      expect((await send('POST', '/economic-unemployment/notices', notice(), cookie)).status).toBe(
        403,
      );
      expect(
        (
          await send(
            'PUT',
            `/economic-unemployment/notices/${harbour.id}`,
            { ...harbour, version: 1 },
            cookie,
          )
        ).status,
      ).toBe(403);
      expect(
        (await send('DELETE', `/economic-unemployment/notices/${harbour.id}`, undefined, cookie))
          .status,
      ).toBe(403);
    }
    expect((await read(supervisor)).notices.map((n) => n.id)).toEqual([harbour.id]);
    expect((await read()).notices).toHaveLength(3);
  });
});

describe('personal data of economic unemployment', () => {
  it('unlinks a worker on erasure, drops a letter that named only them, and keeps a posting', async () => {
    await env.DB.batch([
      env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(yardWorker),
      env.DB.prepare("UPDATE engagements SET ends_on = '2026-03-31' WHERE worker_id = ?").bind(
        yardWorker,
      ),
      env.DB.prepare("UPDATE assignments SET ends_on = '2026-03-31' WHERE worker_id = ?").bind(
        yardWorker,
      ),
    ]);
    const letter = notice({
      form: 'letter',
      worksiteId: null,
      workerIds: [yardWorker],
      firstDay: '2026-03-09',
      lastDay: '2026-03-13',
    });
    const posting = notice({
      form: 'posting-company',
      worksiteId: null,
      workerIds: [ROBIN, yardWorker],
      firstDay: '2026-03-09',
      lastDay: '2026-03-13',
    });
    for (const body of [letter, posting])
      expect((await send('POST', '/economic-unemployment/notices', body)).status).toBe(201);
    const exported = await json<{
      sections: {
        economicUnemploymentNotices: { id: string; rvaNumber: string; otherWorkers: number }[];
      };
    }>(await call(`/api/v1/privacy/export?workerId=${yardWorker}`, { cookie: admin }));
    expect(exported.sections.economicUnemploymentNotices).toHaveLength(2);
    expect(exported.sections.economicUnemploymentNotices[0]).toMatchObject({
      rvaNumber: 'SYNTH-RVA-0042',
    });

    const erased = await send('POST', '/privacy/erase', {
      workerId: yardWorker,
      confirmName: 'Yard Hand (synthetic)',
    });
    expect(erased.status).toBe(200);
    expect(
      await count('economic_unemployment_notice_workers WHERE worker_id = ?', yardWorker),
    ).toBe(0);
    expect(await count('economic_unemployment_notices WHERE id = ?', letter.id)).toBe(0);
    expect(await count('audit_events WHERE resource_id = ?', letter.id)).toBe(0);
    expect(await count('economic_unemployment_notices WHERE id = ?', posting.id)).toBe(1);
    expect(
      await count('economic_unemployment_notice_workers WHERE notice_id = ?', posting.id),
    ).toBe(1);
  });

  it('deletes notices with the plan once their last day is before the plan period', async () => {
    const boundary = yearsBefore(today(), 1);
    const old = notice({
      firstDay: addDays(boundary, -10),
      lastDay: addDays(boundary, -1),
      noticeDate: null,
      rvaDate: null,
    });
    const kept = notice({
      firstDay: addDays(boundary, -10),
      lastDay: boundary,
      noticeDate: null,
      rvaDate: null,
    });
    for (const body of [old, kept])
      expect((await send('POST', '/economic-unemployment/notices', body)).status).toBe(201);
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect((await send('PUT', '/retention-policy', { planYears: 1, version })).status).toBe(200);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await count('economic_unemployment_notices WHERE id = ?', old.id)).toBe(0);
    expect(await count('economic_unemployment_notice_workers WHERE notice_id = ?', old.id)).toBe(0);
    expect(await count('audit_events WHERE resource_id = ?', old.id)).toBe(0);
    expect(await count('economic_unemployment_notices WHERE id = ?', kept.id)).toBe(1);
  });
});
