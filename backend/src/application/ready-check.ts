/**
 * What the ready-to-start check reads (BC11, ADR 0032, amendment of 3 December 2026), in one
 * answer per day: the shifts planned that day with the planned workers' engagement that day,
 * their dossier entries the check uses, the planned sites and their permits. The check itself is
 * worked out in the browser; this read only decides what the caller may see.
 *
 * An administrator reads the draft plan for every site. A supervisor reads the published plan,
 * the one the crew was told, and only for the sites they supervise on that day: the scope comes
 * from their own assignments, never from the request. Of the dossier a supervisor sees only what
 * the check needs, for the people planned at those sites: the kind, the name of a qualification
 * and the first and last day; never a reference, a country, a note or who checked it. Of the
 * safety records (BC8, ADR 0039) only the kind and its days, with the planned sites' required
 * kinds; never the issuer, reference or reason for an exemption. An administrator, who reads the
 * whole dossier anyway, also gets an A1 entry's issuing country (BC28, ADR 0048), and, for each
 * own worker planned that day on a site outside Belgium, the days planned or worked on sites
 * outside Belgium since the window's first month (ADR 0048 amendment of 7 December 2026); the
 * browser counts the months. A supervisor gets neither.
 * The planned sites' prior notice and coordination facts (BC23, ADR 0046 amendment of
 * 7 December 2026) come without the notice's reference, the coordinator's company or any linked
 * person: the browser needs only what decides and dates the advice, and whether a notice and an
 * appointment are recorded.
 * Of the work orders planned that day (BC27, ADR 0069) only those marked as mechanical ground
 * works, in the same scope, with their site's region and whether a plans-received day is
 * recorded; never the day, the KLIP reference or a finding. Of the orders near a transport
 * pipeline planned in the two weeks from that day (ADR 0090), which steps have a day recorded.
 * An administrator also gets the sites whose first planned day is still ahead, with their permits,
 * for the countdown of notices before a start (amendment of 24 December 2026).
 * Of the hazardous products recorded for the planned sites (BC49, ADR 0114) only the name and whether
 * they contain diisocyanates, where the answer is yes or unknown.
 * Of the facilities card (BC80, ADR 0149) only who gives first aid and from which day.
 * Of a temporary electricity connection (BC112, ADR 0247) only the day of its last check.
 * Of the installed equipment (BC56, ADR 0122) an administrator gets the orders in Brussels, or on a
 * site without a region, whose equipment has no day the network operator was told.
 * Workers are refused. Only today and tomorrow, in the company's time zone, can be read.
 */
import { apprenticeDayNotes, type ApprenticeDayNote } from '../domain/apprentice-day';
import type { Apprentice } from '../domain/apprentices';
import type { OfficeRecordStore } from './office-records';
import {
  isActiveOn,
  isLocalDate,
  localDateIn,
  startOfLocalDay,
  type LocalDate,
} from '../domain/dates';
import type { PermitRenewal } from '../domain/engagement-papers';
import { diffShifts, type PlannedShift } from '../domain/planning';
import { hasPermission } from '../domain/roles';
import type { SitePermit } from '../domain/site-permits';
import { HOME_COUNTRY, type SiteRegion, type Worksite } from '../domain/sites';
import { effectiveEvents } from '../domain/time';
import { addDays, weekStart } from '../domain/timesheets';
import { readyRisks, type ReadyRisk, type RiskyWorkStore } from './risky-work';
import { removalChosen } from './asbestos-check';
import type { AsbestosCheckStore, PlannedRemoval } from './asbestos-check-ports';
import type { ChainStore } from './chain';
import { openWithdrawals, type ContractCheckStore, type OpenWithdrawal } from './contract-checks';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import { limosaSeenDays, type DossierStore } from './dossier';
import type { FirePermissionStore, PlannedFireWork } from './fire-permissions';
import type { GroundWorksStore, PipelineWorks } from './ground-works-ports';
import { readyProducts, type HazardousProductStore, type ReadyProduct } from './hazardous-products';
import type { Actor } from './identity-ports';
import type { InstalledDeviceStore, UntoldDevices } from './installed-devices';
import type { PlanningStore } from './planning-ports';
import {
  firstDayPerWorker,
  type FirstSiteDay,
  type SafetyStore,
  type SiteRequirements,
  type SiteTemporaryMobile,
} from './safety';
import { fail, ok, type Result } from './result';
import type { SiteCoordinationStore } from './site-coordination';
import type { ConditionStart, SiteConditionStore } from './site-condition';
import type { ReadyPower } from '../domain/site-power';
import type { SiteFacilitiesStore, SiteFirstAid } from './site-facilities';
import type { SitePermitStore } from './site-permits';
import { today } from './sites';
import type { TimesheetDeps } from './timesheets';
import { engagementWelcome, type EngagementWelcome, type WelcomeStore } from './welcome';
import type { WorkOrderStore } from './work-order-ports';

