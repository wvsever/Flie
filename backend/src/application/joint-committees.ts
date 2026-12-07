/**
 * The joint committee per staff group, from a date (BC29, ADR 0050). Administrators read, add and
 * remove the company's values, each change with an audit event; the browser words its advice from
 * them. Nothing reads them to refuse a request, and no worker or engagement is named.
 */
import { hasPermission } from '../domain/roles';
import {
  readJointCommittee,
  sameJointCommittee,
  type JointCommittee,
} from '../domain/joint-committees';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface JointCommitteeStore {
  /** Every value, by staff group and start date. */
  list(): Promise<JointCommittee[]>;
  get(id: string): Promise<JointCommittee | null>;
  /**
   * 'duplicate' when the id exists, 'date-taken' when the staff group already has a value from
   * that date. Writes the value and its audit event together.
   */
  add(
    value: JointCommittee,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'date-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface JointCommitteeDeps {
  readonly committees: JointCommitteeStore;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Company settings: administrators only, as the ticket asks ("a supervisor sees no settings"). */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listJointCommittees(
  deps: JointCommitteeDeps,
  actor: Actor | null,
): Promise<Result<{ committees: JointCommittee[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ committees: await deps.committees.list() });
}

/** Adds one dated value. The browser chooses the id, so a repeated request returns the same one. */
export async function addJointCommittee(
  deps: JointCommitteeDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ committee: JointCommittee; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readJointCommittee(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const value = read.value;
  const existing = await deps.committees.get(value.id);
  if (existing !== null)
    return sameJointCommittee(existing, value)
      ? ok({ committee: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const now = new Date(deps.clock.now()).toISOString();
  const added = await deps.committees.add(value, allowed.value.userId, now);
  if (added === 'date-taken') return fail({ kind: 'conflict', reason: 'date-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ committee: value, replayed: false });
}

/** Removes a value; to correct one, remove it and add the right one. */
export async function removeJointCommittee(
  deps: JointCommitteeDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.committees.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
