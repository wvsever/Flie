/**
 * The ready-to-start check (BC11, ADR 0032), worked out in the browser from what an administrator
 * already reads: the draft plan for one day, the people, the dossier, the sites and the
 * obligations evaluated for that day. A gap comes from the installation's own records; an unknown
 * is where the project could not validate a rule. It never says that a government declaration
 * exists, and adds no rule of its own about what the law requires.
 */
import type { ApprenticeNoteKind } from './apprentice-rules';
import type {
  ComplianceOverview,
  DossierDocument,
  DossierKind,
  Engagement,
  FirstSiteDay,
  SafetyRequirements,
  SafetyValidity,
  SiteRegion,
  SiteTemporaryMobile,
  Worksite,
} from '../api/models';
import {
  noticeIssues,
  removalTraining,
  type NoticeIssue,
  type PlannedRemoval,
} from './asbestos-removal-rules';
import { installationWide } from './compliance-summary';
import { earlyStarts, type EarlyStart, type OpenWithdrawal } from './early-start-rules';
import { adviserQuestions, currentEngagement, validity } from './dossier-rules';
import { confirmStartBy } from './ground-works-notes';
import {
  covers,
  addYears,
  yearlyEnd,
  firstSiteDayOf,
  isAdvice,
  lacking,
  requiredKinds,
  type SafetyLack,
  temporaryMobileAt,
} from './safety-rules';
import type { ReadyRisk, RiskKind } from './risky-work-rules';
import type { ComingStart } from './start-notices-rules';
import { permitGaps, type SitePermit, type SitePermitKind } from './site-permit-rules';
import { shiftDays } from '../shared/today';
import {
  coordinatorAdvice,
  noticeAdvice,
  type CoordinatorAdvice,
  type SiteCoordination,
} from './site-coordination-rules';

const EARLY_CODES = {
  request: 'early-start',
  information: 'early-start-uninformed',
  'never-informed': 'early-start-never-informed',
} as const satisfies Record<EarlyStart['missing'], ReadyCode>;

/** A planned shift as `GET /plan` returns it. */
export interface PlannedShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

export type ReadyCode =
  | 'no-engagement'
  | 'posting-unknown'
  // A posted worker without a current Limosa reference (ADR 0032 amendment of 5 December 2026).
  | 'limosa-missing'
  | 'posted-without'
  | 'qualification-ended'
  | 'safety-missing'
  | 'site-closed'
  | 'no-declaration'
  | 'no-ciao-link'
  | 'obligation-unknown'
  // A permit recorded for the site ended before the day, with no later one (BC16, ADR 0036).
  | 'permit-ended'
  // An own worker planned on a site outside Belgium with no Belgian A1 that day (BC28, ADR 0048).
  | 'a1-abroad'
  // A new engagement with no welcome recorded (BC44, ADR 0065); for an agency engagement, no
  // workstation sheet and no answer on health surveillance (a question, since the sheet is due
  // only for a post with compulsory health surveillance), and health surveillance recorded as
  // unknown (ADR 0065 amendment of 15 December 2026).
  | 'welcome-missing'
  | 'sheet-unknown'
  // Health surveillance recorded as yes and no sheet number recorded: the sheet is due (art.
  // X.2-3, § 2; migration 0097 made the number optional).
  | 'sheet-due'
  | 'health-surveillance-unknown'
  // BC27, ADR 0069: a work order marked as mechanical ground works planned that day on a Flemish
  // site with no day recorded for the plans received; on a site with no region, an unknown.
  | 'ground-plans-missing'
  | 'ground-region-unknown'
  // BC27, ADR 0090: a marked order near a transport pipeline with a step not recorded.
  | 'pipeline-steps'
  // BC61, ADR 0121: an order in a customer's business with work that can cause fire: no signed
  // paper recorded, one that is not valid that day, or not known whether people work there.
  | 'fire-permission-missing'
  | 'fire-permission-ended'
  | 'fire-permission-early'
  | 'fire-employer-unknown'
  // BC36, ADR 0031 amendment: a direct subcontractor in Flanders without a recorded statement or
  // documents; only where the company switched the check on.
  | 'chain-check'
  // BC48, ADR 0096: a work order with no answer on asbestos, or in doubt; a company choice.
  | 'asbestos-open'
  | 'asbestos-doubt'
  // BC48, ADR 0198: own asbestos removal without a notice, with one sent late or for another day,
  // and a planned worker without the training or whose yearly refresher was missed.
  | 'asbestos-notice'
  | 'asbestos-notice-short'
  | 'asbestos-notice-moved'
  | 'asbestos-training'
  | 'asbestos-refresher'
  // BC102, ADR 0237: risky work on an order with nobody planned whom the company named, and a
  // scaffold whose inspection is asked for; company choices.
  | 'risk-supervisor'
  | 'scaffold-inspection'
  // BC94, ADR 0238: a planned worker without a dust instruction in the last year, on a site with an
  // order the office ticked for quartz, hardwood dust or diesel exhaust.
  | 'dust-instruction'
  // The site's recorded facts say a prior notice or a coordinator appears to be needed and none
  // is recorded (BC23, ADR 0046 amendment of 7 December 2026).
  | 'prior-notice-missing'
  | 'coordinator-missing'
  // BC49, ADR 0114: a product with diisocyanates in use on the site and no training recorded for a
  // planned worker; or a product nobody recorded an answer for. Notes, never gaps.
  | 'diisocyanate-training'
  | 'diisocyanates-unknown'
  // BC79, ADR 0145: planned while a private customer can still withdraw, with no recorded request
  // to start; administrators only.
  | 'early-start'
  | 'early-start-uninformed'
  | 'early-start-never-informed'
  // BC80, ADR 0149: nobody planned holds a first-aid record and the card names nobody else.
  | 'first-aid-open'
  // BC112, ADR 0247: a temporary electricity connection without a check, or with one too old.
  | 'power-unchecked'
  | 'power-check-past'
  // BC56, ADR 0122: installed equipment in Brussels of which no day the network operator was told
  // is recorded, or on a site without a region; administrators only.
  | 'operator-before-placing'
  | 'operator-before-service'
  | 'operator-region-unknown'
  // BC11, ADR 0202: an own worker with no Dimona reference recorded; administrators only.
  | 'dimona-missing'
  | 'fitness-look'
  // BC36, ADR 0202: the work permit on file ended before the day and no later paper is recorded;
  // administrators only.
  | 'work-permit-ended';

/** Devices the network operator is told of; an oil boiler is not one. */
export type OperatorDevice = 'solar' | 'battery' | 'heat-pump' | 'charging-point';
/** An order planned that day with equipment nobody recorded a notice for (BC56, ADR 0122). */
export interface UntoldDevices {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly region: 'brussels' | null;
  readonly devices: readonly OperatorDevice[];
}

/** A step near a transport pipeline with no day recorded (BC27, ADR 0090). */
export type PipelineStep = 'answers' | 'confirmation' | 'findings';

/** A work order planned that day whose asbestos question is open (BC48, ADR 0096). */
export interface ReadyAsbestos {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly doubt: boolean;
}

/** What has no day recorded for a direct subcontractor in Flanders (BC36, ADR 0031). */
export type ChainCheckPart = 'statement' | 'documents';

