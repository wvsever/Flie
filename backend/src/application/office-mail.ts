/**
 * The weekly e-mail about the office's own dates (BC67, ADR 0137), through the permit reminders'
 * mailer (ADR 0052), to the company's own mailbox. Only while the company choice `officeMail` is
 * on and a mail provider is configured. The nightly run sends it on the first night of a week that
 * something asks for a look, and not again that week.
 */
import type { CompanySettings } from '../domain/company';
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  composeOfficeMail,
  officeTotal,
  paperworkCounts,
  type OfficeCounts,
} from '../domain/office-mail';
import { maintenanceDue, type DatedAppliance } from '../domain/maintenance-dates';
import {
  letterWaits,
  moreToiletsNeeded,
  starterDatesDue,
  tenderDatesDue,
  type DatedCategory,
} from '../domain/office-dates';
import {
  contractDaysDue,
  heldNeedsLook,
  type DatedContract,
  type DatedHeld,
} from '../domain/handover-dates';
import { contractNeedsLook, type RunningContract } from '../domain/contract-kinds';
import { driverCardDue } from '../domain/tachograph-dates';
import type { DriverCard } from '../domain/tachographs';
import { authorityLinesDue, termEndsSoon } from '../domain/public-term-dates';
import { mailLanguage } from '../domain/signature-mail';
import type { TenderFields } from '../domain/tenders';
import { requestOpen } from '../domain/worker-requests';
import { addDays } from '../domain/timesheets';
import { checkCutoffDay } from '../domain/withholding-checks';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Clock, Random } from './identity-ports';
import { answerThreshold } from './invoice-answers';
import { openVisitsDue, type OpenVisits } from './inspection-visits';
import { serviceDays, type ServiceFacts } from './long-service';
import type { MailSender } from './mail-ports';
import type { RunningTerm, WaitingContract } from './public-terms';
import { CLAIM_WITHIN_DAYS, pumpingSeason, type PlannedSite } from './office-reminders';
import { openPaperwork, type PaperworkFound, type PaperworkSources } from './open-paperwork';
import { undeclaredSince } from './payment-holds';
import { wageClaimWaits, type WageClaim } from '../domain/wage-claims';
import { MissingRecordKey, UnreadableRecord } from './sealed-records';
import { mailReminders, type LoggedReminder, type ReminderMailLog } from './reminder-mail';

/** As on the Overview (`office-reminder.ts`): a choice, not a legal period. */
const MAINTENANCE_DAYS = 30;

export type WaitingLetter = Parameters<typeof letterWaits>[0];

export interface OfficeMailOpen {
  readonly before: LoggedReminder | null;
  readonly counts: OfficeCounts;
  readonly paperwork: PaperworkFound;
  readonly tenders: readonly TenderFields[];
  /** Public works contracts under way (BC97), and those whose authority may be late (BC117). */
  readonly publicTerms: readonly RunningTerm[];
  readonly publicWaiting: readonly WaitingContract[];
  /** Letters about vehicle fines that are open or contested. */
  readonly letters: readonly WaitingLetter[];
  /** The open visits by an inspectorate; stored encrypted, so read only when they count. */
  readonly visits: OpenVisits;
  /** The open letters of creditors (BC82, ADR 0158); stored encrypted alike. */
  readonly claimLetters: Parameters<typeof undeclaredSince>[0];
  /** Workers' written requests (BC91, ADR 0156); stored encrypted alike. */
  requests(): Promise<Parameters<typeof requestOpen>[0][]>;
  /** Temporary contracts that are not over (BC121, ADR 0240); stored encrypted alike. */
  contracts(): Promise<readonly RunningContract[]>;
  /** Days of drivers' tachograph cards (BC119, ADR 0248); stored encrypted alike. */
  driverCards(): Promise<readonly DriverCard[]>;
  /** Letters that claim a worker's wage (BC82, ADR 0250); stored encrypted alike. */
  wageClaims(): Promise<readonly WageClaim[]>;
  /** Who may reach a number of years of service (BC126, ADR 0241); confirmed days are encrypted. */
  service(): Promise<ServiceFacts>;
  /** Appliances the company keeps in service, with their visits; none while it does not. */
  readonly appliances: readonly DatedAppliance[];
  /** Per active worker whose first category is I or I A and recent: every category recorded. */
  readonly starters: readonly (readonly DatedCategory[])[];
  /** People planned per day on sites with a facilities card. */
  readonly plannedSites: readonly Pick<PlannedSite, 'others' | 'planned'>[];
  /** Money held back that did not all come free yet. */
  readonly held: readonly DatedHeld[];
  /** Maintenance contracts that run and renew by themselves or promise visits. */
  readonly agreements: readonly DatedContract[];
}

/** The log, by the Monday of the week. */
export interface OfficeMailLog extends ReminderMailLog<LocalDate, LoggedReminder> {
  /**
   * The week's e-mail, when there is one, and what asks for a look today, in one read. Customer
   * invoices issued before `invoicesSince` are no longer followed; supplier invoices recorded
   * before `answerBefore` wait for an answer (BC124), none while it is empty.
   */
  open(
    week: LocalDate,
    today: LocalDate,
    invoicesSince: LocalDate,
    answerBefore?: string,
    timeZone?: string,
  ): Promise<OfficeMailOpen>;
}

