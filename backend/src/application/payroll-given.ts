/**
 * An administrator's mark that approved weeks were given to payroll (BC53, ADR 0199). Flie makes
 * the payroll file in the browser and cannot know what happened to it, so a person says so. The
 * mark stands on one approval: approving a week again after a correction starts without one.
 */
import { hasPermission } from '../domain/roles';
import { isWeekStart } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import type { PayrollDeps } from './payroll';
import { fail, ok, type Result } from './result';

/** One worker's week that was approved at least once. */
export interface GivenWeek {
  readonly workerId: string;
  readonly weekStart: string;
  /** The approval in force; null while the week is reopened. */
  readonly approvedAt: string | null;
  /** When that approval was marked as given to payroll; null while it is not. */
  readonly givenAt: string | null;
  /** The last mark on an approval that was reopened since: payroll may hold older figures. */
  readonly givenBefore: string | null;
}

/** One approval, named by what the browser read of it. */
export interface GivenApproval {
  readonly workerId: string;
  readonly weekStart: string;
  readonly approvedAt: string;
}

export interface PayrollGiven {
  /** The earliest week marked for anyone; null while the company does not use the mark. */
  readonly since: string | null;
  readonly weeks: readonly GivenWeek[];
}

/** What the payroll file also holds and the office can change after the week was approved. */
export const LATER_CHANGES = ['wage-category', 'travel-day', 'supplement-hours', 'leave'] as const;
export type LaterChange = (typeof LATER_CHANGES)[number];

/** A marked week of which something changed since the mark, by kind, never by content. */
export interface ChangedWeek extends GivenApproval {
  readonly givenAt: string;
  readonly kinds: readonly LaterChange[];
}

export interface PayrollGivenStore {
  /** Marked weeks from a Monday on with a later change, newest first. */
  changedSince(from: string): Promise<ChangedWeek[]>;

  /** Weeks between the Mondays, inclusive, of everyone or of one worker, oldest first. */
  between(from: string, to: string, workerId: string | null): Promise<PayrollGiven>;
  /**
   * Marks or unmarks the approvals with one audit event, all of them or, when one is no longer in
   * force, none. An approval that already has the mark keeps its date, unless `told` says until
   * when payroll knows the changes: then an earlier mark moves to that moment. False when refused.
   */
  mark(
    approvals: readonly GivenApproval[],
    given: boolean,
    actorId: string,
    at: string,
    told?: string | null,
  ): Promise<boolean>;
}

export interface PayrollGivenDeps extends Pick<PayrollDeps, 'clock'> {
  readonly given: PayrollGivenStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/;
/** A crew of forty for a year; more is sent in parts. */
export const MAX_GIVEN = 2_000;

type Body = Readonly<Record<string, unknown>>;
const asBody = (value: unknown): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : {};

function adminOnly(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** One week of everyone (`week`), or the weeks of one worker (`worker`, `from`, `to`). */
export async function readPayrollGiven(
  deps: PayrollGivenDeps,
  actor: Actor | null,
  query: URLSearchParams,
): Promise<Result<PayrollGiven>> {
  const allowed = adminOnly(actor);
  if (!allowed.ok) return allowed;
  const worker = query.get('worker');
  if (worker !== null && !UUID.test(worker))
    return fail({ kind: 'invalid', field: 'worker', reason: 'uuid' });
  const fields = worker === null ? (['week', 'week'] as const) : (['from', 'to'] as const);
  const [from, to] = [query.get(fields[0]), query.get(fields[1])];
  if (!isWeekStart(from)) return fail({ kind: 'invalid', field: fields[0], reason: 'monday' });
  if (!isWeekStart(to)) return fail({ kind: 'invalid', field: fields[1], reason: 'monday' });
  return ok(await deps.given.between(from, to, worker));
}

/** How far back a change still matters here: the current year and the quarter before it, roughly. */
const CHANGES_DAYS = 455;

/**
 * The marked weeks of which a wage category, daily travel, hours with a supplement or leave changed
 * after the mark. `at` is the moment of reading: sent back as `told`, it takes these changes off
 * the list and keeps any that came in between.
 */
export async function payrollChanges(
  deps: PayrollGivenDeps,
  actor: Actor | null,
): Promise<Result<{ readonly at: string; readonly weeks: readonly ChangedWeek[] }>> {
  const allowed = adminOnly(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now());
  const from = new Date(now.getTime() - CHANGES_DAYS * 86_400_000).toISOString().slice(0, 10);
  return ok({ at: now.toISOString(), weeks: await deps.given.changedSince(from) });
}

function readApprovals(input: unknown): GivenApproval[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_GIVEN) return null;
  const approvals = new Map<string, GivenApproval>();
  for (const raw of input as unknown[]) {
    const { workerId, weekStart, approvedAt } = asBody(raw);
    if (typeof workerId !== 'string' || !UUID.test(workerId)) return null;
    if (!isWeekStart(weekStart)) return null;
    if (typeof approvedAt !== 'string' || !INSTANT.test(approvedAt)) return null;
    const key = `${workerId} ${weekStart}`;
    if (approvals.has(key)) return null;
    approvals.set(key, { workerId, weekStart, approvedAt });
  }
  return [...approvals.values()];
}

/**
 * Marks approvals as given to payroll, or takes the mark away. The body names each approval as the
 * browser read it, so a week approved again in the meantime refuses the whole save. Sending the
 * same again changes nothing.
 */
export async function markPayrollGiven(
  deps: PayrollGivenDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ readonly given: boolean; readonly count: number }>> {
  const allowed = adminOnly(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(input);
  const given = body['given'];
  if (typeof given !== 'boolean')
    return fail({ kind: 'invalid', field: 'given', reason: 'required' });
  const approvals = readApprovals(body['approvals']);
  if (approvals === null) return fail({ kind: 'invalid', field: 'approvals', reason: 'approvals' });
  const at = new Date(deps.clock.now()).toISOString();
  const told = body['told'] ?? null;
  if (told !== null && !(given && typeof told === 'string' && INSTANT.test(told) && told <= at))
    return fail({ kind: 'invalid', field: 'told', reason: 'instant' });
  return (await deps.given.mark(approvals, given, allowed.value.userId, at, told))
    ? ok({ given, count: approvals.length })
    : fail({ kind: 'conflict', reason: 'week-changed' });
}
