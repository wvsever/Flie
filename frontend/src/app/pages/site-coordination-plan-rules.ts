/**
 * What the plan and the project's chain already say about a site's size (BC23, ADR 0046 amendment
 * of 23 December 2026): the figures arts. 26, 44 and 45 of the royal decree of 25 January 2001
 * turn on, counted in the browser. The plan holds only what is planned so far, so each figure is
 * at least this much, never the expected total.
 */
import type { ChainParty } from '../api/models';
import { shiftDays } from '../shared/today';

export interface SiteShift {
  readonly workerId: string;
  readonly worksiteId: string;
  readonly date: string;
  /** Company clock times, "07:30". */
  readonly startsAt: string;
  readonly endsAt: string;
}

export interface PlannedSize {
  readonly firstDay: string;
  readonly lastDay: string;
  readonly workingDays: number;
  /** The most people planned at the same moment. */
  readonly peakWorkers: number;
  /** One person on one day, however long the shift. */
  readonly manDays: number;
}

/** The days one request for the plan may cover, both ends included. */
const DAYS_PER_READ = 63;
/** How many reads one count makes: together 36 weeks. */
const READS = 4;

/** The date ranges to read, from the first day on. */
export function planRanges(from: string): { readonly from: string; readonly to: string }[] {
  return Array.from({ length: READS }, (_, index) => ({
    from: shiftDays(from, index * DAYS_PER_READ),
    to: shiftDays(from, (index + 1) * DAYS_PER_READ - 1),
  }));
}

/** The most shifts running at one moment; one that ends as another starts does not overlap it. */
function mostAtOnce(shifts: readonly SiteShift[]): number {
  return Math.max(
    0,
    ...shifts.map(
      (shift) =>
        new Set(
          shifts
            .filter((other) => other.startsAt <= shift.startsAt && other.endsAt > shift.startsAt)
            .map((other) => other.workerId),
        ).size,
    ),
  );
}

/** The size of one site as planned; null when nothing is planned there. */
export function plannedSize(shifts: readonly SiteShift[], worksiteId: string): PlannedSize | null {
  const days = new Map<string, SiteShift[]>();
  for (const shift of shifts) {
    if (shift.worksiteId !== worksiteId) continue;
    days.set(shift.date, [...(days.get(shift.date) ?? []), shift]);
  }
  const dates = [...days.keys()].sort();
  const [firstDay] = dates;
  const lastDay = dates.at(-1);
  if (firstDay === undefined || lastDay === undefined) return null;
  const perDay = [...days.values()];
  return {
    firstDay,
    lastDay,
    workingDays: dates.length,
    peakWorkers: Math.max(...perDay.map(mostAtOnce)),
    manDays: perDay.reduce((sum, day) => sum + new Set(day.map((one) => one.workerId)).size, 0),
  };
}

/**
 * The contractors a project's chain names, each company once; null when it names none. The client
 * is not one: it orders the works.
 */
export function chainContractors(
  parties: readonly Pick<ChainParty, 'role' | 'companyNumber' | 'name'>[],
): number | null {
  const companies = new Set(
    parties
      .filter((party) => party.role !== 'client')
      .map((party) => party.companyNumber ?? party.name.trim().toLowerCase()),
  );
  return companies.size === 0 ? null : companies.size;
}
