/**
 * Retention of internal time records (REL1). The company chooses how many
 * whole years to keep them, from its own legal duty; until it does, nothing
 * is deleted. Only whole approved weeks are deleted, and only whole sessions,
 * so what remains always reads the same as before.
 */
import type { LocalDate } from './dates';
import { weekStart } from './timesheets';
import type { EventType } from './time';

export const TIME_RECORD_YEARS_RANGE = [1, 30] as const;

/** Spent invitations and their state stay visible this long before they are deleted. */
export const INVITATION_GRACE_DAYS = 30;

/**
 * A site's link from its coordinator to a person in Flie (BC23, ADR 0046 amendment of
 * 6 December 2026) is cleared this long after the site was archived; the coordinator's company
 * and the dates stay with the site under ended-record retention. Since the ADR 0012 amendment of
 * 7 December 2026 the company chooses the days under Settings → Record retention, within the
 * range below; this is the default until it does, and also the longest: a longer period would
 * keep personal data beyond what the owner accepted (D-a7dc4e58) and needs the owner.
 */
export const COORDINATOR_LINK_DAYS = 365;
export const COORDINATOR_LINK_DAYS_RANGE = [1, COORDINATOR_LINK_DAYS] as const;

/** Whether a value is a whole number of days the coordinator's link may be kept for. */
export function isCoordinatorLinkDays(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= COORDINATOR_LINK_DAYS_RANGE[0] &&
    value <= COORDINATOR_LINK_DAYS_RANGE[1]
  );
}

/** The same calendar day `years` earlier; 29 February becomes 28 February. */
export function yearsBefore(date: LocalDate, years: number): LocalDate {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  const year = y - years;
  const lastDay = new Date(Date.UTC(year, m, 0)).getUTCDate();
  return `${String(year).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(Math.min(d, lastDay)).padStart(2, '0')}`;
}

/**
 * The first week still kept: every week that starts before it ended more than
 * `years` years before `today`.
 */
export function firstKeptWeek(today: LocalDate, years: number): LocalDate {
  return weekStart(yearsBefore(today, years));
}

export interface RetentionEvent {
  readonly sequence: number;
  readonly type: EventType;
  readonly occurredAt: string;
}

export interface RetentionInput {
  /** From firstKeptWeek. */
  readonly firstKeptWeek: LocalDate;
  /** One worker's oldest recorded events before the first kept week, by sequence. */
  readonly events: readonly RetentionEvent[];
  /** True when more old events exist than were read. */
  readonly more: boolean;
  /** When each event added by a reviewer before the first kept week happened. */
  readonly addedAt: readonly string[];
  /** The worker's weeks, before the first kept week, whose timesheet is approved. */
  readonly approvedWeeks: ReadonlySet<LocalDate>;
  /** The company's week of an instant. */
  readonly weekOf: (instant: string) => LocalDate;
}

export interface RetentionPlan {
  /** Delete recorded events up to and including this sequence; null deletes none. */
  readonly throughSequence: number | null;
  /** Delete approved weeks, and reviewers' added events, before this week. */
  readonly beforeWeek: LocalDate;
  /** True when a week that is not approved stops deletion before the first kept week. */
  readonly blocked: boolean;
}

const earlier = (a: LocalDate, b: LocalDate): LocalDate => (a < b ? a : b);

/** Which of one worker's old records may go now. Pure, so the rules are tested without a database. */
export function planTimeRetention(input: RetentionInput): RetentionPlan {
  const { events, weekOf, approvedWeeks } = input;
  let boundary = input.firstKeptWeek;
  // A week with time in it that is not approved stops deletion there.
  for (const at of input.addedAt) {
    const week = weekOf(at);
    if (!approvedWeeks.has(week)) boundary = earlier(boundary, week);
  }
  for (const event of events) {
    const week = weekOf(event.occurredAt);
    if (event.type === 'start' && !approvedWeeks.has(week)) boundary = earlier(boundary, week);
  }
  const blocked = boundary < input.firstKeptWeek;
  // The rest of the last week read may not have been read.
  const last = events.at(-1);
  if (input.more && last !== undefined) boundary = earlier(boundary, weekOf(last.occurredAt));

  // Delete whole sessions only: up to the last stop before the boundary. If the next session
  // started before the boundary but carries on past it, keep its whole week and look again.
  for (;;) {
    let through: number | null = null;
    for (const event of events) {
      if (weekOf(event.occurredAt) >= boundary) break;
      if (event.type === 'stop') through = event.sequence;
    }
    const after = events.find((event) => event.sequence > (through ?? 0));
    if (after !== undefined && weekOf(after.occurredAt) < boundary) {
      boundary = weekOf(after.occurredAt);
      continue;
    }
    return { throughSequence: through, beforeWeek: boundary, blocked };
  }
}

