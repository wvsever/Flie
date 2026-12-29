/**
 * Daily travel of manual workers (BC35, ADR 0077 amendment). Administrators record how a worker
 * travelled and the day's kilometres, one month at a time, each change with an audit event.
 * Supervisors are refused here; what they record from the site is in site-travel-days.ts. A worker
 * reads their own once the company shows it. No address, route or amount is stored, and nothing is
 * refused because of a value.
 */
import { localDateIn, monthBefore } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { readTravelDay, sameTravelDay, type TravelDay } from '../domain/travel-days';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { FromSite } from './site-crew-entry';
import type { SiteStore } from './site-ports';

export interface WorkerYear {
  readonly workerId: string;
  readonly kilometres: number;
}

/** The first year of the 28,500 km threshold (agreement of 5 February 2026, 198496/CO/124). */
export const FIRST_MOBILITY_YEAR = 2026;
/** A year's kilometres from which the agreement gives a mobility day (its art. 5). */
export const MOBILITY_DAY_FROM_KM = 28_500;

export interface TravelDayStore {
  /** The travel of one month (YYYY-MM), by date and worker. */
  month(month: string): Promise<TravelDay[]>;
  /** Everybody's travel from one day to another, both included. */
  between(from: string, to: string): Promise<TravelDay[]>;
  get(id: string): Promise<TravelDay | null>;
  /**
   * Each worker's kilometres of one calendar year that count towards the mobility day, by worker.
   * Someone who drove staff counts from the first kilometre, any other day from
   * ALLOWANCE_FROM_KM in total; the bicycle has an allowance of its own and never counts.
   */
  year(year: number, workerId?: string): Promise<WorkerYear[]>;
  /** One worker's travel from a day on, newest first. */
  of(workerId: string, from: string): Promise<TravelDay[]>;
  /**
   * 'duplicate' when the id exists, 'role-taken' when the worker already has a total for that day
   * and role. Writes the value and its audit event together.
   */
  add(
    value: TravelDay,
    actorId: string,
    at: string,
    how?: 'add' | 'reported',
  ): Promise<'added' | 'duplicate' | 'role-taken'>;
  /** Which days of a month a supervisor recorded from the site, and who, from the audit. */
  fromSite(month: string): Promise<FromSite[]>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface TravelDayDeps {
  readonly travel: TravelDayStore;
  readonly store: Pick<SiteStore, 'getWorker' | 'findWorkerByUser'>;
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
): Promise<Result<{ month: string; days: TravelDay[]; fromSite: FromSite[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (month === null || !MONTH.test(month))
    return fail({ kind: 'invalid', field: 'month', reason: 'month' });
  const [days, fromSite] = await Promise.all([
    deps.travel.month(month),
    deps.travel.fromSite(month),
  ]);
  return ok({ month, days, fromSite });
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

export interface MyTravel {
  readonly enabled: boolean;
  readonly days: readonly Omit<TravelDay, 'id' | 'workerId'>[];
  /** Towards the mobility day, or null while the company does not count it. */
  readonly year: {
    readonly year: number;
    readonly kilometres: number;
    readonly thresholdKilometres: number;
  } | null;
}

/**
 * The signed-in worker's own travel of this month and the one before (ADR 0077 amendment of 26
 * December 2026), once the company shows it to workers.
 */
export async function myTravel(
  deps: TravelDayDeps,
  actor: Actor | null,
): Promise<Result<MyTravel>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const [choices, worker, timeZone] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.findWorkerByUser(actor.userId),
    deps.companyTimeZone(),
  ]);
  if (!choices.workerOwnTravel || worker === null)
    return ok({ enabled: false, days: [], year: null });
  const today = localDateIn(new Date(deps.clock.now()), timeZone);
  const year = Number(today.slice(0, 4));
  const [days, totals] = await Promise.all([
    deps.travel.of(worker.id, monthBefore(today)),
    choices.mobilityCount && year >= FIRST_MOBILITY_YEAR ? deps.travel.year(year, worker.id) : null,
  ]);
  return ok({
    enabled: true,
    days: days.map(({ date, role, kilometres }) => ({ date, role, kilometres })),
    year:
      totals === null
        ? null
        : {
            year,
            kilometres: totals[0]?.kilometres ?? 0,
            thresholdKilometres: MOBILITY_DAY_FROM_KM,
          },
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
