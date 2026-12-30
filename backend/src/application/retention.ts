import { PROPOSAL_DAYS } from '../domain/agent-proposals';
import { localDateIn, startOfLocalDay } from '../domain/dates';
import {
  firstKeptWeek,
  INVITATION_GRACE_DAYS,
  isCoordinatorLinkDays,
  KEPT_REVISIONS,
  planTimeRetention,
  recordCutoffs,
  TIME_RECORD_YEARS_RANGE,
} from '../domain/retention';
import { isReceiptYears } from '../domain/expense-receipts';
import { RENOVATION_LOAN_YEARS } from '../domain/renovation-loans';
import { checkCutoffDay } from '../domain/withholding-checks';
import { lendingNoteCutoff } from '../domain/lending-notes';
import { hasPermission } from '../domain/roles';
import { weekStart } from '../domain/timesheets';
import type { Actor, Clock } from './identity-ports';
import type { ObjectStore } from './ports';
import { fail, ok, type Result } from './result';
import type {
  DeletedTime,
  RecordsSweepRecord,
  RetentionPolicy,
  RetentionStore,
  RetentionYears,
  ChoiceYears,
  SweepRecord,
} from './retention-ports';
import { currentChoices, type CompanyChoicesStore } from './company-choices';

export interface RetentionDeps {
  readonly retention: RetentionStore;
  /** Photo objects of deleted work orders. */
  readonly objects: ObjectStore;
  readonly clock: Clock;
  readonly companyTimeZone: () => Promise<string>;
  /** The periods under Company choices; the nightly run reads them once for every step. */
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  /** Material rows deleted per night, from the installation's settings (MATERIAL_ROWS_PER_NIGHT). */
  readonly materialRowsPerNight?: number;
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
  const current = await deps.retention.getPolicy();
  const years: {
    -readonly [K in Exclude<keyof RetentionYears, 'receiptYears' | 'coordinatorLinkDays'>]:
      number | null;
  } = {
    timeRecordYears: current.timeRecordYears,
    planYears: current.planYears,
    workOrderYears: current.workOrderYears,
    auditYears: current.auditYears,
    endedRecordYears: current.endedRecordYears,
    officialSubmissionYears: current.officialSubmissionYears,
    mileageYears: current.mileageYears,
  };
  // A field left out keeps its saved value, so a client that sets one period leaves the others.
  for (const field of Object.keys(years) as (keyof typeof years)[]) {
    if (!(field in body)) continue;
    const value = body[field];
    if (
      value !== null &&
      (typeof value !== 'number' ||
        !Number.isInteger(value) ||
        value < TIME_RECORD_YEARS_RANGE[0] ||
        value > TIME_RECORD_YEARS_RANGE[1])
    )
      return fail({ kind: 'invalid', field, reason: 'range' });
    years[field] = value;
  }
  // Decided receipts always have a period (ADR 0037 amendment): 1 to 30 years, never unset.
  let receiptYears = current.receiptYears;
  if ('receiptYears' in body) {
    if (!isReceiptYears(body['receiptYears']))
      return fail({ kind: 'invalid', field: 'receiptYears', reason: 'range' });
    receiptYears = body['receiptYears'];
  }
  // A coordinator's link to a person (ADR 0012 amendment of 7 December 2026): always set.
  let coordinatorLinkDays = current.coordinatorLinkDays;
  if ('coordinatorLinkDays' in body) {
    if (!isCoordinatorLinkDays(body['coordinatorLinkDays']))
      return fail({ kind: 'invalid', field: 'coordinatorLinkDays', reason: 'range' });
    coordinatorLinkDays = body['coordinatorLinkDays'];
  }
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const saved = await deps.retention.savePolicy(
    { ...years, receiptYears, coordinatorLinkDays },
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
    agencyInvoiceLines: 0,
    travelDays: 0,
    supplementHours: 0,
    teamWork: 0,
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

/*
 * Per-run limits. Deleting a row reads about five (the row, its indexes and its audit events),
 * so these keep the three sweeps together near 3,000 rows read, and the nightly run under the
 * 5,000-row guard. The capacity workload measures it.
 */
/** Shifts, absences, absence requests and revisions deleted per run, of each. */
export const PLANS_PER_SWEEP = 100;
/** Accepted snags deleted per run; each can still hold up to 6 photo objects (BC19). */
export const SNAGS_PER_SWEEP = 20;
/** Work orders deleted per run; each can still hold up to 20 photo objects. */
export const WORK_ORDERS_PER_SWEEP = 8;
/**
 * Material rows deleted per run, with their audit events (E1, ADR 0026), unless the installation
 * sets MATERIAL_ROWS_PER_NIGHT. An order is deleted only once its material is gone, so a full
 * order drains over a few nights within the free tier's row guard.
 */
export const MATERIAL_ROWS_PER_SWEEP = 12;
/** Old audit events looked at per run, after the stored cursor. */
export const AUDIT_WINDOW = 200;
/** Old sign-in and sweep records deleted per run, found directly by action. */
export const AUDIT_OCCURRENCES_PER_SWEEP = 150;
/** Ended or archived records deleted per run, of each kind; each is checked against several tables. */
export const ENDED_RECORDS_PER_SWEEP = 10;
/** Settled official submissions deleted per run, with their few audit events. */
export const SUBMISSIONS_PER_SWEEP = 100;
/** Trips deleted per run, with their few corrections and audit events. */
export const TRIPS_PER_SWEEP = 100;
/** Withholding checks deleted per run, each with its one audit event (ADR 0045). */
export const WITHHOLDING_CHECKS_PER_SWEEP = 100;
/** Payments to counterparties deleted per run, each with its few revisions and audit events. */
export const COUNTERPARTY_PAYMENTS_PER_SWEEP = 50;
/** Suppliers' invoices deleted per run, each with its few audit events (BC38). */
export const SUPPLIER_INVOICES_PER_SWEEP = 100;
/** Lending notes deleted per run, each with its few audit events (BC26). */
export const LENDING_NOTES_PER_SWEEP = 100;
export const ACCIDENTS_PER_SWEEP = 100;
/** Installed devices deleted in one night (BC56, ADR 0122). */
export const INSTALLED_DEVICES_PER_SWEEP = 500;

/**
 * Deletes plans, accepted work orders and audit events past the company's periods. Each kind
 * does nothing until its period is set, and records are deleted only once their whole period
 * has passed. Withholding checks always have a period, chosen on Company choices (7 years by
 * default, ADR 0045), counted to the end of a year; so do payments to counterparties. Bounded per run and safe to repeat; a
 * backlog drains over several nights. Records nothing on a night with no period set and no
 * check deleted.
 */
export async function sweepOldRecords(
  deps: RetentionDeps,
  now: string,
): Promise<RecordsSweepRecord | null> {
  const policy = await deps.retention.getPolicy();
  const years = {
    planYears: policy.planYears,
    workOrderYears: policy.workOrderYears,
    auditYears: policy.auditYears,
    endedRecordYears: policy.endedRecordYears,
    officialSubmissionYears: policy.officialSubmissionYears,
    mileageYears: policy.mileageYears,
  };
  const noPeriods = Object.values(years).every((value) => value === null);
  const [timeZone, choices] = await Promise.all([
    deps.companyTimeZone(),
    currentChoices(deps.choices),
  ]);
  const choiceYears: ChoiceYears = {
    withholdingCheckYears: choices.withholdingYears,
    counterpartyPaymentYears: choices.paymentYears,
    accidentYears: choices.accidentYears,
    sickPayListYears: choices.sickPayListYears,
    installedDeviceYears: choices.installerNoticeYears,
    privacyLogYears: choices.privacyLogYears,
    paymentHoldYears: choices.paymentHoldYears,
    productRecallYears: choices.productRecallYears,
  };
  const {
    withholdingCheckYears,
    counterpartyPaymentYears,
    accidentYears,
    sickPayListYears,
    installedDeviceYears,
    privacyLogYears,
    paymentHoldYears,
    productRecallYears,
  } = choiceYears;
  const today = localDateIn(new Date(now), timeZone);
  const cutoffs = recordCutoffs(today, years);

  // Plans and work orders first, so records they held on to can go in the same run.

  let plans: RecordsSweepRecord['plans'] = null;
  if (cutoffs.plans !== null)
    plans = await deps.retention.deleteOldPlans(
      cutoffs.plans,
      startOfLocalDay(cutoffs.plans, timeZone),
      KEPT_REVISIONS,
      PLANS_PER_SWEEP,
    );

  // Accepted snags (BC19, ADR 0040) under the work-order period, before the orders they name.
  let snags: RecordsSweepRecord['snags'] = null;
  if (cutoffs.workOrders !== null) {
    const beforeIso = startOfLocalDay(cutoffs.workOrders, timeZone);
    const old = await deps.retention.oldAcceptedSnags(beforeIso, SNAGS_PER_SWEEP);
    // Objects first, as for work orders: a failure leaves the rows for the next run.
    let objects = 0;
    for (const snag of old)
      for (const key of snag.objectKeys) {
        await deps.objects.delete(key);
        objects += 1;
      }
    const deleted =
      old.length === 0
        ? { snags: 0, changes: 0, photos: 0, auditEvents: 0 }
        : await deps.retention.deleteSnags(
            old.map((snag) => snag.id),
            beforeIso,
          );
    snags = { ...deleted, objects };
  }

  let workOrders: RecordsSweepRecord['workOrders'] = null;
  if (cutoffs.workOrders !== null) {
    const beforeIso = startOfLocalDay(cutoffs.workOrders, timeZone);
    const oldest = await deps.retention.oldAcceptedWorkOrders(beforeIso, WORK_ORDERS_PER_SWEEP);
    // Orders that still hold material lose some of it tonight and go on a later night.
    const draining = oldest.filter((order) => order.materials > 0).map((order) => order.id);
    const material =
      draining.length === 0
        ? { rows: 0, auditEvents: 0 }
        : await deps.retention.deleteMaterialsOf(
            draining,
            beforeIso,
            deps.materialRowsPerNight ?? MATERIAL_ROWS_PER_SWEEP,
          );
    const old = oldest.filter((order) => order.materials === 0);
    // Objects first: a failure here leaves the rows, so the next run tries the same orders again,
    // and deleting an object that is already gone is not an error.
    let objects = 0;
    for (const order of old)
      for (const key of order.objectKeys) {
        await deps.objects.delete(key);
        objects += 1;
      }
    const deleted =
      old.length === 0
        ? { workOrders: 0, changes: 0, photos: 0, materials: 0, signatures: 0, auditEvents: 0 }
        : await deps.retention.deleteWorkOrders(
            old.map((order) => order.id),
            beforeIso,
          );
    workOrders = {
      ...deleted,
      materials: deleted.materials + material.rows,
      auditEvents: deleted.auditEvents + material.auditEvents,
      objects,
    };
  }

  // Settled official submissions only; an unknown outcome is kept until it is settled.
  const officialSubmissions =
    cutoffs.officialSubmissions === null
      ? null
      : await deps.retention.deleteSettledSubmissions(
          startOfLocalDay(cutoffs.officialSubmissions, timeZone),
          SUBMISSIONS_PER_SWEEP,
        );

  // Trips past the mileage period, by their date; corrections and audit events go with them.
  const mileage =
    cutoffs.mileage === null
      ? null
      : await deps.retention.deleteOldTrips(cutoffs.mileage, TRIPS_PER_SWEEP);

  // Payments before the checks they rely on, so a check only a deleted payment held can go too.
  const counterpartyPayments = await deps.retention.deleteOldCounterpartyPayments(
    checkCutoffDay(today, counterpartyPaymentYears),
    COUNTERPARTY_PAYMENTS_PER_SWEEP,
  );
  // Suppliers' invoices by their day, past the same years as payments (ADR 0080).
  const supplierInvoices = await deps.retention.deleteOldSupplierInvoices(
    checkCutoffDay(today, counterpartyPaymentYears),
    SUPPLIER_INVOICES_PER_SWEEP,
  );
  // Withholding checks consulted before 1 January of the year that many years back. A project
  // archived before the ended-record cutoff that only a deleted check still named goes on a later
  // night, like everything else the ended records wait for.
  const withholdingChecks = await deps.retention.deleteOldWithholdingChecks(
    startOfLocalDay(checkCutoffDay(today, withholdingCheckYears), timeZone),
    WITHHOLDING_CHECKS_PER_SWEEP,
  );
  // Lending notes (BC26) whose last day is before the ended-record cutoff, or five years back
  // while that period is unset: a note about a person always has a period.
  const lendingNotes = await deps.retention.deleteOldLendingNotes(
    lendingNoteCutoff(today, years.endedRecordYears),
    LENDING_NOTES_PER_SWEEP,
  );
  // Accidents before 1 January of the year the company's years go back to: health data always has
  // a period, also while the log is switched off (BC37, ADR 0112). The sick-pay list likewise, by
  // the first day of each line (ADR 0141).
  const { accidentLog, sickPayClaims } = await deps.retention.deleteOldHealthRecords(
    checkCutoffDay(today, accidentYears),
    checkCutoffDay(today, sickPayListYears),
    today,
    ACCIDENTS_PER_SWEEP,
  );
  // Closed privacy requests and incidents, by the day they were closed (BC63, ADR 0119).
  const privacyLog = await deps.retention.deleteOldPrivacyLog(
    checkCutoffDay(today, privacyLogYears),
    ACCIDENTS_PER_SWEEP,
    checkCutoffDay(today, paymentHoldYears),
    checkCutoffDay(today, productRecallYears),
  );
  // Installed devices with a customer's contact facts, likewise (BC56, ADR 0122), and customers'
  // renovation loans by their last change, also while that choice is off (BC83, ADR 0148).
  const installedDevices = await deps.retention.deleteOldInstalledDevices(
    checkCutoffDay(today, installedDeviceYears),
    checkCutoffDay(today, RENOVATION_LOAN_YEARS),
    INSTALLED_DEVICES_PER_SWEEP,
  );
  if (noPeriods) {
    if (
      withholdingChecks.checks === 0 &&
      counterpartyPayments.payments === 0 &&
      supplierInvoices.invoices === 0 &&
      supplierInvoices.customerPaymentEntries === 0 &&
      supplierInvoices.bankruptcyFiles === 0 &&
      supplierInvoices.shortcomings === 0 &&
      lendingNotes.notes === 0 &&
      accidentLog.accidents === 0 &&
      sickPayClaims.claims === 0 &&
      privacyLog.entries === 0 &&
      privacyLog.paymentHolds === 0 &&
      privacyLog.recallNotices === 0 &&
      installedDevices.devices === 0 &&
      installedDevices.renovationLoans === 0
    )
      return null;
    const record: RecordsSweepRecord = {
      ended: null,
      officialSubmissions: null,
      mileage: null,
      plans: null,
      workOrders: null,
      snags: null,
      audit: null,
      withholdingChecks,
      counterpartyPayments,
      supplierInvoices,
      lendingNotes,
      accidentLog,
      sickPayClaims,
      privacyLog,
      installedDevices,
      years: {
        ...years,
        ...choiceYears,
      },
    };
    await deps.retention.recordRecordsSweep(record, now);
    return record;
  }

  // Ended records wait for a night when plans, work orders and submissions deleted nothing:
  // those may still refer to them, and one run never does all of it at full size.
  const plansDeleted =
    (plans?.shifts ?? 0) +
      (plans?.absences ?? 0) +
      (plans?.revisions ?? 0) +
      (plans?.absenceRequests ?? 0) +
      (plans?.crewMessages ?? 0) +
      (plans?.siteDiaryEntries ?? 0) +
      (plans?.weatherStops ?? 0) +
      (plans?.weekendNotices ?? 0) +
      (plans?.economicNotices ?? 0) >
      0 ||
    (workOrders?.workOrders ?? 0) > 0 ||
    (workOrders?.materials ?? 0) > 0 ||
    (snags?.snags ?? 0) > 0 ||
    (officialSubmissions?.submissions ?? 0) > 0 ||
    (officialSubmissions?.complianceEvidence ?? 0) > 0 ||
    (mileage?.trips ?? 0) > 0 ||
    withholdingChecks.checks > 0 ||
    counterpartyPayments.payments > 0;
  const ended =
    cutoffs.ended === null || plansDeleted
      ? null
      : await deps.retention.deleteEndedRecords(
          cutoffs.ended,
          startOfLocalDay(cutoffs.ended, timeZone),
          ENDED_RECORDS_PER_SWEEP,
        );

  const audit =
    cutoffs.audit === null
      ? null
      : await deps.retention.sweepAudit(
          startOfLocalDay(cutoffs.audit, timeZone),
          AUDIT_WINDOW,
          AUDIT_OCCURRENCES_PER_SWEEP,
        );

  const record: RecordsSweepRecord = {
    ended,
    officialSubmissions,
    mileage,
    plans,
    workOrders,
    snags,
    audit,
    withholdingChecks,
    counterpartyPayments,
    supplierInvoices,
    lendingNotes,
    accidentLog,
    sickPayClaims,
    privacyLog,
    installedDevices,
    years: {
      ...years,
      ...choiceYears,
    },
  };
  await deps.retention.recordRecordsSweep(record, now);
  return record;
}

/** The nightly retention run: spent sessions and invitations, old time records, then the rest. */
export async function retentionMaintenance(
  deps: RetentionDeps,
  now: string,
): Promise<{
  sessions: number;
  invitations: number;
  projectLinks: number;
  snagLinks: number;
  coordinatorLinks: number;
  agentProposals: number;
  time: SweepRecord | null;
  records: RecordsSweepRecord | null;
}> {
  const sessions = await deps.retention.deleteSpentSessions(now, 500);
  const graceStart = new Date(Date.parse(now) - INVITATION_GRACE_DAYS * 86_400_000).toISOString();
  const invitations = await deps.retention.deleteSpentInvitations(graceStart, 500);
  // Read-only project links (BC18) go the same number of days after they end.
  const graceDate = localDateIn(new Date(graceStart), await deps.companyTimeZone());
  const projectLinks = await deps.retention.deleteSpentProjectLinks(graceStart, graceDate, 500);
  // Read-only snag links (BC19) alike: 30 days after they end or their site was archived.
  const snagLinks = await deps.retention.deleteSpentSnagLinks(graceStart, graceDate, 500);
  // A coordinator's link to a person in Flie (BC23) the chosen days after the site was archived,
  // a year until the company chooses (ADR 0012 amendment of 7 December 2026).
  const linkDays = (await deps.retention.getPolicy()).coordinatorLinkDays;
  const coordinatorLinks = await deps.retention.clearSpentCoordinatorLinks(
    new Date(Date.parse(now) - linkDays * 86_400_000).toISOString(),
    now,
    500,
  );
  // An agent's proposal nobody decided (ADR 0071) loses its contents after 30 days; the bare
  // outcome of a decided one goes with the audit period.
  const timeZone = await deps.companyTimeZone();
  const auditCutoff = recordCutoffs(
    localDateIn(new Date(now), timeZone),
    await deps.retention.getPolicy(),
  ).audit;
  const agentProposals = await deps.retention.endAgentProposals(
    new Date(Date.parse(now) - PROPOSAL_DAYS * 86_400_000).toISOString(),
    auditCutoff === null ? null : startOfLocalDay(auditCutoff, timeZone),
    now,
    1000,
  );
  const time = await sweepOldTime(deps, now);
  // A night that deleted time records has used most of its row budget; the other sweeps wait for
  // a night without, so one run never does both at full size. A worker blocked by an unapproved
  // week deletes nothing, so it never holds them up.
  const timeDeleted = time !== null && time.events + time.timesheets + time.adjustments > 0;
  return {
    sessions,
    invitations,
    projectLinks,
    snagLinks,
    coordinatorLinks,
    agentProposals,
    time,
    records: timeDeleted ? null : await sweepOldRecords(deps, now),
  };
}
