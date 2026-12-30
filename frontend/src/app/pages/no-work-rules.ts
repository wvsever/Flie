/**
 * A crew that cannot work for another reason than the weather (BC113, ADR 0243): the days that a
 * technical breakdown sets (Employment Contracts Act of 3 July 1978, art. 49) and who was planned.
 */
import type { Employer, Worker } from '../api/models';
import { shiftDays } from '../shared/today';
import type { RestOwed } from '../shared/working-time';
import { nextWorkingDay } from './next-working-day';
import { restOwedBefore } from './weather-notice-rules';

export const NO_WORK_CAUSES = ['breakdown', 'strike', 'weather'] as const;
export type NoWorkCause = (typeof NO_WORK_CAUSES)[number];

export interface BreakdownDates {
  /** Day 7 of normal wage; the day of the breakdown is day 1. */
  readonly lastPaidDay: string;
  /** The first notice to the RVA: the first working day after the breakdown. */
  readonly noticeBy: string;
  /** The works council, or the union delegation. */
  readonly councilBy: string;
  /** The list of names, within six days after the breakdown. */
  readonly listBy: string;
  /** The first day the contract can be suspended. */
  readonly suspensionFrom: string;
}

export const breakdownDates = (firstDay: string): BreakdownDates => ({
  lastPaidDay: shiftDays(firstDay, 6),
  noticeBy: nextWorkingDay(firstDay),
  councilBy: shiftDays(firstDay, 4),
  listBy: shiftDays(firstDay, 6),
  suspensionFrom: shiftDays(firstDay, 7),
});

export interface PlannedAtSite {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly date: string;
}
export interface CrewMember {
  readonly workerId: string;
  readonly name: string;
  /** Full days of catch-up rest still owed before a suspension (art. 51bis). */
  readonly rest: readonly string[];
}
export interface Crew {
  readonly own: readonly CrewMember[];
  /** Placed by an agency or sent by another company: their own employer reports. */
  readonly others: readonly { readonly name: string; readonly employer: string | null }[];
}

/** Who was planned at a site that day: own workers, those owed rest first, and the others apart. */
export function crewOf(
  shifts: readonly PlannedAtSite[],
  site: string,
  day: string,
  workers: readonly Worker[],
  employers: readonly Employer[],
  rest: readonly RestOwed[],
): Crew {
  const planned = new Map(
    shifts
      .filter(({ worksiteId, date }) => worksiteId === site && date === day)
      .map(({ workerId, workerName }) => [workerId, workerName]),
  );
  const own: CrewMember[] = [];
  const others: Crew['others'][number][] = [];
  for (const [workerId, name] of [...planned].sort((a, b) => a[1].localeCompare(b[1]))) {
    const engagement = workers
      .find(({ id }) => id === workerId)
      ?.engagements.find(
        ({ startsOn, endsOn }) => startsOn <= day && (endsOn === null || day <= endsOn),
      );
    const employer = employers.find(({ id }) => id === engagement?.employerId);
    if (employer?.ownCompany === true)
      own.push({
        workerId,
        name,
        rest: restOwedBefore(rest, workerId, breakdownDates(day).suspensionFrom),
      });
    else others.push({ name, employer: employer?.displayName ?? null });
  }
  // A stable sort: by name inside each group.
  own.sort((a, b) => Number(b.rest.length > 0) - Number(a.rest.length > 0));
  return { own, others };
}
