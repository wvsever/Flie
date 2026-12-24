/**
 * Reading the plan over a long period: `GET /plan` answers every shift of a range of at most
 * 62 days, so a longer period is read as several ranges.
 */
export interface PlanRange {
  readonly from: string;
  readonly to: string;
}

/** Every shift in the ranges, in the order of the ranges. */
export async function readPlanShifts<T>(
  ranges: readonly PlanRange[],
  read: (range: PlanRange) => Promise<{ readonly shifts: readonly T[] }>,
): Promise<T[]> {
  return (await Promise.all(ranges.map(read))).flatMap(({ shifts }) => shifts);
}