export interface ReadyCheckDeps extends TimesheetDeps {
  readonly planning: PlanningStore;
  readonly dossier: DossierStore;
  readonly permits: SitePermitStore;
  readonly safety: SafetyStore;
  readonly welcome: WelcomeStore;
  readonly workOrders: WorkOrderStore;
  readonly groundWorks: GroundWorksStore;
  readonly firePermissions: FirePermissionStore;
  readonly choices: CompanyChoicesStore;
  readonly coordination: SiteCoordinationStore;
  readonly chain: ChainStore;
  readonly products: HazardousProductStore;
  readonly condition: Pick<SiteConditionStore, 'startFacts'>;
  readonly contractChecks: Pick<ContractCheckStore, 'openWithdrawals'>;
  readonly facilities: Pick<SiteFacilitiesStore, 'firstAid'>;
  readonly power: ReadyPowerReader;
  readonly devices: Pick<InstalledDeviceStore, 'untoldOn'>;
  readonly asbestos: Pick<AsbestosCheckStore, 'removalsOn'>;
  readonly apprentices: Pick<OfficeRecordStore<Apprentice>, 'list'>;
  readonly papers: EngagementPapersReader;
  readonly risks: RiskyWorkStore;
}

/**
 * A company hired directly on the project of a planned Flemish site, whose contract covers the
 * day and whose statement or documents have no day recorded (BC36, ADR 0031 amendment of
 * 23 December 2026). The browser says which are asked for; nothing here is a block.
 */
export interface ReadyChainCheck {
  readonly partyId: string;
  readonly name: string;
  /** The planned Flemish sites of its project; the check names the company once. */
  readonly worksiteIds: readonly string[];
  readonly statementReceived: boolean;
  /** Complete, or reported missing. */
  readonly documentsSettled: boolean;
}

/** The dossier kinds the check reads. */
const KINDS: ReadonlySet<string> = new Set(['limosa', 'a1', 'qualification']);

/** The recorded days about the renewal of a planned worker's permit (BC36, ADR 0202). */
export type ReadyRenewal = Pick<PermitRenewal, 'workerId' | 'askedOn' | 'temporaryUntil'>;

export interface EngagementPapers {
  /** False without the installation's key: then nobody could record a reference. */
  readonly canRecord: boolean;
  /** The engagements with a Dimona reference recorded. */
  readonly withDimona: ReadonlySet<string>;
  readonly renewals: readonly ReadyRenewal[];
  /** The workers whose health decision on file asks the office for a look; never the outcome (ADR 0210). */
  readonly fitnessLook: readonly string[];
}
/** Temporary connections without a check in the last year (BC112, ADR 0247). */
export interface ReadyPowerReader {
  unchecked(worksiteIds: readonly string[], date: LocalDate): Promise<ReadyPower[]>;
}
export interface EngagementPapersReader {
  onEngagements(engagementIds: readonly string[], day: LocalDate): Promise<EngagementPapers>;
}

export interface ReadyShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

export interface ReadyWorker {
  readonly id: string;
  readonly displayName: string;
  readonly active: boolean;
  /** Only the engagements that cover the day. */
  readonly engagements: readonly {
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly postingStatus: 'unknown' | 'domestic' | 'posted' | 'exempt';
    /**
     * Whether the employer is the company itself (amendment of 4 December 2026): its own
     * employees raise no posting question, even on an engagement recorded before new ones
     * started as domestic.
     */
    readonly ownCompany: boolean;
    /**
     * The day the company saw this posted worker's Limosa receipt; absent when none is recorded
     * or the company's choice is off (ADR 0031 amendment of 23 December 2026).
     */
    readonly limosaSeenOn?: string;
  }[];
}

export interface ReadyDocument {
  readonly workerId: string;
  readonly kind: string;
  readonly label: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
  /**
   * For an A1 entry, to administrators only (BC28, ADR 0048): the issuing country, so the check
   * can ask whether an own worker planned on a site outside Belgium has a Belgian A1 that day.
   */
  readonly issuingCountry?: string | null;
}

/** A safety record as the check reads it (BC8, ADR 0039): the kind and its days only. */
export interface ReadySafetyRecord {
  readonly workerId: string;
  readonly kind: string;
  readonly obtainedOn: string;
  readonly validUntil: string | null;
}

/**
 * A work order planned that day and marked as mechanical ground works (BC27, ADR 0069), not yet
 * accepted. Whether the note "no plans recorded as received" applies is worked out in the browser.
 */
