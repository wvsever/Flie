import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

interface Request {
  id: string;
  workerId: string;
  workerName: string;
  category: string;
  firstDate: string;
  lastDate: string;
  minutes: number;
  days: { date: string; startsAt: string; endsAt: string; minutes: number }[];
  state: string;
  decisionReason: string | null;
  version: number;
  conflicts?: { shiftId: string; kind: string }[];
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');
const inDays = (n: number): string => addDays(today(), n);

let admin = '';
let robin = '';
let sam = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, robin, sam] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.employee),
    signIn(DEMO.supervisor),
  ]);
});

const ask = (cookie: string, body: Record<string, unknown>) =>
  call('/api/v1/me/absence-requests', { method: 'POST', cookie, body });

const holiday = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  category: 'holiday',
  days: [{ date: inDays(10) }, { date: inDays(11), startsAt: '08:00', endsAt: '12:00' }],
  ...overrides,
});

const act = (cookie: string, request: Request, body: Record<string, unknown>) =>
  call(`/api/v1/absence-requests/${request.id}/actions`, {
    method: 'POST',
    cookie,
    body: { mutationId: crypto.randomUUID(), version: request.version, ...body },
  });

async function created(cookie: string, body = holiday()): Promise<Request> {
  const response = await ask(cookie, body);
  expect(response.status).toBe(201);
  return (await json<{ request: Request }>(response)).request;
}

async function problem(response: Response): Promise<Record<string, unknown>> {
  return { status: response.status, ...(await json(response)) };
}

const planShift = (date: string, startsAt = '07:00', endsAt = '15:00') =>
  call('/api/v1/plan/shifts', {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), workerId: ROBIN, worksiteId: HARBOUR, date, startsAt, endsAt },
  });

describe('requesting time off', () => {
  it('records a request for the signed-in worker, counted in the company time zone, and replays it', async () => {
    const body = holiday();
    const response = await ask(robin, body);
    expect(response.status).toBe(201);
    const { request, replayed } = await json<{ request: Request; replayed: boolean }>(response);
    expect(replayed).toBe(false);
    expect(request).toMatchObject({
      workerId: ROBIN,
      category: 'holiday',
      firstDate: inDays(10),
      lastDate: inDays(11),
      state: 'pending',
      version: 1,
    });
    expect(request.days[1]).toEqual({
      date: inDays(11),
      startsAt: '08:00',
      endsAt: '12:00',
      minutes: 240,
    });

    const again = await ask(robin, body);
    expect(again.status).toBe(200);
    expect((await json<{ replayed: boolean }>(again)).replayed).toBe(true);
    expect(await problem(await ask(robin, { ...body, category: 'training' }))).toMatchObject({
      status: 409,
      reason: 'mutation-reused',
    });
    // Another worker cannot take over the id either.
    expect(await problem(await ask(sam, body))).toMatchObject({
      status: 409,
      reason: 'mutation-reused',
    });
    const mine = await json<{ requests: Request[] }>(
      await call('/api/v1/me/absence-requests', { cookie: robin }),
    );
    expect(mine.requests.map((r) => r.id)).toEqual([body.id]);
  });

  it('counts the spring DST day as 23 hours and refuses a time that does not exist', async () => {
    const whole = await created(robin, holiday({ days: [{ date: '2027-03-28' }] }));
    expect(whole.minutes).toBe(23 * 60);
    // The same time the next day exists.
    const nextDay = await created(
      robin,
      holiday({ days: [{ date: '2027-03-29', startsAt: '02:30', endsAt: '04:00' }] }),
    );
    expect(nextDay.minutes).toBe(90);
    expect(
      await problem(
        await ask(
          robin,
          holiday({ days: [{ date: '2027-03-28', startsAt: '02:30', endsAt: '04:00' }] }),
        ),
      ),
    ).toMatchObject({ status: 422, field: 'days', reason: 'nonexistent-time' });
  });

  it('refuses free-text reasons, gaps, the past, overlaps with an open request and people without a worker record', async () => {
    const invalid = async (body: Record<string, unknown>) => problem(await ask(robin, body));
    expect(await invalid(holiday({ category: 'Doctor' }))).toMatchObject({
      status: 422,
      field: 'category',
    });
    expect(await invalid(holiday({ category: 'sick' }))).toMatchObject({ status: 422 });
    expect(
      await invalid(holiday({ days: [{ date: inDays(3) }, { date: inDays(5) }] })),
    ).toMatchObject({ status: 422, reason: 'not-consecutive' });
    expect(await invalid(holiday({ days: [{ date: inDays(-1) }] }))).toMatchObject({
      status: 422,
      reason: 'in-the-past',
    });
    expect(await invalid(holiday({ days: [{ date: inDays(500) }] }))).toMatchObject({
      status: 422,
      reason: 'too-far-ahead',
    });
    await created(robin);
    expect(
      await invalid(holiday({ days: [{ date: inDays(11), startsAt: '11:00', endsAt: '13:00' }] })),
    ).toMatchObject({ status: 409, reason: 'overlapping-request' });
    // The afternoon of the half day is still free.
    await created(
      robin,
      holiday({
        category: 'family-event',
        days: [{ date: inDays(11), startsAt: '12:00', endsAt: '16:00' }],
      }),
    );
    expect(await problem(await ask(admin, holiday()))).toMatchObject({
      status: 409,
      reason: 'no-worker',
    });
    expect(
      (await call('/api/v1/me/absence-requests', { method: 'POST', body: holiday() })).status,
    ).toBe(401);
  });
});