export interface ReadyItem {
  readonly kind: 'gap' | 'unknown';
  /** 'order': a work order (BC27, ADR 0069); `id` is the order's, `site` its site's label. */
  readonly subject: 'worker' | 'site' | 'order';
  readonly id: string;
  readonly name: string;
  readonly code: ReadyCode;
  /** What the message names: documents, a qualification and its last day, a reason. */
  readonly kinds?: readonly DossierKind[];
  readonly label?: string;
  readonly endedOn?: string;
  /** For work-permit-ended: the day its renewal was asked for, where recorded. */
  readonly askedOn?: string;
  readonly reason?: string;
  readonly action?: string | null;
  /** For safety-missing (BC8, ADR 0039): the site and the kinds the company requires there. */
  readonly site?: string;
  readonly lacks?: readonly SafetyLack[];
  /** The kind of permit that ended; its name, for another kind, is in `label`. */
  readonly permitKind?: SitePermitKind;
  /** For early-start: the contract's quotation; `endedOn` is the last day to withdraw. */
  readonly quotationId?: string;
  /** For limosa-missing: the company itself is the employer, so it declares. */
  readonly ownCompany?: boolean;
  /** For a1-abroad: the ISO code of the country of the site (BC28, ADR 0048). */
  readonly country?: string;
  /** For pipeline-steps: what is not recorded, the planned day and the last day to phone. */
  readonly steps?: readonly PipelineStep[];
  readonly plannedOn?: string;
  readonly confirmBy?: string;
  /** For risk-supervisor: the work ticked on the order. */
  readonly risk?: RiskKind;
  /** For scaffold-inspection: nobody named for scaffolds is planned there; why is in `reason`. */
  readonly nobodyPlanned?: boolean;
  /** For chain-check: what has no day recorded; the company's name is in `label`. */
  readonly parts?: readonly ChainCheckPart[];
  /** For the operator codes: which equipment. */
  readonly devices?: readonly OperatorDevice[];
  /** For coordinator-missing: who appoints, as the site's advice reads it (BC23). */
  readonly appointer?: CoordinatorAdvice['appointer'];
}

/**
 * Per own worker and country (BC28, ADR 0048 amendment of 7 December 2026): the calendar months
 * with at least one day planned, or worked in a week approved now, on a site in that country,
 * from `from` on. Never the Limosa declaration's 24 months: those are for work done in Belgium.
 */
export interface AbroadMonths {
  readonly workerId: string;
  readonly name: string;
  readonly country: string;
  /** The first day of the first month counted. */
  readonly from: string;
  /** 'YYYY-MM', in order. */
  readonly months: readonly string[];
  /** Of those, the months after the checked day's month: planned only. */
  readonly ahead: number;
}

/**
 * The months of art. 12, § 1, of Regulation (EC) No 883/2004 (saved as `regulation-883-2004`,
 * consolidated to 31 July 2019): a posted worker stays under the sending state's legislation if
 * the foreseen duration of the work is no more than 24 months. Null would mean the text is not
 * saved, and the page then says the limit is unknown.
 */
export const A1_POSTING_MONTHS: number | null = 24;

/**
 * An own worker planned at a site abroad for the first time after an own colleague's last planned
 * day there (BC28, ADR 0048 amendment of 23 December 2026). A question, never a finding: the plan
 * does not say whether one replaces the other.
 */
export interface PossibleReplacement {
  readonly workerId: string;
  readonly name: string;
  readonly site: string;
  readonly firstOn: string;
  /** Those who left last before that day, by name. */
  readonly earlier: readonly string[];
  readonly lastOn: string;
}

export interface ReadyCheck {
  readonly date: string;
  readonly items: readonly ReadyItem[];
  /** Planned people and sites with nothing to report, by name. */
  readonly readyWorkers: readonly string[];
  readonly readySites: readonly string[];
  /**
   * Planned sites outside Belgium (BC28, ADR 0048): the catalogue's rules are written for sites
   * in Belgium, so the check shows none of its items for them and says so once.
   */
  readonly abroadSites?: readonly string[];
  /** For administrators only, where the answer carries the days (ADR 0048 amendment). */
  readonly abroadMonths?: readonly AbroadMonths[];
  readonly replacements?: readonly PossibleReplacement[];
}

/** A planned worker as the check reads them: whether active, and the engagement on the day. */
export interface ReadyWorker {
  readonly id: string;
  readonly active: boolean;
  readonly engagements: readonly (Pick<Engagement, 'startsOn' | 'endsOn' | 'postingStatus'> & {
    /** The company's own employees raise no posting question (amendment of 4 December 2026). */
    readonly ownCompany?: boolean;
    /** The day the company saw the Limosa receipt, only while its choice is on (ADR 0031). */
    readonly limosaSeenOn?: string;
  })[];
}

/** A dossier entry as the check reads it: never its reference (ADR 0032 amendment). */
export type ReadyDocument = Pick<
  DossierDocument,
  'workerId' | 'kind' | 'label' | 'validFrom' | 'validUntil'
> & {
  /** For an A1 entry, to administrators only (BC28, ADR 0048): the issuing country. */
  readonly issuingCountry?: string | null;
};

/**
 * A planned worker's engagement that day with its welcome (BC44, ADR 0065). `sheet` is an agency
 * engagement's workstation sheet, read by administrators only: absent for a supervisor.
 */
export interface ReadyWelcome {
  readonly workerId: string;
  readonly engagementId: string;
  readonly startsOn: string;
  readonly agency: boolean;
  readonly record: {
    readonly id: string;
    readonly welcomedOn: string;
    readonly accompaniedById: string | null;
    readonly accompaniedByName: string;
    readonly organiserName: string;
    readonly recordedAt: string;
    readonly version: number;
  } | null;
  readonly sheet?: {
    readonly sheetNumber: string | null;
    readonly sheetDate: string | null;
    readonly healthSurveillance: 'yes' | 'no' | 'unknown';
    readonly version: number;
  } | null;
}

/**
 * An engagement that started at most this many days before the checked day is new, so its
 * worker is a newcomer to welcome (the agent's choice, ADR 0065; whether a worker returning after
 * a long gap is a beginner is not decided). Older engagements raise nothing.
 */
export const NEW_ENGAGEMENT_DAYS = 30;

/** Whether a planned worker's engagement that day is new enough to need a welcome. */
export function isNewcomer(entry: Pick<ReadyWelcome, 'startsOn'>, date: string): boolean {
  return entry.startsOn <= date && entry.startsOn >= shiftDays(date, -NEW_ENGAGEMENT_DAYS);
}

/**
 * A work order planned that day and marked as mechanical ground works (BC27, ADR 0069), not yet
 * accepted, in the caller's scope: the site's region, and whether a plans-received day is recorded.
 */
export interface ReadyGroundWorks {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly region: SiteRegion | null;
  /** The site's country (BC28): KLIP is Flemish, so a site outside Belgium gives nothing. */
  readonly country?: string;
  readonly plansReceived: boolean;
}

/** An order in a customer's business with work that can cause fire, that day (BC61, ADR 0121). */
export interface PlannedFireWork {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly country: string;
  readonly customerEmploys: 'yes' | 'no' | 'unknown';
  readonly signed: boolean;
  readonly validFrom: string | null;
  readonly validUntil: string | null;
}

/** A marked order near a transport pipeline, planned from the checked day on (BC27, ADR 0090). */
export interface PipelineWorks {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly country: string;
  readonly plannedOn: string;
  readonly answered: boolean;
  readonly startConfirmed: boolean;
  readonly findingsSigned: boolean;
}

export interface ReadyPower {
  readonly worksiteId: string;
  readonly checkedOn: string | null;
}
/** Who gives first aid on a planned site and from which day (BC80, ADR 0149). */
export interface ReadyFirstAid {
  readonly worksiteId: string;
  readonly by: string | null;
  readonly from: string | null;
}

