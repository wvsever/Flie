import {
  addMonths,
  earliestStartFull,
  earliestStartPartial,
  fullLimit,
  lastNoticeDayFull,
  lastNoticeDayPartial,
  monthlyMessages,
  noticePassed,
  partialClass,
  partialLimit,
  practicalNoticeDay,
  unemploymentDates,
  type DaysOff,
} from './economic-unemployment-rules';

// BC42 Part A, ADR 0064 and its amendment of 16 December 2026. Synthetic dates only.
const NONE: DaysOff = new Map();
// 1 January 2027 is a Friday and a public holiday.
const NEW_YEAR: DaysOff = new Map([['2027-01-01', 'New Year']]);

describe('economic unemployment: the notice of a full suspension', () => {
  it('gives both counts for a suspension from Monday 11 January 2027', () => {
    // E21: Saturday a working day, Sunday not, the notice day included.
    expect(lastNoticeDayFull('2027-01-11', 'rva-e21', NONE)).toEqual({
      date: '2027-01-06',
      skipped: [],
    });
    // Monday to Friday.
    expect(lastNoticeDayFull('2027-01-11', 'weekdays', NONE)).toEqual({
      date: '2027-01-05',
      skipped: [],
    });
  });

  it('moves both a day earlier for a day off on the Thursday before, and says which', () => {
    const thursday: DaysOff = new Map([['2027-01-07', 'Company rest day']]);
    expect(lastNoticeDayFull('2027-01-11', 'rva-e21', thursday)).toEqual({
      date: '2027-01-05',
      skipped: [{ date: '2027-01-07', name: 'Company rest day' }],
    });
    expect(lastNoticeDayFull('2027-01-11', 'weekdays', thursday)).toEqual({
      date: '2027-01-04',
      skipped: [{ date: '2027-01-07', name: 'Company rest day' }],
    });
  });

  it('matches E21 examples: a Monday posting allows Friday, a Wednesday one the next Monday', () => {
    expect(earliestStartFull('2027-01-04', 'rva-e21', NONE)).toBe('2027-01-08');
    // Notice on Wednesday 1 October 2025: Wednesday to Saturday, so Sunday, in practice Monday.
    expect(earliestStartFull('2025-10-01', 'rva-e21', NONE)).toBe('2025-10-05');
    expect(earliestStartFull('2025-10-01', 'weekdays', NONE)).toBe('2025-10-07');
    // A start day and its last notice day agree both ways.
    expect(lastNoticeDayFull('2027-01-08', 'rva-e21', NONE).date).toBe('2027-01-04');
  });

  it('counts a notice given on a day off from the next working day', () => {
    // Notice on New Year's Day: Saturday 2, Monday 4, Tuesday 5, Wednesday 6.
    expect(earliestStartFull('2027-01-01', 'rva-e21', NEW_YEAR)).toBe('2027-01-07');
    expect(earliestStartFull('2027-01-01', 'weekdays', NEW_YEAR)).toBe('2027-01-08');
  });

  it('says when the notice day has passed, and refuses nothing', () => {
    expect(noticePassed('2027-01-06', '2027-01-06')).toBe(false);
    expect(noticePassed('2027-01-07', '2027-01-06')).toBe(true);
  });
});

describe('economic unemployment: the notice of partial work', () => {
  it('needs seven calendar days, the notice day and the first day not counted', () => {
    expect(lastNoticeDayPartial('2027-01-11')).toBe('2027-01-03');
    // E21: a Monday posting allows Tuesday of the next week.
    expect(earliestStartPartial('2027-01-04')).toBe('2027-01-12');
  });

  it('names the working day before a last day on a Sunday or a day off', () => {
    // Sunday 3 January: Saturday 2 is no weekday and Friday 1 is New Year.
    expect(practicalNoticeDay('2027-01-03', NEW_YEAR)).toBe('2026-12-31');
    expect(practicalNoticeDay('2027-01-05', NONE)).toBeNull();
  });
});

