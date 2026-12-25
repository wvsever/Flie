/** Calendar quarters written as 2027-Q1. Pure functions, no I/O. */
import type { LocalDate } from './dates';
import { addDays } from './timesheets';

const QUARTER = /^(20\d\d)-Q([1-4])$/;
/** Ten years of quarters; it only bounds a record. */
export const QUARTERS_MAX = 40;

export const isQuarter = (value: unknown): value is string =>
  typeof value === 'string' && QUARTER.test(value);

export const quarterOf = (date: LocalDate): string =>
  `${date.slice(0, 4)}-Q${String(Math.ceil(Number(date.slice(5, 7)) / 3))}`;

/** The first and last day of a quarter. */
export function quarterRange(quarter: string): {
  readonly from: LocalDate;
  readonly to: LocalDate;
} {
  const [year, number] = [Number(quarter.slice(0, 4)), Number(quarter.slice(6))];
  const from = `${String(year)}-${String(number * 3 - 2).padStart(2, '0')}-01`;
  const next =
    number === 4
      ? `${String(year + 1)}-01-01`
      : `${String(year)}-${String(number * 3 + 1).padStart(2, '0')}-01`;
  return { from, to: addDays(next, -1) };
}

/** Quarters in order without repeats, or null when the value is not a list of them. */
export function readQuarters(raw: unknown): readonly string[] | null {
  if (!Array.isArray(raw) || raw.length > QUARTERS_MAX) return null;
  const list = raw as readonly unknown[];
  return list.every(isQuarter) ? [...new Set(list)].sort() : null;
}
