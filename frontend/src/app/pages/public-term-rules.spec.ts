import {
  countedDays,
  countTerm,
  delayOf,
  endingTerms,
  fineBackBy,
  fineCents,
  shortNotice,
  weatherDays,
  type PublicTerm,
  type TermFacts,
  type TermWeather,
} from './public-term-rules';
import { shiftDays } from '../shared/today';

// The acceptance evidence of BC97: a synthetic town, €300,000, 40 working days from 1 March 2027.
const TERM: PublicTerm = {
  projectId: 'p1',
  version: 1,
  termCount: 40,
  termUnit: 'working',
  saturdays: false,
  startLetterOn: '2027-02-08',
  startOn: '2027-03-01',
  largeWorks: null,
  termCriterion: false,
  extraDays: 0,
  balancePaidOn: null,
  acceptedDays: [],
  stoppages: [],
};
const stop = (day: string, stoppedAt: string, resumedAt: string | null): TermWeather => ({
  day,
  siteLabel: 'Quay (demo)',
  kind: 'stopped',
  stoppedAt,
  resumedAt,
  planned: [{ startsAt: '07:30', endsAt: '16:00' }],
});
const WEATHER = [
  stop('2027-03-09', '11:00', null),
  { ...stop('2027-03-10', '07:30', null), kind: 'told-not-to-come' as const },
  stop('2027-03-11', '09:00', '12:00'),
];
const facts = (over: Partial<PublicTerm> = {}, weather = WEATHER): TermFacts => ({
  term: { ...TERM, ...over },
  weather,
  daysOff: [],
});

