/**
 * The hours the company's work rules state, from a date (BC41, ADR 0054). Administrators add and
 * remove dated values, each change with an audit event; supervisors read them for the
 * working-time notes they review. The browser checks planned shifts against them and shows notes;
 * nothing reads them to refuse a shift, a publication or a time record.
 */
import { hasPermission } from '../domain/roles';
import {
  readWorkRulesHours,
  sameWorkRulesHours,
  type WorkRulesHours,
} from '../domain/work-rules-hours';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

export interface WorkRulesHoursStore {
  /** Every value, by start date. */
  list(): Promise<WorkRulesHours[]>;
  get(id: string): Promise<WorkRulesHours | null>;
  /**
   * 'duplicate' when the id exists, 'date-taken' when a value already starts on that date.
   * Writes the value and its audit event together.
   */
  add(
    value: WorkRulesHours,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'date-taken'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface WorkRulesHoursDeps {
  readonly workRules: WorkRulesHoursStore;
  readonly clock: { now(): string };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Company settings: only administrators change them ("a supervisor cannot edit the settings"). */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/**
 * Administrators and supervisors read the values: the company's normal week words the
 * working-time notes a supervisor reviews. Workers read none.
 */
export async function listWorkRulesHours(
  deps: WorkRulesHoursDeps,
  actor: Actor | null,
): Promise<Result<{ workRules: WorkRulesHours[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (
    !hasPermission(actor.role, 'sites:manage') &&
    !hasPermission(actor.role, 'sites:read-supervised')
  )
    return fail({ kind: 'forbidden' });
  return ok({ workRules: await deps.workRules.list() });
}

/** Adds one dated value. The browser chooses the id, so a repeated request returns the same one. */
export async function addWorkRulesHours(
  deps: WorkRulesHoursDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ workRules: WorkRulesHours; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readWorkRulesHours(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const value = read.value;
  const existing = await deps.workRules.get(value.id);
  if (existing !== null)
    return sameWorkRulesHours(existing, value)
      ? ok({ workRules: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const now = new Date(deps.clock.now()).toISOString();
  const added = await deps.workRules.add(value, allowed.value.userId, now);
  if (added === 'date-taken') return fail({ kind: 'conflict', reason: 'date-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ workRules: value, replayed: false });
}

/** Removes a value; to correct one, remove it and add the right one. */
export async function removeWorkRulesHours(
  deps: WorkRulesHoursDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.workRules.remove(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
