import { describe, expect, it } from 'vitest';
import {
  countDays,
  decide,
  isWholeDay,
  MAX_REQUEST_DAYS,
  overlapsAny,
  readDays,
  type ActionContext,
} from '../../src/domain/absence-requests';
import { localInstant } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';

const BRUSSELS = 'Europe/Brussels';

describe('reading requested days', () => {
  it('reads whole days and part of a day, and refuses gaps, empty and backwards ranges', () => {
    const read = readDays([
      { date: '2026-12-21' },
      { date: '2026-12-22', startsAt: '08:00', endsAt: '12:00' },
    ]);
    expect(read).toEqual({
      ok: true,
      days: [
        { date: '2026-12-21', startsAt: '00:00', endsAt: '24:00' },
        { date: '2026-12-22', startsAt: '08:00', endsAt: '12:00' },
      ],
    });
    expect(isWholeDay({ startsAt: '00:00', endsAt: '24:00' })).toBe(true);
    expect(readDays([])).toEqual({ ok: false, violation: 'empty' });
    expect(readDays('2026-12-21')).toEqual({ ok: false, violation: 'empty' });
    expect(readDays([{ date: '2026-12-21' }, { date: '2026-12-23' }])).toEqual({
      ok: false,
      violation: 'not-consecutive',
    });
    expect(readDays([{ date: '2026-12-22' }, { date: '2026-12-21' }])).toEqual({
      ok: false,
      violation: 'not-consecutive',
    });
    expect(readDays([{ date: '2026-02-30' }])).toEqual({ ok: false, violation: 'date' });
    expect(readDays([{ date: '2026-12-21', startsAt: '12:00', endsAt: '08:00' }])).toEqual({
      ok: false,
      violation: 'range',
    });
    expect(readDays([{ date: '2026-12-21', startsAt: '24:00', endsAt: '24:00' }])).toEqual({
      ok: false,
      violation: 'range',
    });
    expect(readDays([{ date: '2026-12-21', startsAt: '8:00', endsAt: '12:00' }])).toEqual({
      ok: false,
      violation: 'range',
    });
  });

  it(`accepts at most ${String(MAX_REQUEST_DAYS)} consecutive days, across a month end`, () => {
    const days = (count: number) =>
      Array.from({ length: count }, (_, n) => ({ date: addDays('2026-12-15', n) }));
    const month = readDays(days(MAX_REQUEST_DAYS));
    expect(month.ok && month.days.at(-1)?.date).toBe('2027-01-14');
    expect(readDays(days(MAX_REQUEST_DAYS + 1))).toEqual({ ok: false, violation: 'too-many' });
  });
});

