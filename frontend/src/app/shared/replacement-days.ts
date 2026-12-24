/**
 * Replacement days for public holidays (BC12 extension, ADR 0033 update of 5 December 2026).
 * The Act of 4 January 1974 on public holidays replaces a holiday that falls on a Sunday or a
 * usual day off by a usual working day (art. 6); without a decision of the joint committee made
 * binding by royal decree, the works council, the union delegation or the workers, or an
 * individual agreement (arts. 7 and 8), it is the first usual working day of the company after
 * the holiday (art. 9). Employers post a signed and dated notice of the replacement days
 * before 15 December of the year before (art. 13). Flie points out which holidays need one and
 * suggests that default; the administrator adds a replacement day as a public-holiday entry of
 * the company calendar, so it behaves as every other day off. Nothing is added on its own and
 * nothing decides a day. Pure functions.
 */
import { belgianPublicHolidays, type PublicHoliday } from './belgian-holidays';
import { entriesOn, type CalendarEntry } from './calendar';
import { shiftDays } from './today';

/** Days of the week as `Date.getUTCDay()` counts them: 0 is Sunday, 6 is Saturday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export const SUNDAY: Weekday = 0;
/** The weekdays an administrator may mark as usual days off besides Sunday, Monday first. */
export const OTHER_WEEKDAYS: readonly Weekday[] = [1, 2, 3, 4, 5, 6];
/** Most construction companies work Monday to Friday: Saturday is the usual day off by default. */
export const DEFAULT_USUAL_DAYS_OFF: readonly Weekday[] = [6];

/** How far after a holiday a suggestion is looked for; past it, no day is suggested. */
const SEARCH_DAYS = 31;

export function weekday(date: string): Weekday {
  return new Date(`${date}T00:00:00Z`).getUTCDay() as Weekday;
}

export interface HolidayReplacement {
  readonly holiday: PublicHoliday;
  readonly date: string;
  /** Why the holiday needs a replacement. */
  readonly falls: 'sunday' | 'usual-day-off';
  /** The replacement day the company already added, if any. */
  readonly replacedBy: CalendarEntry | null;
  /** The first usual working day after the holiday that is not already off; null if none found. */
  readonly suggested: string | null;
  /**
   * The replacement day the construction sector's (PC 124) joint committee set and a royal decree
   * made binding, or null. It binds only a company under PC 124. Where the company recorded joint
   * committee 124 for its manual workers (BC29, ADR 0050), `defaultReplacement` suggests it first,
   * still changeable (owner decision of 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4);
   * otherwise, and while nothing is recorded, it is offered next to the art. 9 default.
   */
  readonly pc124: string | null;
}

/**
 * The day filled in for a holiday not yet replaced: the PC 124 day when the company recorded joint
 * committee 124 for its manual workers on the holiday's date and the royal decree of 7 September
 * 2026 sets one (Act of 4 January 1974, art. 7, puts such a day before art. 9's), else the art. 9
 * suggestion. Only a suggestion: the administrator may type any other day.
 */
export function defaultReplacement(
  row: HolidayReplacement,
  construction: 'yes' | 'no' | 'unknown',
): string | null {
  return construction === 'yes' && row.pc124 !== null ? row.pc124 : row.suggested;
}

/**
 * Replacement days for PC 124 (construction): the joint committee's decision of 2 July 2026, made
 * binding by the royal decree of 7 September 2026 (Gazette 14 September 2026), annex arts. 2 and 3,
 * saved as `pc124-public-holidays-replacement-2027-2028-gazette` in legal-sources/. Under the Act
 * of 4 January 1974, art. 7, such a day comes before the art. 9 default, which applies only when no
 * day was set this way. Reviewed by Fable against the saved texts on 6 December 2026.
 */
export const PC124_REPLACEMENTS: Readonly<Record<string, string>> = {
  '2027-05-01': '2027-05-07',
  '2027-08-15': '2027-08-13',
  '2027-12-25': '2027-12-27',
  '2028-01-01': '2028-01-03',
  '2028-11-11': '2028-12-26',
};

/**
 * The marker a replacement entry carries in its source: the replaced holiday's date as
 * YYYY-MM-DD, the same in every language, so the page can tell which holiday an entry replaces.
 */
export function replacesHoliday(entry: CalendarEntry, holidayDate: string): boolean {
  return (
    entry.kind === 'public-holiday' &&
    entry.startsOn !== holidayDate &&
    entry.origin !== null &&
    entry.origin.includes(holidayDate)
  );
}