/** A hazardous product in use on a planned site that contains diisocyanates, or may (BC49). */
export interface ReadyProduct {
  readonly worksiteId: string;
  readonly name: string;
  readonly diisocyanates: 'yes' | 'unknown';
}

/** A direct subcontractor on a planned Flemish site with something not recorded (BC36). */
export interface ReadyChainCheck {
  readonly partyId: string;
  readonly name: string;
  /** The planned Flemish sites of its project. */
  readonly worksiteIds: readonly string[];
  readonly statementReceived: boolean;
  readonly documentsSettled: boolean;
}

/** What `GET /ready-check` returns for one day: the plan and what it names, in the caller's scope. */
export interface ReadyCheckAnswer {
  readonly date: string;
  /** The draft for administrators; the published plan for a supervisor's own sites. */
  readonly plan: 'draft' | 'published';
  readonly unpublished: boolean;
  readonly shifts: readonly PlannedShift[];
  readonly workers: readonly (ReadyWorker & { readonly displayName: string })[];
  readonly documents: readonly ReadyDocument[];
  readonly worksites: readonly Worksite[];
  readonly permits: readonly SitePermit[];
  /** The planned workers' safety records (kind and days only) and the planned sites' requirements. */
  readonly safety: ReadySafety;
  /** The planned workers' engagements that day with their welcome (BC44, ADR 0065). */
  readonly welcome?: readonly ReadyWelcome[];
  /** The day's work orders marked as mechanical ground works (BC27, ADR 0069). */
  readonly groundWorks?: readonly ReadyGroundWorks[];
  /** The company's choice to see the note on plans; absent (on) in an older answer. */
  readonly groundPlansNote?: boolean;
  readonly products?: readonly ReadyProduct[];
  /** Who gives first aid at the planned sites (BC80); absent in an older answer. */
  readonly firstAid?: readonly ReadyFirstAid[];
  /** Site power without a check in the last year (BC112); absent while the choice is off. */
  readonly power?: readonly ReadyPower[];
  readonly pipelineWorks?: readonly PipelineWorks[];
  /** Work that can cause fire in a customer's business (BC61); absent in an older answer. */
  readonly fireWorks?: readonly PlannedFireWork[];
  /** Direct subcontractors in Flanders; absent for a supervisor or while switched off (BC36). */
  readonly chainChecks?: readonly ReadyChainCheck[];
  readonly asbestos?: readonly ReadyAsbestos[];
  /** Open questions about risky work (BC102, BC94); absent while the company follows none. */
  readonly risks?: readonly ReadyRisk[];
  /** The day's own removal work, while the company records it (ADR 0198). */
  readonly removals?: readonly PlannedRemoval[];
  /** Administrators only, while the company keeps its installer's notices (BC56). */
  readonly untoldDevices?: readonly UntoldDevices[];
  /** Administrators only, while the company keeps flexi-jobs (BC89, ADR 0154). */
  readonly flexiJobs?: true;
  readonly dimonaMissing?: readonly string[];
  readonly permitRenewals?: readonly ReadyRenewal[];
  /** Workers whose health decision on file is worth a look; never the outcome (ADR 0210). */
  readonly fitnessLook?: readonly string[];
  /** Administrators only, while the company keeps apprentices (BC75, ADR 0180). */
  readonly apprentices?: true;
  /** Supervisors only, while the company chose it (ADR 0144 amendment). */
  readonly apprenticeNotes?: readonly {
    readonly workerId: string;
    readonly kind: ApprenticeNoteKind;
  }[];
  /** The planned sites' coordination facts (BC23); never the reference, company or person. */
  readonly coordination?: readonly ReadyCoordination[];
  /** Contracts a customer may still withdraw from (BC79); administrators only. */
  readonly withdrawals?: readonly OpenWithdrawal[];
  /** Administrators only: the coming starts, for the countdown of notices (BC11, ADR 0032). */
  readonly starts?: readonly ComingStart[];
  /** Administrators only (BC28, ADR 0048 amendment): days planned or worked abroad. */
  readonly abroad?: AbroadAnswer;
}

/** The recorded days about the renewal of a planned worker's permit (BC36, ADR 0202). */
export interface ReadyRenewal {
  readonly workerId: string;
  readonly askedOn: string;
  readonly temporaryUntil: string | null;
}

/** A day an own worker was planned, or worked in an approved week, on a site outside Belgium. */
export interface AbroadDay {
  readonly workerId: string;
  readonly country: string;
  readonly date: string;
  readonly source: 'planned' | 'worked';
}

/** An own worker's first and last day, planned or worked, at a site abroad planned that day (BC28). */
export interface AbroadStay {
  readonly worksiteId: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly firstOn: string;
  readonly lastOn: string;
}

export interface AbroadAnswer {
  readonly from: string;
  readonly days: readonly AbroadDay[];
  /** Absent in an answer kept from before the amendment of 23 December 2026. */
  readonly stays?: readonly AbroadStay[];
}

/** A planned site's prior notice and coordination facts, as the check reads them (BC23). */
export type ReadyCoordination = Pick<
  SiteCoordination,
  | 'worksiteId'
  | 'startsOn'
  | 'surface'
  | 'annexV'
  | 'riskActivities'
  | 'riskActivityDays'
  | 'workingDays'
  | 'peakWorkers'
  | 'manDays'
  | 'contractors'
  | 'noticeSentOn'
  | 'coordinatorAppointedOn'
>;

/** What the safety gaps read (BC8, ADR 0039): never an issuer, reference or reason. */
export interface ReadySafety {
  readonly qualifications: readonly (SafetyValidity & { readonly workerId: string })[];
  readonly requirements: readonly SafetyRequirements[];
  /** The planned sites' temporary or mobile answers (ADR 0039, amendment of 5 December 2026). */
  readonly temporaryMobile?: readonly SiteTemporaryMobile[];
  /** The planned workers' first day on a construction site, for the first month. */
  readonly firstSiteDays?: readonly FirstSiteDay[];
}

export interface ReadyInputs {
  readonly date: string;
  readonly shifts: readonly PlannedShift[];
  readonly workers: readonly ReadyWorker[];
  readonly documents: readonly ReadyDocument[];
  readonly worksites: readonly (Pick<Worksite, 'id' | 'officialAttendanceUrl'> &
    Partial<Pick<Worksite, 'country'>>)[];
  readonly compliance: ComplianceOverview;
  /** Safety qualifications and site requirements (BC8, ADR 0039); none read, none checked. */
  readonly safety?: ReadySafety;
  /** The permits recorded per site (BC16); absent where they could not be read. */
  readonly permits?: readonly SitePermit[];
  /** The planned workers' engagements with their welcome (BC44); none read, none checked. */
  readonly welcome?: readonly ReadyWelcome[];
  /** The day's marked ground-works orders (BC27, ADR 0069); none read, none checked. */
  readonly groundWorks?: readonly ReadyGroundWorks[];
  /** The company's choice to see the note on plans; absent (on) in an older answer. */
  readonly groundPlansNote?: boolean;
  readonly products?: readonly ReadyProduct[];
  /** Who gives first aid at the planned sites (BC80); absent in an older answer. */
  readonly firstAid?: readonly ReadyFirstAid[];
  /** Site power without a check in the last year (BC112); absent while the choice is off. */
  readonly power?: readonly ReadyPower[];
  readonly pipelineWorks?: readonly PipelineWorks[];
  /** Work that can cause fire in a customer's business (BC61); absent in an older answer. */
  readonly fireWorks?: readonly PlannedFireWork[];
  /** Direct subcontractors in Flanders; absent for a supervisor or while switched off (BC36). */
  readonly chainChecks?: readonly ReadyChainCheck[];
  readonly asbestos?: readonly ReadyAsbestos[];
  /** Open questions about risky work (BC102, BC94); absent while the company follows none. */
  readonly risks?: readonly ReadyRisk[];
  readonly removals?: readonly PlannedRemoval[];
  readonly untoldDevices?: readonly UntoldDevices[];
  /** The planned sites' coordination facts (BC23); a site without any gives no item. */
  readonly coordination?: readonly ReadyCoordination[];
  /** Contracts a customer may still withdraw from (BC79); absent for a supervisor. */
  readonly withdrawals?: readonly OpenWithdrawal[];
  /** Own workers without a Dimona reference (BC11, ADR 0202); absent while the choice is off. */
  readonly dimonaMissing?: readonly string[];
  /** Recorded renewals (BC36, ADR 0202); absent while the choice is off, and then nothing asks. */
  readonly permitRenewals?: readonly ReadyRenewal[];
  /** Workers whose health decision on file is worth a look; never the outcome (ADR 0210). */
  readonly fitnessLook?: readonly string[];
  /** Days abroad (BC28, ADR 0048 amendment); absent for a supervisor. */
  readonly abroad?: AbroadAnswer;
}

