/**
 * Answer dates for a worker's written request (BC91, ADR 0156). Advice only, and not validated by
 * a specialist.
 *
 * - Time credit, national agreement no. 103 (legal-sources/nar-cao-103-time-credit-coordinated, an
 *   older coordinated copy): an employer with at most ten workers has to agree, and answers by the
 *   last day of the month after the month of the request (art. 11, § 5). The size is the one of
 *   30 June of the year before the letter (art. 11, § 4). Any employer can postpone in writing
 *   within a month (art. 14).
 * - More predictable work, Act of 7 October 2022, art. 23
 *   (legal-sources/work-transparency-directive-transposition-act-2022-10-07): a month from the
 *   receipt, or two with fewer than twenty workers.
 * - Reasons of a dismissal, national agreement no. 109, art. 5
 *   (legal-sources/nar-cao-109-dismissal-reasons): two months, counted from the third working day
 *   after posting. Always shown, because the term runs either way; until the office says that an
 *   adviser confirmed that the agreement applies, the page asks for that beside the day.
 *   Working days are counted here from Monday to Saturday, without public holidays.
 * Pure functions.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import { addMonths, weekday } from './economic-unemployment-rules';

export const REQUEST_KINDS = ['time-credit', 'predictable-work', 'dismissal-reasons'] as const;
export type RequestKind = (typeof REQUEST_KINDS)[number];
export const REQUEST_SIZES = ['up-to-10', '11-to-19', '20-plus'] as const;
export type RequestSize = (typeof REQUEST_SIZES)[number];

export interface WorkerRequest {
  readonly workerId: string;
  readonly kind: RequestKind;
  /** The day it was received, or posted for the reasons of a dismissal. */
  readonly madeOn: string;
  readonly size: RequestSize | null;
  readonly answeredOn: string | null;
  readonly alreadyGiven: boolean;
  readonly adviserConfirmed: boolean;
}
export type DatedRequest = Pick<WorkerRequest, 'kind' | 'madeOn' | 'size' | 'adviserConfirmed'>;

export type RequestDateKind =
  | 'credit-answer'
  | 'credit-answer-small'
  | 'credit-postpone'
  | 'predictable'
  | 'predictable-small'
  | 'predictable-large'
  | 'dismissal';
export interface RequestDate {
  readonly kind: RequestDateKind;
  readonly date: string;
}

/** The last day of the calendar month after the month of `date`. */
export const endOfNextMonth = (date: string): string =>
  shiftDays(addMonths(`${date.slice(0, 7)}-01`, 2), -1);

/** The third working day after a letter was posted, from Monday to Saturday without holidays. */
export function thirdWorkingDay(postedOn: string): string {
  const year = Number(postedOn.slice(0, 4));
  const holidays = new Set(
    [year, year + 1].flatMap((one) => belgianPublicHolidays(one).map(({ date }) => date)),
  );
  let day = postedOn;
  for (let count = 0; count < 3;) {
    day = shiftDays(day, 1);
    if (weekday(day) !== 0 && !holidays.has(day)) count += 1;
  }
  return day;
}

/** The dates to show, first to last. */
export function requestDates(request: DatedRequest): readonly RequestDate[] {
  const { kind, madeOn, size } = request;
  const dates: RequestDate[] = [];
  if (kind === 'time-credit') {
    dates.push({ kind: 'credit-postpone', date: addMonths(madeOn, 1) });
    if (size === null || size === 'up-to-10')
      dates.push({
        kind: size === null ? 'credit-answer-small' : 'credit-answer',
        date: endOfNextMonth(madeOn),
      });
  } else if (kind === 'predictable-work') {
    const [one, two] = [addMonths(madeOn, 1), addMonths(madeOn, 2)];
    if (size === null)
      dates.push(
        { kind: 'predictable-large', date: one },
        { kind: 'predictable-small', date: two },
      );
    else dates.push({ kind: 'predictable', date: size === '20-plus' ? one : two });
  } else dates.push({ kind: 'dismissal', date: addMonths(thirdWorkingDay(madeOn), 2) });
  return dates.sort((a, b) => a.date.localeCompare(b.date));
}

export const requestOpen = (request: Pick<WorkerRequest, 'answeredOn' | 'alreadyGiven'>): boolean =>
  request.answeredOn === null && !request.alreadyGiven;

/** The first date of all, or null without a request. */
export function firstRequestDate(requests: readonly DatedRequest[]): string | null {
  return (
    requests
      .flatMap(requestDates)
      .map(({ date }) => date)
      .sort()[0] ?? null
  );
}
