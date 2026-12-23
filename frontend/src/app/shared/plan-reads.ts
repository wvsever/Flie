/**
 * Reading the plan over a long period. `GET /plan` returned at most 2,000 shifts, without saying
 * when it left some out, until the amendment of ADR 0011 of 23 December 2026. An answer that long is
 * read again in halves until each part fits, so a count is also right against an older server.
 */
import { shiftDays } from './today';

export const PLAN_READ_LIMIT = 2000;

export interface PlanRange {
  readonly from: string;
  readonly to: string;
}

/** Every shift in the ranges, or an error when a single day holds too many to read them all. */
export async function readPlanShifts<T>(
  ranges: readonly PlanRange[],
  read: (range: PlanRange) => Promise<{ readonly shifts: readonly T[] }>,
): Promise<T[]> {
  const lists = await Promise.all(
    ranges.map(async (range): Promise<readonly T[]> => {
      const { shifts } = await read(range);
      if (shifts.length < PLAN_READ_LIMIT) return shifts;
      const days = (Date.parse(range.to) - Date.parse(range.from)) / 86_400_000;
      if (days < 1) throw new Error('More shifts on one day than the plan returns.');
      const middle = shiftDays(range.from, Math.floor((days - 1) / 2));
      return readPlanShifts(
        [
          { from: range.from, to: middle },
          { from: shiftDays(middle, 1), to: range.to },
        ],
        read,
      );
    }),
  );
  return lists.flat();
}