/**
 * The statutory holidays of `years` that another day replaces (Act of 4 January 1974, art. 6,
 * `public-holidays-act-1974`: "Wanneer een feestdag met een zondag of een gewone inactiviteitsdag
 * samenvalt, wordt hij door een gewone activiteitsdag vervangen"): those on a Sunday, and those
 * a replacement entry in `entries` names, which covers a usual day off the administrator handled.
 * Art. 11 gives catch-up rest for work on "een feestdag" and no text read says whether that is the
 * original date or the replacement day, so the working-time pages show such work as not settled
 * (Fable review, 7 December 2026).
 */
export function replacedHolidayDates(
  years: Iterable<number>,
  entries: readonly CalendarEntry[],
): Set<string> {
  const replaced = new Set<string>();
  for (const year of years)
    for (const { date } of belgianPublicHolidays(year))
      if (weekday(date) === SUNDAY || entries.some((entry) => replacesHoliday(entry, date)))
        replaced.add(date);
  return replaced;
}

/**
 * The public holidays of `year` that fall on a Sunday or on one of the company's usual days off,
 * each with the replacement day already added or the default one suggested. A suggestion skips
 * Sundays, usual days off, other public holidays, every day the calendar already marks off and
 * the days already taken by another replacement.
 */
export function holidayReplacements(
  year: number,
  usualDaysOff: readonly Weekday[],
  entries: readonly CalendarEntry[],
): HolidayReplacement[] {
  const off = new Set<Weekday>([SUNDAY, ...usualDaysOff]);
  const statutory = new Set(
    [year, year + 1].flatMap((y) => belgianPublicHolidays(y).map(({ date }) => date)),
  );
  const needing = belgianPublicHolidays(year).filter(({ date }) => off.has(weekday(date)));
  const replaced = needing.map(
    ({ date }) => entries.find((entry) => replacesHoliday(entry, date)) ?? null,
  );
  const taken = new Set(replaced.flatMap((entry) => (entry === null ? [] : [entry.startsOn])));
  return needing.map(({ holiday, date }, index) => {
    const replacedBy = replaced[index] ?? null;
    let suggested: string | null = null;
    if (replacedBy === null) {
      for (let day = shiftDays(date, 1), n = 0; n < SEARCH_DAYS; day = shiftDays(day, 1), n++) {
        const free =
          !off.has(weekday(day)) &&
          !statutory.has(day) &&
          !taken.has(day) &&
          entriesOn(entries, day).length === 0;
        if (free) {
          suggested = day;
          taken.add(day);
          break;
        }
      }
    }
    return {
      holiday,
      date,
      falls: weekday(date) === SUNDAY ? 'sunday' : 'usual-day-off',
      replacedBy,
      suggested,
      pc124: PC124_REPLACEMENTS[date] ?? null,
    };
  });
}

/** True when `date` is a Sunday, a usual day off or already a day off in the calendar. */
export function isOffDay(
  date: string,
  usualDaysOff: readonly Weekday[],
  entries: readonly CalendarEntry[],
): boolean {
  const day = weekday(date);
  return day === SUNDAY || usualDaysOff.includes(day) || entriesOn(entries, date).length > 0;
}

/**
 * The last day the notice of `year`'s replacement days may be posted: art. 13 says before
 * 15 December of each year, so for the holidays of `year` by 14 December of the year before.
 */
export function noticeDeadline(year: number): string {
  return `${String(year - 1)}-12-14`;
}

/**
 * Rest days of blue-collar workers of PC 124 (construction) under royal decree no. 213. For 2026:
 * the royal decree of 18 May 2022, art. 5, as replaced by the royal decree of 19 December 2025
 * (`pc124-rest-days-royal-decree-2025-12-19`). For 2027 and 2028: the royal decree of 4 October 2026
 * (Gazette 13 October 2026, in force 23 October 2026), arts. 2 and 3
 * (`pc124-rest-days-royal-decree-2026-10-04`). Offered as a suggestion with that decree as source.
 */
