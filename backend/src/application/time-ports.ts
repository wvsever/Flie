import type { Adjustment, TimeEvent } from '../domain/time';

export interface SiteLink {
  readonly id: string;
  readonly eventId: string;
  readonly worksiteId: string;
  readonly actorUserId: string;
  readonly reason: string;
  readonly createdAt: string;
}

export type AppendResult = 'appended' | 'duplicate-id' | 'sequence-taken';

/** Persistence for immutable time events and their corrections. */
export interface TimeStore {
  getEvent(id: string): Promise<TimeEvent | null>;
  lastEvent(workerId: string): Promise<TimeEvent | null>;
  lastStart(workerId: string): Promise<TimeEvent | null>;
  /** Events at or after an instant, in timeline order. */
  eventsSince(workerId: string, sinceIso: string): Promise<TimeEvent[]>;
  /** Events in [fromIso, toIso), in timeline order. */
  eventsBetween(workerId: string, fromIso: string, toIso: string): Promise<TimeEvent[]>;
  /**
   * Every worker's events in [fromIso, toIso), ordered by worker and sequence, in one query.
   * For the weekly review and the dashboard, so their D1 calls do not grow with the crew.
   */
  eventsBetweenForAll(fromIso: string, toIso: string): Promise<TimeEvent[]>;
  /** Every worker's starts in [fromIso, toIso) recorded without a site (some may be linked since). */
  startsWithoutSiteBetweenForAll(fromIso: string, toIso: string): Promise<TimeEvent[]>;
  /** Each worker's last event and last start (one event when they are the same), in one query. */
  latestEventsForAll(): Promise<TimeEvent[]>;
  /**
   * The listed workers' recorded starts in [fromIso, toIso), in one query per 90 workers: for the
   * months worked on sites abroad (BC28, ADR 0048 amendment), which read starts only.
   */
  startsBetweenFor(
    workerIds: readonly string[],
    fromIso: string,
    toIso: string,
  ): Promise<TimeEvent[]>;
  /** Inserts the event and its audit row atomically. */
  appendEvent(event: TimeEvent): Promise<AppendResult>;
  adjustmentsBetween(workerId: string, fromIso: string, toIso: string): Promise<Adjustment[]>;
  /** Every worker's adjustments in [fromIso, toIso), in one query. */
  adjustmentsBetweenForAll(fromIso: string, toIso: string): Promise<Adjustment[]>;
  getAdjustment(id: string): Promise<Adjustment | null>;
  /** Inserts the adjustment and its audit row; reports a reused id or an event voided before. */
  addAdjustment(adjustment: Adjustment): Promise<'added' | 'duplicate-id' | 'already-voided'>;
  /**
   * Stores a change of one event (T4): the void of the recorded event and the added event that
   * replaces it, together in one batch with one audit event. Reports a reused id or an event
   * voided before; then nothing is stored.
   */
  addReplacement(
    voided: Adjustment,
    added: Adjustment,
    previousWorksiteId: string | null,
  ): Promise<'added' | 'duplicate-id' | 'already-voided'>;
  getSiteLink(id: string): Promise<SiteLink | null>;
  /** Links for any number of events, in a single D1 call. */
  siteLinksFor(eventIds: readonly string[]): Promise<SiteLink[]>;
  /** Returns false when the event already has a linked site. */
  addSiteLink(link: SiteLink): Promise<'added' | 'duplicate-id' | 'already-linked'>;
}

export interface TimesheetRecord {
  readonly workerId: string;
  readonly weekStart: string;
  readonly state: 'draft' | 'submitted' | 'approved';
  readonly revision: string;
  readonly approvedBy: string | null;
  readonly approvedAt: string | null;
  readonly snapshot: string | null;
  readonly version: number;
}

/** One approval of a week, kept as it was. */
export interface TimesheetApproval {
  readonly id: string;
  readonly workerId: string;
  readonly weekStart: string;
  readonly sequence: number;
  readonly revision: string;
  readonly snapshot: string;
  readonly approvedBy: string | null;
  readonly approvedAt: string;
  readonly reopenedBy: string | null;
  readonly reopenedAt: string | null;
  readonly reopenReason: string | null;
  readonly approvedByName: string | null;
  readonly reopenedByName: string | null;
}

/** Written in the same batch as the timesheet, and only when its write applied. */
export type ApprovalEvent =
  | { readonly kind: 'approved'; readonly id: string }
  | { readonly kind: 'reopened'; readonly reason: string };

/** Persistence for weekly timesheet state. Writes are conditional on the version read. */
export interface TimesheetStore {
  get(workerId: string, weekStart: string): Promise<TimesheetRecord | null>;
  listWeek(weekStart: string): Promise<TimesheetRecord[]>;
  /** Inserts or updates; returns false when the row changed since it was read (version mismatch). */
  save(
    record: TimesheetRecord,
    expectedVersion: number | null,
    actorId: string,
    action: string,
    now: string,
    event?: ApprovalEvent,
  ): Promise<boolean>;
  /**
   * The listed workers' weeks starting in [fromWeek, toWeek] that are approved now (BC28, ADR 0048
   * amendment), in one query per 90 workers.
   */
  approvedWeeks(
    workerIds: readonly string[],
    fromWeek: string,
    toWeek: string,
  ): Promise<{ readonly workerId: string; readonly weekStart: string }[]>;
  /** Every approval of the week, oldest first. */
  approvals(workerId: string, weekStart: string): Promise<TimesheetApproval[]>;
  getApproval(id: string): Promise<TimesheetApproval | null>;
}
