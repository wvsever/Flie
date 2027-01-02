import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC12, ADR 0033: the company calendar in planning. Administrators only; the dates are invented.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ORIGIN = 'Synthetic sector calendar (test)';

interface Entry {
  id: string;
  kind: string;
  name: string;
  startsOn: string;
  endsOn: string;
  origin?: string;
  worksiteId?: string;
  region?: string;
}
interface PlanShift {
  id: string;
  date: string;
  startsAt: string;
  dayOffReason: string | null;
}

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');
const restDay = (): string => addDays(today(), 1);
const closure = (): { startsOn: string; endsOn: string } => ({
  startsOn: addDays(today(), 7),
  endsOn: addDays(today(), 20),
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (path: string, body: unknown, cookie = admin) =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body });

const entry = (overrides: Partial<Entry> = {}): Entry => ({
  id: crypto.randomUUID(),
  kind: 'rest-day',
  name: 'Collective rest day',
  startsOn: restDay(),
  endsOn: restDay(),
  origin: ORIGIN,
  ...overrides,
});

const shift = (overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  workerId: ROBIN,
  worksiteId: HARBOUR,
  date: restDay(),
  startsAt: '07:00',
  endsAt: '12:00',
  ...overrides,
});

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

async function plan(from: string, to: string) {
  const response = await call(`/api/v1/plan?from=${from}&to=${to}`, { cookie: admin });
  expect(response.status).toBe(200);
  return json<{ shifts: PlanShift[]; calendar: Entry[] }>(response);
}

/** A synthetic year: one rest day and a two-week closure, loaded as one file would be. */
async function loadCalendar(): Promise<{ rest: Entry; holiday: Entry }> {
  const rest = entry();
  const holiday = entry({ kind: 'building-holiday', name: 'Building holiday', ...closure() });
  const response = await post('/calendar/entries', { entries: [rest, holiday] });
  expect(response.status, await response.clone().text()).toBe(201);
  return { rest, holiday };
}

