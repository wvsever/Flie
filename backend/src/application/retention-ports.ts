import type { LocalDate } from '../domain/dates';
import type { RecordYears, RetentionEvent } from '../domain/retention';

export interface RetentionPolicy extends RecordYears {
  /** Null until an administrator chooses; then nothing older is kept. */
  readonly timeRecordYears: number | null;
  /**
   * Decided expense receipts, in whole years after the year of the decision (ADR 0037 amendment).
   * Always set: seven until an administrator chooses another period.
   */
  readonly receiptYears: number;
  /**
   * Days after a site was archived that its coordinator's link to a person is kept (ADR 0012
   * amendment of 7 December 2026). Always set: 365 until an administrator chooses another.
   */
  readonly coordinatorLinkDays: number;
  /** 0 before the first save. */
  readonly version: number;
}

export type RetentionYears = Omit<RetentionPolicy, 'version'>;

/** An accepted work order past its period, with every photo object it still has. */
export interface OldWorkOrder {
  readonly id: string;
  readonly objectKeys: readonly string[];
  /** Material rows still booked on it (E1, ADR 0026); it is deleted once they are gone. */
  readonly materials: number;
}

/** An accepted snag past the work-order period (BC19, ADR 0040), with its photo objects. */
export interface OldSnag {
  readonly id: string;
  readonly objectKeys: readonly string[];
}

export interface DeletedSnags {
  readonly snags: number;
  readonly changes: number;
  readonly photos: number;
  readonly auditEvents: number;
  readonly objects: number;
}

export interface DeletedPlans {
  readonly shifts: number;
  readonly absences: number;
  readonly revisions: number;
  /** Absence requests whose last day is before the cutoff, with their days and history (ADR 0024). */
  readonly absenceRequests: number;
  /** Crew messages dated before the cutoff, with their versions and recipients (ADR 0034). */
  readonly crewMessages: number;
  /** Site diary entries dated before the cutoff (ADR 0051). */
  readonly siteDiaryEntries: number;
  /** Weather stops dated before the cutoff, with their crew and history (ADR 0091). */
  readonly weatherStops: number;
  /** Letters on weekend work whose last day is before the cutoff (ADR 0044). */
  readonly weekendNotices: number;
  /** Economic-unemployment notices whose last day is before the cutoff (BC42 Part B, ADR 0064). */
  readonly economicNotices: number;
  readonly auditEvents: number;
}

export interface DeletedWorkOrders {
  readonly workOrders: number;
  readonly changes: number;
  readonly photos: number;
  /** Material rows booked on them (E1, ADR 0026), deleted before their orders in small steps. */
  readonly materials: number;
  /** Customer signatures on them (E1, ADR 0027). */
  readonly signatures: number;
  readonly auditEvents: number;
}

export interface AuditSweep {
  readonly deleted: number;
  /** Old events looked at in this run's window. */
  readonly scanned: number;
  /** True when the window reached the newest old event and the next run starts again. */
  readonly passComplete: boolean;
}

/** Ended and archived records deleted in one run, once nothing kept refers to them. */
export interface DeletedEndedRecords {
  readonly assignments: number;
  readonly engagements: number;
  readonly workers: number;
  readonly worksites: number;
  readonly projects: number;
  readonly vehicleAssignments: number;
  readonly vehicles: number;
  /** Customer visits on sites or projects archived before the cutoff (BC18). */
  readonly visits: number;
  /** Customers deactivated before the cutoff, with everything held about them (BC18). */
  readonly customers: number;
  /** Customer access rows of those customers, ended before the cutoff, or to archived projects. */
  readonly customerAccess: number;
  /** Site permits whose last day is before the cutoff (BC16, ADR 0036). */
  readonly sitePermits: number;
}

/** Trips past the mileage period, with their corrections and audit events. */
export interface DeletedTrips {
  readonly trips: number;
  readonly corrections: number;
  readonly auditEvents: number;
}

