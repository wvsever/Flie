/**
 * Daily travel of manual workers (BC35, ADR 0077 amendment). Administrators record how a worker
 * travelled and the day's kilometres, one month at a time, each change with an audit event.
 * Supervisors and workers are refused. No address, route or amount is stored, and nothing is
 * refused because of a value.
 */
import { localDateIn } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { readTravelDay, sameTravelDay, type TravelDay } from '../domain/travel-days';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface TravelDayStore {
  /** The travel of one month (YYYY-MM), by date and worker. */
  month(month: string): Promise<TravelDay[]>;
  get(id: string): Promise<TravelDay | null>;
  /**
   * 'duplicate' when the id exists, 'role-taken' when the worker already has a total for that day
   * and role. Writes the value and its audit event together.
   */
  add(value: TravelDay, actorId: string, at: string): Promise<'added' | 'duplicate' | 'role-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface TravelDayDeps {
  readonly travel: TravelDayStore;
  readonly store: Pick<SiteStore, 'getWorker'>;
  readonly clock: { now(): string };
  readonly companyTimeZone: () => Promise<string>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listTravelDays(
  deps: TravelDayDeps,
  actor: Actor | null,
  month: string | null,
): Promise<Result<{ month: string; days: TravelDay[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (month === null || !MONTH.test(month))
    return fail({ kind: 'invalid', field: 'month', reason: 'month' });
  return ok({ month, days: await deps.travel.month(month) });
}

/** Adds one total. The browser chooses the id, so a repeated request returns the same one. */
export async function addTravelDay(
  deps: TravelDayDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ day: TravelDay; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readTravelDay(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const value = read.value;
  const existing = await deps.travel.get(value.id);
  if (existing !== null)
    return sameTravelDay(existing, value)
      ? ok({ day: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const worker = await deps.store.getWorker(value.workerId);
  if (worker === null || worker.erased)
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  // Kilometres actually travelled: a day that has not come yet has none.
  const now = new Date(deps.clock.now());
  if (value.date > localDateIn(now, await deps.companyTimeZone()))
    return fail({ kind: 'invalid', field: 'date', reason: 'future' });
  const added = await deps.travel.add(value, allowed.value.userId, now.toISOString());
  if (added === 'role-taken') return fail({ kind: 'conflict', reason: 'role-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ day: value, replayed: false });
}

/** Removes a total; to correct one, remove it and add the right one. */
export async function removeTravelDay(
  deps: TravelDayDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.travel.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
