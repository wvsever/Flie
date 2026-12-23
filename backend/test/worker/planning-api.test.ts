import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1PlanningStore } from '../../src/worker/adapters/d1-planning-store';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

const SITE = {
  harbour: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01',
  yard: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02',
};
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';

interface Schedule {
  revision: { number: number } | null;
  shifts: { id: string; date: string; worksiteLabel: string }[];
  changes: { kind: string; shift: { id: string } }[];
}

const tomorrow = (): string => addDays(localDateIn(new Date(), 'Europe/Brussels'), 1);

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (path: string, body: Record<string, unknown>, cookie = admin) =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body });

const shift = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  worksiteId: SITE.harbour,
  date: tomorrow(),
  startsAt: '07:00',
  endsAt: '12:00',
  ...overrides,
});

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

describe('planning shifts', () => {
  // More than the 2,000 at which an answer was cut before ADR 0011's amendment of 23 December 2026.
  it('returns every shift of a long range, and the same shifts in shorter ranges', async () => {
    await env.DB.prepare(
      `WITH RECURSIVE n (i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 2099)
       INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, created_by, created_at)
       SELECT 'synthetic-' || i, ?, ?, date('2026-03-02', '+' || (i / 50) || ' days'),
         '07:00', '15:00', ?, '2026-03-01T00:00:00.000Z' FROM n`,
    )
      .bind(ROBIN, SITE.harbour, DEMO.admin)
      .run();
    const count = async (from: string, to: string): Promise<number> =>
      (
        await json<{ shifts: unknown[] }>(
          await call(`/api/v1/plan?from=${from}&to=${to}`, { cookie: admin }),
        )
      ).shifts.length;
    expect(await count('2026-03-02', '2026-04-12')).toBe(2100);
    expect(
      (await count('2026-03-02', '2026-03-22')) + (await count('2026-03-23', '2026-04-12')),
    ).toBe(2100);
  });

  it('plans shifts back to back, refuses overlaps and replays a repeated request', async () => {
    const first = shift();
    expect((await post('/plan/shifts', first)).status).toBe(201);
    const again = await post('/plan/shifts', first);
    expect((await json<{ replayed: boolean }>(again)).replayed).toBe(true);
    expect(await reason(await post('/plan/shifts', { ...first, endsAt: '13:00' }))).toBe(
      'mutation-reused',
    );
    expect((await post('/plan/shifts', shift({ startsAt: '12:00', endsAt: '16:00' }))).status).toBe(
      201,
    );
    expect(
      await reason(await post('/plan/shifts', shift({ startsAt: '11:00', endsAt: '13:00' }))),
    ).toBe('overlapping-shift');
  });

  it('respects partial-day absences in both directions', async () => {
    expect((await post('/plan/shifts', shift())).status).toBe(201);
    const overlapping = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      date: tomorrow(),
      startsAt: '11:00',
      endsAt: '14:00',
      reason: 'Doctor (demo)',
    };
    expect(await reason(await post('/plan/absences', overlapping))).toBe('overlapping-shift');
    expect(
      (await post('/plan/absences', { ...overlapping, startsAt: '13:00', endsAt: '15:00' })).status,
    ).toBe(201);
    expect(
      await reason(await post('/plan/shifts', shift({ startsAt: '14:00', endsAt: '17:00' }))),
    ).toBe('worker-absent');
    expect((await post('/plan/shifts', shift({ startsAt: '15:00', endsAt: '17:00' }))).status).toBe(
      201,
    );
  });

  it('marks a planned absence as a catch-up rest day, replays it and refuses a changed mark', async () => {
    // BC22, ADR 0044 amendment: the mark feeds the working-time ledger; no payroll kind changes.
    const rest = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      date: tomorrow(),
      startsAt: '00:00',
      endsAt: '23:59',
      reason: 'Catch-up rest for Sunday (demo)',
      catchUpRest: true,
    };
    expect((await post('/plan/absences', rest)).status).toBe(201);
    expect((await json<{ replayed: boolean }>(await post('/plan/absences', rest))).replayed).toBe(
      true,
    );
    expect(await reason(await post('/plan/absences', { ...rest, catchUpRest: false }))).toBe(
      'mutation-reused',
    );
    const invalid = await post('/plan/absences', {
      ...rest,
      id: crypto.randomUUID(),
      catchUpRest: 'yes',
    });
    expect(invalid.status).toBe(422);
    expect(await json(invalid)).toMatchObject({ field: 'catchUpRest', reason: 'format' });
    const plain = { ...rest, id: crypto.randomUUID(), workerId: KIM, catchUpRest: undefined };
    expect((await post('/plan/absences', plain)).status).toBe(201);

    const day = tomorrow();
    const plan = await json<{
      absences: { id: string; catchUpRest: boolean; category: string | null }[];
    }>(await call(`/api/v1/plan?from=${day}&to=${day}`, { cookie: admin }));
    expect(plan.absences.find((a) => a.id === rest.id)).toMatchObject({
      catchUpRest: true,
      category: null,
    });
    expect(plan.absences.find((a) => a.id === plain.id)?.catchUpRest).toBe(false);
  });

  it('plans only where and when the worker is engaged and assigned', async () => {
    const yard = await post('/plan/shifts', shift({ worksiteId: SITE.yard }));
    expect(yard.status).toBe(422);
    expect(await json(yard)).toMatchObject({ field: 'workerId', reason: 'not-assigned-to-site' });
    expect(await reason(await post('/plan/shifts', shift({ date: '2025-12-01' })))).toBe(
      'no-engagement',
    );
    expect((await post('/plan/shifts', shift({ startsAt: '15:00', endsAt: '07:00' }))).status).toBe(
      422,
    );
  });

  it('is for administrators only', async () => {
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      expect((await post('/plan/shifts', shift(), cookie)).status).toBe(403);
      expect(
        (await post('/plan/publish', { mutationId: crypto.randomUUID(), basedOn: null }, cookie))
          .status,
      ).toBe(403);
      expect(
        (await call(`/api/v1/plan?from=${tomorrow()}&to=${tomorrow()}`, { cookie })).status,
      ).toBe(403);
    }
    expect(
      (
        await call(`/api/v1/plan/shifts/${crypto.randomUUID()}`, {
          method: 'DELETE',
          cookie: admin,
        })
      ).status,
    ).toBe(404);
  });
});

