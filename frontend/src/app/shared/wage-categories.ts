/**
 * Wage categories of manual workers under PC 124 (BC35, ADR 0077): arts. 4 to 9 and 13 of the
 * agreement of 12 June 2014 on worker categories (123570/CO/124). The employer decides which one
 * applies (art. 12); Flie only repeats what the company recorded.
 */
export const WAGE_CATEGORIES = ['I', 'I-A', 'II', 'II-A', 'III', 'IV', 'foreman'] as const;
export type WageCategory = (typeof WAGE_CATEGORIES)[number];

export interface DatedWageCategory {
  /** Null: the company states no category from this date. */
  readonly category: WageCategory | null;
  readonly crewLeader: boolean;
  readonly startsOn: string;
}

export interface WorkerWageCategory extends DatedWageCategory {
  readonly id: string;
  readonly workerId: string;
}

/** The category in force on a day, or null when none is stated then. */
export function wageCategoryOn<T extends DatedWageCategory>(
  values: readonly T[],
  date: string,
): T | null {
  let latest: T | null = null;
  for (const value of values)
    if (value.startsOn <= date && (latest === null || value.startsOn > latest.startsOn))
      latest = value;
  return latest?.category == null ? null : latest;
}
