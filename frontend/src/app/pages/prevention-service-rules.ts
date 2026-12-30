/**
 * The bill of the external prevention service (BC107, ADR 0234): who counts for how many months
 * (Code on well-being at work, art. II.3-15, § 3), the last day to give notice (art. II.3-13) and
 * when the next visit is due (arts. II.3-54 and II.3-55). Pure functions. The rate is what the
 * company typed from its bill: Flie holds none. Construction is group 5 (annex II.3-1), but the group
 * follows the company's main activity, so the office types it.
 */
import type { Employer, Worker } from '../api/models';
import { addMonths } from './public-contract-rules';

/** A line of `GET /prevention-service-years`. */
export interface ServiceYear {
  readonly id: string;
  readonly version: number;
  readonly year: number;
  readonly tariffGroup: number | null;
  readonly rateCents: number | null;
  readonly billedCents: number | null;
  readonly invoiceNumber: string | null;
  readonly ownAdviser: 'yes' | 'no' | null;
  readonly visitedOn: string | null;
}

/** An own worker and the calendar months of the year with at least one engaged day. */
export interface CountedWorker {
  readonly id: string;
  readonly name: string;
  readonly months: number;
}

/** The company's own workers of a year, by name; an engagement without an end runs on. */
export function countedWorkers(
  workers: readonly Pick<Worker, 'id' | 'displayName' | 'engagements'>[],
  employers: readonly Pick<Employer, 'id' | 'ownCompany'>[],
  year: number,
): CountedWorker[] {
  const own = new Set(employers.filter(({ ownCompany }) => ownCompany).map(({ id }) => id));
  const month = (index: number): string => `${String(year)}-${String(index).padStart(2, '0')}`;
  return workers
    .map(({ id, displayName, engagements }) => ({
      id,
      name: displayName,
      months: Array.from({ length: 12 }, (_, index) => month(index + 1)).filter((one) =>
        engagements.some(
          ({ employerId, startsOn, endsOn }) =>
            own.has(employerId) &&
            startsOn.slice(0, 7) <= one &&
            (endsOn === null || endsOn.slice(0, 7) >= one),
        ),
      ).length,
    }))
    .filter(({ months }) => months > 0)
    .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}

export interface Expected {
  /** Workers who count for the full amount, by twelve months or an individual service. */
  readonly full: number;
  /** Twelfths of the others together. */
  readonly twelfths: number;
  readonly cents: number;
}

/** `examined`: the part-year workers with an individual service, who count in full. */
export function expectedAmount(
  counted: readonly CountedWorker[],
  examined: ReadonlySet<string>,
  rateCents: number,
): Expected {
  const whole = counted.filter(({ id, months }) => months === 12 || examined.has(id));
  const twelfths = counted
    .filter((one) => !whole.includes(one))
    .reduce((sum, { months }) => sum + months, 0);
  return {
    full: whole.length,
    twelfths,
    cents: Math.round((rateCents * (whole.length * 12 + twelfths)) / 12),
  };
}

/**
 * The day a contract ends when notice is given on `day`: at least six months from the first day of
 * the next month, and always on 31 December.
 */
export function noticeEnd(day: string): string {
  const year = Number(day.slice(0, 4));
  return `${String(Number(day.slice(5, 7)) <= 6 ? year : year + 1)}-12-31`;
}
/** The next last day to end the contract with that year. */
export function lastNoticeDay(today: string): string {
  const year = Number(today.slice(0, 4));
  return `${String(Number(today.slice(5, 7)) <= 6 ? year : year + 1)}-06-30`;
}

export type NextVisit =
  /** What the company has to tell first. */
  | { readonly ask: 'group' | 'adviser' | 'visit' }
  | { readonly by: string; readonly first: boolean; readonly late: boolean };

/**
 * The day before which the service comes again at the latest: 24 months after the last visit, or 36
 * for rate groups 1 and 2 without an own adviser of level I or II. Without a visit, the first one is
 * due 12 months after the contract for groups 1 and 2, and 6 months for the others.
 */
export function nextVisit(
  facts: Pick<ServiceYear, 'tariffGroup' | 'ownAdviser' | 'visitedOn'>,
  contractFrom: string | null,
  today: string,
): NextVisit {
  const { tariffGroup, ownAdviser, visitedOn } = facts;
  if (tariffGroup === null) return { ask: 'group' };
  const low = tariffGroup <= 2;
  if (visitedOn === null) {
    if (contractFrom === null) return { ask: 'visit' };
    const by = addMonths(contractFrom, low ? 12 : 6);
    return { by, first: true, late: by < today };
  }
  if (low && ownAdviser === null) return { ask: 'adviser' };
  const by = addMonths(visitedOn, low && ownAdviser === 'no' ? 36 : 24);
  return { by, first: false, late: by < today };
}

/** The facts the visit rule needs, each from the newest year that has it. */
export function latestFacts(
  years: readonly ServiceYear[],
): Pick<ServiceYear, 'tariffGroup' | 'ownAdviser' | 'visitedOn'> {
  const sorted = [...years].sort((a, b) => b.year - a.year);
  return {
    tariffGroup: sorted.find((one) => one.tariffGroup !== null)?.tariffGroup ?? null,
    ownAdviser: sorted.find((one) => one.ownAdviser !== null)?.ownAdviser ?? null,
    visitedOn:
      years
        .flatMap(({ visitedOn }) => (visitedOn === null ? [] : [visitedOn]))
        .sort()
        .at(-1) ?? null,
  };
}

/** What the minimum contribution gives a company without an own adviser of level I or II. */
export const SERVICES = [
  'risks',
  'measures',
  'health',
  'health-file',
  'screens',
  'food',
  'committee',
  'accident',
  'psychosocial',
  'visits',
  'advice',
  'inventory',
] as const;
export type IncludedService = (typeof SERVICES)[number];
/** What is left for a company with an own adviser of level I or II (art. II.3-16, § 2). */
export const WITH_ADVISER: ReadonlySet<IncludedService> = new Set([
  'health',
  'health-file',
  'psychosocial',
]);