describe('who sees and decides', () => {
  it("keeps one worker's request from another, and from supervisors", async () => {
    const request = await created(robin);
    const other = await created(sam, holiday({ category: 'training' }));
    // Sam is a supervisor with a worker record: he sees his own and nothing of Robin's.
    expect((await call(`/api/v1/absence-requests/${request.id}`, { cookie: sam })).status).toBe(
      404,
    );
    expect((await act(sam, request, { action: 'cancel' })).status).toBe(404);
    expect((await act(sam, request, { action: 'approve' })).status).toBe(404);
    expect((await call(`/api/v1/absence-requests/${other.id}`, { cookie: robin })).status).toBe(
      404,
    );
    expect((await act(robin, other, { action: 'cancel' })).status).toBe(404);
    const samsOwn = await json<{ requests: Request[] }>(
      await call('/api/v1/me/absence-requests', { cookie: sam }),
    );
    expect(samsOwn.requests.map((r) => r.id)).toEqual([other.id]);
    // Only administrators list everyone's open requests, and decide.
    for (const cookie of [robin, sam])
      expect((await call('/api/v1/absence-requests', { cookie })).status).toBe(403);
    expect((await act(robin, request, { action: 'approve' })).status).toBe(403);
    expect((await act(robin, request, { action: 'refuse' })).status).toBe(403);
    expect((await call(`/api/v1/absence-requests/${request.id}`, { cookie: robin })).status).toBe(
      200,
    );
    expect(
      (await call(`/api/v1/absence-requests/${crypto.randomUUID()}`, { cookie: admin })).status,
    ).toBe(404);
  });

  it('refuses with an optional reason from the list, and replays the decision', async () => {
    const request = await created(robin);
    const body = { action: 'refuse', reason: 'staffing', mutationId: crypto.randomUUID() };
    const refused = await act(admin, request, body);
    expect(refused.status).toBe(200);
    expect((await json<{ request: Request }>(refused)).request).toMatchObject({
      state: 'refused',
      decisionReason: 'staffing',
      version: 2,
    });
    const replay = await act(admin, request, body);
    expect(await json(replay)).toMatchObject({ replayed: true });
    expect(await problem(await act(admin, request, { ...body, action: 'approve' }))).toMatchObject({
      status: 409,
      reason: 'mutation-reused',
    });
    expect(
      await problem(await act(admin, { ...request, version: 2 }, { action: 'approve' })),
    ).toMatchObject({ status: 409, reason: 'invalid-transition' });
    const second = await created(robin, holiday({ days: [{ date: inDays(20) }] }));
    expect(
      await problem(await act(admin, second, { action: 'refuse', reason: 'Too busy' })),
    ).toMatchObject({ status: 422, field: 'reason' });
    expect(
      await problem(await act(admin, { ...second, version: 7 }, { action: 'refuse' })),
    ).toMatchObject({ status: 409, reason: 'stale-version' });
  });
});

