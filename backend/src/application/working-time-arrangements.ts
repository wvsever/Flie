/**
 * The company's working-time arrangements (BC22, ADR 0044 amendment of 6 December 2026).
 * Administrators add and remove them, each with an audit event; the browser reads them to word
 * the working-time notes. They never change a time record, an approval, an export or the hours
 * counted. Supervisors read the company's own choices, not a worker's agreements.
 */
import { hasPermission } from '../domain/roles';
import {
  readArrangement,
  sameArrangement,
  type Arrangement,
} from '../domain/working-time-arrangements';
import type { Actor } from './identity-ports';
import type { SiteStore } from './site-ports';
import { fail, ok, type Result } from './result';

export interface ArrangementStore {
  /** Every arrangement, by start date. */
  list(): Promise<Arrangement[]>;
  get(id: string): Promise<Arrangement | null>;
  /** 'duplicate' when the id exists. Writes the arrangement and its audit event together. */
  add(arrangement: Arrangement, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface ArrangementDeps {
  readonly arrangements: ArrangementStore;
  readonly store: Pick<SiteStore, 'getWorker'>;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/**
 * Administrators read every arrangement; supervisors, who review weeks, read the company's
 * choices only, since a worker's agreement is between that worker and the employer.
 */
export async function listArrangements(
  deps: ArrangementDeps,
  actor: Actor | null,
): Promise<Result<{ arrangements: Arrangement[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const all = await deps.arrangements.list();
  return ok({ arrangements: admin ? all : all.filter((a) => a.workerId === null) });
}

/** Adds one arrangement. The browser chooses the id, so a repeated request returns the same one. */
export async function addArrangement(
  deps: ArrangementDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ arrangement: Arrangement; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readArrangement(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const arrangement = read.arrangement;
  const existing = await deps.arrangements.get(arrangement.id);
  if (existing !== null)
    return sameArrangement(existing, arrangement)
      ? ok({ arrangement: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (arrangement.workerId !== null) {
    const worker = await deps.store.getWorker(arrangement.workerId);
    if (worker === null || worker.erased)
      return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  }
  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.arrangements.add(arrangement, allowed.value.userId, now)) !== 'added')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ arrangement, replayed: false });
}

/** Removes an arrangement; to end one, remove it and add it again with its end date. */
export async function removeArrangement(
  deps: ArrangementDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.arrangements.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