export interface ReadyGroundWorks {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** The site's region; null when nobody recorded it, so the rule stays unknown. */
  readonly region: SiteRegion | null;
  /** The site's country (BC28): a site outside Belgium has no region, and KLIP does not apply. */
  readonly country: string;
  readonly plansReceived: boolean;
}

/** A work order planned that day with no settled answer on asbestos (BC48, ADR 0096). */
export interface ReadyAsbestos {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly doubt: boolean;
}

/** Three working days, whatever weekends and public holidays fall between them (ADR 0090). */
export const PIPELINE_LOOKAHEAD_DAYS = 14;

/** The longest term read is four weeks; a month more, so a line shows before it is due. */
export const START_LOOKAHEAD_DAYS = 60;

/**
 * An open site in Belgium with a recorded region, first planned after today, with the permits
 * recorded for it. The browser works out which notice is due by when, as advice.
 */
export interface ComingStart {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly region: SiteRegion;
  /** The first day anyone is planned there in the draft; nobody was planned before it. */
  readonly firstOn: string;
  readonly permits: readonly SitePermit[];
  /** Only while the company records the state of the street and neighbours (BC54, ADR 0127). */
  readonly condition?: ConditionStart;
}

/** A planned site's coordination facts as the check reads them (BC23, ADR 0046 amendment). */
export interface ReadyCoordination {
  readonly worksiteId: string;
  readonly startsOn: string | null;
  readonly surface: string | null;
  readonly annexV: boolean | null;
  readonly riskActivities: readonly string[] | null;
  readonly riskActivityDays: Readonly<Partial<Record<string, number>>> | null;
  readonly workingDays: number | null;
  readonly peakWorkers: number | null;
  readonly manDays: number | null;
  readonly contractors: number | null;
  readonly noticeSentOn: string | null;
  readonly coordinatorAppointedOn: string | null;
}

/**
 * A day an own worker was planned, or worked in a week approved now, on a site outside Belgium
 * (BC28, ADR 0048 amendment of 7 December 2026). Only the country, never the site or the hours.
 */
export interface AbroadDay {
  readonly workerId: string;
  readonly country: string;
  readonly date: string;
  readonly source: 'planned' | 'worked';
}

export interface ReadyCheckAnswer {
  readonly date: string;
  /** Which plan was read: the draft (administrators) or the latest published one (supervisors). */
  readonly plan: 'draft' | 'published';
  /** For the draft: whether it differs from the published plan. Always false for 'published'. */
  readonly unpublished: boolean;
  readonly shifts: readonly ReadyShift[];
  readonly workers: readonly ReadyWorker[];
  readonly documents: readonly ReadyDocument[];
  readonly worksites: readonly Worksite[];
  readonly permits: readonly SitePermit[];
  /** The planned workers' safety records and the planned sites' required kinds (BC8). */
  readonly safety: {
    readonly qualifications: readonly ReadySafetyRecord[];
    readonly requirements: readonly SiteRequirements[];
    /** The planned sites' temporary or mobile answers (ADR 0039, amendment of 5 December 2026). */
    readonly temporaryMobile: readonly SiteTemporaryMobile[];
    /** The planned workers' first day on a construction site, for the first month. */
    readonly firstSiteDays: readonly FirstSiteDay[];
  };
  /** The planned workers' engagements that day with their welcome (BC44, ADR 0065). */
  readonly welcome: readonly EngagementWelcome[];
  /** The day's work orders marked as mechanical ground works (BC27, ADR 0069). */
  readonly groundWorks: readonly ReadyGroundWorks[];
  /** Products in use at the planned sites that contain diisocyanates, or may (BC49, ADR 0114). */
  readonly products: readonly ReadyProduct[];
  /** Who gives first aid at the planned sites, where the office recorded it (BC80, ADR 0149). */
  readonly firstAid: readonly SiteFirstAid[];
  /** The planned sites' connections without a check in the last year, while the company records them. */
  readonly power?: readonly ReadyPower[];
  /** Whether the company wants the note on plans not recorded as received (ADR 0069). */
  readonly groundPlansNote: boolean;
  /** Orders on Belgian sites to ask about, only while the choice asbestosCheck is on. */
  readonly asbestos?: readonly ReadyAsbestos[];
  /** The day's own removal work, while the company records it (ADR 0198). */
  readonly removals?: readonly PlannedRemoval[];
  /** Risky work of the day with a question open (BC102, ADR 0237); it names nobody. */
  readonly risks?: readonly ReadyRisk[];
  /** Administrators only, and only while the company switched the check on (ADR 0045). */
  readonly chainChecks?: readonly ReadyChainCheck[];
  /** Administrators only, while the company keeps its installer's notices (BC56, ADR 0122). */
  readonly untoldDevices?: readonly UntoldDevices[];
  /** Administrators only, while the company keeps flexi-jobs: read `/flexi-jobs/day` too (BC89). */
  readonly flexiJobs?: true;
  /**
   * Administrators only, while the company records Dimona references (BC11, ADR 0202): the planned
   * workers it employs itself, not posted to it, with none recorded for that day's engagement.
   */
  readonly dimonaMissing?: readonly string[];
  /**
   * Administrators only, while the company follows permit renewals (BC36, ADR 0202): what is
   * recorded for the planned workers. The browser then also asks about a permit that ended.
   */
  readonly permitRenewals?: readonly ReadyRenewal[];
  /**
   * Administrators only, while the company records health decisions (BC8, ADR 0210): the planned
   * workers whose decision on file is worth a look. It names no outcome and blocks nothing.
   */
  readonly fitnessLook?: readonly string[];
  /** Administrators only, while the company keeps apprentices: read `/apprentices` too (BC75). */
  readonly apprentices?: true;
  /**
   * Supervisors only, while the company chose it: the day's notes about apprentices at their own
   * sites (BC75, ADR 0144 amendment). Never the record behind a note.
   */
  readonly apprenticeNotes?: readonly ApprenticeDayNote[];
  /**
   * Marked orders near a transport pipeline from that day on, up to PIPELINE_LOOKAHEAD_DAYS ahead
   * (BC27, ADR 0090): the phone confirmation is due before the day the works start.
   */
  readonly pipelineWorks: readonly PipelineWorks[];
  /**
   * The day's orders in a customer's business with work that can cause fire (BC61, ADR 0121):
   * whether a signed copy is recorded and the days written on it. The browser asks; it never holds.
   */
  readonly fireWorks: readonly PlannedFireWork[];
  /** The planned sites' prior notice and coordination facts, where any were saved (BC23). */
  readonly coordination: readonly ReadyCoordination[];
  /** Administrators only: contracts the customer may still withdraw from (BC79, ADR 0145). */
  readonly withdrawals?: readonly OpenWithdrawal[];
  /** Administrators only: the coming starts with a permit recorded, soonest first. */
  readonly starts?: readonly ComingStart[];
  /** Administrators only: the abroad days and stays, from `from` on (ADR 0048 amendments). */
  readonly abroad?: AbroadAnswer;
}

