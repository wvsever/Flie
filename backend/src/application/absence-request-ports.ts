import type {
  AbsenceCategory,
  CountedDay,
  DecisionReason,
  RequestAction,
  RequestState,
} from '../domain/absence-requests';
import type { PlannedShift } from '../domain/planning';

export interface AbsenceRequest {
  readonly id: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly category: AbsenceCategory;
  readonly firstDate: string;
  readonly lastDate: string;
  readonly minutes: number;
  readonly days: readonly CountedDay[];
  readonly state: RequestState;
  readonly decisionReason: DecisionReason | null;
  /**
   * An approved compensatory-rest request the administrator marked as construction catch-up rest
   * (royal decree of 10 June 2001, art. 16, 2°); the payroll file gives it its own kind.
   */
  readonly constructionCatchUp: boolean;
  readonly decidedAt: string | null;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** The stored fields; the worker's name is filled in on read. */
export type AbsenceRequestFields = Omit<AbsenceRequest, 'workerName'> & {
  readonly requestedBy: string;
  readonly decidedBy: string | null;
};

export interface AbsenceRequestChange {
  /** The client's mutation id; the request's own id for the request itself. */
  readonly id: string;
  readonly requestId: string;
  readonly action: RequestAction | 'request';
  readonly actorUserId: string;
  readonly reason: DecisionReason | null;
  readonly versionAfter: number;
  readonly occurredAt: string;
}

/** The fields a decision or cancellation changes. */
export type AbsenceRequestUpdate = Pick<
  AbsenceRequestFields,
  | 'id'
  | 'state'
  | 'decisionReason'
  | 'constructionCatchUp'
  | 'decidedBy'
  | 'decidedAt'
  | 'version'
  | 'updatedAt'
>;

/** Planning absences written when a request is approved, one per day. */
export interface ApprovedAbsence {
  readonly id: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** Persistence for absence requests and their append-only history. */
export interface AbsenceRequestStore {
  get(id: string): Promise<AbsenceRequest | null>;
  /** The worker's requests, newest first day first, at most 100. */
  listForWorker(workerId: string): Promise<AbsenceRequest[]>;
  /** Pending requests, and approved ones whose last day is on or after `from`, at most 200. */
  listOpen(from: string): Promise<AbsenceRequest[]>;
  /**
   * Approved holiday requests that touch the dates, of every worker, at most 1000: the
   * administrator's list reads a year's holiday to note continuous weeks (ADR 0024 amendment).
   */
  approvedHolidaysBetween(from: string, to: string): Promise<AbsenceRequest[]>;
  /** The worker's pending and approved requests that touch the dates. */
  openForWorkerBetween(workerId: string, from: string, to: string): Promise<AbsenceRequest[]>;
  /** Draft shifts of these workers between the dates; never cut off. */
  shiftsOf(workerIds: readonly string[], from: string, to: string): Promise<PlannedShift[]>;
  getChange(id: string): Promise<AbsenceRequestChange | null>;
  /** Inserts the request, its days and its 'request' change; 'duplicate-id' when either id exists. */
  create(
    request: AbsenceRequestFields,
    change: AbsenceRequestChange,
  ): Promise<'created' | 'duplicate-id'>;
  /**
   * Moves the request to its new state when the stored version still equals `expectedVersion`,
   * and in the same batch records the change, adds `absences` (approval) or removes the
   * request's absences (cancellation), and removes the worker's draft shifts named in
   * `removeShifts` with one audit event each (approval). 'stale' when the request moved on.
   */
  transition(
    request: AbsenceRequestUpdate,
    expectedVersion: number,
    change: AbsenceRequestChange,
    effect: {
      readonly add: readonly ApprovedAbsence[];
      readonly removeAbsences: boolean;
      readonly removeShifts?: readonly string[];
    },
  ): Promise<'updated' | 'stale' | 'duplicate-id'>;
}