describe('counting time in the company time zone', () => {
  it('counts an ordinary day, part of a day and several days', () => {
    const counted = countDays(
      [
        { date: '2026-12-21', startsAt: '00:00', endsAt: '24:00' },
        { date: '2026-12-22', startsAt: '13:00', endsAt: '16:30' },
      ],
      BRUSSELS,
    );
    expect(counted?.map((day) => day.minutes)).toEqual([1440, 210]);
  });

  it('counts the day clocks go forward as 23 hours and refuses the hour that does not exist', () => {
    // 28 March 2027: Brussels goes from 02:00 to 03:00.
    expect(
      countDays([{ date: '2027-03-28', startsAt: '00:00', endsAt: '24:00' }], BRUSSELS)?.[0]
        ?.minutes,
    ).toBe(23 * 60);
    expect(
      countDays([{ date: '2027-03-28', startsAt: '01:00', endsAt: '04:00' }], BRUSSELS)?.[0]
        ?.minutes,
    ).toBe(120);
    expect(countDays([{ date: '2027-03-28', startsAt: '02:30', endsAt: '06:00' }], BRUSSELS)).toBe(
      null,
    );
    expect(localInstant('2027-03-28', '02:30', BRUSSELS)).toBeNull();
  });

  it('counts the day clocks go back as 25 hours, taking a repeated time at its first occurrence', () => {
    // 25 October 2026: Brussels goes from 03:00 back to 02:00.
    expect(
      countDays([{ date: '2026-10-25', startsAt: '00:00', endsAt: '24:00' }], BRUSSELS)?.[0]
        ?.minutes,
    ).toBe(25 * 60);
    expect(new Date(localInstant('2026-10-25', '02:30', BRUSSELS) ?? 0).toISOString()).toBe(
      '2026-10-25T00:30:00.000Z',
    );
    expect(
      countDays([{ date: '2026-10-25', startsAt: '02:30', endsAt: '04:00' }], BRUSSELS)?.[0]
        ?.minutes,
    ).toBe(150);
  });

  it('finds overlaps with a dated range, half-open', () => {
    const days = [{ date: '2026-12-22', startsAt: '13:00', endsAt: '16:00' }];
    expect(overlapsAny(days, { date: '2026-12-22', startsAt: '07:00', endsAt: '13:00' })).toBe(
      false,
    );
    expect(overlapsAny(days, { date: '2026-12-22', startsAt: '07:00', endsAt: '13:01' })).toBe(
      true,
    );
    expect(overlapsAny(days, { date: '2026-12-23', startsAt: '13:00', endsAt: '16:00' })).toBe(
      false,
    );
    expect(
      overlapsAny([{ date: '2026-12-22', startsAt: '00:00', endsAt: '24:00' }], {
        date: '2026-12-22',
        startsAt: '22:00',
        endsAt: '23:59',
      }),
    ).toBe(true);
  });
});

describe('state transitions', () => {
  const context = (overrides: Partial<ActionContext> = {}): ActionContext => ({
    state: 'pending',
    owner: false,
    admin: true,
    firstDate: '2026-12-21',
    lastDate: '2026-12-23',
    today: '2026-12-01',
    ...overrides,
  });
  const worker = { owner: true, admin: false };

  it('lets administrators approve or refuse a pending request, never their own', () => {
    expect(decide('approve', context())).toEqual({ ok: true, state: 'approved' });
    expect(decide('refuse', context())).toEqual({ ok: true, state: 'refused' });
    expect(decide('approve', context(worker))).toEqual({ ok: false, violation: 'forbidden' });
    expect(decide('approve', context({ owner: true }))).toEqual({
      ok: false,
      violation: 'self-approval',
    });
    for (const state of ['approved', 'refused', 'cancelled'] as const)
      expect(decide('approve', context({ state }))).toEqual({
        ok: false,
        violation: 'invalid-transition',
      });
  });

  it('lets the worker cancel while pending, or approved and not yet started', () => {
    expect(decide('cancel', context(worker))).toEqual({ ok: true, state: 'cancelled' });
    expect(decide('cancel', context({ ...worker, state: 'approved' }))).toEqual({
      ok: true,
      state: 'cancelled',
    });
    expect(
      decide('cancel', context({ ...worker, state: 'approved', today: '2026-12-21' })),
    ).toEqual({ ok: false, violation: 'already-started' });
    expect(decide('cancel', context({ ...worker, state: 'refused' }))).toEqual({
      ok: false,
      violation: 'invalid-transition',
    });
    expect(decide('cancel', context({ owner: false, admin: false }))).toEqual({
      ok: false,
      violation: 'forbidden',
    });
  });

  it('lets an administrator cancel an approved request until its last day has passed', () => {
    expect(decide('cancel', context())).toEqual({ ok: false, violation: 'invalid-transition' });
    expect(decide('cancel', context({ state: 'approved', today: '2026-12-23' }))).toEqual({
      ok: true,
      state: 'cancelled',
    });
    expect(decide('cancel', context({ state: 'approved', today: '2026-12-24' }))).toEqual({
      ok: false,
      violation: 'absence-over',
    });
  });
});
