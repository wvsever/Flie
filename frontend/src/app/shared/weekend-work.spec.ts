import {
  inWorkRules,
  localNow,
  noticeState,
  planNotes,
  regimeSuggestions,
  siteDays,
  type SiteDay,
  type WeekendNotice,
  type WeekendShift,
} from './weekend-work';
import type { WorkRulesHours } from './work-rules';
import type { Arrangement } from './working-time';

// BC22, ADR 0044 amendment of 23 December 2026: the ticket's crew of three on Saturday
// 16 January 2027 at a site in Gent. Synthetic data.
const shift = (
  worker: string,
  date: string,
  startsAt = '07:00',
  endsAt = '15:30',
  worksiteId = 'gent',
): WeekendShift => ({
  workerId: worker,
  workerName: worker,
  worksiteId,
  worksiteLabel: `Site ${worksiteId}`,
  date,
  startsAt,
  endsAt,
});
const SATURDAY = '2027-01-16';
const crew = [shift('Ann', SATURDAY), shift('Bo', SATURDAY, '06:30'), shift('Cem', SATURDAY)];
const none = { calendar: [] };
const name = (holiday: string): string => holiday;
const notice = (overrides: Partial<WeekendNotice> = {}): WeekendNotice => ({
  id: 'n1',
  worksiteId: 'gent',
  siteLabel: 'Site gent',
  notifiedOn: '2027-01-14',
  notifiedTo: 'Synthetic office',
  ground: 'Synthetic ground',
  days: [{ date: SATURDAY, kind: 'saturday', startsAt: '06:30', endsAt: '15:30', crew: 3 }],
  recordedByName: 'Alex',
  recordedAt: '2027-01-14T09:00:00.000Z',
  ...overrides,
});
const regime = (kind: Arrangement['kind'], startsOn: string): Arrangement => ({
  id: 'a1',
  kind,
  workerId: null,
  startsOn,
  endsOn: null,
  weeklyMinutes: null,
  reference: null,
});
const rules = (days: number[]): WorkRulesHours => ({
  id: 'r1',
  startsOn: '2026-06-01',
  hours: {
    days,
    windowStart: '06:00',
    windowEnd: '19:00',
    minDailyMinutes: null,
    maxDailyMinutes: null,
    normalWeeklyMinutes: null,
    maxWeeklyMinutes: null,
  },
  reference: null,
});
const only = (days: SiteDay[]): SiteDay => {
  expect(days).toHaveLength(1);
  return days[0] as SiteDay;
};