describe('construction catch-up rest (ADR 0024 amendment of 5 December 2026)', () => {
  it('marks only an approved compensatory-rest request, and keeps the mark on later changes', async () => {
    const rest = await created(
      robin,
      holiday({ category: 'compensatory-rest', days: [{ date: inDays(40) }] }),
    );
    expect(rest).toMatchObject({ constructionCatchUp: false });
    // Only true or absent; only on an approval.
    expect(
      await problem(await act(admin, rest, { action: 'approve', constructionCatchUp: 'yes' })),
    ).toMatchObject({ status: 422, field: 'constructionCatchUp', reason: 'boolean' });
    expect(
      await problem(await act(admin, rest, { action: 'refuse', constructionCatchUp: true })),
    ).toMatchObject({ status: 422, field: 'constructionCatchUp', reason: 'not-allowed' });
    const approved = await act(admin, rest, { action: 'approve', constructionCatchUp: true });
    expect(approved.status).toBe(200);
    expect((await json<{ request: Request }>(approved)).request).toMatchObject({
      state: 'approved',
      constructionCatchUp: true,
      version: 2,
    });
    // The plan carries the mark, so the catch-up rest page does not count the day (ADR 0044).
    const plan = await json<{ absences: Record<string, unknown>[] }>(
      await call(`/api/v1/plan?from=${inDays(40)}&to=${inDays(40)}`, { cookie: admin }),
    );
    expect(plan.absences).toEqual([
      expect.objectContaining({ category: 'compensatory-rest', constructionCatchUp: true }),
    ]);
    const cancelled = await act(
      admin,
      { ...rest, version: 2 },
      { action: 'cancel', reason: 'staffing' },
    );
    expect((await json<{ request: Request }>(cancelled)).request).toMatchObject({
      state: 'cancelled',
      constructionCatchUp: true,
    });

    // Another category never carries it.
    const leave = await created(robin, holiday({ days: [{ date: inDays(45) }] }));
    expect(
      await problem(await act(admin, leave, { action: 'approve', constructionCatchUp: true })),
    ).toMatchObject({ status: 422, field: 'constructionCatchUp', reason: 'not-allowed' });
  });
});

