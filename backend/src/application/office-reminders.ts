/**
 * What the Overview reminds the office of about money (BC66, BC69, BC70 and BC77; ADRs 0133 to
 * 0136): counts and days only, never a customer, a supplier or an amount. One call to the database
 * for all, so the Overview stays cheap. The paperwork that is still open (ADR 0171) comes along;
 * there a site is named, to link to it. Anyone but an administrator is refused.
 */
import type { LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import { checkCutoffDay } from '../domain/withholding-checks';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { answerThreshold } from './invoice-answers';
import { firstOpenDay } from './inspection-visits';
import {
  openPaperwork,
  type OpenPaperwork,
  type PaperworkFound,
  type PaperworkSources,
  type SitePaperwork,
} from './open-paperwork';
import type { WageClaim } from '../domain/wage-claims';
import type { OfficeRecordStore } from './office-records';
import { undeclaredSince } from './payment-holds';
import { MissingRecordKey, UnreadableRecord } from './sealed-records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** How many days ahead a supplier invoice or a claim is announced. */
export const DUE_WITHIN_DAYS = 7;
export const CLAIM_WITHIN_DAYS = 30;
/** After how many days without a look the Peppol provider's inbox is named. */
export const INBOX_DAYS = 7;

/** How far ahead the plan is read for the facilities on a site. */
export const PLAN_AHEAD_DAYS = 14;

/** A site with a facilities card and the people planned per day; the browser counts (BC80). */
export interface PlannedSite {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** People of other companies, as the office typed them. */
  readonly others: number;
  readonly planned: readonly { readonly date: LocalDate; readonly workers: number }[];
}

export interface OfficeReminders extends OpenPaperwork {
  /** Customer invoices past their due day, still open and not disputed; 0 while that is off. */
  readonly lateInvoices: number;
  /** Invoices on which a customer paid too much; 0 while that is off. */
  readonly overpaidInvoices: number;
  /** Quotations waiting for an answer whose day to ask again has come. */
  readonly quotationsToAsk: number;
  /** Supplier invoices still open and due within a week, or overdue. */
  readonly supplierInvoicesDue: number;
  /** The last days to enter a claim, for open files without one entered; none while that is off. */
  readonly claimDays: readonly LocalDate[];
  /**
   * The first last day of what an inspectorate asked and is still open (BC92, ADR 0159), within
   * the days a claim is announced or passed; null without one, while that is off or without a key.
   */
  readonly inspectionDay: LocalDate | null;
  /**
   * The days that letters came by which a creditor claims what the company owes, while the
   * declaration is still open (BC82, ADR 0158); none while that is off or without a key.
   */
  readonly undeclaredHolds: readonly LocalDate[];
  /**
   * The same for letters that claim a worker's wage (BC82, ADR 0250), without whose wage, and how
   * many of them nobody passed to the payroll office.
   */
  readonly undeclaredWageClaims: readonly LocalDate[];
  readonly wageClaimsToPass: number;
  /** Appliances in the maintenance register (BC57, ADR 0116); 0 while that is off. */
  readonly maintainedAppliances: number;
  /**
   * Pumping jobs of last year a return may be due for before 15 March and nobody checked yet (BC88,
   * ADR 0152); 0 from that day on, and while that is off.
   */
  readonly pumpingReturns: number;
  readonly plannedSites: readonly PlannedSite[];
  /** Approved receipts nobody recorded a repayment for (BC14, ADR 0037). */
  readonly receiptsToRepay: number;
  /**
   * Active workers whose first category is I or I A and still recent enough for a date of the
   * categories agreement to matter (BC35, ADR 0077); the browser works out the dates.
   */
  readonly starters: number;
  /** Letters still to send on public works, near or past their last day (BC43, ADR 0097). */
  readonly publicLetters: number;
  /** Advances on public contracts asked for 30 days ago or more, not received (BC81, ADR 0157). */
  readonly publicAdvances: number;
  /** Kinds of prevention document that ended, or end within 90 days without a next (BC37, ADR 0084). */
  readonly preventionDue: number;
  /** 1 when the external prevention service has to visit soon, or should have (BC107, ADR 0234). */
  readonly serviceVisit: number;
  /** Collective agreements the company added that end within 90 days, or just did (BC30, ADR 0074). */
  readonly ownAgreements: number;
  /** 1 when nobody looked for a week at what waits at the Peppol provider (BC38, ADR 0185). */
  readonly inboxUnread: number;
  /** Damage on deliveries of the last week without a letter to the carrier (BC116, ADR 0225). */
  readonly damagesToReport: number;
  /** Temporary layers of recycled material to take away before the acceptance (BC104, ADR 0229). */
  readonly layersToRemove: number;
  /** Supplier invoices neither approved nor contested for the days the company chose (BC124, ADR 0226). */
  readonly invoicesUnanswered: number;
  /** Projects with finished work of the last months that no issued invoice bills (BC96, ADR 0227). */
  readonly projectsToInvoice: number;
}

export interface OfficeReminderStore {
  read(days: {
    readonly today: LocalDate;
    /** Customer invoices issued before this day are no longer followed. */
    readonly invoicesSince: LocalDate;
    /** Supplier invoices recorded before this moment wait for an answer; empty while that is off. */
    readonly answerBefore: string;
    /** The company's, for the day of what was booked or accepted. */
    readonly timeZone: string;
  }): Promise<
    Omit<
      OfficeReminders,
      | 'inspectionDay'
      | 'undeclaredHolds'
      | 'undeclaredWageClaims'
      | 'wageClaimsToPass'
      | keyof OpenPaperwork
    > & {
      readonly paperwork: PaperworkFound;
    }
  >;
}

export interface OfficeReminderDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly officeReminders: OfficeReminderStore;
  readonly paperworkSources: PaperworkSources;
  readonly inspectionVisits: Parameters<typeof firstOpenDay>[0];
  readonly paymentHolds: Parameters<typeof undeclaredSince>[0];
  readonly wageClaims: Pick<OfficeRecordStore<WageClaim>, 'list'>;
}

