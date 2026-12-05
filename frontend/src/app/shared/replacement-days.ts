/**
 * Replacement days for public holidays (BC12 extension, ADR 0033 update of 5 December 2026).
 * The Act of 4 January 1974 on public holidays replaces a holiday that falls on a Sunday or a
 * usual day off by a usual working day (art. 6); without a decision of the joint committee, the
 * works council or the workers (arts. 7 and 8), it is the first usual working day of the company
 * after the holiday (art. 9). Employers post a signed and dated notice of the replacement days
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
}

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
 * Collective rest days the sector's agreements set, offered as a suggestion with their source.
 * PC 124 (construction) blue-collar workers, collective agreement of 2 July 2026 on rest days,
 * no. 200903/CO/124, art. 6: one list for 2028 (read in docs/legal-sources.md). The 2027 days
 * depend on the company's regime (art. 3) and are not suggested.
 */
export const SECTOR_REST_DAYS: Readonly<Record<number, readonly string[]>> = {
  2028: ['2028-10-31', '2028-11-02', '2028-11-03', '2028-12-27', '2028-12-28', '2028-12-29'],
};

/** The sector rest days of `year` that no rest-day entry covers yet. */
export function missingSectorRestDays(
  year: number,
  entries: readonly CalendarEntry[],
): readonly string[] {
  return (SECTOR_REST_DAYS[year] ?? []).filter(
    (date) => !entriesOn(entries, date).some((entry) => entry.kind === 'rest-day'),
  );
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
