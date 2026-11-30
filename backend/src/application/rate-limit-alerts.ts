/**
 * Alerts when a rate limit is hit (REL1, ADR 0015 amendment). A refused request
 * is noted as one minute in which a limit was hit, for the sign-in limit or for
 * one member's changes, and an administrator sees the last day of them on the
 * Overview. The client address is never noted.
 */
import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

export type RefusalKind = 'auth' | 'mutation';

/** How far back the alert looks, and how long the notes are kept. */
export const ALERT_HOURS = 24;
export const REFUSAL_RETENTION_DAYS = 30;

export interface RefusalSummary {
  readonly kind: RefusalKind;
  /** The member whose changes were refused; null for the sign-in limit. */
  readonly userId: string | null;
  readonly memberName: string | null;
  /** Minutes in which the limit was hit. */
  readonly minutes: number;
  /** Start of the latest such minute. */
  readonly lastAt: string;
}

export interface RateLimitAlerts {
  readonly asOf: string;
  readonly since: string;
  readonly refusals: RefusalSummary[];
}

export interface RefusalStore {
  /** Notes that a limit was hit in this minute; noting it again changes nothing. */
  record(minute: string, kind: RefusalKind, subject: string): Promise<void>;
  /** Minutes noted since `since`, per kind and member, latest first. */
  summary(since: string, limit: number): Promise<RefusalSummary[]>;
  /** Deletes notes older than `before`, at most `limit`. */
  deleteBefore(before: string, limit: number): Promise<number>;
}

export interface RateLimitAlertDeps {
  readonly refusals: RefusalStore;
  readonly clock: Clock;
}

/** The start of the minute an instant falls in, as an ISO string. */
export function minuteOf(nowMs: number): string {
  return new Date(nowMs - (nowMs % 60_000)).toISOString();
}

/** The last day of refusals, for administrators only. */
export async function rateLimitAlerts(
  deps: RateLimitAlertDeps,
  actor: Actor | null,
): Promise<Result<RateLimitAlerts>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  const now = Date.parse(deps.clock.now());
  const since = minuteOf(now - ALERT_HOURS * 3_600_000);
  return ok({
    asOf: new Date(now).toISOString(),
    since,
    refusals: await deps.refusals.summary(since, 50),
  });
}

/** Nightly: notes older than the retention period go. */
export async function deleteOldRefusals(deps: RateLimitAlertDeps): Promise<number> {
  const before = new Date(
    Date.parse(deps.clock.now()) - REFUSAL_RETENTION_DAYS * 86_400_000,
  ).toISOString();
  return deps.refusals.deleteBefore(before, 1000);
}