/**
 * An own worker's first and last day at a site abroad where an own worker is planned that day,
 * from the window's start on (BC28, ADR 0048 amendment of 23 December 2026): days in the draft
 * plan and, for the workers planned that day only, days worked in approved weeks.
 * The browser asks whether a newcomer replaces someone who left; Flie does not know.
 */
export interface AbroadStay {
  readonly worksiteId: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly firstOn: string;
  readonly lastOn: string;
}

interface AbroadAnswer {
  readonly from: string;
  readonly days: readonly AbroadDay[];
  readonly stays: readonly AbroadStay[];
}

/** The first day of the month 23 months before the day's: 24 calendar months up to the day's. */
export function abroadWindowStart(date: LocalDate): LocalDate {
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7)) - 23;
  const shifted = new Date(Date.UTC(year, month - 1, 1));
  return shifted.toISOString().slice(0, 10);
}

/**
 * The days the given own workers were planned (draft plan, any day from the window's start on)
 * or worked (an effective start in a week approved now, up to the checked day) on a site outside
 * Belgium, by the site's country today, with the stays at the given sites. Five D1 reads
 * whatever the window.
 */
async function abroadDays(
  deps: ReadyCheckDeps,
  workerIds: readonly string[],
  siteIds: ReadonlySet<string>,
  ownNameOn: (workerId: string, day: string) => string | null,
  date: LocalDate,
): Promise<AbroadAnswer> {
  const from = abroadWindowStart(date);
  if (workerIds.length === 0) return { from, days: [], stays: [] };
  const sites = await deps.store.listWorksites();
  const countryOf = new Map(
    sites.filter((site) => site.country !== HOME_COUNTRY).map((site) => [site.id, site.country]),
  );
  if (countryOf.size === 0) return { from, days: [], stays: [] };
  const wanted = new Set(workerIds);
  const zone = await deps.companyTimeZone();
  const fromIso = startOfLocalDay(from, zone);
  const toIso = startOfLocalDay(addDays(date, 1), zone);
  const [shifts, starts, adjustments, weeks] = await Promise.all([
    deps.planning.shiftsAtSites([...countryOf.keys()], from),
    deps.time.startsBetweenFor(workerIds, fromIso, toIso),
    deps.time.adjustmentsBetweenForAll(fromIso, toIso),
    deps.timesheets.approvedWeeks(workerIds, weekStart(from), weekStart(date)),
  ]);
  const seen = new Set<string>();
  const days: AbroadDay[] = [];
  const worked: SiteDay[] = [];
  const add = (day: AbroadDay): void => {
    const key = `${day.workerId}|${day.country}|${day.date}|${day.source}`;
    if (seen.has(key)) return;
    seen.add(key);
    days.push(day);
  };
  for (const shift of shifts) {
    const country = countryOf.get(shift.worksiteId);
    if (country !== undefined && wanted.has(shift.workerId))
      add({ workerId: shift.workerId, country, date: shift.date, source: 'planned' });
  }
  // Only starts count: a session belongs to the day and site it started at, as in the review.
  const effective = effectiveEvents(
    starts,
    adjustments.filter((adjustment) => wanted.has(adjustment.workerId)),
  ).filter((event) => event.type === 'start');
  const links = new Map(
    (
      await deps.time.siteLinksFor(
        effective.filter((event) => event.worksiteId === null).map((event) => event.id),
      )
    ).map((link) => [link.eventId, link.worksiteId]),
  );
  const approved = new Set(weeks.map((week) => `${week.workerId}|${week.weekStart}`));
  for (const event of effective) {
    const site = event.worksiteId ?? links.get(event.id) ?? null;
    const country = site === null ? undefined : countryOf.get(site);
    if (country === undefined) continue;
    const day = localDateIn(new Date(event.occurredAt), zone);
    if (day < from || day > date || !approved.has(`${event.workerId}|${weekStart(day)}`)) continue;
    add({ workerId: event.workerId, country, date: day, source: 'worked' });
    if (site !== null) worked.push({ worksiteId: site, workerId: event.workerId, date: day });
  }
  return { from, days, stays: staysAt([...shifts, ...worked], siteIds, ownNameOn) };
}

