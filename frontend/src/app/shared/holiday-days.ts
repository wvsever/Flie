/**
 * Days that are not holiday days, and continuous holiday (ADR 0024, amendment "days that are not
 * holiday days", accepted 5 December 2026). An AI reading of the saved texts, not legal advice.
 * Everything here is advice for the screen: nothing refuses a request, adds a step or asks for a
 * field. Flie knows no worker's working pattern, status or entitlement, so it counts no holiday
 * days and keeps no balance; it only names what the company calendar and the approved requests
 * show.
 */
import { isWholeDay, type AbsenceRequest } from './absences';
import type { DayOff } from './calendar';
import { shiftDays } from './today';

/** A day the company calendar marks as a public holiday or a collective rest day. */
export interface NamedDay {
  readonly date: string;
  readonly kind: 'public-holiday' | 'rest-day';
  readonly name: string;
}

/**
 * The calendar's public holiday or collective rest day on a date, public holiday first; null for
 * any other day. A building-holiday entry is annual holiday (art. 63), so it is never returned.
 */
export function notHolidayDayOn(daysOff: readonly DayOff[], date: string): NamedDay | null {
  const covering = daysOff.filter((entry) => entry.startsOn <= date && date <= entry.endsOn);
  const found =
    covering.find((entry) => entry.kind === 'public-holiday') ??
    covering.find((entry) => entry.kind === 'rest-day');
  return found === undefined || found.kind === 'building-holiday'
    ? null
    : { date, kind: found.kind, name: found.name };
}

/**
 * The public holidays and collective rest days in the company calendar among the dates, in date
 * order: art. 68, 1° and 3° or 4°, of the royal decree of 30 March 1967 does not count them as
 * holiday days.
 */
export function notHolidayDays(dates: readonly string[], daysOff: readonly DayOff[]): NamedDay[] {
  return [...new Set(dates)].sort().flatMap((date) => {
    const day = notHolidayDayOn(daysOff, date);
    return day === null ? [] : [day];
  });
}

/** Named days inside a holiday request; other categories get none. */
export function namedDaysOfRequest(
  request: Pick<AbsenceRequest, 'category' | 'days'>,
  daysOff: readonly DayOff[],
): NamedDay[] {
  return request.category === 'holiday'
    ? notHolidayDays(
        request.days.map((day) => day.date),
        daysOff,
      )
    : [];
}

/** A week of holiday in a row, as Flie counts it: 7 calendar days. Flie's choice, not the decree's. */
export const WEEK_IN_A_ROW = 7;
/** Two weeks in a row between 1 May and 31 October (art. 64, 4°), counted the same way. */
export const SUMMER_IN_A_ROW = 14;

const isWeekend = (date: string): boolean => {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  return day === 0 || day === 6;
};

/**
 * The longest row of calendar days between `from` and `to` (both included) that holds at least
 * one holiday day and is not broken by a day that is neither holiday nor a Saturday, a Sunday or
 * a company day off. A holiday day is a date in `holiday` or inside a building-holiday entry;
 * Saturdays, Sundays and the calendar's public holidays and rest days do not break the row and
 * count in its length, so a holiday from Monday to Friday is a row of 9 days with both weekends.
 */
export function longestHolidayRow(
  holiday: ReadonlySet<string>,
  daysOff: readonly DayOff[],
  from: string,
  to: string,
): number {
  let longest = 0;
  let length = 0;
  let held = false;
  for (let date = from; date <= to; date = shiftDays(date, 1)) {
    const covering = daysOff.filter((entry) => entry.startsOn <= date && date <= entry.endsOn);
    const isHoliday = holiday.has(date) || covering.some((e) => e.kind === 'building-holiday');
    if (isHoliday || isWeekend(date) || covering.length > 0) {
      length += 1;
      held ||= isHoliday;
      if (held) longest = Math.max(longest, length);
    } else {
      length = 0;
      held = false;
    }
  }
  return longest;
}

export interface ContinuityNote {
  /** Workers for whom Flie sees no approved holiday of 7 days in a row in the year. */
  readonly noWeek: readonly string[];
  /** Workers for whom Flie sees none of 14 days in a row between 1 May and 31 October. */
  readonly noSummer: readonly string[];
}

/**
 * Per worker, whether Flie sees an approved holiday of 7 calendar days in a row in the year, and
 * one of 14 between 1 May and 31 October (art. 64, 3° and 4°). Whole days of approved holiday
 * requests count, and so do building-holiday entries; part days do not. The result names the
 * workers by their display name, in the order given. "Flie sees no…", never "the worker has
 * none": holiday agreed outside Flie, a worker's own wish and fewer earned days look the same.
 */
export function continuityNote(
  year: number,
  workers: readonly { readonly id: string; readonly displayName: string }[],
  holidays: readonly Pick<AbsenceRequest, 'workerId' | 'category' | 'state' | 'days'>[],
  daysOff: readonly DayOff[],
): ContinuityNote {
  const noWeek: string[] = [];
  const noSummer: string[] = [];
  for (const worker of workers) {
    const days = new Set(
      holidays
        .filter(
          (request) =>
            request.workerId === worker.id &&
            request.category === 'holiday' &&
            request.state === 'approved',
        )
        .flatMap((request) => request.days.filter(isWholeDay).map((day) => day.date)),
    );
    if (longestHolidayRow(days, daysOff, `${year}-01-01`, `${year}-12-31`) < WEEK_IN_A_ROW)
      noWeek.push(worker.displayName);
    if (longestHolidayRow(days, daysOff, `${year}-05-01`, `${year}-10-31`) < SUMMER_IN_A_ROW)
      noSummer.push(worker.displayName);
  }
  return { noWeek, noSummer };
}

/** From 1 October the list recalls that the year's holiday is taken by 31 December (art. 64, 1°). */
export const yearEndNear = (today: string): boolean => today.slice(5) >= '10-01';

/**
 * Ranges of at most `max` days that cover `from` to `to`, for reading the calendar, whose route
 * takes a year and a bit per call.
 */
export function readingRanges(
  from: string,
  to: string,
  max = 400,
): { readonly from: string; readonly to: string }[] {
  const ranges: { from: string; to: string }[] = [];
  for (let start = from; start <= to; start = shiftDays(start, max + 1)) {
    const end = shiftDays(start, max);
    ranges.push({ from: start, to: end < to ? end : to });
  }
  return ranges;
}
