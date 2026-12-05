import type { CalendarEntry } from './calendar';
import {
  holidayReplacements,
  isOffDay,
  missingSectorRestDays,
  noticeDeadline,
  replacesHoliday,
  storeUsualDaysOff,
  storedUsualDaysOff,
  weekday,
} from './replacement-days';

// BC12 extension, ADR 0033 update of 5 December 2026: Act of 4 January 1974, arts. 6 to 9 and 13.
const entry = (over: Partial<CalendarEntry>): CalendarEntry => ({
  id: crypto.randomUUID(),
  kind: 'public-holiday',
  name: 'Synthetic',
  startsOn: '2027-01-01',
  endsOn: '2027-01-01',
  origin: null,
  ...over,
});

describe('replacement days', () => {
  it('counts weekdays from Sunday', () => {
    expect(weekday('2027-05-01')).toBe(6);
    expect(weekday('2027-08-15')).toBe(0);
    expect(weekday('2027-05-03')).toBe(1);
  });

  it('lists the 2027 holidays on a Saturday or a Sunday, each with the first working day after', () => {
    const rows = holidayReplacements(2027, [6], []);
    expect(rows.map((r) => [r.holiday, r.date, r.falls, r.suggested])).toEqual([
      ['labour-day', '2027-05-01', 'usual-day-off', '2027-05-03'],
      ['assumption', '2027-08-15', 'sunday', '2027-08-16'],
      ['christmas', '2027-12-25', 'usual-day-off', '2027-12-27'],
    ]);
    expect(rows.every((r) => r.replacedBy === null)).toBe(true);
  });

  it('counts only Sunday when the company works on Saturdays', () => {
    expect(holidayReplacements(2027, [], []).map((r) => r.date)).toEqual(['2027-08-15']);
  });

  it('skips days already off, other public holidays and days taken by another suggestion', () => {
    // Synthetic: a rest day on Monday 3 May 2027 and a Monday off.
    const rest = entry({ kind: 'rest-day', startsOn: '2027-05-03', endsOn: '2027-05-03' });
    const rows = holidayReplacements(2027, [1, 6], [rest]);
    expect(rows.find((r) => r.holiday === 'labour-day')?.suggested).toBe('2027-05-04');
    // Easter Monday 2028 is 17 April, a Monday; with Mondays off its replacement is Tuesday.
    const rows2028 = holidayReplacements(2028, [1, 6], []);
    expect(rows2028.find((r) => r.holiday === 'easter-monday')?.suggested).toBe('2028-04-18');
    // Every suggestion is a different day.
    const suggested = rows2028.flatMap((r) => (r.suggested === null ? [] : [r.suggested]));
    expect(new Set(suggested).size).toBe(suggested.length);
  });

  it('recognises a replacement the company added by the holiday date in its source', () => {
    const added = entry({
      startsOn: '2027-05-04',
      endsOn: '2027-05-04',
      origin: 'Replaces the public holiday of 2027-05-01 (synthetic)',
    });
    expect(replacesHoliday(added, '2027-05-01')).toBe(true);
    expect(replacesHoliday({ ...added, kind: 'rest-day' }, '2027-05-01')).toBe(false);
    const rows = holidayReplacements(2027, [6], [added]);
    const may = rows.find((r) => r.holiday === 'labour-day');
    expect(may?.replacedBy?.startsOn).toBe('2027-05-04');
    expect(may?.suggested).toBeNull();
    // Another holiday's suggestion does not take the replacement's day either.
    expect(rows.find((r) => r.holiday === 'christmas')?.suggested).toBe('2027-12-27');
  });

  it('says whether a day is off, for a warning only', () => {
    expect(isOffDay('2027-05-02', [6], [])).toBe(true);
    expect(isOffDay('2027-05-01', [6], [])).toBe(true);
    expect(isOffDay('2027-05-03', [6], [])).toBe(false);
    const rest = entry({ kind: 'rest-day', startsOn: '2027-05-03', endsOn: '2027-05-03' });
    expect(isOffDay('2027-05-03', [6], [rest])).toBe(true);
  });

  it('puts the notice deadline before 15 December of the year before', () => {
    expect(noticeDeadline(2027)).toBe('2026-12-14');
  });

  it("suggests the sector's 2028 rest days until rest-day entries cover them", () => {
    expect(missingSectorRestDays(2028, [])).toEqual([
      '2028-10-31',
      '2028-11-02',
      '2028-11-03',
      '2028-12-27',
      '2028-12-28',
      '2028-12-29',
    ]);
    const closure = entry({ kind: 'rest-day', startsOn: '2028-12-27', endsOn: '2028-12-29' });
    expect(missingSectorRestDays(2028, [closure])).toEqual([
      '2028-10-31',
      '2028-11-02',
      '2028-11-03',
    ]);
    const holiday = entry({ kind: 'public-holiday', startsOn: '2028-10-31', endsOn: '2028-10-31' });
    expect(missingSectorRestDays(2028, [holiday])).toContain('2028-10-31');
    expect(missingSectorRestDays(2027, [])).toEqual([]);
  });

  it('remembers the usual days off in this browser, Saturday by default', () => {
    expect(storedUsualDaysOff()).toEqual([6]);
    storeUsualDaysOff([]);
    expect(storedUsualDaysOff()).toEqual([]);
    localStorage.setItem('flie.calendar.usualDaysOff', '[9, 3, "x"]');
    expect(storedUsualDaysOff()).toEqual([3]);
    localStorage.setItem('flie.calendar.usualDaysOff', '{');
    expect(storedUsualDaysOff()).toEqual([6]);
  });
});
