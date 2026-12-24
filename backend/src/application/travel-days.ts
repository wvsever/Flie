/**
 * Daily travel of manual workers (BC35, ADR 0077 amendment). Administrators record how a worker
 * travelled and the day's kilometres, one month at a time, each change with an audit event.
 * Supervisors and workers are refused. No address, route or amount is stored, and nothing is
 * refused because of a value.
 */
import { localDateIn } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { readTravelDay, sameTravelDay, type TravelDay } from '../domain/travel-days';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

export interface WorkerYear {
  readonly workerId: string;
  readonly kilometres: number;
}

/** The first year of the 28,500 km threshold (agreement of 5 February 2026, 201204/CO/124). */
export const FIRST_MOBILITY_YEAR = 2026;
/** A year's kilometres from which the agreement gives a mobility day (its art. 5). */
export const MOBILITY_DAY_FROM_KM = 28_500;

export interface TravelDayStore {
  /** The travel of one month (YYYY-MM), by date and worker. */
  month(month: string): Promise<TravelDay[]>;
  get(id: string): Promise<TravelDay | null>;
  /**
   * Each worker's kilometres of one calendar year that count towards the mobility day, by worker.
   * Someone who drove staff counts from the first kilometre, any other day from
   * ALLOWANCE_FROM_KM in total; the bicycle has an allowance of its own and never counts.
   */
  year(year: number): Promise<WorkerYear[]>;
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
  readonly choices: CompanyChoicesStore;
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

export interface TravelYear {
  readonly year: number;
  readonly thresholdKilometres: number;
  /** False when the company has not switched the count on; nothing is added up then. */
  readonly enabled: boolean;
  readonly workers: readonly WorkerYear[];
}

/** What each worker's recorded kilometres of one year add up to, once the company switched it on. */
export async function travelYear(
  deps: TravelDayDeps,
  actor: Actor | null,
  input: string | null,
): Promise<Result<TravelYear>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const year = input !== null && /^\d{4}$/.test(input) ? Number(input) : 0;
  if (year < FIRST_MOBILITY_YEAR) return fail({ kind: 'invalid', field: 'year', reason: 'year' });
  const enabled = (await currentChoices(deps.choices)).mobilityCount;
  return ok({
    year,
    thresholdKilometres: MOBILITY_DAY_FROM_KM,
    enabled,
    workers: enabled ? await deps.travel.year(year) : [],
  });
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
