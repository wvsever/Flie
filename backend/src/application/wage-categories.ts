/**
 * Wage categories per worker, from a date (BC35, ADR 0077). Administrators read, add and remove
 * them, each change with an audit event; the payroll file repeats the one in force on each day.
 * Supervisors and workers are refused. No wage is stored and nothing is refused because of a value.
 */
import { hasPermission } from '../domain/roles';
import {
  readWageCategory,
  sameWageCategory,
  type WorkerWageCategory,
} from '../domain/wage-categories';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface WageCategoryStore {
  /** Every value, by worker and start date. */
  list(): Promise<WorkerWageCategory[]>;
  /** The values that count on some day between the dates, inclusive. */
  between(from: string, to: string): Promise<WorkerWageCategory[]>;
  get(id: string): Promise<WorkerWageCategory | null>;
  /**
   * 'duplicate' when the id exists, 'date-taken' when the worker already has a value from that
   * date. Writes the value and its audit event together.
   */
  add(
    value: WorkerWageCategory,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'date-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface WageCategoryDeps {
  readonly categories: WageCategoryStore;
  readonly store: Pick<SiteStore, 'getWorker'>;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listWageCategories(
  deps: WageCategoryDeps,
  actor: Actor | null,
): Promise<Result<{ categories: WorkerWageCategory[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ categories: await deps.categories.list() });
}

/** Adds one dated value. The browser chooses the id, so a repeated request returns the same one. */
export async function addWageCategory(
  deps: WageCategoryDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ category: WorkerWageCategory; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readWageCategory(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const value = read.value;
  const existing = await deps.categories.get(value.id);
  if (existing !== null)
    return sameWageCategory(existing, value)
      ? ok({ category: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const worker = await deps.store.getWorker(value.workerId);
  if (worker === null || worker.erased)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  const now = new Date(deps.clock.now()).toISOString();
  const added = await deps.categories.add(value, allowed.value.userId, now);
  if (added === 'date-taken') return fail({ kind: 'conflict', reason: 'date-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ category: value, replayed: false });
}

/** Removes a value; to correct one, remove it and add the right one. */
export async function removeWageCategory(
  deps: WageCategoryDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.categories.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
