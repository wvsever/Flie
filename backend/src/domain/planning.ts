/**
 * Shift planning (ticket F1). Times are local wall-clock times at the company,
 * "HH:MM", within one day; a shift ends after it starts. Overnight shifts are
 * not planned in this slice.
 */
export interface TimeRange {
  readonly startsAt: string;
  readonly endsAt: string;
}

export interface PlannedShift extends TimeRange {
  readonly id: string;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly date: string;
  readonly note: string;
  /**
   * Why the shift is planned on a company day off (BC12, ADR 0033); null when the day was not
   * off when it was planned. Revisions published before BC12 hold no value and read as null.
   */
  readonly dayOffReason: string | null;
}

const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isClock(value: unknown): value is string {
  return typeof value === 'string' && CLOCK.test(value);
}

export function isValidRange(range: TimeRange): boolean {
  return isClock(range.startsAt) && isClock(range.endsAt) && range.endsAt > range.startsAt;
}

/** Half-open ranges: a shift ending at 12:00 does not overlap one starting at 12:00. */
export function rangesOverlap(a: TimeRange, b: TimeRange): boolean {
  return a.startsAt < b.endsAt && b.startsAt < a.endsAt;
}

export type ShiftChange =
  | { readonly kind: 'added'; readonly shift: PlannedShift }
  | { readonly kind: 'removed'; readonly shift: PlannedShift }
  | { readonly kind: 'changed'; readonly shift: PlannedShift; readonly before: PlannedShift };

/** What changed between two published plans, for the shifts given (one worker's, normally). */
export function diffShifts(
  before: readonly PlannedShift[],
  after: readonly PlannedShift[],
): ShiftChange[] {
  const old = new Map(before.map((shift) => [shift.id, shift]));
  const changes: ShiftChange[] = [];
  for (const shift of after) {
    const previous = old.get(shift.id);
    if (previous === undefined) changes.push({ kind: 'added', shift });
    else if (
      previous.date !== shift.date ||
      previous.startsAt !== shift.startsAt ||
      previous.endsAt !== shift.endsAt ||
      previous.worksiteId !== shift.worksiteId ||
      previous.note !== shift.note
    )
      changes.push({ kind: 'changed', shift, before: previous });
    old.delete(shift.id);
  }
  for (const shift of old.values()) changes.push({ kind: 'removed', shift });
  return changes.sort((a, b) =>
    `${a.shift.date}${a.shift.startsAt}`.localeCompare(`${b.shift.date}${b.shift.startsAt}`),
  );
}