type SiteDay = Pick<PlannedShift, 'worksiteId' | 'workerId' | 'date'>;

/** Each own worker's first and last day per site; own means engaged by the company on the last. */
function staysAt(
  siteDays: readonly SiteDay[],
  siteIds: ReadonlySet<string>,
  ownNameOn: (workerId: string, day: string) => string | null,
): AbroadStay[] {
  const stays = new Map<string, Omit<AbroadStay, 'workerName'>>();
  for (const { worksiteId, workerId, date } of siteDays) {
    if (!siteIds.has(worksiteId)) continue;
    const key = `${worksiteId}|${workerId}`;
    const stay = stays.get(key);
    stays.set(key, {
      worksiteId,
      workerId,
      firstOn: stay === undefined || date < stay.firstOn ? date : stay.firstOn,
      lastOn: stay === undefined || date > stay.lastOn ? date : stay.lastOn,
    });
  }
  return [...stays.values()].flatMap((stay) => {
    const workerName = ownNameOn(stay.workerId, stay.lastOn);
    return workerName === null ? [] : [{ ...stay, workerName }];
  });
}

/** The ready-to-start check's reads for one day, today or tomorrow, within the caller's scope. */
export async function readyCheckInputs(
  deps: ReadyCheckDeps,
  actor: Actor | null,
  rawDate: string | null,
): Promise<Result<ReadyCheckAnswer>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const first = await today(deps);
  if (!isLocalDate(rawDate) || (rawDate !== first && rawDate !== addDays(first, 1)))
    return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const date = rawDate;

  let shifts: readonly PlannedShift[];
  let unpublished = false;
  /** A supervisor's own sites that day; null for an administrator, who sees every site. */
  let scope: ReadonlySet<string> | null = null;
  let starts: readonly ComingStart[] | null = null;
  if (admin) {
    const [draft, [latest], upcoming] = await Promise.all([
      deps.planning.shiftsBetween(date, date),
      deps.planning.latestRevisions(1),
      deps.planning.shiftsBetween(first, '9999-12-31'),
    ]);
    shifts = draft;
    const published = latest?.shifts.filter((shift) => shift.date >= first) ?? [];
    unpublished = diffShifts(published, upcoming).length > 0;
    starts = await comingStarts(deps, upcoming, first);
  } else {
    const [[latest], supervised] = await Promise.all([
      deps.planning.latestRevisions(1),
      deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor'),
    ]);
    const own = new Set(supervised);
    scope = own;
    shifts = (latest?.shifts ?? []).filter(
      (shift) => shift.date === date && own.has(shift.worksiteId),
    );
  }

  const workerIds = new Set(shifts.map((shift) => shift.workerId));
  const siteIds = [...new Set(shifts.map((shift) => shift.worksiteId))];
  const [
    workers,
    engagements,
    employers,
    documents,
    worksites,
    permits,
    records,
    requirements,
    answers,
    firstSiteDays,
    coordination,
    products,
    firstAid,
  ] = await Promise.all([
    deps.store.listWorkers(),
    deps.store.listEngagements(),
    workerIds.size === 0 ? Promise.resolve([]) : deps.store.listEmployers(),
    // A permit that does not open is left out: without the key the check says nothing about one.
    workerIds.size === 0 ? [] : deps.dossier.list().then(({ documents }) => documents),
    siteIds.length === 0 ? Promise.resolve([]) : deps.store.listWorksites(siteIds),
    siteIds.length === 0 ? Promise.resolve([]) : deps.permits.list(siteIds),
    workerIds.size === 0 ? Promise.resolve([]) : deps.safety.listForWorkers([...workerIds]),
    siteIds.length === 0 ? Promise.resolve([]) : deps.safety.listRequirements(),
    siteIds.length === 0 ? Promise.resolve([]) : deps.safety.listTemporaryMobile(),
    workerIds.size === 0 ? Promise.resolve([]) : deps.safety.firstSiteDays([...workerIds]),
    deps.coordination.listForSites(siteIds),
    readyProducts(deps.products, siteIds),
    siteIds.length === 0 ? Promise.resolve([]) : deps.facilities.firstAid(siteIds),
  ]);
  const workerName = new Map(workers.map((worker) => [worker.id, worker.displayName]));
  const siteLabel = new Map(worksites.map((site) => [site.id, site.label]));
  const own = new Set(employers.filter((employer) => employer.ownCompany).map((e) => e.id));
  const agencies = new Set(employers.filter((e) => e.temporaryAgency).map((e) => e.id));

  // BC44, ADR 0065: each planned worker's engagement that day, with its welcome and, for an
  // administrator, an agency engagement's workstation sheet.
  const covering = engagements.filter(
    (engagement) => workerIds.has(engagement.workerId) && isActiveOn(engagement, date),
  );
  const coveringIds = covering.map((engagement) => engagement.id);
  const agencyIds = covering
    .filter((engagement) => agencies.has(engagement.employerId))
    .map((engagement) => engagement.id);
  const [welcomes, sheets, orders, pipelines, choices, seen, fireWorks, withdrawals] =
    await Promise.all([
      deps.welcome.forEngagements(coveringIds),
      admin ? deps.welcome.sheets(agencyIds) : Promise.resolve([]),
      deps.workOrders.listPlannedOn(date),
      deps.groundWorks.pipelineWorks(date, addDays(date, PIPELINE_LOOKAHEAD_DAYS)),
      currentChoices(deps.choices),
      limosaSeenDays(deps),
      deps.firePermissions.plannedOn(date),
      admin ? openWithdrawals(deps.contractChecks, date) : Promise.resolve(null),
    ]);

  // BC27, ADR 0069: the day's marked orders in the caller's scope, with their site's region.
  const marked = orders.filter(
    (order) =>
      order.groundWorks &&
      order.state !== 'accepted' &&
      (scope === null || scope.has(order.worksiteId)),
  );
  // BC48, ADR 0096: the day's orders nobody answered the asbestos question for, or in doubt.
  const unasked = orders.filter(
    (order) =>
      order.asbestos !== undefined &&
      (order.asbestos.answer === null || order.asbestos.answer === 'doubt') &&
      order.state !== 'accepted' &&
      (scope === null || scope.has(order.worksiteId)),
  );
  const siteOf = new Map(worksites.map((site) => [site.id, site]));
  const unread = [...new Set([...marked, ...unasked].map((order) => order.worksiteId))].filter(
    (id) => !siteOf.has(id),
  );
  if (unread.length > 0)
    for (const site of await deps.store.listWorksites(unread)) siteOf.set(site.id, site);

  // BC36, ADR 0031 amendment: the chain is the office's to read, so a supervisor gets none of it.
  const flemish = worksites.filter(
    (site) =>
      site.region === 'flanders' && site.country === HOME_COUNTRY && site.projectId !== null,
  );
  const chainChecks =
    admin && choices.chainCheck ? await openChainChecks(deps.chain, flemish, date) : null;

  // ADR 0048 amendment: for administrators, the months abroad of the own workers planned that
  // day on a site outside Belgium. The browser counts them; a supervisor reads none of it.
  const abroadSiteIds = new Set(
    worksites.filter((site) => site.country !== HOME_COUNTRY).map((site) => site.id),
  );
  const ownOn = (workerId: string, day: string): boolean =>
    engagements.some(
      (engagement) =>
        engagement.workerId === workerId &&
        isActiveOn(engagement, day) &&
        own.has(engagement.employerId),
    );
  const ownAbroad = admin
    ? shifts.filter((shift) => abroadSiteIds.has(shift.worksiteId) && ownOn(shift.workerId, date))
    : [];
  const abroad = admin
    ? await abroadDays(
        deps,
        [...new Set(ownAbroad.map((shift) => shift.workerId))],
        new Set(ownAbroad.map((shift) => shift.worksiteId)),
        (workerId, day) => (ownOn(workerId, day) ? (workerName.get(workerId) ?? '') : null),
        date,
      )
    : null;

  // ADR 0202: the office's encrypted notes beside an engagement, for administrators only.
  const asked =
    admin && (choices.dimonaReferences || choices.permitRenewals || choices.fitnessDecisions);
  const papers = asked ? await deps.papers.onEngagements(coveringIds, date) : null;
  const kinds = new Set([...KINDS, ...(admin && choices.permitRenewals ? ['work-permit'] : [])]);

  const risks = await readyRisks(deps.risks, choices, date, shifts, engagements, scope);

  return ok({
    date,
    plan: admin ? 'draft' : 'published',
    unpublished,
    shifts: shifts.map((shift) => ({
      workerId: shift.workerId,
      workerName: workerName.get(shift.workerId) ?? '',
      worksiteId: shift.worksiteId,
      worksiteLabel: siteLabel.get(shift.worksiteId) ?? '',
      date: shift.date,
    })),
    workers: workers
      .filter((worker) => workerIds.has(worker.id))
      .map((worker) => ({
        id: worker.id,
        displayName: worker.displayName,
        active: worker.active,
        engagements: engagements
          .filter((engagement) => engagement.workerId === worker.id && isActiveOn(engagement, date))
          .map((engagement) => {
            const seenOn = seen?.get(engagement.id);
            return {
              startsOn: engagement.startsOn,
              endsOn: engagement.endsOn,
              postingStatus: engagement.postingStatus ?? 'unknown',
              ownCompany: own.has(engagement.employerId),
              ...(seenOn === undefined ? {} : { limosaSeenOn: seenOn }),
            };
          }),
      })),
    documents: documents.flatMap((document) =>
      document.workerId !== null && workerIds.has(document.workerId) && kinds.has(document.kind)
        ? [
            {
              workerId: document.workerId,
              kind: document.kind,
              label: document.label,
              validFrom: document.validFrom,
              validUntil: document.validUntil,
              ...(admin && document.kind === 'a1'
                ? { issuingCountry: document.issuingCountry }
                : {}),
            },
          ]
        : [],
    ),
    worksites,
    permits,
    safety: {
      qualifications: records.map((record) => ({
        workerId: record.workerId,
        kind: record.kind,
        obtainedOn: record.obtainedOn,
        validUntil: record.validUntil,
      })),
      requirements: requirements.filter((entry) => siteIds.includes(entry.worksiteId)),
      temporaryMobile: answers.filter((entry) => siteIds.includes(entry.worksiteId)),
      firstSiteDays: firstDayPerWorker(firstSiteDays),
    },
    welcome: covering.map((engagement) =>
      engagementWelcome(
        engagement,
        agencies.has(engagement.employerId),
        welcomes.find((each) => each.engagementId === engagement.id),
        workerName,
        admin ? (sheets.find((each) => each.engagementId === engagement.id) ?? null) : undefined,
      ),
    ),
    groundWorks: marked.map((order) => ({
      workOrderId: order.id,
      title: order.title,
      worksiteId: order.worksiteId,
      worksiteLabel: order.worksiteLabel,
      region: siteOf.get(order.worksiteId)?.region ?? null,
      country: siteOf.get(order.worksiteId)?.country ?? HOME_COUNTRY,
      plansReceived: order.groundPlansReceived,
    })),
    products,
    firstAid,
    ...(choices.sitePower && siteIds.length > 0
      ? { power: await deps.power.unchecked(siteIds, date) }
      : {}),
    groundPlansNote: choices.groundPlansNote,
    ...(choices.asbestosCheck
      ? {
          asbestos: unasked
            .filter(
              (order) => (siteOf.get(order.worksiteId)?.country ?? HOME_COUNTRY) === HOME_COUNTRY,
            )
            .map((order) => ({
              workOrderId: order.id,
              title: order.title,
              worksiteId: order.worksiteId,
              worksiteLabel: order.worksiteLabel,
              doubt: order.asbestos?.answer === 'doubt',
            })),
        }
      : {}),
    ...(removalChosen(choices)
      ? {
          removals: (await deps.asbestos.removalsOn(date)).filter(
            (order) => scope === null || scope.has(order.worksiteId),
          ),
        }
      : {}),
    ...(risks.length === 0 ? {} : { risks }),
    ...(chainChecks === null ? {} : { chainChecks }),
    ...(admin && choices.installerNotices
      ? { untoldDevices: await deps.devices.untoldOn(date) }
      : {}),
    ...(admin && choices.flexiJobs ? { flexiJobs: true as const } : {}),
    ...(papers !== null && choices.dimonaReferences && papers.canRecord
      ? {
          dimonaMissing: covering
            .filter(
              (engagement) =>
                own.has(engagement.employerId) &&
                engagement.postingStatus !== 'posted' &&
                engagement.postingStatus !== 'exempt' &&
                !papers.withDimona.has(engagement.id),
            )
            .map((engagement) => engagement.workerId),
        }
      : {}),
    ...(papers !== null && choices.permitRenewals ? { permitRenewals: papers.renewals } : {}),
    ...(papers !== null && choices.fitnessDecisions && papers.canRecord
      ? { fitnessLook: papers.fitnessLook }
      : {}),
    ...(admin && choices.apprentices ? { apprentices: true as const } : {}),
    ...(!admin && choices.apprentices && choices.apprenticeSiteNotes
      ? { apprenticeNotes: apprenticeDayNotes(await deps.apprentices.list(), shifts, date) }
      : {}),
    pipelineWorks: pipelines.filter((order) => scope === null || scope.has(order.worksiteId)),
    fireWorks: fireWorks.filter((order) => scope === null || scope.has(order.worksiteId)),
    coordination: coordination.map((facts) => ({
      worksiteId: facts.worksiteId,
      startsOn: facts.startsOn,
      surface: facts.surface,
      annexV: facts.annexV,
      riskActivities: facts.riskActivities,
      riskActivityDays: facts.riskActivityDays,
      workingDays: facts.workingDays,
      peakWorkers: facts.peakWorkers,
      manDays: facts.manDays,
      contractors: facts.contractors,
      noticeSentOn: facts.noticeSentOn,
      coordinatorAppointedOn: facts.coordinatorAppointedOn,
    })),
    ...(withdrawals === null ? {} : { withdrawals }),
    ...(starts === null ? {} : { starts }),
    ...(abroad === null ? {} : { abroad }),
  });
}