describe('weekend and public-holiday work', () => {
  it('groups the crew of a Saturday per site and leaves working days out', () => {
    const days = siteDays(
      [...crew, shift('Ann', '2027-01-15'), shift('Bo', '2027-01-17', '08:00', '12:00', 'aalst')],
      none,
      name,
    );
    expect(days).toEqual([
      expect.objectContaining({ date: SATURDAY, kind: 'saturday', startsAt: '06:30', crew: 3 }),
      expect.objectContaining({ date: '2027-01-17', kind: 'sunday', worksiteId: 'aalst', crew: 1 }),
    ]);
  });

  it('sees statutory holidays, the company’s replacement day and one of a region', () => {
    const entry = { kind: 'public-holiday' as const, origin: null };
    const plan = {
      calendar: [
        { ...entry, id: 'c1', name: 'Replacement', startsOn: '2027-05-03', endsOn: '2027-05-03' },
      ],
      siteCalendar: [
        {
          ...entry,
          id: 'c2',
          name: 'Regional',
          startsOn: '2027-05-04',
          endsOn: '2027-05-04',
          region: 'flanders' as const,
        },
      ],
    };
    const shifts = ['2027-04-30', '2027-05-01', '2027-05-03', '2027-05-04'].map((d) =>
      shift('Ann', d),
    );
    const found = (region: 'flanders' | 'wallonia'): (string | null)[] =>
      siteDays(shifts, plan, name, () => region).map((day) => `${day.kind} ${day.holidayName}`);
    // 1 May 2027 is a Saturday, and a public holiday first.
    expect(found('flanders')).toEqual([
      expect.stringMatching(/^public-holiday /),
      'public-holiday Replacement',
      'public-holiday Regional',
    ]);
    expect(found('wallonia')).toHaveLength(2);
  });

  it('says when the letter is due: the day before, then within 24 hours after the start', () => {
    const day = only(siteDays(crew, none, name));
    const at = (now: string) =>
      noticeState(day, { notices: [], arrangements: [], workRules: [], now });
    expect(at('2027-01-14T10:00')).toEqual({ state: 'due', by: '2027-01-15' });
    expect(at('2027-01-15T23:59')).toEqual({ state: 'due', by: '2027-01-15' });
    const late = { by: '2027-01-17', time: '06:30' };
    expect(at('2027-01-16T00:00')).toEqual({ state: 'after-start', ...late });
    expect(at('2027-01-17T06:30')).toEqual({ state: 'after-start', ...late });
    expect(at('2027-01-17T06:31')).toEqual({ state: 'missed', ...late });
  });

  it('reads a recorded letter for that site and day, and notes a larger crew', () => {
    const day = only(siteDays(crew, none, name));
    const input = { arrangements: [], workRules: [], now: '2027-01-14T10:00' };
    expect(noticeState(day, { ...input, notices: [notice()] })).toMatchObject({
      state: 'notified',
      changed: false,
    });
    const bigger = { ...day, crew: 4 };
    expect(noticeState(bigger, { ...input, notices: [notice()] })).toMatchObject({ changed: true });
    const elsewhere = notice({ worksiteId: 'aalst' });
    expect(noticeState(day, { ...input, notices: [elsewhere] })).toMatchObject({ state: 'due' });
  });

  it('asks for no letter when the work rules provide for the day', () => {
    const day = only(siteDays(crew, none, name));
    expect(inWorkRules(day, [regime('saturday-in-rules', SATURDAY)], [])).toBe(true);
    expect(inWorkRules(day, [regime('saturday-in-rules', '2027-01-17')], [])).toBe(false);
    expect(inWorkRules(day, [regime('sunday-in-rules', '2027-01-01')], [])).toBe(false);
    expect(inWorkRules(day, [], [rules([1, 2, 3, 4, 5, 6])])).toBe(true);
    expect(inWorkRules(day, [], [rules([1, 2, 3, 4, 5])])).toBe(false);
    // A stated weekday says nothing about a public holiday on it.
    const holiday = { date: '2027-05-01', kind: 'public-holiday' as const };
    expect(inWorkRules(holiday, [], [rules([6])])).toBe(false);
    expect(inWorkRules(holiday, [regime('holiday-in-rules', '2027-01-01')], [])).toBe(true);
  });

  it('suggests a regime after the third letter of the year for the same kind of day', () => {
    const letters = [1, 2, 3].map((n) => notice({ id: `n${n}` }));
    expect(regimeSuggestions(letters.slice(1), [], '2027-02-01')).toEqual([]);
    expect(regimeSuggestions(letters, [], '2027-02-01')).toEqual([
      { kind: 'saturday', letters: 3 },
    ]);
    expect(regimeSuggestions(letters, [], '2028-02-01')).toEqual([]);
    const recorded = [regime('saturday-in-rules', '2027-01-20')];
    expect(regimeSuggestions(letters, recorded, '2027-02-01')).toEqual([]);
  });

  it('gives the local time of the company', () => {
    expect(localNow('Europe/Brussels', Date.parse('2027-01-14T23:05:00Z'))).toBe(
      '2027-01-15T00:05',
    );
  });
});

describe('notes on the planned week', () => {
  const kinds = (shifts: WeekendShift[]) =>
    planNotes(shifts, '2027-01-11', [], name).map(
      ({ workerName, note }) => `${workerName} ${note.kind}`,
    );

  it('notes long days, a long week, short rest, Sunday and night work, not normal limits', () => {
    // An ordinary week with 8:30 a day, breaks included, says nothing.
    const week = ['11', '12', '13', '14', '15'].map((d) => shift('Ann', `2027-01-${d}`));
    expect(kinds(week)).toEqual([]);
    expect(kinds([shift('Ann', '2027-01-11', '06:00', '17:01')])).toEqual(['Ann day-ceiling']);
    expect(kinds([...week, shift('Ann', SATURDAY, '07:00', '15:00')])).toEqual([
      'Ann week-ceiling',
    ]);
    expect(
      kinds([
        shift('Ann', '2027-01-11', '14:00', '22:00'),
        shift('Ann', '2027-01-12', '07:00', '12:00'),
        shift('Bo', '2027-01-17', '08:00', '12:00'),
      ]),
    ).toEqual(['Ann short-rest', 'Ann night', 'Bo sunday']);
  });

  it('counts two shifts that touch as one working day', () => {
    const day = (startsAt: string, endsAt: string) => shift('Ann', '2027-01-11', startsAt, endsAt);
    expect(kinds([day('12:00', '18:00'), day('06:00', '12:00')])).toEqual(['Ann day-ceiling']);
  });
});
