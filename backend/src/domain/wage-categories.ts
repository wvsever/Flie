/**
 * A manual worker's wage category, from a date (BC35, ADR 0077). The employer decides it (PC 124
 * agreement of 12 June 2014 on worker categories, art. 12); Flie records what the office states,
 * suggests no category and stores no wage.
 */
import { isLocalDate } from './dates';

/** Arts. 4 to 9, and the meestergast of art. 13 as `foreman`. */
export const WAGE_CATEGORIES = ['I', 'I-A', 'II', 'II-A', 'III', 'IV', 'foreman'] as const;
export type WageCategory = (typeof WAGE_CATEGORIES)[number];

export interface WorkerWageCategory {
  readonly id: string;
  readonly workerId: string;
  /** Null: from this date the company states no category. */
  readonly category: WageCategory | null;
  /** A ploegbaas (art. 14), who keeps a category of their own; never with `foreman` or null. */
  readonly crewLeader: boolean;
  readonly startsOn: string;
}

export type WageCategoryProblem =
  | { readonly field: 'id' | 'workerId'; readonly reason: 'uuid' }
  | { readonly field: 'category'; readonly reason: 'unknown' }
  | { readonly field: 'crewLeader'; readonly reason: 'boolean' | 'not-allowed' }
  | { readonly field: 'startsOn'; readonly reason: 'date' };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const isCategory = (value: unknown): value is WageCategory =>
  typeof value === 'string' && (WAGE_CATEGORIES as readonly string[]).includes(value);

/** Reads one dated value from an untrusted body. */
export function readWageCategory(
  input: unknown,
): { ok: true; value: WorkerWageCategory } | { ok: false; problem: WageCategoryProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const fail = (problem: WageCategoryProblem): { ok: false; problem: WageCategoryProblem } => ({
    ok: false,
    problem,
  });
  const { id, workerId, startsOn } = body;
  if (typeof id !== 'string' || !UUID.test(id)) return fail({ field: 'id', reason: 'uuid' });
  if (typeof workerId !== 'string' || !UUID.test(workerId))
    return fail({ field: 'workerId', reason: 'uuid' });
  const category = body['category'] ?? null;
  if (category !== null && !isCategory(category))
    return fail({ field: 'category', reason: 'unknown' });
  const crewLeader = body['crewLeader'] ?? false;
  if (typeof crewLeader !== 'boolean') return fail({ field: 'crewLeader', reason: 'boolean' });
  if (crewLeader && (category === null || category === 'foreman'))
    return fail({ field: 'crewLeader', reason: 'not-allowed' });
  if (!isLocalDate(startsOn)) return fail({ field: 'startsOn', reason: 'date' });
  return { ok: true, value: { id, workerId, category, crewLeader, startsOn } };
}

export const sameWageCategory = (a: WorkerWageCategory, b: WorkerWageCategory): boolean =>
  a.id === b.id &&
  a.workerId === b.workerId &&
  a.category === b.category &&
  a.crewLeader === b.crewLeader &&
  a.startsOn === b.startsOn;
