/**
 * The office's notes on the ground-works page (BC27, ADR 0069), pure functions worked out in the
 * browser. Each is advice: nothing is refused, blocked or counted down.
 *
 * - Wallonia: a finding of an installation not on the documents, or not where they show it, is
 *   told "au plus tard dans les 24 heures" to the client, the coordinator-pilot and the permit
 *   holder (decree of 30 April 2009, art. 34, § 1, in force since 1 April 2018 by art. 52). The
 *   note reads the same before and after 24 hours.
 * - Flanders: the KLIP plan request is made "ten vroegste veertig werkdagen op voorhand" (KLIP
 *   decree of 14 March 2008, art. 8), a *werkdag* being a weekday other than Saturday, Sunday and
 *   "de wettelijke, decretale of reglementaire feestdagen" (art. 2, 9°).
 * - Everywhere, near a transport pipeline (ADR 0090): the operators answer "binnen vijftien
 *   werkdagen na ontvangst van de kennisgeving" and the contractor confirms the start by phone
 *   "ten minste drie werkdagen voorafgaand aan de aanvang van de werken" (royal decree of
 *   21 September 1988, art. 4). That decree defines no *werkdag*.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { SiteRegion } from '../api/models';
import { shiftDays } from '../shared/today';

/** KLIP decree art. 8: the request at the earliest forty working days ahead. */
export const KLIP_EARLIEST_WORKING_DAYS = 40;
/** Past this many calendar days the count stops: the note needs no exact figure that far out. */
const COUNT_LIMIT_DAYS = 400;

/** The Walloon 24-hour note applies to a finding on a site recorded as in Wallonia. */
export function walloonNotice(region: SiteRegion | null | undefined): boolean {
  return region === 'wallonia';
}

/**
 * Whether a date is a KLIP working day (art. 2, 9°): not a Saturday or Sunday, not one of
 * Belgium's ten statutory public holidays, and not a public holiday in `holidays` (the company's
 * own calendar, which may hold decretal or regulatory ones).
 */
export function isKlipWorkingDay(date: string, holidays: ReadonlySet<string>): boolean {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (day === 0 || day === 6 || holidays.has(date)) return false;
  const year = Number(date.slice(0, 4));
  return !belgianPublicHolidays(year).some((holiday) => holiday.date === date);
}

/**
 * How many working days the request was made before the planned day: the working days after the
 * request day up to and including the planned day (a request on Monday for Tuesday is one day
 * ahead). Zero when the request is on or after the planned day. Counting stops past
 * KLIP_EARLIEST_WORKING_DAYS + 1, which is enough to tell "more than forty".
 */
export function workingDaysAhead(
  requestedOn: string,
  plannedOn: string,
  holidays: ReadonlySet<string> = new Set(),
): number {
  let count = 0;
  let date = requestedOn;
  for (let step = 0; step < COUNT_LIMIT_DAYS && count <= KLIP_EARLIEST_WORKING_DAYS; step++) {
    date = shiftDays(date, 1);
    if (date > plannedOn) break;
    if (isKlipWorkingDay(date, holidays)) count++;
  }
  return count;
}

/**
 * The early-request note (ADR 0069, part c): only on a Flemish site, only when both the request
 * day and the planned day are known, and only when the request came more than forty working days
 * before the planned day. Saving is never refused.
 */
export function requestedTooEarly(
  region: SiteRegion | null | undefined,
  requestedOn: string | null,
  plannedOn: string | null,
  holidays: ReadonlySet<string> = new Set(),
): boolean {
  if (region !== 'flanders' || requestedOn === null || requestedOn === '') return false;
  if (plannedOn === null || plannedOn === '') return false;
  return workingDaysAhead(requestedOn, plannedOn, holidays) > KLIP_EARLIEST_WORKING_DAYS;
}

/** Royal decree of 21 September 1988, art. 4: working days the operators have to answer. */
export const PIPELINE_ANSWER_WORKING_DAYS = 15;
/** The same article: working days before the start for the confirmation by phone. */
export const PIPELINE_CONFIRM_WORKING_DAYS = 3;

/**
 * The day `count` working days after (or, when negative, before) a day, that day itself not
 * counted. The decree defines no working day, so this leaves out Saturdays, Sundays and the ten
 * statutory public holidays, and the screen says so.
 */
function workingDaysFrom(date: string, count: number): string {
  const step = count < 0 ? -1 : 1;
  let day = date;
  for (let left = Math.abs(count); left > 0;) {
    day = shiftDays(day, step);
    if (isKlipWorkingDay(day, new Set())) left--;
  }
  return day;
}

/** The day the operators' fifteen working days end, from the day they were notified. */
export const answersEndOn = (notifiedOn: string): string =>
  workingDaysFrom(notifiedOn, PIPELINE_ANSWER_WORKING_DAYS);

/** The last day to confirm by phone that the works start on the planned day. */
export const confirmStartBy = (plannedOn: string): string =>
  workingDaysFrom(plannedOn, -PIPELINE_CONFIRM_WORKING_DAYS);