/** The sites that start within START_LOOKAHEAD_DAYS and have a permit recorded. */
async function comingStarts(
  deps: ReadyCheckDeps,
  upcoming: readonly PlannedShift[],
  first: LocalDate,
): Promise<ComingStart[]> {
  const until = addDays(first, START_LOOKAHEAD_DAYS);
  const firstOn = new Map<string, string>();
  for (const shift of upcoming) {
    const known = firstOn.get(shift.worksiteId);
    if (known === undefined || shift.date < known) firstOn.set(shift.worksiteId, shift.date);
  }
  const ahead = [...firstOn].filter(([, day]) => day > first && day <= until).map(([id]) => id);
  if (ahead.length === 0) return [];
  const started = new Set(await deps.planning.sitesPlannedBefore(ahead, first));
  const fresh = ahead.filter((id) => !started.has(id));
  if (fresh.length === 0) return [];
  const { neighbourPhotos } = await currentChoices(deps.choices);
  const [sites, permits, conditions] = await Promise.all([
    deps.store.listWorksites(fresh),
    deps.permits.list(fresh),
    neighbourPhotos ? deps.condition.startFacts(fresh) : null,
  ]);
  return sites
    .flatMap((site): ComingStart[] => {
      const own = permits.filter((permit) => permit.worksiteId === site.id);
      if (site.state !== 'active' || site.country !== HOME_COUNTRY) return [];
      if (site.region === null || own.length === 0) return [];
      const condition = conditions?.get(site.id);
      return [
        {
          worksiteId: site.id,
          worksiteLabel: site.label,
          region: site.region,
          firstOn: firstOn.get(site.id) ?? first,
          permits: own,
          ...(condition === undefined ? {} : { condition }),
        },
      ];
    })
    .sort((a, b) => a.firstOn.localeCompare(b.firstOn) || a.worksiteId.localeCompare(b.worksiteId));
}

async function openChainChecks(
  chain: ChainStore,
  sites: readonly Worksite[],
  date: LocalDate,
): Promise<ReadyChainCheck[]> {
  const projectIds = [...new Set(sites.flatMap((site) => site.projectId ?? []))];
  const parties = await chain.listDirect(projectIds);
  return parties
    .filter(
      (party) =>
        (party.startsOn === null || party.startsOn <= date) &&
        (party.endsOn === null || party.endsOn >= date),
    )
    .map((party) => ({
      partyId: party.id,
      name: party.name,
      worksiteIds: sites.filter((site) => site.projectId === party.projectId).map(({ id }) => id),
      statementReceived: party.statementReceivedOn !== null,
      documentsSettled: party.evidenceCompleteOn !== null || party.evidenceReportedOn !== null,
    }))
    .filter((check) => !check.statementReceived || !check.documentsSettled);
}
