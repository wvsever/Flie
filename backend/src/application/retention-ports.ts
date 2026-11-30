import type { LocalDate } from '../domain/dates';
import type { RetentionEvent } from '../domain/retention';

export interface RetentionPolicy {
  /** Null until an administrator chooses; then nothing older is kept. */
  readonly timeRecordYears: number | null;
  /** 0 before the first save. */
  readonly version: number;
}

/** One worker's oldest records before the first kept week, read together. */
export interface OldTime {
  readonly events: readonly RetentionEvent[];
  readonly more: boolean;
  readonly addedAt: readonly string[];
  /** The oldest approved weeks before the first kept week (at most 60). */
  readonly approvedWeeks: ReadonlySet<LocalDate>;
}

export interface DeletedTime {
  readonly events: number;
  readonly corrections: number;
  readonly adjustments: number;
  readonly timesheets: number;
  readonly approvals: number;
  readonly auditEvents: number;
}

export interface SweepRecord extends DeletedTime {
  readonly workers: number;
  readonly blockedWorkers: number;
  readonly firstKeptWeek: LocalDate;
  readonly years: number;
}

/** Persistence for retention. Each method is one D1 call, so a sweep's calls are bounded. */
export interface RetentionStore {
  getPolicy(): Promise<RetentionPolicy>;
  /** Saves with its audit event; false when the version read is stale. */
  savePolicy(
    years: number | null,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** Deletes expired or revoked sessions, and expired sign-in flows; returns how many sessions. */
  deleteSpentSessions(now: string, limit: number): Promise<number>;
  /** Deletes invitations accepted, revoked or expired before `before`. */
  deleteSpentInvitations(before: string, limit: number): Promise<number>;
  /** Workers with any time record before the first kept week, in random order. */
  workersWithOldTime(beforeIso: string, firstKeptWeek: LocalDate, limit: number): Promise<string[]>;
  oldTime(
    workerId: string,
    beforeIso: string,
    firstKeptWeek: LocalDate,
    limit: number,
  ): Promise<OldTime>;
  /** Deletes in one batch: events through a sequence, and approved weeks before a week. */
  deleteOldTime(
    workerId: string,
    throughSequence: number | null,
    beforeWeek: LocalDate,
    beforeWeekIso: string,
  ): Promise<DeletedTime>;
  recordSweep(record: SweepRecord, at: string): Promise<void>;
}
