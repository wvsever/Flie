import { shiftDays } from '../shared/today';
import type { AbsenceDay } from '../shared/weather-stops';
import type { RestOwed } from '../shared/working-time';
import { isMessageWorkingDay } from './economic-unemployment-rules';

/** One worker's first whole day not worked in the month, with what must still be settled first. */
export interface NoticeFacts {
  readonly day: AbsenceDay;
  /** The working day after it: the last day the notice is in time (art. 1bis). */
  readonly dueBy: string;
}

/**
 * The first whole day each manual worker did not work because of the weather in the
 * month read: the day the RVA's monthly notice is about (royal decree of 14 November 2011, art.
 * 1bis), if the company puts the worker on temporary unemployment, which Flie does not know. Days
 * with recorded time, and other staff, are left out; the worker's own employer makes the notice.
 */
export function noticeFacts(
  absences: readonly AbsenceDay[],
  daysOff: ReadonlyMap<string, string>,
): NoticeFacts[] {
  const first = new Map<string, AbsenceDay>();
  for (const day of [...absences].sort((a, b) => a.date.localeCompare(b.date))) {
    if (day.worked || day.otherStaff) continue;
    const key = `${day.workerId} ${day.date.slice(0, 7)}`;
    if (!first.has(key)) first.set(key, day);
  }
  return [...first.values()]
    .sort((a, b) => a.date.localeCompare(b.date) || a.workerName.localeCompare(b.workerName))
    .map((day) => {
      let dueBy = shiftDays(day.date, 1);
      while (!isMessageWorkingDay(dueBy, daysOff)) dueBy = shiftDays(dueBy, 1);
      return { day, dueBy };
    });
}

/**
 * Full days of catch-up rest for work before the day that were not given before it: the contract
 * is suspended only once they are (Employment Contracts Act, art. 51bis).
 */
export function restOwedBefore(rest: readonly RestOwed[], workerId: string, day: string): string[] {
  return rest
    .filter(
      (line) =>
        line.workerId === workerId &&
        line.fullDay &&
        line.state !== 'unsettled' &&
        line.date < day &&
        (line.grantedOn === null || line.grantedOn >= day),
    )
    .map((line) => line.date)
    .sort();
}
