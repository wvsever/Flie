import { describe, expect, it } from 'vitest';
import { planHistory, readPartTimeTerms, type PublishedPlan } from '../../src/domain/part-time';

// BC55, ADR 0124. Synthetic ids.
describe('readPartTimeTerms', () => {
  it('reads a fixed or variable schedule and clears with null', () => {
    const variable = { schedule: 'variable', weeklyMinutes: 1440, referenceMonths: 3 };
    expect(readPartTimeTerms(variable)).toEqual({ ok: true, terms: variable });
    expect(readPartTimeTerms({ schedule: 'fixed', weeklyMinutes: 1140 })).toEqual({
      ok: true,
      terms: { schedule: 'fixed', weeklyMinutes: 1140, referenceMonths: null },
    });
    expect(readPartTimeTerms({ schedule: null })).toEqual({ ok: true, terms: null });
  });

  it('refuses a missing schedule, hours out of range and months on a fixed schedule', () => {
    const problem = (body: Record<string, unknown>): unknown => {
      const read = readPartTimeTerms(body);
      return read.ok ? null : read.problem;
    };
    expect(problem({})).toEqual({ field: 'schedule', reason: 'unknown' });
    for (const weeklyMinutes of [0, 2401, 12.5, '1440'])
      expect(problem({ schedule: 'fixed', weeklyMinutes })).toEqual({
        field: 'weeklyMinutes',
        reason: 'range',
      });
    for (const referenceMonths of [0, 13])
      expect(problem({ schedule: 'variable', weeklyMinutes: 1440, referenceMonths })).toEqual({
        field: 'referenceMonths',
        reason: 'range',
      });
    expect(problem({ schedule: 'fixed', weeklyMinutes: 1440, referenceMonths: 3 })).toEqual({
      field: 'referenceMonths',
      reason: 'not-for-fixed',
    });
  });
});

describe('planHistory', () => {
  const shift = (date: string, startsAt = '08:00', endsAt = '14:00') => ({
    workerId: 'lena',
    worksiteId: 'north',
    date,
    startsAt,
    endsAt,
  });
  const plan = (number: number, publishedAt: string, shifts: PublishedPlan['shifts']) => ({
    number,
    publishedAt,
    fromDate: publishedAt.slice(0, 10),
    shifts,
  });

  it('keeps the publications that changed a day, a removal included', () => {
    const history = planHistory([
      plan(1, '2027-01-04T09:00:00.000Z', []),
      plan(2, '2027-01-08T09:00:00.000Z', [shift('2027-01-21')]),
      plan(3, '2027-01-12T09:00:00.000Z', [shift('2027-01-21'), shift('2027-01-20')]),
      plan(4, '2027-01-18T09:00:00.000Z', [shift('2027-01-21', '09:00')]),
    ]);
    expect(
      history.map((day) => [
        day.date,
        day.versions.map((v) => [v.publishedAt.slice(8, 10), v.shifts.length]),
      ]),
    ).toEqual([
      [
        '2027-01-20',
        [
          ['12', 1],
          ['18', 0],
        ],
      ],
      [
        '2027-01-21',
        [
          ['08', 1],
          ['18', 1],
        ],
      ],
    ]);
  });

  it('reads nothing into a plan about the days before it', () => {
    const [day] = planHistory([
      plan(1, '2027-01-08T09:00:00.000Z', [shift('2027-01-11')]),
      plan(2, '2027-01-12T09:00:00.000Z', []),
    ]);
    expect(day?.versions).toHaveLength(1);
  });
});