const current = (document: ReadyDocument, date: string): boolean => {
  const state = validity(document, date);
  return state === 'valid' || state === 'ending';
};

/** The country of a planned site, Belgium where the answer does not say. */
function countryOf(inputs: ReadyInputs, worksiteId: string): string {
  return inputs.worksites.find((site) => site.id === worksiteId)?.country ?? BELGIUM;
}

function workerItems(
  workerId: string,
  name: string,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): ReadyItem[] {
  const { date } = inputs;
  const base = { subject: 'worker', id: workerId, name } as const;
  const worker = inputs.workers.find((candidate) => candidate.id === workerId);
  const engagement = worker?.active === true ? currentEngagement(worker.engagements, date) : null;
  if (engagement === null) return [{ ...base, kind: 'gap', code: 'no-engagement' }];
  const items: ReadyItem[] = [];
  const own = inputs.documents.filter((document) => document.workerId === workerId);
  // A qualification that ended, with no current one of the same name.
  const ended = new Map<string, ReadyDocument>();
  for (const document of own) {
    if (document.kind !== 'qualification' || document.label === null) continue;
    const key = document.label.toLocaleLowerCase();
    if (own.some((other) => other.label?.toLocaleLowerCase() === key && current(other, date)))
      continue;
    if (validity(document, date) === 'ended') ended.set(key, document);
  }
  for (const document of ended.values())
    items.push({
      ...base,
      kind: 'gap',
      code: 'qualification-ended',
      label: document.label ?? '',
      endedOn: document.validUntil ?? '',
    });
  // An own worker stays declared in Belgium on a site abroad too, so this comes first.
  if (inputs.dimonaMissing?.includes(workerId) === true)
    items.push({ ...base, kind: 'gap', code: 'dimona-missing' });
  // The physician's decision holds on a site abroad too. It says nothing more, and never blocks.
  if (inputs.fitnessLook?.includes(workerId) === true)
    items.push({ ...base, kind: 'unknown', code: 'fitness-look' });
  // ADR 0048 amendment of 7 December 2026: the posting, Limosa and A1-to-Belgium questions are
  // about work done in Belgium. A worker planned that day only on sites abroad raises none.
  const inBelgium = shifts.some(
    (shift) => shift.workerId === workerId && countryOf(inputs, shift.worksiteId) === BELGIUM,
  );
  if (!inBelgium) return items;
  items.push(...workPermitItems(workerId, name, own, inputs));
  if (engagement.postingStatus === 'unknown' && engagement.ownCompany !== true)
    items.push({ ...base, kind: 'unknown', code: 'posting-unknown' });
  // Each missing document is its own question: an A1 certificate never clears the Limosa one.
  for (const missing of adviserQuestions(
    engagement.postingStatus,
    own,
    date,
    engagement.limosaSeenOn,
  ))
    items.push(
      missing === 'limosa'
        ? {
            ...base,
            kind: 'unknown',
            code: 'limosa-missing',
            ownCompany: engagement.ownCompany === true,
          }
        : { ...base, kind: 'unknown', code: 'posted-without', kinds: [missing] },
    );
  return items;
}

/**
 * BC36, ADR 0202: the work permit on file ended before that day, with no later one and no paper
 * recorded that covers the wait for its renewal. A worker with no permit on file gives nothing:
 * Flie does not know who needs one, and never asks a nationality.
 */
function workPermitItems(
  workerId: string,
  name: string,
  own: readonly ReadyDocument[],
  { date, permitRenewals }: ReadyInputs,
): ReadyItem[] {
  if (permitRenewals === undefined) return [];
  const permits = own.filter((document) => document.kind === 'work-permit');
  if (permits.some((permit) => current(permit, date))) return [];
  const ended = permits
    .flatMap(({ validUntil }) => (validUntil !== null && validUntil < date ? [validUntil] : []))
    .sort()
    .at(-1);
  if (ended === undefined) return [];
  const renewal = permitRenewals.find((record) => record.workerId === workerId);
  if ((renewal?.temporaryUntil ?? '') >= date) return [];
  return [
    {
      subject: 'worker',
      id: workerId,
      name,
      kind: 'gap',
      code: 'work-permit-ended',
      endedOn: ended,
      ...(renewal === undefined ? {} : { askedOn: renewal.askedOn }),
    },
  ];
}

function siteItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const base = { subject: 'site', id: worksiteId, name } as const;
  const site = inputs.compliance.sites.find((candidate) => candidate.worksiteId === worksiteId);
  const worksite = inputs.worksites.find((candidate) => candidate.id === worksiteId);
  if (site === undefined || worksite === undefined)
    return [{ ...base, kind: 'gap', code: 'site-closed' }];
  const items: ReadyItem[] = [];
  // BC28, ADR 0048: the catalogue's rules are written for sites in Belgium; a site abroad gets
  // none of its items, only the company's own records below, and the page says so once.
  const abroad = (worksite.country ?? BELGIUM) !== BELGIUM;
  const company = site.evaluations.filter((evaluation) => evaluation.party === 'company');
  // ADR 0042: no declaration is expected where the declaration of works is not applicable, such
  // as works below the thresholds; anything else, unknown included, leaves the gap.
  const declaration = company.find(
    (evaluation) => evaluation.obligation === 'declaration-of-works',
  );
  const notExpected = site.inputs.declarationId === null && declaration?.state === 'not-applicable';
  if (abroad) return [...permitItems(worksiteId, name, inputs)];
  if (site.inputs.declarationId === null && !notExpected)
    items.push({ ...base, kind: 'gap', code: 'no-declaration' });
  const ciao = company.some(
    (evaluation) =>
      evaluation.obligation.startsWith('attendance-ciao') && evaluation.state === 'required',
  );
  if (ciao && worksite.officialAttendanceUrl === null)
    items.push({ ...base, kind: 'gap', code: 'no-ciao-link' });
  const reasons = new Set<string>();
  for (const evaluation of company) {
    if (evaluation.state !== 'unknown') continue;
    // An unknown that comes from the installation, such as a rule not validated yet, is the same
    // on every site and day: the Obligations page says it once (amendment of 4 December 2026).
    if (installationWide(evaluation)) continue;
    // A missing declaration is its own gap; the declaration of works is noted once on the page.
    // Where none is expected, what still needs one is passed on.
    if (
      !notExpected &&
      (evaluation.reason === 'activity-unknown' || evaluation.reason === 'declaration-unknown')
    )
      continue;
    if (evaluation.obligation === 'declaration-of-works') continue;
    if (reasons.has(evaluation.reason)) continue;
    reasons.add(evaluation.reason);
    items.push({
      ...base,
      kind: 'unknown',
      code: 'obligation-unknown',
      reason: evaluation.reason,
      action: evaluation.nextAction,
    });
  }
  items.push(...permitItems(worksiteId, name, inputs));
  items.push(...coordinationItems(worksiteId, name, inputs));
  return items;
}

