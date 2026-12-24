import { describe, expect, it } from 'vitest';
import { readWeekendNotice, sameNotice } from '../../src/domain/weekend-work';

// BC22, ADR 0044 amendment of 23 December 2026: what a recorded letter on weekend work holds.
const TODAY = '2027-01-14';
const day = { date: '2027-01-16', kind: 'saturday', startsAt: '07:00', endsAt: '15:30', crew: 3 };
const body = {
  id: 'aaaaaaaa-0000-4000-8000-000000000001',
  worksiteId: 'aaaaaaaa-0000-4000-8000-000000000002',
  notifiedOn: TODAY,
  notifiedTo: ' Synthetic inspection office\nExample street 1, 9000 Gent ',
  ground: 'Royal decree no. 213, art. 7, § 2',
  days: [day],
};
const problem = (input: unknown): string => {
  const read = readWeekendNotice(input, TODAY);
  return read.ok ? 'ok' : `${read.problem.field} ${read.problem.reason}`;
};

describe('a letter on weekend work', () => {
  it('reads a letter with its days in date order and trims its texts', () => {
    const sunday = { ...day, date: '2027-01-17', kind: 'sunday' };
    const read = readWeekendNotice({ ...body, days: [sunday, day] }, TODAY);
    expect(read).toMatchObject({
      ok: true,
      notice: {
        notifiedTo: 'Synthetic inspection office\nExample street 1, 9000 Gent',
        days: [day, sunday],
      },
    });
    const again = readWeekendNotice({ ...body, days: [day, sunday] }, TODAY);
    expect(read.ok && again.ok && sameNotice(read.notice, again.notice)).toBe(true);
  });

  it('refuses a letter dated after today, empty texts and days that do not fit', () => {
    expect(problem({ ...body, notifiedOn: '2027-01-15' })).toBe('notifiedOn not-after-today');
    expect(problem({ ...body, notifiedTo: '  ' })).toBe('notifiedTo required');
    expect(problem({ ...body, ground: 'x'.repeat(301) })).toBe('ground too-long');
    expect(problem({ ...body, days: [] })).toBe('days required');
    expect(problem({ ...body, days: Array.from({ length: 15 }, () => day) })).toBe('days too-many');
    for (const wrong of [
      { ...day, kind: 'sunday' },
      { ...day, date: '2027-01-15' },
      { ...day, endsAt: '07:00' },
      { ...day, crew: 0 },
      { ...day, crew: 1.5 },
      null,
    ])
      expect(problem({ ...body, days: [wrong] })).toBe('days format');
    expect(problem({ ...body, days: [day, day] })).toBe('days format');
    expect(problem(null)).toBe('id uuid');
    // A public holiday can fall on any day of the week.
    expect(
      problem({ ...body, days: [{ ...day, date: '2027-01-15', kind: 'public-holiday' }] }),
    ).toBe('ok');
  });
});
