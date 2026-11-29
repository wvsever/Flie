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
  /** Inserts the event and its audit row atomically. */
  appendEvent(event: TimeEvent): Promise<AppendResult>;
  adjustmentsBetween(workerId: string, fromIso: string, toIso: string): Promise<Adjustment[]>;
  getAdjustment(id: string): Promise<Adjustment | null>;
  /** Inserts the adjustment and its audit row; reports a reused id or an event voided before. */
  addAdjustment(adjustment: Adjustment): Promise<'added' | 'duplicate-id' | 'already-voided'>;
  getSiteLink(id: string): Promise<SiteLink | null>;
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
  ): Promise<boolean>;
}
