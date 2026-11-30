import { describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import {
  AUDIT_OCCURRENCE_ACTIONS,
  AUDIT_RECORD_TYPES,
  firstKeptWeek,
  recordCutoff,
  recordCutoffs,
  planTimeRetention,
  yearsBefore,
  type RetentionEvent,
} from '../../src/domain/retention';
import { weekStart } from '../../src/domain/timesheets';

const weekOf = (instant: string): string =>
  weekStart(localDateIn(new Date(instant), 'Europe/Brussels'));

/** A day's shift: start 07:00 and stop 15:00 UTC, with consecutive sequences. */
function shifts(days: readonly string[], first = 1): RetentionEvent[] {
  return days.flatMap((day, index) => [
    { sequence: first + 2 * index, type: 'start' as const, occurredAt: `${day}T07:00:00.000Z` },
    { sequence: first + 2 * index + 1, type: 'stop' as const, occurredAt: `${day}T15:00:00.000Z` },
  ]);
}

describe('retention dates', () => {
  it('counts back whole calendar years, with 29 February becoming 28 February', () => {
    expect(yearsBefore('2026-11-30', 5)).toBe('2021-11-30');
    expect(yearsBefore('2028-02-29', 1)).toBe('2027-02-28');
  });

  it('keeps the week that contains the day exactly the period ago', () => {
    // 30 November 2021 is a Tuesday: its week (from Monday 29 November) is kept.
    expect(firstKeptWeek('2026-11-30', 5)).toBe('2021-11-29');
  });
});

describe('planTimeRetention', () => {
  const kept = '2021-11-29';

  it('deletes every approved week before the first kept week', () => {
    const events = shifts(['2021-11-15', '2021-11-22']);
    const plan = planTimeRetention({
      firstKeptWeek: kept,
      events,
      more: false,
      addedAt: [],
      approvedWeeks: new Set(['2021-11-15', '2021-11-22']),
      weekOf,
    });
    expect(plan).toEqual({ throughSequence: 4, beforeWeek: kept, blocked: false });
  });

  it('stops at the first week that is not approved, and says so', () => {
    const events = shifts(['2021-11-08', '2021-11-15', '2021-11-22']);
    const plan = planTimeRetention({
      firstKeptWeek: kept,
      events,
      more: false,
      addedAt: [],
      approvedWeeks: new Set(['2021-11-08', '2021-11-22']),
      weekOf,
    });
    expect(plan).toEqual({ throughSequence: 2, beforeWeek: '2021-11-15', blocked: true });
  });

  it("stops at a reviewer's added event in a week that is not approved", () => {
    const plan = planTimeRetention({
      firstKeptWeek: kept,
      events: shifts(['2021-11-08', '2021-11-22']),
      more: false,
      addedAt: ['2021-11-16T07:00:00.000Z'],
      approvedWeeks: new Set(['2021-11-08', '2021-11-22']),
      weekOf,
    });
    expect(plan.beforeWeek).toBe('2021-11-15');
    expect(plan.throughSequence).toBe(2);
  });

  it('keeps the whole week of a session that carries on past the boundary', () => {
    // Sunday-night shift in the week of 22 November, ending on Monday 29 November.
    const events: RetentionEvent[] = [
      ...shifts(['2021-11-15']),
      { sequence: 3, type: 'start', occurredAt: '2021-11-22T07:00:00.000Z' },
      { sequence: 4, type: 'stop', occurredAt: '2021-11-22T15:00:00.000Z' },
      { sequence: 5, type: 'start', occurredAt: '2021-11-28T20:00:00.000Z' },
    ];
    const plan = planTimeRetention({
      firstKeptWeek: kept,
      events,
      more: false,
      addedAt: [],
      approvedWeeks: new Set(['2021-11-15', '2021-11-22']),
      weekOf,
    });
    expect(plan).toEqual({ throughSequence: 2, beforeWeek: '2021-11-22', blocked: false });
  });

  it('leaves the last week read for the next chunk when more events wait', () => {
    const plan = planTimeRetention({
      firstKeptWeek: kept,
      events: shifts(['2021-11-08', '2021-11-15']),
      more: true,
      addedAt: [],
      approvedWeeks: new Set(['2021-11-08', '2021-11-15', '2021-11-22']),
      weekOf,
    });
    expect(plan).toEqual({ throughSequence: 2, beforeWeek: '2021-11-15', blocked: false });
  });

  it('deletes approved weeks without time, and nothing else, when no events are old', () => {
    const plan = planTimeRetention({
      firstKeptWeek: kept,
      events: [],
      more: false,
      addedAt: [],
      approvedWeeks: new Set(['2021-11-15']),
      weekOf,
    });
    expect(plan).toEqual({ throughSequence: null, beforeWeek: kept, blocked: false });
  });
});

describe('retention of plans, work orders and audit events', () => {
  it('keeps everything of a kind whose period is unset', () => {
    expect(
      recordCutoffs('2026-11-30', {
        planYears: null,
        workOrderYears: null,
        auditYears: null,
        endedRecordYears: null,
        officialSubmissionYears: null,
        mileageYears: null,
      }),
    ).toEqual({
      plans: null,
      workOrders: null,
      audit: null,
      ended: null,
      officialSubmissions: null,
      mileage: null,
    });
  });

  it('puts the boundary on the same calendar day, whole years back, never later than a year ago', () => {
    expect(
      recordCutoffs('2026-11-30', {
        planYears: 1,
        workOrderYears: 5,
        auditYears: 30,
        endedRecordYears: 7,
        officialSubmissionYears: 2,
        mileageYears: 10,
      }),
    ).toEqual({
      plans: '2025-11-30',
      workOrders: '2021-11-30',
      audit: '1996-11-30',
      ended: '2019-11-30',
      officialSubmissions: '2024-11-30',
      mileage: '2016-11-30',
    });
    expect(recordCutoff('2028-02-29', 1)).toBe('2027-02-28');
    expect(recordCutoff('2028-02-29', 4)).toBe('2024-02-29');
  });

  it('lists each audit resource type once, and never time records, timesheets or the company', () => {
    expect(new Set(AUDIT_RECORD_TYPES).size).toBe(AUDIT_RECORD_TYPES.length);
    for (const type of ['timesheet', 'worker-time', 'company', 'person', 'retention-policy'])
      expect(AUDIT_RECORD_TYPES).not.toContain(type);
    expect(AUDIT_OCCURRENCE_ACTIONS).toContain('session.created');
  });
});