describe('the company calendar', () => {
  it('loads a rest day and a closure, lists them by date and replays a repeated request', async () => {
    const { rest, holiday } = await loadCalendar();
    const listed = await json<{ entries: Entry[] }>(
      await call(`/api/v1/calendar?from=${today()}&to=${addDays(today(), 365)}`, { cookie: admin }),
    );
    expect(listed.entries).toEqual([rest, holiday]);

    const again = await post('/calendar/entries', { entries: [rest, holiday] });
    expect(again.status).toBe(201);
    expect(await json<{ replayed: boolean }>(again)).toMatchObject({ replayed: true });
    expect(
      await reason(await post('/calendar/entries', { entries: [{ ...rest, name: 'Other' }] })),
    ).toBe('mutation-reused');
    // One known id among new ones is not a replay: nothing of the request is added.
    expect(
      await reason(await post('/calendar/entries', { entries: [rest, entry({ name: 'New' })] })),
    ).toBe('mutation-reused');
    expect(
      (await env.DB.prepare('SELECT count(*) AS n FROM calendar_entries').first<{ n: number }>())
        ?.n,
    ).toBe(2);
  });

  it('refuses entries with a too long origin, an unknown kind or impossible dates', async () => {
    const field = async (body: unknown): Promise<string | undefined> => {
      const response = await post('/calendar/entries', body);
      expect(response.status).toBe(422);
      return (await json<{ field?: string }>(response)).field;
    };
    expect(await field({ entries: [entry({ origin: 'x'.repeat(201) })] })).toBe(
      'entries[0].origin',
    );
    expect(await field({ entries: [entry(), entry({ kind: 'holiday' })] })).toBe('entries[1].kind');
    expect(await field({ entries: [entry({ endsOn: addDays(restDay(), -1) })] })).toBe(
      'entries[0].endsOn',
    );
    expect(await field({ entries: [entry({ endsOn: addDays(restDay(), 42) })] })).toBe(
      'entries[0].endsOn',
    );
    expect(await field({ entries: [entry({ startsOn: '2027-02-30' })] })).toBe(
      'entries[0].startsOn',
    );
    expect(await field({ entries: [] })).toBe('entries');
    expect(await field({ entries: Array.from({ length: 31 }, () => entry()) })).toBe('entries');
    const twice = entry();
    expect(await field({ entries: [twice, twice] })).toBe('entries');
    // Without an end, an entry is one day.
    const single = {
      id: crypto.randomUUID(),
      kind: 'rest-day',
      name: 'One day',
      startsOn: restDay(),
      origin: ORIGIN,
    };
    expect((await post('/calendar/entries', { entries: [single] })).status).toBe(201);
    expect((await plan(restDay(), restDay())).calendar[0]?.endsOn).toBe(restDay());
    // Where the dates come from is optional: no duty asks the company to name it.
    const bare = { ...single, id: crypto.randomUUID(), name: 'No origin', origin: ' ' };
    expect((await post('/calendar/entries', { entries: [bare] })).status).toBe(201);
    const stored = await env.DB.prepare('SELECT origin FROM calendar_entries WHERE id = ?')
      .bind(bare.id)
      .first<{ origin: string | null }>();
    expect(stored?.origin).toBeNull();
  });

  it('is for administrators only', async () => {
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      expect((await post('/calendar/entries', { entries: [entry()] }, cookie)).status).toBe(403);
      expect(
        (await call(`/api/v1/calendar?from=${today()}&to=${today()}`, { cookie })).status,
      ).toBe(403);
      expect(
        (
          await call(`/api/v1/calendar/entries/${crypto.randomUUID()}`, {
            method: 'DELETE',
            cookie,
          })
        ).status,
      ).toBe(403);
    }
    expect(
      (
        await call(`/api/v1/calendar?from=${today()}&to=${addDays(today(), 401)}`, {
          cookie: admin,
        })
      ).status,
    ).toBe(422);
  });

  it('records additions and removals in the audit trail', async () => {
    const { rest } = await loadCalendar();
    await call(`/api/v1/calendar/entries/${rest.id}`, { method: 'DELETE', cookie: admin });
    const actions = await env.DB.prepare(
      "SELECT action, resource_id FROM audit_events WHERE resource_type = 'calendar-entry' ORDER BY action",
    ).all<{ action: string; resource_id: string }>();
    expect(actions.results.map((row) => row.action)).toEqual([
      'calendar.add',
      'calendar.add',
      'calendar.delete',
    ]);
  });
});

describe('planning on a day off', () => {
  it('plans a shift on a day off with or without a reason, and keeps a given reason', async () => {
    await loadCalendar();
    // D-935cac80: the calendar advises and never blocks planning; no reason is stored as none.
    const bare = shift({ startsAt: '05:00', endsAt: '06:00' });
    expect((await post('/plan/shifts', bare)).status).toBe(201);
    const blank = shift({ startsAt: '06:00', endsAt: '06:30', dayOffReason: '   ' });
    expect((await post('/plan/shifts', blank)).status).toBe(201);
    const planned = shift({ dayOffReason: 'Urgent roof repair after the storm' });
    expect((await post('/plan/shifts', planned)).status).toBe(201);
    // Inside the closure too.
    const inClosure = shift({ date: closure().endsOn });
    expect((await post('/plan/shifts', inClosure)).status).toBe(201);
    // On an ordinary day a reason is not needed and not kept.
    const ordinary = shift({ date: addDays(today(), 2), dayOffReason: 'Not a day off' });
    expect((await post('/plan/shifts', ordinary)).status).toBe(201);

    // The closure starts a week from today; this range ends the day before it.
    const week = await plan(restDay(), addDays(restDay(), 5));
    expect(week.calendar.map((e) => e.kind)).toEqual(['rest-day']);
    expect(week.shifts.map((s) => [s.id, s.dayOffReason])).toEqual([
      [bare.id, null],
      [blank.id, null],
      [planned.id, 'Urgent roof repair after the storm'],
      [ordinary.id, null],
    ]);
    // A repeated request replays without asking again.
    expect(await json<{ replayed: boolean }>(await post('/plan/shifts', planned))).toMatchObject({
      replayed: true,
    });
  });

  it('changes the warnings, never the shifts or the published plan, when the calendar changes', async () => {
    const robin = await signIn(DEMO.employee);
    // Planned before the day was off: no reason was asked.
    const before = shift();
    expect((await post('/plan/shifts', before)).status).toBe(201);
    expect(
      (await post('/plan/publish', { mutationId: crypto.randomUUID(), basedOn: null })).status,
    ).toBe(201);
    const revisions = async () =>
      (await env.DB.prepare('SELECT number, shifts FROM schedule_revisions').all()).results;
    const published = await revisions();

    const { rest } = await loadCalendar();
    const withRestDay = await plan(restDay(), restDay());
    expect(withRestDay.calendar.map((e) => e.id)).toEqual([rest.id]);
    expect(withRestDay.shifts.map((s) => [s.id, s.dayOffReason])).toEqual([[before.id, null]]);

    expect(
      (await call(`/api/v1/calendar/entries/${rest.id}`, { method: 'DELETE', cookie: admin }))
        .status,
    ).toBe(200);
    expect((await plan(restDay(), restDay())).calendar).toEqual([]);
    expect(
      (await call(`/api/v1/calendar/entries/${rest.id}`, { method: 'DELETE', cookie: admin }))
        .status,
    ).toBe(404);

    expect(await revisions()).toEqual(published);
    const schedule = await json<{ shifts: { id: string }[]; revision: { number: number } }>(
      await call('/api/v1/me/schedule', { cookie: robin }),
    );
    expect(schedule.revision.number).toBe(1);
    expect(schedule.shifts.map((s) => s.id)).toEqual([before.id]);
  });
});

