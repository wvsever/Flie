/**
 * Wage categories of manual workers under PC 124 (BC35, ADR 0077): arts. 4 to 9 and 13 of the
 * agreement of 12 June 2014 on worker categories (123570/CO/124). The employer decides which one
 * applies (art. 12); Flie only repeats what the company recorded.
 */
import { monthsAfter } from './privacy-log';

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

/** The terms of arts. 4 and 5 for a worker who is starting out in the trade. */
export type StarterTerms =
  | { readonly kind: 'assess'; readonly from: string; readonly by: string }
  | {
      readonly kind: 'trained';
      readonly from: string;
      /** From this day at least category II; null once category II is recorded. */
      readonly second: string | null;
      /** By this day at the latest category II A. */
      readonly secondA: string;
    };

/**
 * The dates that count if a worker is starting out: category I is assessed after nine months at
 * the latest (art. 4); a starter who begins in I A earns at least II after six months and moves to
 * II A within 24 months (art. 5). Someone who came to I A from I did so by assessment, so those
 * terms do not apply. Flie does not know who is a starter or the day of hiring: the dates count
 * from the first day of the category as recorded, and the page says so.
 */
export function starterTerms(
  values: readonly DatedWageCategory[],
  today: string,
): StarterTerms | null {
  const past = values
    .filter((value) => value.startsOn <= today)
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn));
  const first = past[0];
  const current = past.at(-1);
  if (first === undefined || current === undefined) return null;
  if (first.category === 'I' && past.every((value) => value.category === 'I'))
    return { kind: 'assess', from: first.startsOn, by: monthsAfter(first.startsOn, 9) };
  if (
    first.category !== 'I-A' ||
    !past.every((value) => value.category === 'I-A' || value.category === 'II')
  )
    return null;
  return {
    kind: 'trained',
    from: first.startsOn,
    second: current.category === 'II' ? null : monthsAfter(first.startsOn, 6),
    secondA: monthsAfter(first.startsOn, 24),
  };
}

/** The days of those terms, for a reminder. */
export function starterDates(values: readonly DatedWageCategory[], today: string): string[] {
  const terms = starterTerms(values, today);
  if (terms === null) return [];
  if (terms.kind === 'assess') return [terms.by];
  return [...(terms.second === null ? [] : [terms.second]), terms.secondA];
}
