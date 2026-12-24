import type { DayOff } from '../shared/calendar';
import { leaveCount, leavesOn, type LeaveYear } from './leave-rules';

// BC71, ADR 0142; synthetic data. 5 January 2026 is a Monday.
const whole = (date: string) => ({ date, startsAt: '00:00', endsAt: '24:00' });
const part = (date: string) => ({ date, startsAt: '08:00', endsAt: '12:00' });
const off = (kind: DayOff['kind'], startsOn: string, endsOn = startsOn): DayOff => ({
  id: `${kind}-${startsOn}`,
  kind,
  name: 'Example',
  startsOn,
  endsOn,
});
const read = (over: Partial<LeaveYear> = {}): LeaveYear => ({
  enabled: true,
  year: 2026,
  allowances: [
    { id: 'l', version: 1, workerId: 'an', year: 2026, halfDays: 40, correctionHalfDays: 0 },
  ],
  holidays: [],
  engagements: [{ workerId: 'an', startsOn: '2020-01-01', endsOn: null }],
  ...over,
});
const holiday = (...days: LeaveYear['holidays'][number]['days']) => [{ workerId: 'an', days }];

describe('leaveCount', () => {
  it('counts whole and half days, never weekends, holidays, rest days or another year', () => {
    const holidays = holiday(
      whole('2025-12-31'),
      whole('2026-01-05'),
      part('2026-01-06'),
      whole('2026-01-07'),
      whole('2026-01-08'),
      whole('2026-01-10'),
      whole('2027-01-04'),
    );
    const daysOff = [off('public-holiday', '2026-01-07'), off('rest-day', '2026-01-08')];
    expect(leaveCount('an', read({ holidays }), daysOff)).toEqual({
      approved: 3,
      closure: 0,
      left: 37,
    });
  });

  it('counts a day in two requests, or inside the closure, once', () => {
    const holidays = [
      ...holiday(whole('2026-07-13'), part('2026-07-14'), whole('2026-07-15')),
      ...holiday(whole('2026-07-15')),
    ];
    const daysOff = [off('building-holiday', '2026-07-13', '2026-07-19')];
    expect(leaveCount('an', read({ holidays }), daysOff)).toEqual({
      approved: 5,
      closure: 5,
      left: 30,
    });
  });

  it('leaves the closure out before somebody starts, and in another year', () => {
    const engagements = [{ workerId: 'an', startsOn: '2026-07-16', endsOn: null }];
    const daysOff = [
      off('building-holiday', '2026-07-13', '2026-07-19'),
      off('building-holiday', '2026-12-28', '2027-01-03'),
    ];
    // 16 and 17 July, then 28 to 31 December.
    expect(leaveCount('an', read({ engagements }), daysOff).closure).toBe(12);
  });

  it('gives no balance without typed days, and goes below zero', () => {
    const holidays = holiday(whole('2026-01-05'));
    expect(leaveCount('an', read({ holidays, allowances: [] }), []).left).toBeNull();
    const allowances = [
      { id: 'l', version: 1, workerId: 'an', year: 2026, halfDays: 3, correctionHalfDays: 2 },
    ];
    expect(leaveCount('an', read({ holidays, allowances }), []).left).toBe(-1);
  });
});

describe('leavesOn', () => {
  it('names the last day only when no engagement goes on', () => {
    const [first, second] = [
      { workerId: 'an', startsOn: '2025-01-01', endsOn: '2026-03-31' },
      { workerId: 'an', startsOn: '2026-04-01', endsOn: '2026-08-31' },
    ];
    expect(leavesOn('an', read({ engagements: [second, first] }))).toBe('2026-08-31');
    expect(leavesOn('an', read({ engagements: [first, { ...second, endsOn: null }] }))).toBeNull();
    expect(leavesOn('an', read({ engagements: [{ ...second, endsOn: '2027-01-31' }] }))).toBeNull();
    expect(leavesOn('bo', read())).toBeNull();
  });
});
