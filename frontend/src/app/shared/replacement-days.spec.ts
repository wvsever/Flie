import type { CalendarEntry } from './calendar';
import {
  defaultReplacement,
  holidayReplacements,
  isOffDay,
  missingAgreementRestDays,
  missingDecreeRestDays,
  noticeDeadline,
  replacedHolidayDates,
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

  it('lists the holidays another day replaces: on a Sunday, or named by a replacement entry', () => {
    // 15 August 2027 is a Sunday; 1 May 2027 is a Saturday, replaced here by a synthetic entry.
    expect([...replacedHolidayDates([2027], [])]).toEqual(['2027-08-15']);
    const added = entry({
      startsOn: '2027-05-03',
      endsOn: '2027-05-03',
      origin: 'Replaces 2027-05-01 (synthetic)',
    });
    expect([...replacedHolidayDates([2027], [added])].sort()).toEqual(['2027-05-01', '2027-08-15']);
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

  it('suggests the rest days of the royal decree of 4 October 2026 for 2027 and 2028', () => {
    expect(missingDecreeRestDays(2027, [])).toEqual([
      '2027-11-02',
      '2027-11-03',
      '2027-11-04',
      '2027-11-05',
      '2027-11-12',
      '2027-12-24',
    ]);
    expect(missingDecreeRestDays(2028, [])).toEqual([
      '2028-01-04',
      '2028-01-05',
      '2028-01-06',
      '2028-01-07',
      '2028-05-26',
      '2028-10-30',
    ]);
    const week = entry({ kind: 'rest-day', startsOn: '2027-11-01', endsOn: '2027-11-05' });
    expect(missingDecreeRestDays(2027, [week])).toEqual(['2027-11-12', '2027-12-24']);
    // A public holiday on the day does not count as the rest day.
    const holiday = entry({ kind: 'public-holiday', startsOn: '2027-12-24', endsOn: '2027-12-24' });
    expect(missingDecreeRestDays(2027, [holiday])).toContain('2027-12-24');
    expect(missingDecreeRestDays(2026, [])).toEqual([]);
  });

  it("suggests the agreement's 2028 rest days apart, without a day the decree also lists", () => {
    expect(missingAgreementRestDays(2028, [])).toEqual([
      '2028-10-31',
      '2028-11-02',
      '2028-11-03',
      '2028-12-27',
      '2028-12-28',
      '2028-12-29',
    ]);
    const decreeDays = new Set(missingDecreeRestDays(2028, []));
    expect(missingAgreementRestDays(2028, []).some((d) => decreeDays.has(d))).toBe(false);
    const closure = entry({ kind: 'rest-day', startsOn: '2028-12-27', endsOn: '2028-12-29' });
    expect(missingAgreementRestDays(2028, [closure])).toEqual([
      '2028-10-31',
      '2028-11-02',
      '2028-11-03',
    ]);
    expect(missingAgreementRestDays(2027, [])).toEqual([]);
  });

  it('offers the binding PC 124 days of 2027 and 2028 next to the default, never as it', () => {
    const rows = holidayReplacements(2027, [6], []);
    expect(rows.map((r) => [r.date, r.suggested, r.pc124])).toEqual([
      ['2027-05-01', '2027-05-03', '2027-05-07'],
      ['2027-08-15', '2027-08-16', '2027-08-13'],
      ['2027-12-25', '2027-12-27', '2027-12-27'],
    ]);
    expect(holidayReplacements(2028, [6], []).map((r) => [r.date, r.pc124])).toEqual([
      ['2028-01-01', '2028-01-03'],
      ['2028-11-11', '2028-12-26'],
    ]);
    expect(holidayReplacements(2029, [6], []).every((r) => r.pc124 === null)).toBe(true);
  });

  it('fills in the PC 124 day first only where the company recorded joint committee 124', () => {
    // Owner decision, 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4).
    const rows = holidayReplacements(2027, [6], []);
    expect(rows.map((r) => defaultReplacement(r, 'yes'))).toEqual([
      '2027-05-07',
      '2027-08-13',
      '2027-12-27',
    ]);
    expect(rows.map((r) => defaultReplacement(r, 'no'))).toEqual([
      '2027-05-03',
      '2027-08-16',
      '2027-12-27',
    ]);
    expect(rows.map((r) => defaultReplacement(r, 'unknown'))).toEqual(rows.map((r) => r.suggested));
    // No PC 124 day set for 2029: the art. 9 day either way.
    const later = holidayReplacements(2029, [6], []);
    expect(later.map((r) => defaultReplacement(r, 'yes'))).toEqual(later.map((r) => r.suggested));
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