export interface DeletedSubmissions {
  readonly submissions: number;
  readonly auditEvents: number;
  /** Kept compliance evaluations past the same period (BC1). */
  readonly complianceEvidence: number;
}

/** Withholding checks past the company's chosen years (ADR 0045), with their audit events. */
export interface DeletedWithholdingChecks {
  readonly checks: number;
  readonly auditEvents: number;
}

/** Payments to counterparties past the company's own years (ADR 0053 amendment). */
export interface DeletedCounterpartyPayments {
  readonly payments: number;
  /** Every revision of those payments. */
  readonly entries: number;
  readonly auditEvents: number;
}

/** Invoices received from suppliers past the years for payments (BC38, ADR 0080). */
export interface DeletedSupplierInvoices {
  readonly invoices: number;
  readonly auditEvents: number;
  /** Customers' payments and reminders on invoices past the same years (BC66, ADR 0133). */
  readonly customerPaymentEntries: number;
  /** Bankruptcy files closed before them (BC77, ADR 0136). */
  readonly bankruptcyFiles: number;
  /** Closed files about a party who did not deliver (BC86). */
  readonly shortcomings: number;
}

/** Accident log lines past the company's years (BC37, ADR 0112), with their audit events. */
export interface DeletedAccidents {
  readonly accidents: number;
  readonly auditEvents: number;
}

/** Lines of the sick-pay list past the company's years (ADR 0141), with their audit events. */
export interface DeletedSickPayClaims {
  readonly claims: number;
  readonly auditEvents: number;
}

/** Closed lines of the privacy log past the company's years (BC63, ADR 0119), with their events. */
export interface DeletedPrivacyLog {
  readonly entries: number;
  readonly auditEvents: number;
  /** Letters of a creditor closed before their own years (BC82, ADR 0158). */
  readonly paymentHolds: number;
  /** Lines on a faulty product solved before their own years (BC106, ADR 0228). */
  readonly recallNotices: number;
}

/** Installed devices past the company's years (BC56, ADR 0122); their audit goes with the order. */
export interface DeletedInstalledDevices {
  readonly devices: number;
  /** Customers' renovation loans not changed for three years (BC83, ADR 0148). */
  readonly renovationLoans: number;
}

/** Lending notes past their period (BC26, ADR 0012 amendment), with their audit events. */
export interface DeletedLendingNotes {
  readonly notes: number;
  readonly auditEvents: number;
}

/** Counts only, recorded once per nightly run with any of these periods set or a check deleted. */
export interface RecordsSweepRecord {
  readonly ended: DeletedEndedRecords | null;
  readonly officialSubmissions: DeletedSubmissions | null;
  readonly mileage: DeletedTrips | null;
  readonly plans: DeletedPlans | null;
  readonly workOrders: (DeletedWorkOrders & { readonly objects: number }) | null;
  /** Accepted snags, under the work-order period (BC19, ADR 0040). */
  readonly snags: DeletedSnags | null;
  readonly audit: AuditSweep | null;
  /** Withholding checks past the years chosen on Company choices (ADR 0045); always looked at. */
  readonly withholdingChecks: DeletedWithholdingChecks;
  /** Payments past the years chosen on Company choices (ADR 0053 amendment); always looked at. */
  readonly counterpartyPayments: DeletedCounterpartyPayments;
  /** Suppliers' invoices past the same years (ADR 0080); always looked at. */
  readonly supplierInvoices: DeletedSupplierInvoices;
  /** Lending notes past the ended-record period, or five years without one; always looked at. */
  readonly lendingNotes: DeletedLendingNotes;
  /** Accident log lines past the years chosen on Company choices; always looked at. */
  readonly accidentLog: DeletedAccidents;
  /** Lines of the sick-pay list past the years on Company choices; always looked at. */
  readonly sickPayClaims: DeletedSickPayClaims;
  /** Closed privacy requests and incidents past the years on Company choices; always looked at. */
  readonly privacyLog: DeletedPrivacyLog;
  /** Installed devices past the years chosen on Company choices; always looked at. */
  readonly installedDevices: DeletedInstalledDevices;
  readonly years: RecordYears & ChoiceYears;
}

