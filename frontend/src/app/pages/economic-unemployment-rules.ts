/**
 * Economic unemployment of PC 124 manual workers (BC42 Part A, ADR 0064 and its amendment of
 * 16 December 2026): the notice days, the limits and the monthly message, worked out in the
 * browser from the dates the office types. Advice only; nothing is stored or sent. Pure functions.
 *
 * Sources (legal-sources/):
 * - Royal decree of 30 July 2010 (`pc124-economic-unemployment-royal-decree-2010`), art. 2: a full
 *   suspension needs notice "ten laatste vier werkdagen op voorhand, opdat de schorsing de vijfde
 *   dag kan beginnen lopen"; partial work "ten minste zeven dagen vooraf, de dag van de aanplakking
 *   niet inbegrepen". Art. 3: four weeks at most, then "een volledige arbeidsweek". Art. 4: partial
 *   work below three working days a week or one working week in two at most three months; below
 *   one week in two the worked week needs two working days, else four weeks; otherwise no maximum.
 * - The decree defines no *werkdag*, nor does art. 51 of the Employment Contracts Act it executes.
 *   The RVA's leaflet E21 (`rva-infoblad-e21-construction-economic`, guidance) counts Saturday as a
 *   working day and Sunday not, the notice day included. Flie also shows the Monday-to-Friday count;
 *   neither is a legal instrument's value, so the default is unknown and the company may record the
 *   count it applies (D-047877e9-2593-41f5-8123-bc55b8264a28, Q-815241d0-7ca9-43fa-af7e-952bc450058d).
 * - Royal decree of 14 November 2011, art. 1ter (`rva-communications-royal-decree-2011`, as replaced
 *   by the royal decree of 3 February 2014): the first actual day of each calendar month is reported
 *   "de eerste dag ... of de werkdag die daarop volgt" or "op zijn vroegst op de vijfde werkdag die
 *   voorafgaat". For this message E21 counts every day except Sundays, public holidays, replacement
 *   days and bridge days as a working day; sending on the first day itself fits every reading.
 */
import { shiftDays } from '../shared/today';

/** The two counts of the four working days of notice for a full suspension. */
export type NoticeCount = 'rva-e21' | 'weekdays';
export const NOTICE_COUNTS: readonly NoticeCount[] = ['rva-e21', 'weekdays'];
export type Regime = 'full' | 'partial';
/** Days of the week as `Date.getUTCDay()` counts them: 0 is Sunday, 6 is Saturday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
/** The usual working days Flie assumes for a construction worker: Monday to Friday. */
export const WORK_WEEK: readonly Weekday[] = [1, 2, 3, 4, 5];

/** The company's days off by date, each with its name: holidays, replacement and rest days, closures. */
export type DaysOff = ReadonlyMap<string, string>;

/** Art. 2: four working days of notice; the suspension may start on the fifth. */
export const NOTICE_WORKING_DAYS = 4;
/** Art. 2: partial work, at least seven days, the notice day (and, E21, the first day) not counted. */
export const PARTIAL_NOTICE_DAYS = 7;
/** Art. 3 and E21: four weeks are 28 calendar days. */
export const FULL_MAX_DAYS = 28;
/** E21: the full working week before a new period is seven consecutive calendar days. */
export const WORKING_WEEK_DAYS = 7;
/** Art. 4: partial work below the light regime, at most three months. */
export const PARTIAL_MAX_MONTHS = 3;
/** E21: for a light regime the RVA asks for an end date, at most twelve months on. */
export const LIGHT_RVA_MONTHS = 12;
/** Art. 1ter: at the earliest the fifth working day before the first day. */
export const MESSAGE_EARLIEST_WORKING_DAYS = 5;
/** E21: the RVA's application accepts the message at the earliest the seventh calendar day before. */
export const MESSAGE_APPLICATION_DAYS = 7;

export function weekday(date: string): Weekday {
  return new Date(`${date}T00:00:00Z`).getUTCDay() as Weekday;
}

/** Calendar days from `from` to `to`, both included. */
export function daysBetween(from: string, to: string): number {
  return (
    Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000) + 1
  );
}

/** The same day `months` calendar months later, or the month's last day when it has no such day. */
export function addMonths(date: string, months: number): string {
  const [year, month, day] = date.split('-').map(Number);
  const target = new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1 + months, 1));
  const last = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();
  target.setUTCDate(Math.min(day ?? 1, last));
  return target.toISOString().slice(0, 10);
}

/** A working day of the notice count: never Sunday or a day off; Saturday only for E21's count. */
export function isNoticeWorkingDay(date: string, count: NoticeCount, daysOff: DaysOff): boolean {
  const day = weekday(date);
  if (day === 0 || (count === 'weekdays' && day === 6)) return false;
  return !daysOff.has(date);
}

export interface PassedDayOff {
  readonly date: string;
  readonly name: string;
}

export interface NoticeDay {
  /** The last day the notice may be given for the start day. */
  readonly date: string;
  /** Days off passed over that the count would otherwise have counted: why the day moved earlier. */
  readonly skipped: readonly PassedDayOff[];
}