describe('the days of a public contract’s term (BC97)', () => {
  it('counts working days from the start day, without Sundays, Saturdays and holidays', () => {
    expect(countTerm(facts({}, []), '2027-03-01')).toEqual({
      used: 1,
      total: 40,
      endsOn: '2027-04-26',
      open: [],
      endsIfAccepted: null,
    });
    expect(countTerm(facts({}, []), '2027-04-16')?.used).toBe(34);
    expect(countTerm(facts({}, []), '2027-02-01')?.used).toBe(0);
    // Nothing to count yet.
    expect(countTerm(facts({ startOn: null }), '2027-04-16')).toBeNull();
    expect(countTerm(facts({ termCount: null, termUnit: null }), '2027-04-16')).toBeNull();
  });

  it('proposes a weather day of four hours or a whole day, and moves the end once accepted', () => {
    expect(weatherDays(facts())).toMatchObject([
      { day: '2027-03-09', minutes: 300, whole: false, proposed: true, accepted: false },
      { day: '2027-03-10', minutes: 510, whole: true, proposed: true, accepted: false },
      { day: '2027-03-11', minutes: 180, whole: false, proposed: false, accepted: false },
    ]);
    expect(countTerm(facts(), '2027-04-16')).toMatchObject({
      used: 34,
      endsOn: '2027-04-26',
      open: ['2027-03-09', '2027-03-10'],
      endsIfAccepted: '2027-04-28',
    });
    const one = countTerm(facts({ acceptedDays: ['2027-03-09'] }), '2027-04-16');
    expect(one).toMatchObject({ used: 33, endsOn: '2027-04-27', endsIfAccepted: '2027-04-28' });
    const both = facts({ acceptedDays: ['2027-03-09', '2027-03-10'] });
    expect(countTerm(both, '2027-04-16')).toMatchObject({
      used: 32,
      endsOn: '2027-04-28',
      endsIfAccepted: null,
    });
  });

  it('adds up two stops of one site, not of two, and keeps a day of unknown length', () => {
    const [morning, afternoon] = [
      stop('2027-03-09', '08:00', '10:30'),
      stop('2027-03-09', '13:00', '15:00'),
    ];
    expect(weatherDays(facts({}, [morning, afternoon]))).toMatchObject([
      { minutes: 270, proposed: true },
    ]);
    const other = { ...afternoon, siteLabel: 'Lock (demo)' };
    expect(weatherDays(facts({}, [morning, other]))).toMatchObject([
      { minutes: 150, proposed: false, sites: ['Quay (demo)', 'Lock (demo)'] },
    ]);
    expect(weatherDays(facts({}, [{ ...morning, planned: [] }]))).toMatchObject([
      { minutes: null, proposed: true },
    ]);
    // Ticked by hand, without a recorded stop.
    expect(weatherDays(facts({ acceptedDays: ['2027-03-12'] }, []))).toMatchObject([
      { day: '2027-03-12', minutes: null, proposed: false, accepted: true },
    ]);
  });

  it('counts worked Saturdays, agreed days, and no day off of the sector', () => {
    expect(countTerm(facts({ saturdays: true }, []), '2027-03-06')?.used).toBe(6);
    expect(countTerm(facts({ extraDays: 2 }, []), '2027-03-01')?.endsOn).toBe('2027-04-28');
    const closed = {
      ...facts({}, [stop('2027-04-06', '07:30', null)]),
      daysOff: [{ from: '2027-04-05', to: '2027-04-09' }],
    };
    expect(countTerm(closed, '2027-04-12')).toMatchObject({ used: 25, endsOn: '2027-05-03' });
    // It would not count anyway, so there is nothing to ask.
    expect(weatherDays(closed)).toEqual([]);
  });

  it('counts every day of a calendar term, whatever the weather', () => {
    const calendar = facts({ termUnit: 'calendar', acceptedDays: ['2027-03-09'] });
    expect(countTerm(calendar, '2027-03-14')).toMatchObject({ used: 14, endsOn: '2027-04-09' });
    expect(weatherDays(calendar)).toEqual([]);
    expect(countedDays('2027-03-01', '2027-03-07', calendar)).toBe(7);
  });

  it('estimates the fine for both ways to count, up to 5%', () => {
    // 0.45 × 300 000 × 5² / 40² and with 7 calendar days.
    expect(delayOf(facts(), '2027-04-26', '2027-05-03', 30_000_000, '2027-06-01')).toEqual({
      workingDays: 5,
      calendarDays: 7,
      fines: [210_938, 413_438],
    });
    expect(delayOf(facts(), '2027-04-26', '2027-04-26', 30_000_000, '2027-06-01')).toBeNull();
    expect(delayOf(facts(), '2027-04-26', null, 30_000_000, '2027-04-26')).toBeNull();
    // The documents set the fine, or the value is not known.
    const criterion = facts({ termCriterion: true });
    expect(delayOf(criterion, '2027-04-26', null, 30_000_000, '2027-04-27')?.fines).toBeNull();
    expect(delayOf(facts(), '2027-04-26', null, null, '2027-04-27')?.fines).toBeNull();
    expect(fineCents(TERM, 30_000_000, 400)).toBe(1_500_000);
    // Up to €75,000 and 150 days: 0.45 × 75 000 × 10² / (150 × 40).
    expect(fineCents(TERM, 7_500_000, 10)).toBe(56_250);
    expect(fineCents(TERM, 7_500_000, 1)).toBe(0);
    // 100 calendar days stand for 70 working days, 101 too.
    const long = { termCount: 101, termUnit: 'calendar' as const };
    expect(fineCents(long, 30_000_000, 10)).toBe(Math.round((0.45 * 30_000_000 * 100) / 4900));
    expect(fineCents({ termCount: 1, termUnit: 'calendar' }, 30_000_000, 1)).toBeNull();
  });

  it('gives the last day to ask a fine back, and a start letter that came late', () => {
    expect(fineBackBy('2027-07-01')).toBe('2027-09-29');
    expect(shortNotice(TERM)).toBeNull();
    expect(shortNotice({ startLetterOn: '2027-02-16', startOn: '2027-03-01' })).toBe(13);
    expect(shortNotice({ startLetterOn: null, startOn: '2027-03-01' })).toBeNull();
  });
});

describe('the terms the Overview names', () => {
  it('are those that end within 30 days or have ended, on the day the page shows', () => {
    const daysOff = [{ from: '2027-04-01', to: '2027-04-02' }];
    const running = [
      { projectId: 'later', projectLabel: 'Quay', term: { ...TERM, extraDays: 5 }, daysOff },
      { projectId: 'first', projectLabel: 'Lock', term: TERM, daysOff },
      { projectId: 'unknown', projectLabel: 'Path', term: { ...TERM, startOn: null }, daysOff },
    ];
    const own = countTerm({ term: TERM, weather: [], daysOff }, '2027-04-01');
    const ends = own?.endsOn ?? '';
    expect(endingTerms(running, shiftDays(ends, -31))).toEqual([]);
    expect(endingTerms(running, shiftDays(ends, -30))).toEqual([
      { projectId: 'first', projectLabel: 'Lock', page: 'public-term', endsOn: ends },
    ]);
    expect(endingTerms(running, '2027-12-01').map(({ projectId }) => projectId)).toEqual([
      'first',
      'later',
    ]);
  });
});