describe('days off on Today', () => {
  it('shows a worker the coming days off without their origin, also before any plan is published', async () => {
    const robin = await signIn(DEMO.employee);
    const { rest, holiday } = await loadCalendar();
    const past = entry({
      name: 'Past',
      startsOn: addDays(today(), -10),
      endsOn: addDays(today(), -9),
    });
    const later = entry({
      name: 'Too far',
      startsOn: addDays(today(), 60),
      endsOn: addDays(today(), 60),
    });
    expect((await post('/calendar/entries', { entries: [past, later] })).status).toBe(201);

    const schedule = await json<{ revision: null; daysOff: Entry[] }>(
      await call('/api/v1/me/schedule', { cookie: robin }),
    );
    expect(schedule.revision).toBeNull();
    const withoutOrigin = ({ id, kind, name, startsOn, endsOn }: Entry) => ({
      id,
      kind,
      name,
      startsOn,
      endsOn,
    });
    expect(schedule.daysOff).toEqual([withoutOrigin(rest), withoutOrigin(holiday)]);
    expect(JSON.stringify(schedule)).not.toContain(ORIGIN);
  });
});

// ADR 0033 amendment of 23 December 2026 (migration 0125).
describe('a day off of one site or region', () => {
  const list = async () =>
    json<{ entries: Entry[]; siteEntries: Entry[] }>(
      await call(`/api/v1/calendar?from=${restDay()}&to=${restDay()}`, { cookie: admin }),
    );

  it('is listed apart from the company days off and replays with its scope', async () => {
    const company = entry();
    const site = entry({ name: 'Site closed', worksiteId: HARBOUR });
    const region = entry({ name: 'Region closed', region: 'wallonia' });
    expect((await post('/calendar/entries', { entries: [company, site, region] })).status).toBe(
      201,
    );
    const listed = await list();
    expect(listed.entries).toEqual([company]);
    expect(listed.siteEntries).toHaveLength(2);
    expect(listed.siteEntries).toEqual(expect.arrayContaining([site, region]));
    const week = await json<{ calendar: Entry[]; siteCalendar: Entry[] }>(
      await call(`/api/v1/plan?from=${restDay()}&to=${restDay()}`, { cookie: admin }),
    );
    expect(week.calendar).toEqual([company]);
    expect(week.siteCalendar).toHaveLength(2);

    expect((await post('/calendar/entries', { entries: [site] })).status).toBe(201);
    const withoutSite = { ...site, worksiteId: null };
    expect(await reason(await post('/calendar/entries', { entries: [withoutSite] }))).toBe(
      'mutation-reused',
    );
  });

  it('refuses an unknown site or region, and both together', async () => {
    const problem = async (overrides: Partial<Entry>) => {
      const response = await post('/calendar/entries', { entries: [entry(), entry(overrides)] });
      expect(response.status).toBe(422);
      const { field, reason: why } = await json<{ field: string; reason: string }>(response);
      return [field, why];
    };
    expect(await problem({ worksiteId: crypto.randomUUID() })).toEqual([
      'entries[1].worksiteId',
      'unknown',
    ]);
    expect(await problem({ worksiteId: 'harbour' })).toEqual(['entries[1].worksiteId', 'uuid']);
    expect(await problem({ region: 'atlantis' })).toEqual(['entries[1].region', 'unknown']);
    expect(await problem({ worksiteId: HARBOUR, region: 'flanders' })).toEqual([
      'entries[1].region',
      'one-scope',
    ]);
    expect(await list()).toEqual({ entries: [], siteEntries: [] });
  });

  it('keeps a reason only for a shift at a site the day off reaches', async () => {
    const why = 'Urgent repair (test)';
    const planned = async (startsAt: string, endsAt: string) => {
      const response = await post('/plan/shifts', shift({ startsAt, endsAt, dayOffReason: why }));
      expect(response.status, await response.clone().text()).toBe(201);
      return (await json<{ shift: PlanShift }>(response)).shift.dayOffReason;
    };
    await env.DB.prepare('UPDATE worksites SET region = NULL WHERE id = ?').bind(HARBOUR).run();
    const region = entry({ region: 'flanders' });
    expect((await post('/calendar/entries', { entries: [region] })).status).toBe(201);
    // The site's region is not recorded, so the region's day off does not reach it.
    expect(await planned('05:00', '06:00')).toBeNull();
    await env.DB.prepare("UPDATE worksites SET region = 'brussels' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    expect(await planned('06:00', '07:00')).toBeNull();
    await env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?")
      .bind(HARBOUR)
      .run();
    expect(await planned('07:00', '08:00')).toBe(why);
  });

  it('is not a company day off for a worker', async () => {
    const robin = await signIn(DEMO.employee);
    expect(
      (await post('/calendar/entries', { entries: [entry({ worksiteId: HARBOUR })] })).status,
    ).toBe(201);
    const schedule = await json<{ daysOff: Entry[] }>(
      await call('/api/v1/me/schedule', { cookie: robin }),
    );
    expect(schedule.daysOff).toEqual([]);
  });

  // ADR 0033 amendment of 2 January 2027.
  it('is shown to a worker of that site, and never for a site of somebody else', async () => {
    const robin = await signIn(DEMO.employee);
    await env.DB.prepare('UPDATE worksites SET region = ?1 WHERE id = ?2')
      .bind('flanders', HARBOUR)
      .run();
    const site = entry({ name: 'Site closed', worksiteId: HARBOUR });
    const region = entry({ name: 'Region closed', region: 'flanders' });
    const other = entry({ name: 'Yard closed', worksiteId: YARD });
    const brussels = entry({ name: 'Elsewhere', region: 'brussels' });
    expect(
      (await post('/calendar/entries', { entries: [site, region, other, brussels] })).status,
    ).toBe(201);
    const read = async () =>
      (
        await json<{ siteDaysOff: Record<string, unknown>[] }>(
          await call('/api/v1/me/schedule', { cookie: robin }),
        )
      ).siteDaysOff;
    const shown = await read();
    expect(shown.map((off) => [off['name'], off['worksiteId']]).sort()).toEqual([
      ['Region closed', HARBOUR],
      ['Site closed', HARBOUR],
    ]);
    expect(shown.every((off) => !('origin' in off))).toBe(true);
    // Not once the worker's time at the site ends before the day off.
    await env.DB.prepare(
      'UPDATE assignments SET starts_on = ?1, ends_on = ?1 WHERE worksite_id = ?2',
    )
      .bind(addDays(restDay(), -1), HARBOUR)
      .run();
    expect(await read()).toEqual([]);
  });
});