/**
 * The last notice day for a full suspension starting on `start`: the fourth working day before it,
 * the notice day included, so the suspension starts on the fifth (art. 2). Public holidays and the
 * company's days off are not counted as working days in either count: E21 does not say how they
 * count, and leaving them out never gives a later day.
 */
export function lastNoticeDayFull(start: string, count: NoticeCount, daysOff: DaysOff): NoticeDay {
  const skipped: PassedDayOff[] = [];
  let day = start;
  for (let found = 0; found < NOTICE_WORKING_DAYS;) {
    day = shiftDays(day, -1);
    if (isNoticeWorkingDay(day, count, daysOff)) found++;
    else {
      const name = daysOff.get(day);
      const usual = weekday(day) !== 0 && (count === 'rva-e21' || weekday(day) !== 6);
      if (name !== undefined && usual) skipped.push({ date: day, name });
    }
  }
  return { date: day, skipped };
}

/**
 * The first day a full suspension may start when the notice is given on `notice`: the day after
 * the fourth working day counted from the notice day, included when it is a working day.
 */
export function earliestStartFull(notice: string, count: NoticeCount, daysOff: DaysOff): string {
  let day = notice;
  for (let found = 0; ; day = shiftDays(day, 1)) {
    if (isNoticeWorkingDay(day, count, daysOff)) found++;
    if (found === NOTICE_WORKING_DAYS) return shiftDays(day, 1);
  }
}

/** Partial work: seven whole days lie between the notice day and the first day (art. 2, E21). */
export function lastNoticeDayPartial(start: string): string {
  return shiftDays(start, -(PARTIAL_NOTICE_DAYS + 1));
}

export function earliestStartPartial(notice: string): string {
  return shiftDays(notice, PARTIAL_NOTICE_DAYS + 1);
}

/**
 * When the last notice day falls on a weekend or a day off, the last Monday-to-Friday working day
 * before it, which is when an office usually posts; null when the day itself is one.
 */
export function practicalNoticeDay(date: string, daysOff: DaysOff): string | null {
  if (isNoticeWorkingDay(date, 'weekdays', daysOff)) return null;
  let day = shiftDays(date, -1);
  while (!isNoticeWorkingDay(day, 'weekdays', daysOff)) day = shiftDays(day, -1);
  return day;
}

/** Whether a notice given `today` is still in time for the last notice day. */
export function noticePassed(today: string, lastNoticeDay: string): boolean {
  return today > lastNoticeDay;
}

export interface FullLimit {
  /** Calendar days from the first to the last day, both included. */
  readonly days: number;
  /** The 29th day, from which the period is above the four-week limit; null when it is not. */
  readonly overFrom: string | null;
  /**
   * When the period reaches four weeks: the first day a new period may start after a full working
   * week of seven calendar days following the last day entered (art. 3, E21); null otherwise.
   */
  readonly nextPeriodFrom: string | null;
}

export function fullLimit(start: string, end: string): FullLimit {
  const days = daysBetween(start, end);
  return {
    days,
    overFrom: days > FULL_MAX_DAYS ? shiftDays(start, FULL_MAX_DAYS) : null,
    nextPeriodFrom: days >= FULL_MAX_DAYS ? shiftDays(end, WORKING_WEEK_DAYS + 1) : null,
  };
}

/** How the days of partial work are given: the same weekdays every week, or days picked. */
export type PartialPattern =
  | { readonly kind: 'weekdays'; readonly days: readonly Weekday[] }
  | { readonly kind: 'dates'; readonly dates: readonly string[] };

/**
 * Art. 4 of the royal decree of 30 July 2010, from the worked days per week:
 * - `light`: at least three working days a week, or one full working week in every two weeks:
 *   no maximum in the decree (E21: the RVA asks for an end date at most twelve months on);
 * - `heavy`: less than that: at most three months;
 * - `heavy-short`: less than one working week in two with a worked week of fewer than two working
 *   days: at most four weeks;
 * - `no-work`: every usual working day out of work, which is a full suspension;
 * - `no-days`: no day of unemployment in the period.
 */
export type PartialClass = 'light' | 'heavy' | 'heavy-short' | 'no-work' | 'no-days';

/** The Mondays of the weeks wholly inside the period, or of every week it touches when none is. */
function weekStarts(start: string, end: string): string[] {
  const firstMonday = shiftDays(start, (8 - weekday(start)) % 7);
  const mondays: string[] = [];
  for (let monday = firstMonday; shiftDays(monday, 6) <= end; monday = shiftDays(monday, 7))
    mondays.push(monday);
  if (mondays.length > 0) return mondays;
  const touched = shiftDays(start, -((weekday(start) + 6) % 7));
  const all: string[] = [];
  for (let monday = touched; monday <= end; monday = shiftDays(monday, 7)) all.push(monday);
  return all;
}