/** The claims that still run; none without the right key, as their page then says so. */
async function runningWageClaims(
  store: OfficeReminderDeps['wageClaims'],
): Promise<readonly WageClaim[]> {
  try {
    return (await store.list()).filter(({ closedOn }) => closedOn === null);
  } catch (error: unknown) {
    if (error instanceof MissingRecordKey || error instanceof UnreadableRecord) return [];
    throw error;
  }
}

/** The return is due before 15 March (BC88, ADR 0152). */
export const pumpingSeason = (day: LocalDate): boolean => day.slice(5) < '03-15';

export async function readOfficeReminders(
  deps: OfficeReminderDeps,
  actor: Actor | null,
): Promise<Result<OfficeReminders>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'invoices:manage')) return fail({ kind: 'forbidden' });
  const [choices, day, timeZone] = await Promise.all([
    currentChoices(deps.choices),
    today(deps),
    deps.companyTimeZone(),
  ]);
  const { paperwork, ...found } = await deps.officeReminders.read({
    today: day,
    invoicesSince: checkCutoffDay(day, choices.paymentYears),
    answerBefore: answerThreshold(choices.invoiceAnswerDays, day, timeZone),
    timeZone,
  });
  const inspectionDay = choices.inspectionVisits ? await firstOpenDay(deps.inspectionVisits) : null;
  const wageClaims = choices.wageClaims ? await runningWageClaims(deps.wageClaims) : [];
  return ok({
    ...found,
    ...(await openPaperwork(paperwork, choices, deps.paperworkSources)),
    inspectionDay:
      inspectionDay !== null && inspectionDay <= addDays(day, CLAIM_WITHIN_DAYS)
        ? inspectionDay
        : null,
    undeclaredHolds: choices.paymentHolds ? await undeclaredSince(deps.paymentHolds) : [],
    undeclaredWageClaims: wageClaims
      .filter(({ declaredOn }) => declaredOn === null)
      .map(({ receivedOn }) => receivedOn)
      .sort(),
    wageClaimsToPass: wageClaims.filter(({ payrollOn }) => payrollOn === null).length,
    maintainedAppliances: choices.maintenanceRegister ? found.maintainedAppliances : 0,
    lateInvoices: choices.customerPayments ? found.lateInvoices : 0,
    overpaidInvoices: choices.customerPayments ? found.overpaidInvoices : 0,
    claimDays: choices.bankruptcyFiles ? found.claimDays : [],
    pumpingReturns: choices.pumpingLog && pumpingSeason(day) ? found.pumpingReturns : 0,
  });
}

export interface SiteReminderDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly sitePaperwork: (
    today: LocalDate,
    worksiteIds: readonly string[],
  ) => Promise<SitePaperwork>;
}

/**
 * What is still open on the sites a supervisor leads today (ADR 0171): waste papers, late snags and
 * pollution to report. Administrators read every site in `readOfficeReminders`, so they are refused here.
 */
export async function readSiteReminders(
  deps: SiteReminderDeps,
  actor: Actor | null,
): Promise<Result<SitePaperwork>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const day = await today(deps);
  const [choices, sites] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor'),
  ]);
  const none: SitePaperwork = {
    wasteReceipts: [],
    wasteRegister: [],
    lateSnags: [],
    pollution: [],
  };
  if (sites.length === 0) return ok(none);
  const found = await deps.sitePaperwork(day, sites);
  return ok({
    wasteReceipts: choices.wasteRegister ? found.wasteReceipts : [],
    wasteRegister: choices.wasteRegister ? found.wasteRegister : [],
    lateSnags: found.lateSnags,
    pollution: choices.pollutionLog ? found.pollution : [],
  });
}
