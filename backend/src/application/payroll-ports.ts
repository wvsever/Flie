import type { AbsenceCategory } from '../domain/absence-requests';
import type { AgencyPayrollChoice, PayrollMappingInput, PayrollPolicy } from '../domain/payroll';

/** One stored, immutable mapping version. */
export interface PayrollMapping extends PayrollMappingInput {
  readonly version: number;
  readonly createdAt: string;
}

/** One day of an approved absence request, as counted when it was asked for (ADR 0024). */
export interface ApprovedAbsenceDay {
  readonly requestId: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly category: AbsenceCategory;
  /** A compensatory-rest day approved as construction catch-up rest (ADR 0024). */
  readonly constructionCatchUp: boolean;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly minutes: number;
}

/** Persistence for payroll mapping versions, and the approved absence days a payroll week needs. */
export interface PayrollStore {
  /** Every version, newest first. A company keeps a handful, so the list is not paged. */
  list(): Promise<PayrollMapping[]>;
  get(version: number): Promise<PayrollMapping | null>;
  byMutation(mutationId: string): Promise<PayrollMapping | null>;
  /**
   * Stores `basedOnVersion + 1` with its audit event in one batch, only while `basedOnVersion` is
   * still the latest and the effective date is after every earlier one. 'stale' when another
   * version was saved in between; 'duplicate' when the mutation id is already stored.
   */
  create(
    mapping: PayrollMappingInput,
    basedOnVersion: number,
    mutationId: string,
    actorUserId: string,
    now: string,
  ): Promise<'created' | 'stale' | 'duplicate'>;
  /**
   * The workers the company has marked as blue-collar workers of a PC 124 employer (ADR 0039), at
   * most 2000; the payroll file gives their collective rest days inside a holiday a rest-day line.
   */
  pc124Workers(): Promise<string[]>;
  /** Days of approved absence requests between the dates, inclusive, at most 5000. */
  approvedAbsenceDays(from: string, to: string): Promise<ApprovedAbsenceDay[]>;
  /** The company's payroll choices, or null before the first save. */
  getPolicy(): Promise<PayrollPolicy | null>;
  /**
   * Saves the choice as `expectedVersion + 1` with its audit event in one batch; false when
   * another save came in between.
   */
  savePolicy(
    agencyWorkers: AgencyPayrollChoice,
    expectedVersion: number,
    actorUserId: string,
    now: string,
  ): Promise<boolean>;
}