/** How many days before a site's start a missing prior notice is listed already. */
const NOTICE_AHEAD_DAYS = 30;

/**
 * BC23, ADR 0046 amendment of 7 December 2026: a site planned that day, whose recorded first
 * working day is that day or earlier (or not recorded), and whose recorded facts make the site
 * page's advice say that a prior notice or an execution coordinator appears to be needed, with
 * none recorded, is a gap. The same advice as on the site page, from the typed facts; an unknown
 * there gives nothing here, since the site page already lists what is missing. A site whose
 * recorded start is later gives no question about the coordinator yet: its page shows the days
 * still ahead. The prior notice is due fifteen calendar days before the start (art. 46), so it is
 * already a gap for a planned site that starts within `NOTICE_AHEAD_DAYS`.
 */
function coordinationItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const recorded = inputs.coordination?.find((entry) => entry.worksiteId === worksiteId);
  if (recorded === undefined) return [];
  const startsWithin = (days: number): boolean =>
    recorded.startsOn === null || recorded.startsOn <= shiftDays(inputs.date, days);
  if (!startsWithin(NOTICE_AHEAD_DAYS)) return [];
  const facts: SiteCoordination = {
    ...recorded,
    noticeReference: null,
    coordinatorCompany: null,
    coordinatorWorkerId: null,
    coordinatorMemberId: null,
    coordinatorName: null,
    version: 0,
  };
  const base = { subject: 'site', id: worksiteId, name, kind: 'gap' } as const;
  const items: ReadyItem[] = [];
  if (noticeAdvice(facts).state === 'likely') items.push({ ...base, code: 'prior-notice-missing' });
  if (!startsWithin(0)) return items;
  const coordinator = coordinatorAdvice(facts);
  if (coordinator.state === 'needed')
    items.push({ ...base, code: 'coordinator-missing', appointer: coordinator.appointer });
  return items;
}

/**
 * BC36 with BC4, ADR 0031 amendment of 23 December 2026: a company hired directly on a Flemish
 * site's project, with no day recorded for its written statement (Act of 30 April 1999, Flemish
 * art. 12/4, § 1, whatever the sector) or, where the declaration of works is worked out as
 * required, for its documents (government decree of 7 December 2018, arts. 79/1 to 79/3, 1°).
 * Where that is unknown or not applicable, the documents are not mentioned. An open question,
 * never a gap or a block, and only where the company switched the check on.
 */
function chainItems(sites: ReadonlyMap<string, string>, inputs: ReadyInputs): ReadyItem[] {
  return (inputs.chainChecks ?? []).flatMap((check): ReadyItem[] => {
    const planned = check.worksiteIds.filter((id) => sites.has(id));
    const declared = planned.find((id) => declarationRequired(id, inputs));
    const parts: ChainCheckPart[] = [];
    if (!check.statementReceived) parts.push('statement');
    if (declared !== undefined && !check.documentsSettled) parts.push('documents');
    // Named once, on the site that asks for the documents where there is one.
    const id = declared ?? planned[0];
    if (id === undefined || parts.length === 0) return [];
    return [
      {
        subject: 'site',
        id,
        name: sites.get(id) ?? '',
        kind: 'unknown',
        code: 'chain-check',
        label: check.name,
        parts,
      },
    ];
  });
}

function declarationRequired(worksiteId: string, inputs: ReadyInputs): boolean {
  return (
    inputs.compliance.sites
      .find((site) => site.worksiteId === worksiteId)
      ?.evaluations.some(
        (evaluation) =>
          evaluation.party === 'company' &&
          evaluation.obligation === 'declaration-of-works' &&
          evaluation.state === 'required',
      ) ?? false
  );
}

/** A site with no permit recorded gives nothing: Flie does not decide whether one is needed. */
function permitItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  return permitGaps(inputs.permits ?? [], [
    { worksiteId, worksiteLabel: name, date: inputs.date },
  ]).map((gap) => ({
    subject: 'site',
    id: worksiteId,
    name,
    kind: 'gap',
    code: 'permit-ended',
    permitKind: gap.kind,
    label: gap.label ?? '',
    endedOn: gap.endedOn,
  }));
}

const BELGIUM = 'BE';

/**
 * An own worker planned on a site outside Belgium with no A1 certificate issued by Belgium valid
 * that day (BC28, ADR 0048): one open question per worker and country, never a gap or a block.
 * Flie decides no applicable law; the office asks its adviser or social secretariat. Where the
 * answer does not say who issued a recorded A1 (a supervisor's view), nothing is decided.
 */
function abroadItems(
  workerId: string,
  name: string,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): ReadyItem[] {
  const worker = inputs.workers.find((candidate) => candidate.id === workerId);
  const engagement =
    worker?.active === true ? currentEngagement(worker.engagements, inputs.date) : null;
  if (engagement?.ownCompany !== true) return [];
  const countries = new Set<string>();
  for (const shift of shifts) {
    if (shift.workerId !== workerId) continue;
    const country = inputs.worksites.find((site) => site.id === shift.worksiteId)?.country;
    if (country !== undefined && country !== BELGIUM) countries.add(country);
  }
  if (countries.size === 0) return [];
  const a1 = inputs.documents.filter(
    (document) =>
      document.workerId === workerId && document.kind === 'a1' && current(document, inputs.date),
  );
  if (a1.some((document) => document.issuingCountry === undefined)) return [];
  if (a1.some((document) => document.issuingCountry === BELGIUM)) return [];
  return [...countries].map((country) => ({
    subject: 'worker',
    id: workerId,
    name,
    kind: 'unknown',
    code: 'a1-abroad',
    country,
  }));
}

/**
 * A kind the company requires at a site where the worker is planned that day, with no record
 * valid that day (BC8, ADR 0039 amendment): a gap from the company's own choice, never a rule.
 */
function safetyItems(
  workerId: string,
  name: string,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): ReadyItem[] {
  const safety = inputs.safety;
  if (safety === undefined) return [];
  const records = safety.qualifications.filter((record) => record.workerId === workerId);
  const items: ReadyItem[] = [];
  const seen = new Set<string>();
  for (const shift of shifts) {
    if (shift.workerId !== workerId || seen.has(shift.worksiteId)) continue;
    seen.add(shift.worksiteId);
    const required = requiredKinds(safety.requirements, safety.temporaryMobile, shift.worksiteId);
    // Basic safety training in the worker's first month, and site information, are advice.
    const first = firstSiteDayOf(safety.firstSiteDays, workerId) ?? inputs.date;
    const lacks = lacking(required, records, inputs.date, first).filter((lack) => !isAdvice(lack));
    if (lacks.length > 0)
      items.push({
        subject: 'worker',
        id: workerId,
        name,
        kind: 'gap',
        code: 'safety-missing',
        site: shift.worksiteLabel,
        lacks,
      });
  }
  return items;
}

/**
 * BC49, ADR 0114: a planned worker with no diisocyanate training valid that day, on a site where a
 * product the office marked as containing them is in use. Flie does not know who will handle it,
 * nor which level a task needs, so it is an open note per worker and site, never a gap.
 */