describe('publishing', () => {
  it('shows workers only published shifts, with what changed since the previous revision', async () => {
    const robin = await signIn(DEMO.employee);
    const first = shift();
    await post('/plan/shifts', first);
    await post('/plan/shifts', shift({ workerId: KIM }));
    expect(
      (await json<Schedule>(await call('/api/v1/me/schedule', { cookie: robin }))).revision,
    ).toBeNull();

    const published = await post('/plan/publish', {
      mutationId: crypto.randomUUID(),
      basedOn: null,
    });
    expect(published.status).toBe(201);
    const one = await json<Schedule>(await call('/api/v1/me/schedule', { cookie: robin }));
    expect(one.revision?.number).toBe(1);
    expect(one.shifts.map((s) => s.id)).toEqual([first.id]);
    expect(one.shifts[0]?.worksiteLabel).toBe('Harbour Lane 12 (demo)');
    expect(one.changes).toEqual([]);

    // Moving the shift is a draft change until the next publish.
    await call(`/api/v1/plan/shifts/${first.id}`, { method: 'DELETE', cookie: admin });
    const moved = shift({ startsAt: '08:00', endsAt: '16:00' });
    await post('/plan/shifts', moved);
    const plan = await json<{ unpublished: boolean; latestRevision: { number: number } }>(
      await call(`/api/v1/plan?from=${tomorrow()}&to=${tomorrow()}`, { cookie: admin }),
    );
    expect(plan).toMatchObject({ unpublished: true, latestRevision: { number: 1 } });
    expect(
      (await json<Schedule>(await call('/api/v1/me/schedule', { cookie: robin }))).shifts.map(
        (s) => s.id,
      ),
    ).toEqual([first.id]);

    const mutationId = crypto.randomUUID();
    expect((await post('/plan/publish', { mutationId, basedOn: 1 })).status).toBe(201);
    expect(
      (await json<{ replayed: boolean }>(await post('/plan/publish', { mutationId, basedOn: 1 })))
        .replayed,
    ).toBe(true);
    expect(
      await reason(await post('/plan/publish', { mutationId: crypto.randomUUID(), basedOn: 1 })),
    ).toBe('stale-revision');

    const two = await json<Schedule>(await call('/api/v1/me/schedule', { cookie: robin }));
    expect(two.revision?.number).toBe(2);
    expect(two.shifts.map((s) => s.id)).toEqual([moved.id]);
    expect(two.changes.map((c) => [c.kind, c.shift.id]).sort()).toEqual(
      [
        ['added', moved.id],
        ['removed', first.id],
      ].sort(),
    );
    // Robin never sees Kim's shift.
    expect(JSON.stringify(two)).not.toContain(KIM);
  });

  it('records each change in the audit trail', async () => {
    await post('/plan/shifts', shift());
    await post('/plan/publish', { mutationId: crypto.randomUUID(), basedOn: null });
    const actions = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type IN ('shift', 'schedule') ORDER BY occurred_at",
    ).all<{ action: string }>();
    expect(actions.results.map((row) => row.action)).toEqual(['shift.add', 'schedule.publish']);
  });

  // 9,000 shifts pass the 2,000,000 bytes D1 holds in one row, which the local D1 does not enforce.
  it.each([2_100, 9_000])(
    'publishes every one of %i shifts and compares them all with the draft',
    async (count) => {
      await env.DB.prepare(
        `WITH RECURSIVE n (i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i + 1 < ?1)
         INSERT INTO shifts (id, worker_id, worksite_id, shift_date, starts_at, ends_at, note, created_by, created_at)
         SELECT printf('00000000-0000-4000-8000-%012d', i), ?2, ?3, date(?4, '+' || (i / 100) || ' days'),
                '07:00', '15:00', '', ?5, '2026-01-01T00:00:00.000Z' FROM n`,
      )
        .bind(count, KIM, SITE.harbour, tomorrow(), DEMO.admin)
        .run();
      const last = shift({ date: addDays(tomorrow(), 120) });
      expect((await post('/plan/shifts', last)).status).toBe(201);

      const mutationId = crypto.randomUUID();
      expect((await post('/plan/publish', { mutationId, basedOn: null })).status).toBe(201);
      const largest = await env.DB.prepare(
        `SELECT max(bytes) AS bytes, count(*) AS parts FROM (
           SELECT length(CAST(shifts AS BLOB)) AS bytes FROM schedule_revisions
           UNION ALL SELECT length(CAST(shifts AS BLOB)) FROM schedule_revision_parts)`,
      ).first<{ bytes: number; parts: number }>();
      expect(largest?.bytes).toBeLessThan(1_600_000);
      expect(largest?.parts).toBe(count > 5_000 ? 2 : 1);
      const [revision] = await new D1PlanningStore(env.DB).latestRevisions(1);
      expect(revision?.shifts.length).toBe(count + 1);
      expect(new Set(revision?.shifts.map((s) => s.id)).size).toBe(count + 1);
      expect(revision?.shifts.at(-1)?.id).toBe(last.id);

      const state = async () =>
        (
          await json<{ unpublished: boolean }>(
            await call(`/api/v1/plan?from=${tomorrow()}&to=${tomorrow()}`, { cookie: admin }),
          )
        ).unpublished;
      expect(await state()).toBe(false);
      // A change to the very last shift still counts as not published.
      await call(`/api/v1/plan/shifts/${last.id}`, { method: 'DELETE', cookie: admin });
      expect(await state()).toBe(true);
    },
  );
});