/**
 * Retention of plans, accepted work orders and audit events. Each has its own
 * period in whole years, chosen by the company; while a period is unset
 * nothing of that kind is deleted. A record goes only once its whole period
 * has passed: a shift on the cutoff day itself is still kept.
 */
export type RecordKind =
  'plans' | 'workOrders' | 'audit' | 'ended' | 'officialSubmissions' | 'mileage';

export interface RecordYears {
  readonly planYears: number | null;
  readonly workOrderYears: number | null;
  readonly auditYears: number | null;
  /**
   * Ended engagements and assignments, archived worksites and projects, former workers
   * without a login, and deactivated customers with their customer visits (BC18): how long
   * they are kept after they ended, were archived or deactivated.
   */
  readonly endedRecordYears: number | null;
  /** Settled official attendance submissions (received or rejected), after their last change. */
  readonly officialSubmissionYears: number | null;
  /** Vehicle trips and their corrections, after the trip's date (E3, ADR 0021). */
  readonly mileageYears: number | null;
}

/** Records dated before this day are past their period; null keeps everything. */
export function recordCutoff(today: LocalDate, years: number | null): LocalDate | null {
  return years === null ? null : yearsBefore(today, years);
}

export function recordCutoffs(
  today: LocalDate,
  years: RecordYears,
): Readonly<Record<RecordKind, LocalDate | null>> {
  return {
    plans: recordCutoff(today, years.planYears),
    workOrders: recordCutoff(today, years.workOrderYears),
    audit: recordCutoff(today, years.auditYears),
    ended: recordCutoff(today, years.endedRecordYears),
    officialSubmissions: recordCutoff(today, years.officialSubmissionYears),
    mileage: recordCutoff(today, years.mileageYears),
  };
}

/**
 * Audit actions that record an occurrence, not the state of a record: sign-ins and the
 * nightly sweeps' own counts. They go once the audit period has passed.
 */
export const AUDIT_OCCURRENCE_ACTIONS = [
  'session.created',
  'retention.sweep',
  'retention.records-sweep',
] as const;

/**
 * Resource types whose audit events go once the audit period has passed and the record they
 * describe no longer exists. Every other type is kept: time records and timesheets are covered
 * by time-record retention, and company, policy and person events (exports and erasures)
 * are what explains the installation's current state.
 */
