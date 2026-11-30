import { localDateIn, startOfLocalDay } from '../domain/dates';
import {
  firstKeptWeek,
  INVITATION_GRACE_DAYS,
  planTimeRetention,
  TIME_RECORD_YEARS_RANGE,
} from '../domain/retention';
import { hasPermission } from '../domain/roles';
import { weekStart } from '../domain/timesheets';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { DeletedTime, RetentionPolicy, RetentionStore, SweepRecord } from './retention-ports';

export interface RetentionDeps {
  readonly retention: RetentionStore;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
}

export async function getRetentionPolicy(
  deps: RetentionDeps,
  actor: Actor | null,
): Promise<Result<RetentionPolicy>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  return ok(await deps.retention.getPolicy());
}

export async function updateRetentionPolicy(
  deps: RetentionDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<RetentionPolicy>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  const body = (typeof input === 'object' && input !== null ? input : {}) as Record<
    string,
    unknown
  >;
  const years = body['timeRecordYears'];
  if (
    years !== null &&
    (typeof years !== 'number' ||
      !Number.isInteger(years) ||
      years < TIME_RECORD_YEARS_RANGE[0] ||
      years > TIME_RECORD_YEARS_RANGE[1])
  )
    return fail({ kind: 'invalid', field: 'timeRecordYears', reason: 'range' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const saved = await deps.retention.savePolicy(
    years,
    version,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  if (!saved) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return ok(await deps.retention.getPolicy());
}

/** Workers looked at per run: each costs two D1 calls, and an invocation's calls are limited. */
export const WORKERS_PER_SWEEP = 4;
/**
 * Old events read per run, across all workers. Each deleted event costs about five rows read,
 * so a run stays within the 5,000-row guard however large the backlog; a backlog drains over
 * several nights, which is fine because nothing depends on old records being gone.
 */
export const EVENTS_PER_SWEEP = 200;
const EVENTS_PER_WORKER = 100;

/**
 * Deletes time records older than the company's period: whole approved weeks
 * and whole sessions only. Does nothing until the period is set. Safe to
 * repeat; a large backlog is worked through over several nightly runs.
 */
export async function sweepOldTime(
  deps: RetentionDeps,
  now: string,
  workersPerRun = WORKERS_PER_SWEEP,
): Promise<SweepRecord | null> {
  const policy = await deps.retention.getPolicy();
  if (policy.timeRecordYears === null) return null;
  const timeZone = await deps.companyTimeZone();
  const kept = firstKeptWeek(localDateIn(new Date(now), timeZone), policy.timeRecordYears);
  const beforeIso = startOfLocalDay(kept, timeZone);
  const weekOf = (instant: string): string => weekStart(localDateIn(new Date(instant), timeZone));

  const totals: { -readonly [K in keyof DeletedTime]: number } = {
    events: 0,
    corrections: 0,
    adjustments: 0,
    timesheets: 0,
    approvals: 0,
    auditEvents: 0,
  };
  let blockedWorkers = 0;
  let handled = 0;
  let budget = EVENTS_PER_SWEEP;
  const workers = await deps.retention.workersWithOldTime(beforeIso, kept, workersPerRun);
  for (const workerId of workers) {
    if (budget <= 0) break;
    const old = await deps.retention.oldTime(
      workerId,
      beforeIso,
      kept,
      Math.min(EVENTS_PER_WORKER, budget),
    );
    budget -= old.events.length;
    handled += 1;
    const plan = planTimeRetention({ firstKeptWeek: kept, ...old, weekOf });
    if (plan.blocked) blockedWorkers += 1;
    const deleted = await deps.retention.deleteOldTime(
      workerId,
      plan.throughSequence,
      plan.beforeWeek,
      startOfLocalDay(plan.beforeWeek, timeZone),
    );
    for (const key of Object.keys(totals) as (keyof DeletedTime)[]) totals[key] += deleted[key];
  }
  const record: SweepRecord = {
    ...totals,
    workers: handled,
    blockedWorkers,
    firstKeptWeek: kept,
    years: policy.timeRecordYears,
  };
  await deps.retention.recordSweep(record, now);
  return record;
}

/** The nightly retention run: spent sessions and invitations, then old time records. */
export async function retentionMaintenance(
  deps: RetentionDeps,
  now: string,
): Promise<{ sessions: number; invitations: number; time: SweepRecord | null }> {
  const sessions = await deps.retention.deleteSpentSessions(now, 500);
  const graceStart = new Date(Date.parse(now) - INVITATION_GRACE_DAYS * 86_400_000).toISOString();
  const invitations = await deps.retention.deleteSpentInvitations(graceStart, 500);
  return { sessions, invitations, time: await sweepOldTime(deps, now) };
}