export const DECREE_REST_DAYS: Readonly<Record<number, readonly string[]>> = {
  2026: ['2026-01-02', '2026-05-15', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24'],
  2027: ['2027-11-02', '2027-11-03', '2027-11-04', '2027-11-05', '2027-11-12', '2027-12-24'],
  2028: ['2028-01-04', '2028-01-05', '2028-01-06', '2028-01-07', '2028-05-26', '2028-10-30'],
};

/**
 * Further rest days in the PC 124 collective agreements, the same for every company; the two days
 * of 2026 and of 2027 that depend on the regime are in `REGIME_REST_DAYS`.
 *
 * 2026: agreement of 10 February 2022 (172954/CO/124), art. 2, as changed by the agreement of
 * 28 October 2025 (196413/CO/124, `pc124-cao-2025-10-28-rest-days-2026`), generally binding by the
 * royal decree of 5 March 2026 (`pc124-rest-days-cao-binding-2026-03-05`).
 *
 * 2027 and 2028: agreement of 2 July 2026 (200903/CO/124), arts. 3 and 6. No royal decree making this agreement binding
 * was found, so they are offered with when the agreement binds (Act of 5 December 1968, arts. 25
 * and 26): its notice appeared in the Gazette of 17 August 2026 (`cao-deposit-notice-2026-08-17`,
 * "geldigheidsduur : van 01/11/2026") and the agreement enters into force on 1 November 2026 (its
 * art. 19, `pc124-cao-2026-07-02-rest-days`), so it binds the other PC 124 employers from 1 November
 * 2026; the fifteen days of art. 26 had run by then.
 */
export const AGREEMENT_REST_DAYS: Readonly<Record<number, readonly string[]>> = {
  2026: ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31'],
  2027: ['2027-12-28', '2027-12-29', '2027-12-30', '2027-12-31'],
  2028: ['2028-10-31', '2028-11-02', '2028-11-03', '2028-12-27', '2028-12-28', '2028-12-29'],
};

export type RestDayRegime = 'A' | 'B';
export interface RegimeRestDays {
  readonly regime: RestDayRegime;
  readonly dates: readonly string[];
}

/**
 * The two rest days that depend on the regime (same agreements: art. 2 of 172954 for 2026, art. 3
 * of 200903 for 2027; 2028 has none). A is the default for establishments in the Flemish Region and
 * the municipalities of the German-speaking Community, B for the rest of the Walloon Region; a
 * company could choose the other one, and chooses itself for Brussels (arts. 2/1 and 2/2 of 172954,
 * arts. 4 and 5 of 200903). Flie does not know the choice, so the administrator picks one.
 */
export const REGIME_REST_DAYS: Readonly<Record<number, readonly RegimeRestDays[]>> = {
  2026: [
    { regime: 'A', dates: ['2026-04-07', '2026-04-08'] },
    { regime: 'B', dates: ['2026-04-29', '2026-04-30'] },
  ],
  2027: [
    { regime: 'A', dates: ['2027-03-30', '2027-03-31'] },
    { regime: 'B', dates: ['2027-05-04', '2027-05-05'] },
  ],
};

function uncovered(dates: readonly string[], entries: readonly CalendarEntry[]): string[] {
  return dates.filter(
    (date) => !entriesOn(entries, date).some((entry) => entry.kind === 'rest-day'),
  );
}

/** The royal decree's rest days of `year` that no rest-day entry covers yet. */
export function missingDecreeRestDays(
  year: number,
  entries: readonly CalendarEntry[],
): readonly string[] {
  return uncovered(DECREE_REST_DAYS[year] ?? [], entries);
}

/**
 * The agreement's rest days of `year` that no rest-day entry covers yet, leaving out any day the
 * royal decree also lists, so a day both lists contain is offered once.
 */
export function missingAgreementRestDays(
  year: number,
  entries: readonly CalendarEntry[],
): readonly string[] {
  const decree = DECREE_REST_DAYS[year] ?? [];
  return uncovered(
    (AGREEMENT_REST_DAYS[year] ?? []).filter((date) => !decree.includes(date)),
    entries,
  );
}

/**
 * The regimes of `year` to choose from, each with its days that no rest-day entry covers yet. Once a
 * day of one regime is entered, that is the company's regime and the other is no longer offered.
 */
export function missingRegimeRestDays(
  year: number,
  entries: readonly CalendarEntry[],
): readonly RegimeRestDays[] {
  const regimes = REGIME_REST_DAYS[year] ?? [];
  const chosen = regimes.filter(({ dates }) => uncovered(dates, entries).length < dates.length);
  return (chosen.length > 0 ? chosen : regimes)
    .map(({ regime, dates }) => ({ regime, dates: uncovered(dates, entries) }))
    .filter(({ dates }) => dates.length > 0);
}

const STORAGE_KEY = 'flie.calendar.usualDaysOff';

/** The usual days off this browser remembers for the page, or the default. */
export function storedUsualDaysOff(): Weekday[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as unknown;
    if (Array.isArray(stored))
      return OTHER_WEEKDAYS.filter((day) => (stored as unknown[]).includes(day));
  } catch {
    // An unreadable value falls back to the default.
  }
  return [...DEFAULT_USUAL_DAYS_OFF];
}

export function storeUsualDaysOff(days: readonly Weekday[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  } catch {
    // Storage can be full or blocked; the choice then lasts for the page only.
  }
}
