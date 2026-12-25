/**
 * What an administrator records of a part-time contract (BC55, ADR 0124): a fixed or a variable
 * schedule, the weekly hours and, for a variable one, the months over which they are reached on
 * average. Facts of the contract, typed by the company; Flie judges no contract.
 */
export const PART_TIME_SCHEDULES = ['fixed', 'variable'] as const;
export type PartTimeSchedule = (typeof PART_TIME_SCHEDULES)[number];

/** Forty hours: no part-time contract holds more. A typing error is refused, not stored. */
export const MAX_WEEKLY_MINUTES = 2_400;
/** The longest period over which variable hours may be averaged (Labour Act, art. 26bis). */
export const MAX_REFERENCE_MONTHS = 12;

export interface PartTimeTerms {
  readonly schedule: PartTimeSchedule;
  readonly weeklyMinutes: number;
  /** Null for a fixed schedule, or while not recorded. */
  readonly referenceMonths: number | null;
}

export type PartTimeProblem =
  | { readonly field: 'schedule'; readonly reason: 'unknown' }
  | { readonly field: 'weeklyMinutes'; readonly reason: 'range' }
  | { readonly field: 'referenceMonths'; readonly reason: 'range' | 'not-for-fixed' };

const wholeBetween = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;

/** Reads the terms from an untrusted body; a schedule of null clears them. */
export function readPartTimeTerms(
  body: Readonly<Record<string, unknown>>,
): { ok: true; terms: PartTimeTerms | null } | { ok: false; problem: PartTimeProblem } {
  const { schedule, weeklyMinutes, referenceMonths = null } = body;
  if (schedule === null) return { ok: true, terms: null };
  if (schedule !== 'fixed' && schedule !== 'variable')
    return { ok: false, problem: { field: 'schedule', reason: 'unknown' } };
  if (!wholeBetween(weeklyMinutes, 1, MAX_WEEKLY_MINUTES))
    return { ok: false, problem: { field: 'weeklyMinutes', reason: 'range' } };
  if (referenceMonths === null)
    return { ok: true, terms: { schedule, weeklyMinutes, referenceMonths } };
  if (schedule === 'fixed')
    return { ok: false, problem: { field: 'referenceMonths', reason: 'not-for-fixed' } };
  if (!wholeBetween(referenceMonths, 1, MAX_REFERENCE_MONTHS))
    return { ok: false, problem: { field: 'referenceMonths', reason: 'range' } };
  return { ok: true, terms: { schedule, weeklyMinutes, referenceMonths } };
}

export const sameTerms = (a: PartTimeTerms | null, b: PartTimeTerms | null): boolean =>
  a === b ||
  (a !== null &&
    b !== null &&
    a.schedule === b.schedule &&
    a.weeklyMinutes === b.weeklyMinutes &&
    a.referenceMonths === b.referenceMonths);

export interface PublishedShift {
  readonly startsAt: string;
  readonly endsAt: string;
  readonly worksiteId: string;
}

/** A worker's day as one published plan had it. */
export interface PlanVersion {
  readonly publishedAt: string;
  readonly shifts: readonly PublishedShift[];
}

export interface PlannedDayHistory {
  readonly workerId: string;
  readonly date: string;
  /** Oldest first; only the publications that changed the day's hours or site. */
  readonly versions: readonly PlanVersion[];
}

export interface PublishedPlan {
  readonly number: number;
  readonly publishedAt: string;
  /** A plan says nothing about the days before it. */
  readonly fromDate: string;
  readonly shifts: readonly (PublishedShift & {
    readonly workerId: string;
    readonly date: string;
  })[];
}

/**
 * How each worker's days changed over the published plans, given oldest first. A first plan
 * without a shift for the day is no news; a later one that takes the shift away is.
 */
export function planHistory(plans: readonly PublishedPlan[]): PlannedDayHistory[] {
  const keyOf = (shift: { workerId: string; date: string }): string =>
    `${shift.workerId} ${shift.date}`;
  const days = new Map<string, { workerId: string; date: string; versions: PlanVersion[] }>();
  for (const plan of plans)
    for (const shift of plan.shifts)
      if (!days.has(keyOf(shift)))
        days.set(keyOf(shift), { workerId: shift.workerId, date: shift.date, versions: [] });
  for (const plan of plans) {
    const byDay = new Map<string, PublishedShift[]>();
    for (const shift of plan.shifts) {
      const list = byDay.get(keyOf(shift)) ?? [];
      const { startsAt, endsAt, worksiteId } = shift;
      list.push({ startsAt, endsAt, worksiteId });
      byDay.set(keyOf(shift), list);
    }
    for (const [key, day] of days) {
      if (day.date < plan.fromDate) continue;
      const shifts = (byDay.get(key) ?? []).sort(
        (a, b) =>
          a.startsAt.localeCompare(b.startsAt) ||
          a.endsAt.localeCompare(b.endsAt) ||
          a.worksiteId.localeCompare(b.worksiteId),
      );
      const last = day.versions.at(-1);
      if (last === undefined ? shifts.length === 0 : sameShifts(last.shifts, shifts)) continue;
      day.versions.push({ publishedAt: plan.publishedAt, shifts });
    }
  }
  return [...days.values()].sort(
    (a, b) => a.date.localeCompare(b.date) || a.workerId.localeCompare(b.workerId),
  );
}

const sameShifts = (a: readonly PublishedShift[], b: readonly PublishedShift[]): boolean =>
  a.length === b.length &&
  a.every((shift, index) => {
    const other = b[index];
    return (
      shift.startsAt === other?.startsAt &&
      shift.endsAt === other.endsAt &&
      shift.worksiteId === other.worksiteId
    );
  });