export const AUDIT_RECORD_TYPES = [
  'user',
  'invitation',
  'employer',
  'worker',
  'engagement',
  'project',
  'worksite',
  'assignment',
  // The mark that weeks were given to payroll (BC53, ADR 0199), while its first week has approvals.
  'payroll-week',
  'shift',
  'absence',
  'absence-request',
  'schedule',
  'work-order',
  'work-order-material',
  'time-event',
  'declaration',
  'official-submission',
  'vehicle',
  'vehicle-assignment',
  'trip',
  // Read-only project links (BC18): their events go once the link itself is deleted.
  'project-link',
  'handover-share',
  // The company's agents (ADR 0071) are kept; their proposals go after the audit period.
  'agent',
  'agent-proposal',
  'customer',
  'customer-invitation',
  'customer-access',
  'visit',
  'visit-flag',
  // Low-emission zones (BC21): a zone is never deleted, so its events stay; a kept exception's
  // and a day pass's events go once the record does.
  'low-emission-zone',
  'low-emission-exception',
  'low-emission-day-pass',
  'low-emission-derogation',
  // Crew messages (BC20): their events go with the message under plan retention.
  'crew-message',
  // Site diary entries (BC7, ADR 0051): their events go with the entry under plan retention.
  'site-diary',
  // Weather stops (BC6, ADR 0091): their events go with the stop under plan retention.
  'weather-stop',
  // Notices of weekend work (BC22, ADR 0044): their events go with the letter the same way.
  'weekend-notice',
  'calendar-entry',
  // Snags (BC19): their events go with the snag under work-order retention.
  'snag',
  // Read-only snag links (BC19): their events go once the link itself is deleted.
  'snag-link',
  // Site permits (BC16): their events go once the permit itself is deleted.
  'site-permit',
  'site-safety-record',
  'equipment-inspection',
  'company-paper',
  'company-paper-copy',
  'office-task',
  'office-line-day',
  'office-tick',
  'tool',
  'worker-item',
  'damage-file',
  'vehicle-load',
  'vehicle-cost',
  'own-premise',
  'premise-check',
  'pay-line',
  'pay-day',
  'headcount-tick',
  'fire-part',
  'fire-drill',
  'term-request',
  'project-reference',
  'dust-kind',
  'vehicle-card',
  'heat-pump-model',
  'work-rules-copy',
  'work-rules-change',
  'work-rules-item',
  'prevention-notice',
  'prevention-service-year',
  // Tachographs (BC119) and own equipment in another EU country (BC122), ADRs 0248 and 0249.
  'vehicle-tachograph',
  'equipment-abroad',
  // Hazardous products (BC49) and waste removals (BC52): their events go once the row is gone.
  'hazardous-product',
  'waste-removal',
  'accident',
  // Appliances in service (BC57, ADR 0116): their events, visits' included, go with them.
  'maintained-appliance',
  // The state of the street and neighbours, and access notices (BC54, ADR 0127).
  'condition-round',
  'access-notice',
  // Pollution (BC84), signs (BC87) and pumping (BC88), ADRs 0150 to 0152.
  'pollution-event',
  'pollution-notice',
  'sign-record',
  // Letters to the neighbours and signs for parking places (BC103, BC123), and site power (BC112).
  'street-record',
  'site-power',
  'pumping-job',
  'pumping-reading',
  // Letters about a vehicle's fines (BC60, ADR 0128).
  'vehicle-letter',
  // Files for a claim in a bankruptcy (BC77, ADR 0136).
  'bankruptcy-file',
  // Files about a party who does not deliver (BC86, ADR 0146).
  'shortcoming',
  // Letters that a creditor claims what the company owes (BC82, ADR 0158).
  'payment-hold',
  // Whom the company told about a faulty product (BC106, ADR 0228).
  'recall-notice',
  // Visits by an inspectorate (BC92, ADR 0159).
  'inspection-visit',
  // Complaints after handover (BC64), money held back (BC68) and maintenance contracts (BC76).
  'after-sales-file',
  'letter-mail',
  'held-amount',
  'maintenance-contract',
  // The office's registers about workers (ADRs 0141 to 0144).
  'sick-pay-claim',
  'leave-allowance',
  'training',
  'apprentice',
  // Encrypted records about workers (ADRs 0154 to 0156, and BC6's notice numbers).
  'flexi-job',
  'student-contract',
  'worker-request',
  'weather-notice-number',
  // Papers beside an engagement (ADR 0202) and people at a company (ADR 0203), encrypted too.
  'dimona-reference',
  'permit-renewal',
  // The answers of the nine-points sheet (BC85, ADR 0212).
  'nine-points',
  'fitness-decision',
  'away-stay',
  'wage-claim',
  'competent-person',
  'scaffold-inspection',
  'prevention-contact',
  'contract-kind',
  'long-service',
  'driver-card',
  'working-partner',
  'company-contact',
  // Expense receipts (BC14, ADR 0037): their events go with them, and after them once the
  // audit period has passed.
  'expense-receipt',
  // Purchases (BC13, ADR 0086): their events go with them, as an expense receipt's do.
  'purchase-request',
  'purchase-order',
  'purchase-delivery',
  // Withholding checks (BC3, ADR 0045): their events go with them after the chosen years.
  'withholding-check',
  // Payments to counterparties (BC3, ADR 0053 amendment): their events go with them.
  'counterparty-payment',
  // Invoices received from suppliers (BC38, ADR 0080), likewise.
  'supplier-invoice',
  // Working-time arrangements (BC22, ADR 0044): their events go once the arrangement is removed
  // and the audit period has passed.
  'working-time-arrangement',
  // Wage categories (BC35, ADR 0077), likewise.
  'wage-category',
  'travel-day',
  // Hours with a supplement and own tools (BC35, ADR 0118), likewise.
  'supplement-hours',
  // The log of privacy requests and incidents (BC63, ADR 0119).
  'privacy-log',
  'own-tools',
  'team-work-day',
  // The work rules' hours (BC41, ADR 0063): their events go once the value is removed and the
  // audit period has passed.
  'work-rules-hours',
  // A vehicle's papers (BC45, ADR 0049): their events go once the paper itself is deleted.
  'vehicle-paper',
  // Lending notes (BC26, ADR 0047 amendment): their events go once the note is deleted.
  'lending-note',
  // A new worker's welcome and an agency worker's workstation sheet (BC44, ADR 0065): their
  // events go once the record, which goes with its engagement, is deleted.
  'welcome-record',
  'workstation-sheet',
  // Quotations (B1, ADR 0067): never deleted in the first slice, so their events stay; once a
  // later slice deletes them, the events go with them after the audit period.
  // One list of tax codes since migration 0101; the older name stays for the events before it.
  'tax-code',
  'quotation-tax-code',
  'quotation',
  'quotation-revision',
  // Invoices (B3, ADR 0068): an issued invoice is never deleted by Flie, so its events stay; a
  // discarded draft's and a removed line's events go after the audit period.
  'invoice',
  'invoice-line',
] as const;

export type AuditRecordType = (typeof AUDIT_RECORD_TYPES)[number];

/**
 * Of the schedule revisions, the newest ones are always kept, whatever their age: workers'
 * plans and what changed are read from them.
 */
export const KEPT_REVISIONS = 2;