function trainingItems(
  workerId: string,
  name: string,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): ReadyItem[] {
  if (inputs.safety === undefined) return [];
  const trained = inputs.safety.qualifications.some(
    (record) =>
      record.workerId === workerId &&
      record.kind === 'diisocyanate-training' &&
      covers(record, inputs.date),
  );
  if (trained) return [];
  const sites = new Map(
    shifts
      .filter((shift) => shift.workerId === workerId)
      .map((shift) => [shift.worksiteId, shift.worksiteLabel]),
  );
  return [...sites].flatMap(([worksiteId, site]): ReadyItem[] => {
    const label = productNames(inputs, worksiteId, 'yes');
    return label === ''
      ? []
      : [
          {
            subject: 'worker',
            id: workerId,
            name,
            kind: 'unknown',
            code: 'diisocyanate-training',
            site,
            label,
          },
        ];
  });
}

/**
 * BC94, ADR 0238 (Code of well-being at work, art. VI.2-12, § 1): a planned worker with no dust
 * instruction in the year before that day, on a site with an order ticked for it. The plan does not
 * say who does the dusty work, so it is an open note per worker and site, never a gap; it says
 * nothing about exposure.
 */
function dustItems(
  workerId: string,
  name: string,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): ReadyItem[] {
  if (inputs.safety === undefined) return [];
  const last = inputs.safety.qualifications
    .filter(
      (record) =>
        record.workerId === workerId &&
        record.kind === 'dust-instruction' &&
        record.obtainedOn <= inputs.date,
    )
    .map(({ obtainedOn }) => obtainedOn)
    .sort()
    .at(-1);
  if (last !== undefined && inputs.date <= yearlyEnd(last)) return [];
  const sites = new Map(
    shifts
      .filter((shift) => shift.workerId === workerId)
      .map((shift) => [shift.worksiteId, shift.worksiteLabel]),
  );
  return [...sites]
    .filter(([id]) =>
      (inputs.risks ?? []).some(({ kind, worksiteId }) => kind === 'dust' && worksiteId === id),
    )
    .map(([, site]) => ({
      subject: 'worker',
      id: workerId,
      name,
      kind: 'unknown',
      code: 'dust-instruction',
      site,
      ...(last === undefined ? {} : { endedOn: last }),
    }));
}

/**
 * BC48, ADR 0198: a planned worker on a site where the company removes asbestos itself that day,
 * without the training for it, or whose refresher was missed (Code, arts. VI.3-67 and VI.3-68). The
 * plan does not say who does the removal, so it is an open note per worker and site, never a gap.
 */
function removalTrainingItems(
  workerId: string,
  name: string,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): ReadyItem[] {
  if (inputs.safety === undefined) return [];
  const records = inputs.safety.qualifications.filter((record) => record.workerId === workerId);
  const sites = new Map(
    shifts
      .filter((shift) => shift.workerId === workerId)
      .map((shift) => [shift.worksiteId, shift.worksiteLabel]),
  );
  return [...sites].flatMap(([worksiteId, site]): ReadyItem[] => {
    const removals = (inputs.removals ?? []).filter((order) => order.worksiteId === worksiteId);
    if (removals.length === 0) return [];
    // The strictest work of the day decides: the short training is for simple operations only.
    const method = removals.some((order) => order.method === 'other') ? 'other' : 'simple';
    const state = removalTraining(records, method, inputs.date);
    return state === 'held'
      ? []
      : [
          {
            subject: 'worker',
            id: workerId,
            name,
            kind: 'unknown',
            code: state === 'none' ? 'asbestos-training' : 'asbestos-refresher',
            site,
          },
        ];
  });
}

const NOTICE_CODES: Readonly<Record<NoticeIssue, ReadyCode>> = {
  missing: 'asbestos-notice',
  short: 'asbestos-notice-short',
  moved: 'asbestos-notice-moved',
};

/** What is open about the notice for the day's own removal work (Code, art. VI.3-27, § 2). */
const removalItems = (inputs: ReadyInputs): ReadyItem[] =>
  (inputs.removals ?? []).flatMap((order) =>
    noticeIssues(order, inputs.date).map((issue): ReadyItem => ({
      subject: 'order',
      id: order.workOrderId,
      name: order.title,
      site: order.worksiteLabel,
      kind: 'unknown',
      code: NOTICE_CODES[issue],
    })),
  );

const productNames = (
  inputs: ReadyInputs,
  worksiteId: string,
  answer: ReadyProduct['diisocyanates'],
): string =>
  (inputs.products ?? [])
    .filter((product) => product.worksiteId === worksiteId && product.diisocyanates === answer)
    .map((product) => product.name)
    .join(', ');

/**
 * Who gives first aid on a temporary or mobile site in Belgium where nobody planned that day holds a
 * first-aid record (royal decree of 25 January 2001, annex III, part A, item 13; BC80, ADR 0149).
 * Somebody else's first-aider, named on the site's card, is an answer. A question, never a gap.
 * A record without an end date answers for a year: the refresher is yearly unless the employer's
 * risk assessment allows two years (Codex, art. I.5-9), and then the office records the end date.
 */
function firstAidItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const { date, safety } = inputs;
  if (safety === undefined || inputs.firstAid === undefined) return [];
  if (countryOf(inputs, worksiteId) !== BELGIUM) return [];
  if (temporaryMobileAt(safety.temporaryMobile, worksiteId) !== 'yes') return [];
  const planned = new Set(
    inputs.shifts
      .filter((shift) => shift.worksiteId === worksiteId)
      .map(({ workerId }) => workerId),
  );
  const held = safety.qualifications.some(
    (record) =>
      planned.has(record.workerId) &&
      record.kind === 'first-aid' &&
      covers(record, date) &&
      (record.validUntil !== null || date <= addYears(record.obtainedOn, 1)),
  );
  const elsewhere = inputs.firstAid.some(
    (entry) =>
      entry.worksiteId === worksiteId &&
      entry.by !== null &&
      entry.by !== 'own' &&
      (entry.from === null || entry.from <= date),
  );
  return held || elsewhere
    ? []
    : [{ subject: 'site', id: worksiteId, name, kind: 'unknown', code: 'first-aid-open' }];
}

/** The installation of a site's own connection is checked every year (AREI Book 1, 6.5.2; BC112). */
function powerItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  if (countryOf(inputs, worksiteId) !== BELGIUM) return [];
  const own = (inputs.power ?? []).filter((card) => card.worksiteId === worksiteId);
  const [first] = own;
  if (first === undefined) return [];
  const never = own.some(({ checkedOn }) => checkedOn === null);
  return [
    {
      subject: 'site',
      id: worksiteId,
      name,
      kind: 'unknown',
      code: never ? 'power-unchecked' : 'power-check-past',
    },
  ];
}

/** A product nobody recorded an answer for: the label or sheet says it (BC49, ADR 0114). */
function productItems(worksiteId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const label = productNames(inputs, worksiteId, 'unknown');
  return label === ''
    ? []
    : [
        {
          subject: 'site',
          id: worksiteId,
          name,
          kind: 'unknown',
          code: 'diisocyanates-unknown',
          label,
        },
      ];
}

/**
 * A newcomer without a welcome recorded (BC44, ADR 0065): one gap, advice only. For an agency
 * engagement read by an administrator, the workstation sheet is drawn up "voor elke uitzendkracht
 * die tewerkgesteld wordt op een werkpost of functie waarvoor gezondheidstoezicht verplicht is"
 * (Codex art. X.2-3, § 2; amendment of 15 December 2026), so its absence is a question, not a
 * gap: with no sheet recorded, whether health surveillance applies is not known either, and a
 * sheet recorded with health surveillance unknown keeps that question open. Yes with no sheet
 * number is a gap (the sheet is due); yes with a number, or no, raises nothing. Nothing is held.
 */
