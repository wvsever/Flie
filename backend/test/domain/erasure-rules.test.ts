import { describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import {
  confirmsName,
  erasedLabel,
  erasureBlockers,
  type ErasureFacts,
} from '../../src/domain/erasure';
import { weekStart } from '../../src/domain/timesheets';

const weekOf = (instant: string): string =>
  weekStart(localDateIn(new Date(instant), 'Europe/Brussels'));

const settled: ErasureFacts = {
  memberActive: false,
  liveSessions: 0,
  activeEngagements: 0,
  activeAssignments: 0,
  activeVehicleAssignments: 0,
  futureShifts: 0,
  openWorkOrders: 0,
  unapprovedTimesheets: 0,
  starts: ['2026-03-03T07:00:00.000Z'],
  approvedWeeks: new Set(['2026-03-02']),
};

describe('erasureBlockers', () => {
  it('allows a person whose every obligation is settled', () => {
    expect(erasureBlockers(settled, weekOf)).toEqual([]);
  });

  it('lists every obligation, in a fixed order', () => {
    expect(
      erasureBlockers(
        {
          memberActive: true,
          liveSessions: 1,
          activeEngagements: 1,
          activeAssignments: 2,
          activeVehicleAssignments: 1,
          futureShifts: 3,
          openWorkOrders: 1,
          unapprovedTimesheets: 1,
          starts: [],
          approvedWeeks: new Set(),
        },
        weekOf,
      ),
    ).toEqual([
      'active-member',
      'live-session',
      'active-engagement',
      'active-assignment',
      'active-vehicle-assignment',
      'future-shift',
      'open-work-order',
      'unapproved-week',
    ]);
  });

  it('counts a week with time but no approved timesheet as not approved, in the company time zone', () => {
    // Brussels is UTC+1 in early March: 22:30 UTC is Sunday 23:30, 23:30 UTC is Monday 00:30.
    const late = { ...settled, starts: ['2026-03-08T22:30:00.000Z'] };
    expect(erasureBlockers(late, weekOf)).toEqual([]);
    const nextWeek = { ...settled, starts: ['2026-03-08T23:30:00.000Z'] };
    expect(erasureBlockers(nextWeek, weekOf)).toEqual(['unapproved-week']);
  });
});

describe('confirmation and labels', () => {
  it('matches the current name, ignoring surrounding spaces and case', () => {
    expect(confirmsName('  robin WORKER ', ['Robin Worker', null])).toBe(true);
    expect(confirmsName('Robin', ['Robin Worker'])).toBe(false);
    expect(confirmsName('', [''])).toBe(false);
    expect(confirmsName(7, ['7'])).toBe(false);
  });

  it('numbers the neutral labels', () => {
    expect(erasedLabel('worker', 3)).toBe('Former worker 3');
    expect(erasedLabel('member', 1)).toBe('Former member 1');
  });
});