/** The numbers of years on Company choices that the nightly run applies. */
export interface ChoiceYears {
  readonly withholdingCheckYears: number;
  readonly counterpartyPaymentYears: number;
  readonly accidentYears: number;
  readonly sickPayListYears: number;
  readonly privacyLogYears: number;
  readonly paymentHoldYears: number;
  readonly productRecallYears: number;
  readonly installedDeviceYears: number;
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
  /** Agency invoice lines of the weeks that went (BC15, ADR 0038). */
  readonly agencyInvoiceLines: number;
  /** Daily travel of the weeks that went (BC35, ADR 0077). */
  readonly travelDays: number;
  /** Hours with a supplement of the weeks that went (BC35, ADR 0118). */
  readonly supplementHours: number;
  /** Confirmed team work of the weeks that went, per member (BC51, ADR 0125). */
  readonly teamWork: number;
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
    years: RetentionYears,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** Deletes expired or revoked sessions (members' and customers'), and expired sign-in flows. */
  deleteSpentSessions(now: string, limit: number): Promise<number>;
  /** Deletes member and customer invitations accepted, revoked or expired before `before`. */
  deleteSpentInvitations(before: string, limit: number): Promise<number>;
  /**
   * Deletes read-only project links (BC18) revoked before `beforeIso`, expired before
   * `beforeDate`, or of a project archived before `beforeIso`.
   */
  deleteSpentProjectLinks(beforeIso: string, beforeDate: LocalDate, limit: number): Promise<number>;
  /**
   * Ends proposals of the company's agents (ADR 0071) waiting since before `waitingBefore` and
   * deletes what they said; deletes those decided before `decidedBefore`, none when it is null.
   * Returns how many expired.
   */
  endAgentProposals(
    waitingBefore: string,
    decidedBefore: string | null,
    now: string,
    limit: number,
  ): Promise<number>;
  /**
   * Clears the link from a site's coordinator to a person in Flie (BC23) on sites archived before
   * `beforeIso`, keeping the company and the dates.
   */
  clearSpentCoordinatorLinks(beforeIso: string, now: string, limit: number): Promise<number>;
  /**
   * Deletes read-only snag links (BC19) revoked before `beforeIso`, expired before `beforeDate`,
   * or of a site archived before `beforeIso`.
   */
  deleteSpentSnagLinks(beforeIso: string, beforeDate: LocalDate, limit: number): Promise<number>;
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
  /**
   * Deletes, in one batch, shifts, absences, absence requests, crew messages (a quarter as
   * many, since each holds its recipients) and site diary entries dated before `beforeDate`, schedule revisions
   * published before `beforeIso` except the newest `keptRevisions`, and their audit events.
   * At most `limit` of each.
   */
  deleteOldPlans(
    beforeDate: LocalDate,
    beforeIso: string,
    keptRevisions: number,
    limit: number,
  ): Promise<DeletedPlans>;
  /** Accepted snags whose last change was before `beforeIso`, oldest first (BC19). */
  oldAcceptedSnags(beforeIso: string, limit: number): Promise<OldSnag[]>;
  /** Deletes the snags, still accepted and old, with photos, history and audit events. */
  deleteSnags(ids: readonly string[], beforeIso: string): Promise<Omit<DeletedSnags, 'objects'>>;
  /**
   * Accepted work orders whose last change was before `beforeIso`, oldest first; an order a
   * snag still refers to waits for that snag.
   */
  oldAcceptedWorkOrders(beforeIso: string, limit: number): Promise<OldWorkOrder[]>;
  /** Deletes the work orders, still accepted and old, with photos, history and audit events. */
  deleteWorkOrders(ids: readonly string[], beforeIso: string): Promise<DeletedWorkOrders>;
  /**
   * Deletes up to `limit` material rows of these orders, if still accepted and last changed
   * before the instant, with their audit events, reversals before what they reverse.
   */
  deleteMaterialsOf(
    orderIds: readonly string[],
    beforeIso: string,
    limit: number,
  ): Promise<{ rows: number; auditEvents: number }>;
  /**
   * Deletes audit events before `beforeIso` that record an occurrence, or describe a record
   * that no longer exists, reading at most `window` old events after the stored cursor.
   */
  sweepAudit(beforeIso: string, window: number, occurrenceLimit: number): Promise<AuditSweep>;
  recordRecordsSweep(record: RecordsSweepRecord, at: string): Promise<void>;
  /** Deletes trips dated before `beforeDate`, oldest first, with corrections and audit events. */
  deleteOldTrips(beforeDate: LocalDate, limit: number): Promise<DeletedTrips>;
  /** Deletes received and rejected submissions last changed before `beforeIso`, with their audit events. */
  deleteSettledSubmissions(beforeIso: string, limit: number): Promise<DeletedSubmissions>;
  /**
   * Deletes withholding checks consulted before `beforeIso`, oldest first, with their audit
   * events; the latest check of a company that names a project still active is kept, and so is a
   * check a payment still names.
   */
  deleteOldWithholdingChecks(beforeIso: string, limit: number): Promise<DeletedWithholdingChecks>;
  /** Deletes accidents before `beforeDay`, oldest first, also while the log is switched off. */
  deleteOldHealthRecords(
    accidentsBefore: LocalDate,
    sickPayBefore: LocalDate,
    today: LocalDate,
    limit: number,
  ): Promise<{ accidentLog: DeletedAccidents; sickPayClaims: DeletedSickPayClaims }>;
  /**
   * Deletes lines closed before `beforeDay`, oldest first, also while the log is switched off, and
   * in the same call creditors' letters closed before `holdsBefore` (BC82, ADR 0158) and lines on
   * a faulty product solved before `recallsBefore` (BC106, ADR 0228).
   */
  deleteOldPrivacyLog(
    beforeDay: LocalDate,
    limit: number,
    holdsBefore: LocalDate,
    recallsBefore: LocalDate,
  ): Promise<DeletedPrivacyLog>;
  /** Deletes devices installed, or without a day recorded, before `beforeDay`, oldest first. */
  deleteOldInstalledDevices(
    beforeDay: LocalDate,
    loansBefore: LocalDate,
    limit: number,
  ): Promise<DeletedInstalledDevices>;
  /**
   * Deletes payments whose every revision was paid before `beforeDay`, oldest first, at most
   * `limit` payments, with all their revisions and audit events (ADR 0053 amendment).
   */
  deleteOldCounterpartyPayments(
    beforeDay: LocalDate,
    limit: number,
  ): Promise<DeletedCounterpartyPayments>;
  /** Deletes suppliers' invoices issued before `beforeDay`, oldest first, with their audit events. */
  deleteOldSupplierInvoices(beforeDay: LocalDate, limit: number): Promise<DeletedSupplierInvoices>;
  /**
   * Deletes lending notes whose last day is before `beforeDay`, oldest first, with their audit
   * events (BC26, ADR 0012 amendment of 6 December 2026).
   */
  deleteOldLendingNotes(beforeDay: string, limit: number): Promise<DeletedLendingNotes>;
  /**
   * Deletes, up to `limit` of each kind, ended engagements and assignments, former workers
   * without a login, archived worksites and archived projects whose end or archive is before
   * the cutoff, and only when no record that is kept refers to them.
   */
  deleteEndedRecords(
    cutoff: LocalDate,
    cutoffIso: string,
    limit: number,
  ): Promise<DeletedEndedRecords>;
}