function welcomeItems(workerId: string, name: string, inputs: ReadyInputs): ReadyItem[] {
  const entry = inputs.welcome?.find((each) => each.workerId === workerId);
  if (entry === undefined || !isNewcomer(entry, inputs.date)) return [];
  const base = { subject: 'worker', id: workerId, name } as const;
  const items: ReadyItem[] = [];
  if (entry.record === null) items.push({ ...base, kind: 'gap', code: 'welcome-missing' });
  if (entry.agency && entry.sheet === null)
    items.push({ ...base, kind: 'unknown', code: 'sheet-unknown' });
  if (entry.agency && entry.sheet?.healthSurveillance === 'yes' && entry.sheet.sheetNumber === null)
    items.push({ ...base, kind: 'gap', code: 'sheet-due' });
  if (entry.agency && entry.sheet?.healthSurveillance === 'unknown')
    items.push({ ...base, kind: 'unknown', code: 'health-surveillance-unknown' });
  return items;
}

/**
 * BC27, ADR 0069: a work order planned that day, marked as mechanical ground works, with no day
 * recorded for the plans received. On a Flemish site it is a gap from the company's own records:
 * "mag slechts een aanvang nemen met de uitvoering van de desbetreffende grondwerken nadat hij
 * [...] de in paragraaf 1 bedoelde informatie ontvangen heeft" (KLIP decree of 14 March 2008,
 * art. 11, § 2, in force at least since 1 January 2016). On a site with no region recorded it is
 * an unknown; a Brussels or Walloon site gives nothing, as KLIP is Flemish. Advice only, no
 * penalty and no exemption decided (art. 8 exempts works by hand and force majeure). A company may
 * switch the note off (ADR 0045).
 */
function groundWorksItems(inputs: ReadyInputs): ReadyItem[] {
  if (inputs.groundPlansNote === false) return [];
  return (inputs.groundWorks ?? []).flatMap((order): ReadyItem[] => {
    if (order.plansReceived || (order.country ?? BELGIUM) !== BELGIUM) return [];
    if (order.region !== null && order.region !== 'flanders') return [];
    return [
      {
        subject: 'order',
        id: order.workOrderId,
        name: order.title,
        site: order.worksiteLabel,
        kind: order.region === null ? 'unknown' : 'gap',
        code: order.region === null ? 'ground-region-unknown' : 'ground-plans-missing',
      },
    ];
  });
}

/**
 * BC27, ADR 0090: works in the protected zone of a transport pipeline (royal decree of
 * 21 September 1988, arts. 4 and 5, federal). On the planned day: the operators' answers and the
 * signed findings document, where no day is recorded. From the last day to confirm the start by
 * phone, also before the planned day: that confirmation. Advice only; urgent repairs (art. 5/1)
 * and works for a pipeline or network operator (arts. 6 to 6/4) follow other steps, which Flie
 * does not tell apart.
 */
function pipelineItems(inputs: ReadyInputs): ReadyItem[] {
  return (inputs.pipelineWorks ?? []).flatMap((order): ReadyItem[] => {
    if (order.country !== BELGIUM || order.plannedOn < inputs.date) return [];
    const starts = order.plannedOn === inputs.date;
    const confirmBy = confirmStartBy(order.plannedOn);
    const steps: PipelineStep[] = [];
    if (starts && !order.answered) steps.push('answers');
    if (!order.startConfirmed && confirmBy <= inputs.date) steps.push('confirmation');
    if (starts && !order.findingsSigned) steps.push('findings');
    if (steps.length === 0) return [];
    return [
      {
        subject: 'order',
        id: order.workOrderId,
        name: order.title,
        site: order.worksiteLabel,
        kind: 'gap',
        code: 'pipeline-steps',
        steps,
        plannedOn: order.plannedOn,
        confirmBy,
      },
    ];
  });
}

/**
 * BC61, ADR 0121: the customer decides whether its permission is needed (Code of well-being at
 * work, art. III.3-28), so a missing or expired paper is a question, never a gap. The rules are
 * for a customer who employs people there; while that is not recorded, that is asked first.
 */
function fireItems(inputs: ReadyInputs): ReadyItem[] {
  const codeOf = (order: PlannedFireWork): ReadyCode | null => {
    if (order.country !== BELGIUM || order.customerEmploys === 'no') return null;
    if (!order.signed)
      return order.customerEmploys === 'unknown'
        ? 'fire-employer-unknown'
        : 'fire-permission-missing';
    if (order.validUntil !== null && order.validUntil < inputs.date) return 'fire-permission-ended';
    if (order.validFrom !== null && order.validFrom > inputs.date) return 'fire-permission-early';
    return null;
  };
  return (inputs.fireWorks ?? []).flatMap((order): ReadyItem[] => {
    const code = codeOf(order);
    if (code === null) return [];
    return [
      {
        subject: 'order',
        id: order.workOrderId,
        name: order.title,
        site: order.worksiteLabel,
        kind: 'unknown',
        code,
        ...(code === 'fire-permission-ended' && order.validUntil !== null
          ? { endedOn: order.validUntil }
          : {}),
      },
    ];
  });
}

/**
 * BC56, ADR 0122: in Brussels the installer tells the network operator together with the customer,
 * solar panels and batteries before they are placed (technical regulation, arts. 3.25, § 7, and
 * 3.71, § 3), the others before they go into service or, as the same article also says, within
 * thirty days after (art. 2.5). An open question until the day it was told is recorded.
 */
function operatorItems(inputs: ReadyInputs): ReadyItem[] {
  return (inputs.untoldDevices ?? []).flatMap((order): ReadyItem[] => {
    const power = (device: OperatorDevice): boolean => device === 'solar' || device === 'battery';
    const lines: [ReadyCode, readonly OperatorDevice[]][] =
      order.region === null
        ? [['operator-region-unknown', order.devices]]
        : [
            ['operator-before-placing', order.devices.filter(power)],
            ['operator-before-service', order.devices.filter((device) => !power(device))],
          ];
    return lines
      .filter(([, devices]) => devices.length > 0)
      .map(([code, devices]) => ({
        subject: 'order',
        id: order.workOrderId,
        name: order.title,
        site: order.worksiteLabel,
        kind: 'unknown',
        code,
        devices,
      }));
  });
}

/**
 * BC102, ADR 0237 (royal decree of 25 January 2001, annex III, B, II, 6, 11 and 12): a question per
 * order and kind of work, never a gap; it names nobody.
 */
function riskItems(inputs: ReadyInputs): ReadyItem[] {
  return (inputs.risks ?? []).flatMap((risk): ReadyItem[] => {
    const base = {
      subject: 'order',
      id: risk.workOrderId,
      name: risk.title,
      site: risk.worksiteLabel,
      kind: 'unknown',
    } as const;
    // Asked per planned worker, in dustItems.
    if (risk.kind === 'dust') return [];
    if (risk.kind !== 'scaffold')
      return [{ ...base, code: 'risk-supervisor', risk: risk.kind, label: risk.kind }];
    const { inspection } = risk;
    return inspection === undefined
      ? []
      : [
          {
            ...base,
            code: 'scaffold-inspection',
            reason: inspection.reason,
            endedOn: inspection.day ?? '',
            nobodyPlanned: risk.nobodyPlanned === true,
          },
        ];
  });
}