describe('approval and the plan', () => {
  it('shows conflicting shifts, refuses approval until they move, then puts the days on the plan', async () => {
    const date = inDays(10);
    const shift = await json<{ shift: { id: string } }>(await planShift(date));
    const request = await created(robin);

    const open = await json<{ requests: Request[] }>(
      await call('/api/v1/absence-requests', { cookie: admin }),
    );
    expect(open.requests).toHaveLength(1);
    expect(open.requests[0]?.workerName).toBe('Robin Worker (demo)');
    expect(open.requests[0]?.conflicts).toEqual([
      expect.objectContaining({ shiftId: shift.shift.id, kind: 'planned', date }),
    ]);
    expect(await problem(await act(admin, request, { action: 'approve' }))).toMatchObject({
      status: 409,
      reason: 'overlapping-shift',
      blockers: [shift.shift.id],
    });

    expect(
      (await call(`/api/v1/plan/shifts/${shift.shift.id}`, { method: 'DELETE', cookie: admin }))
        .status,
    ).toBe(200);
    const approved = await act(admin, request, { action: 'approve' });
    expect(approved.status).toBe(200);
    expect((await json<{ request: Request }>(approved)).request.state).toBe('approved');

    const plan = await json<{
      absences: {
        id: string;
        date: string;
        startsAt: string;
        endsAt: string;
        category: string;
        requestId: string;
      }[];
    }>(await call(`/api/v1/plan?from=${date}&to=${inDays(11)}`, { cookie: admin }));
    expect(
      plan.absences.map((a) => [a.date, a.startsAt, a.endsAt, a.category, a.requestId]),
    ).toEqual([
      [date, '00:00', '24:00', 'holiday', request.id],
      [inDays(11), '08:00', '12:00', 'holiday', request.id],
    ]);
    // The approved days now keep shifts out, and are removed by cancelling the request.
    expect((await json<{ reason: string }>(await planShift(date, '13:00', '15:00'))).reason).toBe(
      'worker-absent',
    );
    expect((await planShift(inDays(11), '12:00', '16:00')).status).toBe(201);
    expect(
      await problem(
        await call(`/api/v1/plan/absences/${plan.absences[0]?.id ?? ''}`, {
          method: 'DELETE',
          cookie: admin,
        }),
      ),
    ).toMatchObject({ status: 409, reason: 'from-request' });
    expect(
      await problem(await act(admin, { ...request, version: 2 }, { action: 'cancel' })),
    ).toMatchObject({ status: 422, field: 'reason', reason: 'required' });
    const cancelled = await act(
      admin,
      { ...request, version: 2 },
      {
        action: 'cancel',
        reason: 'entered-in-error',
      },
    );
    expect((await json<{ request: Request }>(cancelled)).request).toMatchObject({
      state: 'cancelled',
      decisionReason: 'entered-in-error',
      version: 3,
    });
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM absences WHERE request_id = ?')
        .bind(request.id)
        .first<{ n: number }>(),
    ).toEqual({ n: 0 });
  });

  it('approves and removes the overlapping draft shifts in one audited step, and replays', async () => {
    const date = inDays(10);
    const robinShift = (await json<{ shift: { id: string } }>(await planShift(date))).shift.id;
    // Sam's shift on the same day is not part of Robin's request and must never be removed.
    const samShift = crypto.randomUUID();
    expect(
      (
        await call('/api/v1/plan/shifts', {
          method: 'POST',
          cookie: admin,
          body: {
            id: samShift,
            workerId: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
            worksiteId: HARBOUR,
            date,
            startsAt: '07:00',
            endsAt: '15:00',
          },
        })
      ).status,
    ).toBe(201);
    const request = await created(robin);

    // A list that leaves out one of the overlapping shifts still blocks, naming them.
    expect(
      await problem(await act(admin, request, { action: 'approve', removeShifts: [samShift] })),
    ).toMatchObject({ status: 409, reason: 'overlapping-shift', blockers: [robinShift] });
    // Only an approval may remove shifts, and only by id.
    expect(
      await problem(await act(admin, request, { action: 'refuse', removeShifts: [robinShift] })),
    ).toMatchObject({ status: 422, field: 'removeShifts', reason: 'not-allowed' });
    expect(
      await problem(await act(admin, request, { action: 'approve', removeShifts: ['x'] })),
    ).toMatchObject({ status: 422, field: 'removeShifts' });
    // Nobody but an administrator approves, whatever the body names.
    expect(
      (await act(sam, request, { action: 'approve', removeShifts: [robinShift] })).status,
    ).toBe(404);
    expect(
      (await act(robin, request, { action: 'approve', removeShifts: [robinShift] })).status,
    ).toBe(403);

    const mutationId = crypto.randomUUID();
    const body = {
      action: 'approve',
      mutationId,
      version: request.version,
      removeShifts: [robinShift, samShift],
    };
    const send = () =>
      call(`/api/v1/absence-requests/${request.id}/actions`, {
        method: 'POST',
        cookie: admin,
        body,
      });
    const approved = await send();
    expect(approved.status).toBe(200);
    expect((await json<{ request: Request }>(approved)).request).toMatchObject({
      state: 'approved',
      version: 2,
    });
    const left = await env.DB.prepare('SELECT id FROM shifts WHERE shift_date = ? ORDER BY id')
      .bind(date)
      .all<{ id: string }>();
    expect(left.results.map((row) => row.id)).toEqual([samShift]);
    const audit = await env.DB.prepare(
      `SELECT resource_id AS id, json_extract(metadata, '$.absenceRequest') AS request
       FROM audit_events WHERE action = 'shift.delete'`,
    ).all<{ id: string; request: string }>();
    expect(audit.results).toEqual([{ id: robinShift, request: request.id }]);
    const absences = await env.DB.prepare('SELECT count(*) AS n FROM absences WHERE request_id = ?')
      .bind(request.id)
      .first<{ n: number }>();
    expect(absences?.n).toBe(2);

    // The same request again replays and changes nothing.
    const replay = await send();
    expect(replay.status).toBe(200);
    expect(await json<{ replayed: boolean }>(replay)).toMatchObject({ replayed: true });
    const after = await env.DB.prepare(
      `SELECT count(*) AS n FROM audit_events WHERE action = 'shift.delete'`,
    ).first<{ n: number }>();
    expect(after?.n).toBe(1);
  });

  it('lets the worker cancel a pending request, or an approved one before it starts', async () => {
    const pending = await created(robin);
    const cancelled = await act(robin, pending, { action: 'cancel' });
    expect((await json<{ request: Request }>(cancelled)).request.state).toBe('cancelled');

    const later = await created(robin, holiday({ days: [{ date: inDays(30) }] }));
    await act(admin, later, { action: 'approve' });
    const withdrawn = await act(robin, { ...later, version: 2 }, { action: 'cancel' });
    expect((await json<{ request: Request }>(withdrawn)).request.state).toBe('cancelled');
    const absences = await env.DB.prepare('SELECT count(*) AS n FROM absences').first<{
      n: number;
    }>();
    expect(absences?.n).toBe(0);

    const todayOnly = await created(robin, holiday({ days: [{ date: today() }] }));
    await act(admin, todayOnly, { action: 'approve' });
    expect(
      await problem(await act(robin, { ...todayOnly, version: 2 }, { action: 'cancel' })),
    ).toMatchObject({ status: 409, reason: 'already-started' });
  });
});

