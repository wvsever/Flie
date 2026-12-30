/**
 * Who has too few paid days for the building holiday (BC109, ADR 0239), worked out in the browser
 * from what BC71 already reads: the typed days, less approved holiday, less the closure's working
 * days. Flie knows no entitlement and decides no benefit. All amounts are half days. Pure functions.
 *
 * - Paid days go first; for days somebody chose to take earlier the RVA pays nothing
 *   (legal-sources/rva-temporary-unemployment-annual-holiday-closure, guidance and not law).
 * - The day is told to the holiday fund six weeks ahead: royal decree of 30 March 1967, art. 23
 *   (legal-sources/annual-holidays-royal-decree-1967).
 */
import type { DayOff } from '../shared/calendar';
import { shiftDays } from '../shared/today';
import { closureDates, engagedOn, takenDays, type LeaveYear } from './leave-rules';

export const TELL_FUND_DAYS = 42;

export interface ClosureLine {
  readonly workerId: string;
  /** Working days of the closure while the worker is engaged. */
  readonly needed: number;
  /** Not covered by typed days; null while none are typed. */
  readonly open: number | null;
  /** How much of `open` comes from holiday the worker took on other days. */
  readonly ownChoice: number;
}

export type ApartKind = NonNullable<LeaveYear['apart']>[number]['kind'];

export interface Closure {
  readonly id: string;
  readonly name: string;
  readonly startsOn: string;
  readonly endsOn: string;
  readonly tellFundBy: string;
  /** The months of the closure in the year, as `2027-07`: each is declared after it ends. */
  readonly months: readonly string[];
  readonly lines: readonly ClosureLine[];
  readonly apart: readonly { readonly workerId: string; readonly kind: ApartKind }[];
}

export function closures(read: LeaveYear, daysOff: readonly DayOff[]): readonly Closure[] {
  const apart = read.apart ?? [];
  const seen = new Set<string>();
  const periods = daysOff
    .filter((entry) => entry.kind === 'building-holiday')
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn))
    .map((entry) => ({
      entry,
      // Two entries over the same day count it once.
      dates: closureDates(entry, read.year, daysOff).filter(
        (date) => !seen.has(date) && seen.add(date),
      ),
    }))
    .filter(({ dates }) => dates.length > 0);

  const lines = periods.map((): ClosureLine[] => []);
  for (const workerId of new Set(read.engagements.map((engagement) => engagement.workerId))) {
    const own = read.engagements.filter((engagement) => engagement.workerId === workerId);
    const special = apart.filter((one) => one.workerId === workerId && one.kind !== 'agency');
    const needs = periods.map(({ dates }) =>
      dates.filter((date) => engagedOn(own, date) && !engagedOn(special, date)),
    );
    const closed = new Set(needs.flat());
    let elsewhere = [...takenDays(workerId, read, daysOff)].reduce(
      (sum, [date, halves]) => (closed.has(date) ? sum : sum + halves),
      0,
    );
    const typed = read.allowances.find((one) => one.workerId === workerId);
    let left =
      typed === undefined
        ? null
        : Math.max(0, typed.halfDays - typed.correctionHalfDays - elsewhere);
    // The first closure of the year uses the days first.
    needs.forEach((dates, index) => {
      const needed = dates.length * 2;
      if (needed === 0) return;
      const open = left === null ? null : Math.max(0, needed - left);
      if (left !== null) left = Math.max(0, left - needed);
      const ownChoice = Math.min(open ?? 0, elsewhere);
      elsewhere -= ownChoice;
      lines[index]?.push({ workerId, needed, open, ownChoice });
    });
  }

  return periods.map(({ entry, dates }, index) => ({
    id: entry.id,
    name: entry.name,
    startsOn: entry.startsOn,
    endsOn: entry.endsOn,
    tellFundBy: shiftDays(entry.startsOn, -TELL_FUND_DAYS),
    months: [...new Set(dates.map((date) => date.slice(0, 7)))],
    lines: lines[index] ?? [],
    apart: [
      ...new Map(
        apart
          .filter((one) => dates.some((date) => engagedOn([one], date)))
          .map((one) => [
            `${one.workerId} ${one.kind}`,
            { workerId: one.workerId, kind: one.kind },
          ]),
      ).values(),
    ],
  }));
}

/**
 * How many more half days of closures still to come would not be covered if a request were
 * approved; 0 when none, or when no days are typed.
 */
export function eatsClosure(
  read: LeaveYear,
  daysOff: readonly DayOff[],
  request: LeaveYear['holidays'][number],
  today: string,
): number {
  const open = (year: LeaveYear): number =>
    closures(year, daysOff)
      .filter(({ endsOn }) => endsOn >= today)
      .flatMap(({ lines }) => lines)
      .reduce(
        (sum, line) => (line.workerId === request.workerId ? sum + (line.open ?? 0) : sum),
        0,
      );
  return open({ ...read, holidays: [...read.holidays, request] }) - open(read);
}