describe('economic unemployment: limits', () => {
  it('is above the four-week limit from the 29th day, with a full week before a new period', () => {
    // Five weeks from Monday 11 January 2027.
    expect(fullLimit('2027-01-11', '2027-02-14')).toEqual({
      days: 35,
      overFrom: '2027-02-08',
      nextPeriodFrom: '2027-02-22',
    });
    expect(fullLimit('2027-01-11', '2027-02-07')).toEqual({
      days: 28,
      overFrom: null,
      nextPeriodFrom: '2027-02-15',
    });
    expect(fullLimit('2027-01-11', '2027-01-22')).toEqual({
      days: 12,
      overFrom: null,
      nextPeriodFrom: null,
    });
  });

  it('classes partial work by the worked days per week (art. 4)', () => {
    const weekdays = (...days: (1 | 2 | 3 | 4 | 5)[]) => ({ kind: 'weekdays' as const, days });
    // Two days out of work a week: three worked, no maximum.
    expect(partialClass('2027-01-11', '2027-03-28', weekdays(1, 2))).toBe('light');
    // Three days out: two worked, at most three months.
    expect(partialClass('2027-01-11', '2027-03-28', weekdays(1, 2, 3))).toBe('heavy');
    // Four days out: one worked, at most four weeks.
    expect(partialClass('2027-01-11', '2027-03-28', weekdays(1, 2, 3, 4))).toBe('heavy-short');
    expect(partialClass('2027-01-11', '2027-03-28', weekdays(1, 2, 3, 4, 5))).toBe('no-work');
    expect(partialClass('2027-01-11', '2027-03-28', weekdays())).toBe('no-days');
    // One week worked, one week out: one working week in two, no maximum.
    const alternate = unemploymentDates(
      'full',
      '2027-01-18',
      '2027-01-22',
      { kind: 'dates', dates: [] },
      NONE,
    ).concat(
      unemploymentDates('full', '2027-02-01', '2027-02-05', { kind: 'dates', dates: [] }, NONE),
    );
    expect(partialClass('2027-01-11', '2027-02-07', { kind: 'dates', dates: alternate })).toBe(
      'light',
    );
    // Two weeks out in a row: less than one week in two, the worked weeks full: three months.
    const twoOut = unemploymentDates(
      'full',
      '2027-01-18',
      '2027-01-29',
      { kind: 'dates', dates: [] },
      NONE,
    );
    expect(partialClass('2027-01-11', '2027-02-07', { kind: 'dates', dates: twoOut })).toBe(
      'heavy',
    );
  });

  it('gives each regime its maximum and the RVA twelve months for a light one', () => {
    const heavy = { kind: 'weekdays' as const, days: [1, 2, 3] as const };
    expect(partialLimit('2027-01-11', '2027-05-02', { ...heavy, days: [...heavy.days] })).toEqual({
      kind: 'heavy',
      lastAllowed: '2027-04-10',
      overFrom: '2027-04-11',
      rvaOverFrom: null,
      nextPeriodFrom: '2027-05-10',
    });
    expect(
      partialLimit('2027-01-11', '2027-03-01', { kind: 'weekdays', days: [1, 2, 3, 4] }),
    ).toMatchObject({ kind: 'heavy-short', lastAllowed: '2027-02-07', overFrom: '2027-02-08' });
    expect(partialLimit('2027-01-11', '2028-02-01', { kind: 'weekdays', days: [5] })).toMatchObject(
      { kind: 'light', lastAllowed: null, overFrom: null, rvaOverFrom: '2028-01-11' },
    );
    expect(addMonths('2026-11-30', 3)).toBe('2027-02-28');
  });
});

describe('economic unemployment: days and the monthly message', () => {
  it('lists the working days out of work, without the days off', () => {
    expect(
      unemploymentDates('full', '2026-12-30', '2027-01-05', { kind: 'dates', dates: [] }, NEW_YEAR),
    ).toEqual(['2026-12-30', '2026-12-31', '2027-01-04', '2027-01-05']);
    expect(
      unemploymentDates(
        'partial',
        '2027-01-11',
        '2027-01-24',
        { kind: 'weekdays', days: [1] },
        NONE,
      ),
    ).toEqual(['2027-01-11', '2027-01-18']);
    expect(
      unemploymentDates(
        'partial',
        '2027-01-11',
        '2027-01-24',
        { kind: 'dates', dates: ['2027-01-20', '2027-01-12', '2027-01-12', '2027-02-01'] },
        NONE,
      ),
    ).toEqual(['2027-01-12', '2027-01-20']);
  });

  it('gives the first day of each month with E21 working days, Saturday counted', () => {
    const dates = unemploymentDates(
      'full',
      '2027-01-25',
      '2027-02-05',
      { kind: 'dates', dates: [] },
      NONE,
    );
    expect(monthlyMessages(dates, NONE)).toEqual([
      {
        month: '2027-01',
        firstDay: '2027-01-25',
        nextWorkingDay: '2027-01-26',
        // Five working days before Monday 25: Saturday 23 back to Tuesday 19.
        earliest: '2027-01-19',
        applicationFrom: '2027-01-18',
      },
      {
        month: '2027-02',
        firstDay: '2027-02-01',
        nextWorkingDay: '2027-02-02',
        earliest: '2027-01-26',
        applicationFrom: '2027-01-25',
      },
    ]);
    // A first day before a public holiday: the next working day skips it.
    expect(monthlyMessages(['2026-12-31'], NEW_YEAR)[0]?.nextWorkingDay).toBe('2027-01-02');
  });
});
