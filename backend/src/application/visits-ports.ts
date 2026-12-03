import type { LocalDate } from '../domain/dates';
import type { VisitActionType, VisitState, VisitWindow } from '../domain/visits';

export interface VisitSlot {
  readonly date: LocalDate;
  readonly window: VisitWindow;
}

/** A stored visit with its site's label and time zone, filled in on read. */
export interface Visit {
  readonly id: string;
  readonly projectId: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  /** The worksite's IANA time zone: the visit date is a local date there. */
  readonly siteTimeZone: string;
  readonly date: LocalDate;
  readonly window: VisitWindow;
  readonly state: VisitState;
  readonly prepareNote: string | null;
  /** The date and window before the latest move. */
  readonly movedFrom: VisitSlot | null;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** The stored fields a change writes; the label and time zone are filled in on read. */
export type VisitFields = Omit<Visit, 'siteLabel' | 'siteTimeZone'>;

/** One row of the append-only history. The id is the client's mutation id. */
export interface VisitChange {
  readonly id: string;
  readonly visitId: string;
  readonly action: VisitActionType | 'create';
  readonly actorUserId: string;
  readonly versionAfter: number;
  readonly stateBefore: VisitState | null;
  readonly stateAfter: VisitState;
  readonly before: VisitSlot | null;
  readonly after: VisitSlot;
  readonly noteAfter: string | null;
  readonly occurredAt: string;
}

/** A customer's "I can't be there" on a visit. */
export interface VisitFlag {
  readonly id: string;
  readonly visitId: string;
  readonly customerId: string;
  readonly customerName: string;
  readonly note: string;
  readonly createdAt: string;
  readonly resolvedAt: string | null;
  readonly resolvedBy: string | null;
  readonly resolveMutationId: string | null;
}

export type NewVisitFlag = Omit<
  VisitFlag,
  'customerName' | 'resolvedAt' | 'resolvedBy' | 'resolveMutationId'
>;

/** Persistence for visits, their history and customers' flags. Every change is audited. */
export interface VisitStore {
  get(id: string): Promise<Visit | null>;
  /** A project's visits by date, at most 1000. */
  listForProject(projectId: string): Promise<Visit[]>;
  getChange(id: string): Promise<VisitChange | null>;
  /** Inserts the visit with its 'create' change; 'duplicate-id' when either id exists. */
  create(visit: VisitFields, change: VisitChange): Promise<'created' | 'duplicate-id'>;
  /**
   * Writes the new fields when the stored version still equals `expectedVersion`, and records
   * the change in the same batch. 'stale' when the visit moved on.
   */
  update(
    visit: VisitFields,
    expectedVersion: number,
    change: VisitChange,
  ): Promise<'updated' | 'stale' | 'duplicate-id'>;

  /** Every flag on the given visits, oldest first. */
  listFlags(visitIds: readonly string[]): Promise<VisitFlag[]>;
  getFlag(id: string): Promise<VisitFlag | null>;
  findFlagByResolveMutation(mutationId: string): Promise<VisitFlag | null>;
  /**
   * Inserts the flag. 'duplicate-id' when the id exists; 'flag-open' when the customer already
   * has an open flag on the visit.
   */
  createFlag(flag: NewVisitFlag): Promise<'created' | 'duplicate-id' | 'flag-open'>;
  /** Marks an open flag resolved, in one batch with its audit event. */
  resolveFlag(
    id: string,
    actorUserId: string,
    mutationId: string,
    at: string,
  ): Promise<'resolved' | 'already-resolved' | 'duplicate-id'>;
}