/** Each planned worker and site once, in the order first planned, with what is not ready. */
export function readyCheck(inputs: ReadyInputs): ReadyCheck {
  const shifts = inputs.shifts.filter((shift) => shift.date === inputs.date);
  const workers = new Map<string, string>();
  const sites = new Map<string, string>();
  for (const shift of shifts) {
    if (!workers.has(shift.workerId)) workers.set(shift.workerId, shift.workerName);
    if (!sites.has(shift.worksiteId)) sites.set(shift.worksiteId, shift.worksiteLabel);
  }
  const items: ReadyItem[] = [];
  const readyWorkers: string[] = [];
  const readySites: string[] = [];
  for (const [id, name] of workers) {
    const found = [
      ...workerItems(id, name, shifts, inputs),
      ...safetyItems(id, name, shifts, inputs),
      ...trainingItems(id, name, shifts, inputs),
      ...removalTrainingItems(id, name, shifts, inputs),
      ...dustItems(id, name, shifts, inputs),
      ...abroadItems(id, name, shifts, inputs),
      ...welcomeItems(id, name, inputs),
    ];
    if (found.length === 0) readyWorkers.push(name);
    items.push(...found);
  }
  const ground = groundWorksItems(inputs);
  const pipelines = pipelineItems(inputs);
  const fire = fireItems(inputs);
  const chain = chainItems(sites, inputs);
  // BC48, ADR 0096: an open question per order (Code of well-being, art. VI.3-10, § 1), never a gap.
  const asbestos = (inputs.asbestos ?? []).map((order): ReadyItem => ({
    subject: 'order',
    id: order.workOrderId,
    name: order.title,
    site: order.worksiteLabel,
    kind: 'unknown',
    code: order.doubt ? 'asbestos-doubt' : 'asbestos-open',
  }));
  const removals = removalItems(inputs);
  const risks = riskItems(inputs);
  const early = earlyStarts(inputs.withdrawals ?? [], shifts).map((start): ReadyItem => ({
    subject: 'site',
    id: start.worksiteId,
    name: start.worksiteLabel,
    kind: 'gap',
    code: EARLY_CODES[start.missing],
    endedOn: start.until,
    quotationId: start.quotationId,
  }));
  // A site is not ready when an order planned there that day is not; a later one leaves it be.
  const orderSites = new Set([
    ...(inputs.asbestos ?? []).map((order) => order.worksiteId),
    ...(inputs.untoldDevices ?? []).map((order) => order.worksiteId),
    ...(inputs.risks ?? [])
      .filter((order) => risks.some((item) => item.id === order.workOrderId))
      .map((order) => order.worksiteId),
    ...(inputs.removals ?? [])
      .filter((order) => removals.some((item) => item.id === order.workOrderId))
      .map((order) => order.worksiteId),
    ...(inputs.groundWorks ?? [])
      .filter((order) => ground.some((item) => item.id === order.workOrderId))
      .map((order) => order.worksiteId),
    ...(inputs.pipelineWorks ?? [])
      .filter(
        (order) =>
          order.plannedOn === inputs.date &&
          pipelines.some((item) => item.id === order.workOrderId),
      )
      .map((order) => order.worksiteId),
    ...(inputs.fireWorks ?? [])
      .filter((order) => fire.some((item) => item.id === order.workOrderId))
      .map((order) => order.worksiteId),
  ]);
  for (const [id, name] of sites) {
    const found = [
      ...siteItems(id, name, inputs),
      ...firstAidItems(id, name, inputs),
      ...powerItems(id, name, inputs),
      ...productItems(id, name, inputs),
      ...chain.filter((item) => item.id === id),
      ...early.filter((item) => item.id === id),
    ];
    if (found.length === 0 && !orderSites.has(id)) readySites.push(name);
    items.push(...found);
  }
  items.push(
    ...ground,
    ...pipelines,
    ...asbestos,
    ...removals,
    ...risks,
    ...fire,
    ...operatorItems(inputs),
  );
  // Gaps before unknowns, each in planning order.
  items.sort((a, b) => Number(a.kind === 'unknown') - Number(b.kind === 'unknown'));
  const abroadSites = [...sites]
    .filter(([id]) => {
      const country = inputs.worksites.find((site) => site.id === id)?.country;
      return country !== undefined && country !== BELGIUM;
    })
    .map(([, name]) => name);
  const abroadMonths = monthsAbroad(workers, shifts, inputs);
  return {
    date: inputs.date,
    items,
    readyWorkers,
    readySites,
    abroadSites,
    ...(abroadMonths === null
      ? {}
      : { abroadMonths, replacements: possibleReplacements(shifts, inputs) }),
  };
}

/**
 * The months abroad of each own worker planned that day on a site outside Belgium, for the
 * countries of that day's sites (ADR 0048 amendment of 7 December 2026). A month counts once it
 * holds one day planned or worked there; Flie does not know where one posting starts or ends.
 */
function monthsAbroad(
  workers: ReadonlyMap<string, string>,
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): AbroadMonths[] | null {
  const abroad = inputs.abroad;
  if (abroad === undefined) return null;
  const current = inputs.date.slice(0, 7);
  const result: AbroadMonths[] = [];
  for (const [workerId, name] of workers) {
    const worker = inputs.workers.find((candidate) => candidate.id === workerId);
    const engagement =
      worker?.active === true ? currentEngagement(worker.engagements, inputs.date) : null;
    if (engagement?.ownCompany !== true) continue;
    const countries = new Set(
      shifts
        .filter((shift) => shift.workerId === workerId)
        .map((shift) => countryOf(inputs, shift.worksiteId))
        .filter((country) => country !== BELGIUM),
    );
    for (const country of countries) {
      const months = [
        ...new Set(
          abroad.days
            .filter(
              (day) =>
                day.workerId === workerId && day.country === country && day.date >= abroad.from,
            )
            .map((day) => day.date.slice(0, 7)),
        ),
      ].sort();
      result.push({
        workerId,
        name,
        country,
        from: abroad.from,
        months,
        ahead: months.filter((month) => month > current).length,
      });
    }
  }
  return result;
}

/**
 * For each worker planned that day at a site abroad: the own colleagues whose last planned day
 * there came before the worker's first, and of those only who left last. Colleagues whose days
 * overlapped worked side by side, so they raise nothing.
 */
function possibleReplacements(
  shifts: readonly PlannedShift[],
  inputs: ReadyInputs,
): PossibleReplacement[] {
  const stays = inputs.abroad?.stays ?? [];
  return stays
    .filter((stay) =>
      shifts.some(
        (shift) => shift.workerId === stay.workerId && shift.worksiteId === stay.worksiteId,
      ),
    )
    .flatMap((stay) => {
      const left = stays.filter(
        (other) => other.worksiteId === stay.worksiteId && other.lastOn < stay.firstOn,
      );
      if (left.length === 0) return [];
      const lastOn = left.reduce((last, other) => (other.lastOn > last ? other.lastOn : last), '');
      return [
        {
          workerId: stay.workerId,
          name: stay.workerName,
          site: shifts.find((shift) => shift.worksiteId === stay.worksiteId)?.worksiteLabel ?? '',
          firstOn: stay.firstOn,
          earlier: left.filter((other) => other.lastOn === lastOn).map((other) => other.workerName),
          lastOn,
        },
      ];
    });
}

/** How many gaps and open questions a check found. */
export function readyCounts(check: ReadyCheck): {
  readonly gaps: number;
  readonly unknowns: number;
} {
  const gaps = check.items.filter((item) => item.kind === 'gap').length;
  return { gaps, unknowns: check.items.length - gaps };
}