export interface OfficeMailDeps {
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  readonly paperworkSources: PaperworkSources;
  readonly log: OfficeMailLog;
  readonly mail: MailSender | null;
  readonly company: () => Promise<CompanySettings | null>;
  readonly clock: Clock;
  readonly random: Random;
  /** How many e-mails this run may still send. */
  readonly limit: number;
}

export type OfficeMailRun =
  | { readonly run: 'off' | 'no-mail' | 'sent-this-week' | 'nothing-due' }
  | { readonly run: 'done'; readonly sent: number; readonly failed: number };

/** The Monday of the week a day lies in. */
export function weekStart(day: LocalDate): LocalDate {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
  return date.toISOString().slice(0, 10);
}

/** How many encrypted records count; none without the right key, as their page then says so. */
async function counted<T>(
  read: () => Promise<readonly T[]>,
  counts: (record: T) => boolean,
): Promise<number> {
  try {
    return (await read()).filter(counts).length;
  } catch (error: unknown) {
    if (error instanceof MissingRecordKey || error instanceof UnreadableRecord) return 0;
    throw error;
  }
}

/** Counts only, so the log names nothing. */
export async function sendOfficeMail(deps: OfficeMailDeps): Promise<OfficeMailRun> {
  const choices = await currentChoices(deps.choices);
  if (!choices.officeMail) return { run: 'off' };
  const { mail } = deps;
  if (mail === null) return { run: 'no-mail' };
  const company = await deps.company();
  const timeZone = company?.timezone ?? 'Europe/Brussels';
  const today = localDateIn(new Date(deps.clock.now()), timeZone);
  const week = weekStart(today);
  const found = await deps.log.open(
    week,
    today,
    checkCutoffDay(today, choices.paymentYears),
    answerThreshold(choices.invoiceAnswerDays, today, timeZone),
    timeZone,
  );
  const { before } = found;
  if (before?.state === 'sent') return { run: 'sent-this-week' };
  const counts: OfficeCounts = {
    ...found.counts,
    ...paperworkCounts(await openPaperwork(found.paperwork, choices, deps.paperworkSources)),
    lateInvoices: choices.customerPayments ? found.counts.lateInvoices : 0,
    overpaidInvoices: choices.customerPayments ? found.counts.overpaidInvoices : 0,
    claims: choices.bankruptcyFiles ? found.counts.claims : 0,
    pumping: choices.pumpingLog && pumpingSeason(today) ? found.counts.pumping : 0,
    tenders: found.tenders.reduce((sum, tender) => sum + tenderDatesDue(tender, today), 0),
    publicTerms: found.publicTerms.filter((term) => termEndsSoon(term, today)).length,
    publicAuthority: found.publicWaiting.reduce(
      (sum, contract) => sum + authorityLinesDue(contract, today),
      0,
    ),
    letters: choices.vehicleLetters
      ? found.letters.filter((letter) => letterWaits(letter, today)).length
      : 0,
    visits: choices.inspectionVisits
      ? await openVisitsDue(found.visits, addDays(today, CLAIM_WITHIN_DAYS))
      : 0,
    // Every one counts: its last day is at most some weeks away, or passed.
    declarations: choices.paymentHolds ? (await undeclaredSince(found.claimLetters)).length : 0,
    maintenance: choices.maintenanceRegister
      ? found.appliances.reduce(
          (sum, appliance) => sum + maintenanceDue(appliance, addDays(today, MAINTENANCE_DAYS)),
          0,
        )
      : 0,
    starters: found.starters.reduce((sum, values) => sum + starterDatesDue(values, today), 0),
    requests: choices.workerRequests ? await counted(() => found.requests(), requestOpen) : 0,
    temporaryContracts: choices.temporaryContracts
      ? await counted(
          () => found.contracts(),
          (contract) => contractNeedsLook(contract, today),
        )
      : 0,
    wageClaims: choices.wageClaims ? await counted(() => found.wageClaims(), wageClaimWaits) : 0,
    driverCards: choices.driverCards
      ? await counted(
          () => found.driverCards(),
          (card) => driverCardDue(card, today),
        )
      : 0,
    longService: choices.longService
      ? await counted(
          async () => serviceDays(await found.service(), today),
          () => true,
        )
      : 0,
    sitePower: choices.sitePower ? found.counts.sitePower : 0,
    closures: choices.leaveBalance ? found.counts.closures : 0,
    notices: choices.installerNotices ? found.counts.notices : 0,
    repairs: choices.afterSales ? found.counts.repairs : 0,
    held: found.held.filter((amount) => heldNeedsLook(amount, today)).length,
    agreements: choices.maintenanceRegister
      ? found.agreements.reduce((sum, contract) => sum + contractDaysDue(contract, today), 0)
      : 0,
    toilets: found.plannedSites.filter(({ planned, others }) => moreToiletsNeeded(planned, others))
      .length,
  };
  if (officeTotal(counts) === 0) return { run: 'nothing-due' };
  const result = await mailReminders({
    due: [week],
    // Read above already: the nightly run counts its database calls.
    log: Object.assign(Object.create(deps.log) as OfficeMailLog, {
      find: () => Promise.resolve(before),
    }),
    mail,
    clock: deps.clock,
    random: deps.random,
    limit: deps.limit,
    keyPrefix: 'office-mail',
    compose: () =>
      Promise.resolve(
        composeOfficeMail(mailLanguage(company?.locale), company?.displayName ?? 'Flie', counts),
      ),
  });
  return { run: 'done', ...result };
}