/** The days of unemployment between `start` and `end`, both included, in date order. */
export function unemploymentDates(
  regime: Regime,
  start: string,
  end: string,
  pattern: PartialPattern,
  daysOff: DaysOff,
): string[] {
  if (end < start) return [];
  if (regime === 'partial' && pattern.kind === 'dates')
    return [...new Set(pattern.dates)].filter((d) => start <= d && d <= end).sort();
  const days: readonly Weekday[] =
    regime === 'full' ? WORK_WEEK : pattern.kind === 'weekdays' ? pattern.days : [];
  const dates: string[] = [];
  for (let day = start; day <= end; day = shiftDays(day, 1))
    if (days.includes(weekday(day)) && !daysOff.has(day)) dates.push(day);
  return dates;
}

/**
 * The class of a partial-work regime. Holidays and closures are not unemployment days, so they do
 * not lower a week's worked days here; how they count otherwise is not settled.
 */
export function partialClass(start: string, end: string, pattern: PartialPattern): PartialClass {
  if (end < start) return 'no-days';
  const out = new Set(unemploymentDates('partial', start, end, pattern, new Map()));
  if (out.size === 0) return 'no-days';
  const worked = weekStarts(start, end).map(
    (monday) =>
      WORK_WEEK.filter((day) => {
        const date = shiftDays(monday, day - 1);
        return start <= date && date <= end && !out.has(date);
      }).length,
  );
  if (worked.every((days) => days === 0)) return 'no-work';
  if (worked.every((days) => days >= 3)) return 'light';
  // One full working week in every two consecutive weeks.
  const full = worked.map((days) => days === WORK_WEEK.length);
  const weekInTwo =
    worked.length >= 2 && full.slice(1).every((isFull, i) => isFull || full[i] === true);
  if (weekInTwo) return 'light';
  return worked.some((days) => days > 0 && days < 2) ? 'heavy-short' : 'heavy';
}

export interface PartialLimit {
  readonly kind: PartialClass;
  /** The last day the regime may run, or null when the decree sets no maximum. */
  readonly lastAllowed: string | null;
  /** The first day above the maximum when the period runs past it; null otherwise. */
  readonly overFrom: string | null;
  /** Light regime: the RVA's twelve months (E21), when the period runs past them; null otherwise. */
  readonly rvaOverFrom: string | null;
  /** After a maximum is reached: the first day of a new period after a full working week. */
  readonly nextPeriodFrom: string | null;
}

export function partialLimit(start: string, end: string, pattern: PartialPattern): PartialLimit {
  const kind = partialClass(start, end, pattern);
  const limitEnd =
    kind === 'heavy'
      ? shiftDays(addMonths(start, PARTIAL_MAX_MONTHS), -1)
      : kind === 'heavy-short'
        ? shiftDays(start, FULL_MAX_DAYS - 1)
        : null;
  const overFrom = limitEnd !== null && end > limitEnd ? shiftDays(limitEnd, 1) : null;
  const rvaEnd = shiftDays(addMonths(start, LIGHT_RVA_MONTHS), -1);
  return {
    kind,
    lastAllowed: limitEnd,
    overFrom,
    rvaOverFrom: kind === 'light' && end > rvaEnd ? shiftDays(rvaEnd, 1) : null,
    nextPeriodFrom:
      limitEnd !== null && end >= limitEnd ? shiftDays(end, WORKING_WEEK_DAYS + 1) : null,
  };
}

/** A working day for the monthly message as E21 counts it: not Sunday and not a day off listed. */
export function isMessageWorkingDay(date: string, messageDaysOff: DaysOff): boolean {
  return weekday(date) !== 0 && !messageDaysOff.has(date);
}

export interface MonthlyMessage {
  /** YYYY-MM. */
  readonly month: string;
  /** The first day of unemployment in the month: sending on it fits every reading. */
  readonly firstDay: string;
  /** E21's count: the working day after the first day, the last day to send. */
  readonly nextWorkingDay: string;
  /** E21's count: the fifth working day before the first day, the earliest to send. */
  readonly earliest: string;
  /** E21: the application accepts it from the seventh calendar day before. */
  readonly applicationFrom: string;
}

/**
 * The monthly first-day message of art. 1ter for each calendar month the days touch. The days off
 * are those E21 excludes: public holidays, replacement days and bridge (rest) days.
 */
export function monthlyMessages(
  dates: readonly string[],
  messageDaysOff: DaysOff,
): MonthlyMessage[] {
  const first = new Map<string, string>();
  for (const date of [...dates].sort())
    if (!first.has(date.slice(0, 7))) first.set(date.slice(0, 7), date);
  return [...first].map(([month, firstDay]) => {
    let next = shiftDays(firstDay, 1);
    while (!isMessageWorkingDay(next, messageDaysOff)) next = shiftDays(next, 1);
    let earliest = firstDay;
    for (let found = 0; found < MESSAGE_EARLIEST_WORKING_DAYS;) {
      earliest = shiftDays(earliest, -1);
      if (isMessageWorkingDay(earliest, messageDaysOff)) found++;
    }
    return {
      month,
      firstDay,
      nextWorkingDay: next,
      earliest,
      applicationFrom: shiftDays(firstDay, -MESSAGE_APPLICATION_DAYS),
    };
  });
}