// ADR 0024, amendment "days that are not holiday days": advice only. The server sends the company
// days off and the year's approved holidays for the notes, and never refuses a request for them.
describe('days that are not holiday days', () => {
  const addDaysOff = (entries: Record<string, unknown>[]) =>
    call('/api/v1/calendar/entries', { method: 'POST', cookie: admin, body: { entries } });
  const dayOff = (kind: string, name: string, startsOn: string, endsOn = startsOn) => ({
    id: crypto.randomUUID(),
    kind,
    name,
    startsOn,
    endsOn,
    origin: 'Synthetic calendar (test)',
  });

  it('sends every worker the company days off a request can reach, without their origin, and accepts a holiday over them', async () => {
    expect(
      (
        await addDaysOff([
          dayOff('public-holiday', 'Example holiday', inDays(10)),
          dayOff('rest-day', 'Far ahead', inDays(425)),
          dayOff('rest-day', 'Too far ahead', inDays(440)),
          dayOff('rest-day', 'Yesterday', inDays(-1)),
        ])
      ).status,
    ).toBe(201);
    // A holiday over a public holiday is a normal request: nothing is refused, and it replays.
    const body = holiday({
      days: [{ date: inDays(9) }, { date: inDays(10) }, { date: inDays(11) }],
    });
    expect((await ask(robin, body)).status).toBe(201);
    const again = await ask(robin, body);
    expect(again.status).toBe(200);
    expect((await json<{ replayed: boolean }>(again)).replayed).toBe(true);

    for (const cookie of [robin, sam, admin]) {
      const mine = await json<{ requests: Request[]; daysOff: Record<string, unknown>[] }>(
        await call('/api/v1/me/absence-requests', { cookie }),
      );
      expect(mine.daysOff.map((d) => d['name'])).toEqual(['Example holiday', 'Far ahead']);
      expect(mine.daysOff.every((d) => !('origin' in d))).toBe(true);
    }
    // Sam sees his own requests only, none of Robin's, beside the same calendar.
    const samsOwn = await json<{ requests: Request[] }>(
      await call('/api/v1/me/absence-requests', { cookie: sam }),
    );
    expect(samsOwn.requests).toEqual([]);
    expect((await call(`/api/v1/absence-requests/${body.id}`, { cookie: sam })).status).toBe(404);
  });

  it("gives administrators the year's approved holidays of everyone, and nobody else", async () => {
    const year = Number(today().slice(0, 4));
    const approve = async (request: Request): Promise<void> => {
      expect((await act(admin, request, { action: 'approve' })).status).toBe(200);
    };
    const robins = await created(robin, holiday({ days: [{ date: inDays(3) }] }));
    const sams = await created(sam, holiday({ days: [{ date: inDays(4) }] }));
    const training = await created(
      robin,
      holiday({ category: 'training', days: [{ date: inDays(5) }] }),
    );
    await created(robin, holiday({ days: [{ date: inDays(6) }] }));
    await approve(robins);
    await approve(sams);
    await approve(training);
    // An approved holiday earlier in the year, written directly as the past cannot be asked for.
    const past = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state,
         requested_by, created_at, updated_at)
       VALUES (?, ?, 'holiday', ?, ?, 1440, 'approved', ?, '2026-01-01T08:00:00.000Z', '2026-01-01T08:00:00.000Z')`,
    )
      .bind(past, ROBIN, `${String(year)}-01-01`, `${String(year)}-01-01`, DEMO.employee)
      .run();
    await env.DB.prepare(
      "INSERT INTO absence_request_days (request_id, day_date, starts_at, ends_at, minutes) VALUES (?, ?, '00:00', '24:00', 1440)",
    )
      .bind(past, `${String(year)}-01-01`)
      .run();

    const open = await json<{ requests: Request[]; holidayYear: number; holidays: Request[] }>(
      await call('/api/v1/absence-requests', { cookie: admin }),
    );
    expect(open.holidayYear).toBe(year);
    const inYear = [robins, sams].filter((r) => r.firstDate.startsWith(String(year)));
    expect(open.holidays.map((r) => r.id).sort()).toEqual(
      [past, ...inYear.map((r) => r.id)].sort(),
    );
    expect(open.holidays.every((r) => r.category === 'holiday' && r.state === 'approved')).toBe(
      true,
    );
    // The past request is not in the list of open requests, only among the year's holidays; on
    // 1 January it is today's, and no day of the year is past yet.
    if (today() > `${String(year)}-01-01`)
      expect(open.requests.map((r) => r.id)).not.toContain(past);
    for (const cookie of [robin, sam])
      expect((await call('/api/v1/absence-requests', { cookie })).status).toBe(403);
  });
});

describe('privacy and retention', () => {
  it('exports a worker’s requests with their days and decisions', async () => {
    const request = await created(robin);
    await act(admin, request, { action: 'refuse', reason: 'short-notice' });
    const exported = await json<{ sections: { absenceRequests: Record<string, unknown>[] } }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections.absenceRequests).toEqual([
      expect.objectContaining({
        id: request.id,
        category: 'holiday',
        state: 'refused',
        decisionReason: 'short-notice',
        decidedBy: 'Alex Admin (demo)',
      }),
    ]);
  });

  it('deletes requests past the plan period with their days, history and planned days', async () => {
    const old = addDays(yearsBefore(today(), 1), -1);
    const id = crypto.randomUUID();
    const kept = crypto.randomUUID();
    const at = `${old}T10:00:00.000Z`;
    const insert = (requestId: string, date: string) => [
      env.DB.prepare(
        `INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state, decided_by,
           decided_at, version, requested_by, created_at, updated_at)
         VALUES (?, ?, 'holiday', ?, ?, 1440, 'approved', ?, ?, 2, ?, ?, ?)`,
      ).bind(requestId, ROBIN, date, date, DEMO.admin, at, DEMO.employee, at, at),
      env.DB.prepare("INSERT INTO absence_request_days VALUES (?, ?, '00:00', '24:00', 1440)").bind(
        requestId,
        date,
      ),
      env.DB.prepare(
        "INSERT INTO absence_request_changes VALUES (?, ?, 'request', ?, NULL, 1, ?)",
      ).bind(requestId, requestId, DEMO.employee, at),
      env.DB.prepare(
        `INSERT INTO absences (id, worker_id, absence_date, starts_at, ends_at, reason, created_by, created_at, request_id)
         VALUES (?, ?, ?, '00:00', '24:00', '', ?, ?, ?)`,
      ).bind(crypto.randomUUID(), ROBIN, date, DEMO.admin, at, requestId),
      env.DB.prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at)
         VALUES (?, ?, 'absence-request.request', 'absence-request', ?, ?)`,
      ).bind(crypto.randomUUID(), DEMO.employee, requestId, at),
    ];
    await env.DB.batch([...insert(id, old), ...insert(kept, yearsBefore(today(), 1))]);
    const policy = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { planYears: 1, version: policy.version },
        })
      ).status,
    ).toBe(200);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const count = async (table: string, column: string, value: string): Promise<number> =>
      (
        await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${column} = ?`)
          .bind(value)
          .first<{ n: number }>()
      )?.n ?? -1;
    for (const [table, column] of [
      ['absence_requests', 'id'],
      ['absence_request_days', 'request_id'],
      ['absence_request_changes', 'request_id'],
      ['absences', 'request_id'],
      ['audit_events', 'resource_id'],
    ] as const) {
      expect(await count(table, column, id)).toBe(0);
      expect(await count(table, column, kept)).toBe(1);
    }
  });

  it('deletes a person’s requests when they are erased', async () => {
    const userId = crypto.randomUUID();
    const workerId = crypto.randomUUID();
    const at = '2026-03-03T07:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES (?, 'Lee Gone (synthetic)', 'employee', 'deactivated', ?, ?, ?)",
      ).bind(userId, at, at, at),
      env.DB.prepare(
        "INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, 'Lee Gone (synthetic)', ?, 0, ?, ?)",
      ).bind(workerId, userId, at, at),
      env.DB.prepare(
        `INSERT INTO absence_requests (id, worker_id, category, first_date, last_date, minutes, state, version,
           requested_by, created_at, updated_at)
         VALUES (?, ?, 'unpaid-leave', '2026-03-10', '2026-03-10', 1440, 'pending', 1, ?, ?, ?)`,
      ).bind(workerId, workerId, userId, at, at),
      env.DB.prepare(
        "INSERT INTO absence_request_days VALUES (?, '2026-03-10', '00:00', '24:00', 1440)",
      ).bind(workerId),
      env.DB.prepare(
        "INSERT INTO absence_request_changes VALUES (?, ?, 'request', ?, NULL, 1, ?)",
      ).bind(workerId, workerId, userId, at),
    ]);
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: 'Lee Gone (synthetic)' },
    });
    expect(erased.status).toBe(200);
    for (const table of ['absence_requests', 'absence_request_days', 'absence_request_changes'])
      expect(
        (await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first<{ n: number }>())?.n,
      ).toBe(0);
  });
});

describe('a large plan', () => {
  it('shows a clash with a shift that comes after 2,000 others', async () => {
    const last = addDays(today(), 30);
    // Sam asks for time off too, so the list reads the shifts of both, up to the last day.
    await created(sam, holiday({ days: [{ date: inDays(1) }] }));
    const request = await created(robin, holiday({ days: [{ date: last }] }));
    const { workerId } = await env.DB.prepare(
      "SELECT worker_id AS workerId FROM absence_requests WHERE worker_id <> ? AND state = 'pending'",
    )
      .bind(ROBIN)
      .first<{ workerId: string }>()
      .then((row) => row ?? { workerId: '' });
    await env.DB.prepare(
      `WITH RECURSIVE n (i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i + 1 < 2100)
       INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at)
       SELECT printf('00000000-0000-4000-8000-%012d', i), ?1, ?2, date(?3, '+' || (i % 20) || ' days'),
              '07:00', '15:00', '', ?4, '2026-01-01T00:00:00.000Z' FROM n`,
    )
      .bind(workerId, HARBOUR, inDays(1), DEMO.admin)
      .run();
    expect((await planShift(last)).status).toBe(201);

    const open = await json<{ requests: Request[] }>(
      await call('/api/v1/absence-requests', { cookie: admin }),
    );
    expect(open.requests.find((r) => r.id === request.id)?.conflicts).toMatchObject([
      { kind: 'planned' },
    ]);
  });
});
