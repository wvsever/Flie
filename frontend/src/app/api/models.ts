/** Types of the JSON contract in contracts/openapi.yaml. */
export type Role = 'employee' | 'supervisor' | 'admin';
export type MemberStatus = 'active' | 'deactivated';
export type InvitationStatus = 'pending' | 'accepted' | 'revoked' | 'expired';
export const ROLES: readonly Role[] = ['employee', 'supervisor', 'admin'];

export interface SessionUser {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
}

export interface Company {
  readonly displayName: string;
  readonly locale: string;
  readonly timezone: string;
  readonly version: number;
}

export interface Member {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly status: MemberStatus;
  readonly version: number;
}

export interface Invitation {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
  readonly status: InvitationStatus;
  readonly expiresAt: string;
  readonly createdAt: string;
}

export interface SignInProvider {
  readonly id: string;
  /** Null for a single provider configured without a name. */
  readonly name: string | null;
  /**
   * Set by the server from the provider's issuer: show that provider's own sign-in button,
   * following its brand guidelines. Null for any other identity provider.
   */
  readonly brand: 'google' | 'microsoft' | null;
  /**
   * How the provider signs people in, when the page names it in its own words: `email-code` for a
   * one-time code sent by email. Null when the provider's name is shown.
   */
  readonly kind: 'email-code' | null;
}

export interface SignInMethods {
  readonly oidc: boolean;
  readonly providers: readonly SignInProvider[];
  readonly development: boolean;
  /** A demonstration installation with synthetic data (ADR 0016): show the demo banner. */
  readonly demo: boolean;
  /**
   * How people sign in to a demo: 'one-click' synthetic members (public demo), or 'reviewer'
   * (authenticated shared demo: provider sign-in, then a persona). Null outside a demo.
   */
  readonly demoSignIn: 'one-click' | 'reviewer' | null;
  /** Loopback development of the authenticated demo: a reviewer without a provider. */
  readonly developmentReviewer: boolean;
}

/**
 * A reviewer's session on the authenticated shared demo. The reviewer's identity is never
 * sent to the app; only the version of the persona choice, which every request names.
 */
export interface DemoSession {
  readonly reviewer: true;
  readonly personaVersion: number;
}

export interface DevMember {
  readonly id: string;
  readonly displayName: string;
  readonly role: Role;
}

export type RecordState = 'active' | 'archived';
export type SiteRole = 'crew' | 'supervisor';
export const SITE_ROLES: readonly SiteRole[] = ['crew', 'supervisor'];

export interface Employer {
  readonly id: string;
  readonly displayName: string;
  readonly ownCompany: boolean;
  /** A temporary work agency, the legal employer of the workers it places (BC15, ADR 0038). */
  readonly temporaryAgency: boolean;
  readonly state: RecordState;
  readonly version: number;
}

/** The reference a lending note may hold (Act of 24 July 1987, art. 32, § 1). */
export type LendingReferenceKind = 'permission' | 'notice';

/**
 * A lending note (BC26, ADR 0047 amendment): an own worker lent to another company. A link to the
 * worker's record, the borrower, the days and an optional reference; administrators only.
 */
export interface LendingNote {
  readonly id: string;
  /** Null once the person was erased. */
  readonly workerId: string | null;
  readonly borrowerEmployerId: string | null;
  /** Ten digits, without dots. */
  readonly borrowerCompanyNumber: string | null;
  readonly startsOn: string;
  readonly endsOn: string;
  readonly referenceKind: LendingReferenceKind | null;
  readonly reference: string | null;
  readonly version: number;
}

export type AgencyDecision = 'open' | 'accepted' | 'disputed';

/** The hours an agency's invoice lists for one worker and week, typed by hand (BC15, ADR 0038). */
export interface AgencyInvoiceLine {
  readonly id: string;
  readonly employerId: string;
  readonly weekStart: string;
  readonly workerId: string;
  readonly invoiceReference: string;
  readonly invoicedMinutes: number;
  readonly decision: AgencyDecision;
  readonly decisionNote: string | null;
  /** The approved minutes the decision was made against; null when nothing was approved. */
  readonly decidedApprovedMinutes: number | null;
  readonly decidedAt: string | null;
  readonly decidedByName: string | null;
  readonly version: number;
}

export interface Engagement {
  readonly id: string;
  readonly workerId: string;
  readonly employerId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  /** Recorded by a person for the dossier (BC4, ADR 0031). */
  readonly postingStatus: PostingStatus;
  readonly postingNote: string | null;
  /**
   * Manual or not (BC29, ADR 0050 amendment); 'unknown' until an administrator records it. Only
   * on what administrators read.
   */
  readonly workerCategory?: WorkerCategory;
  readonly version: number;
}

export type WorkerCategory = 'manual' | 'other' | 'unknown';

export type PostingStatus = 'unknown' | 'domestic' | 'posted' | 'exempt';
export type DossierKind =
  | 'limosa'
  | 'a1'
  | 'work-permit'
  | 'qualification'
  | 'liability-insurance'
  | 'accident-insurance'
  | 'ten-year-insurance'
  | 'recognition'
  | 'other';

/** A document recorded by hand for a worker or an employer (BC4, ADR 0031); never a copy. */
export interface DossierDocument {
  readonly id: string;
  readonly workerId: string | null;
  readonly employerId: string | null;
  readonly kind: DossierKind;
  readonly label: string | null;
  readonly reference: string | null;
  readonly issuingCountry: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
  readonly note: string | null;
  readonly checkedOn: string | null;
  readonly checkedBy: string | null;
  readonly withdrawnOn: string | null;
  readonly version: number;
}

export interface DossierAnswer {
  readonly documents: readonly DossierDocument[];
  /** Work permits the installation's key does not open (ADR 0209); absent from an older server. */
  readonly unreadablePermits?: readonly { readonly id: string; readonly workerId: string }[];
  readonly onwardSubcontracting: readonly {
    readonly employerId: string;
    readonly projectId: string;
    readonly projectLabel: string;
  }[];
  /** The day each Limosa receipt was seen; null or absent while the company's choice is off. */
  readonly limosaSeen?:
    readonly { readonly engagementId: string; readonly seenOn: string }[] | null;
}

/**
 * A site's crew and the validity of their dossier papers, for its supervisors and administrators
 * (BC4, ADR 0031 amendment of 4 December 2026): kind and days only, never a reference, country,
 * note or who checked it.
 */
export interface SiteDossier {
  readonly worksiteId: string;
  /** The company's today, from which validity is worked out. */
  readonly date: string;
  readonly crew: readonly SiteDossierMember[];
  readonly documents: readonly SiteDossierDocument[];
}

export interface SiteDossierMember {
  readonly workerId: string;
  readonly workerName: string;
  /** The engagement covering the date, else the first starting within 30 days, else null. */
  readonly engagement: {
    readonly employerId: string;
    readonly employerName: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly postingStatus: PostingStatus;
    /** The day the company saw the Limosa receipt, only while its choice is on. */
    readonly limosaSeenOn?: string;
  } | null;
}

export type SiteDossierDocument = Pick<
  DossierDocument,
  'workerId' | 'employerId' | 'kind' | 'label' | 'validFrom' | 'validUntil'
>;

/** Safety qualifications (BC8, ADR 0039). */
export type SafetyKind =
  | 'basic-safety'
  | 'work-at-height'
  | 'scaffolding'
  | 'forklift'
  | 'crane'
  | 'first-aid'
  | 'diisocyanate-training'
  | 'road-signs'
  | 'asbestos-training'
  | 'asbestos-simple-training'
  | 'asbestos-refresher'
  | 'dust-instruction'
  | 'other';
/** The level a diisocyanate training's certificate names (BC49, ADR 0114). */
export type TrainingLevel = 'general' | 'intermediate' | 'advanced';

/** What anyone who may see a record's validity sees: its kind and days. */
export interface SafetyValidity {
  readonly kind: SafetyKind;
  readonly obtainedOn: string;
  readonly validUntil: string | null;
}

/** The ground the company picked for an exemption from basic safety training (ADR 0039). */
export type ExemptionGround =
  | 'other-training'
  | 'experience'
  | 'established-abroad'
  | 'vca-certificate'
  | 'constructiv'
  | 'sector-experience'
  | 'agency-safety-pass';

/** Whether the company marked a worker as a PC 124 blue-collar worker, and their sector entry. */
export interface SafetyProfile {
  readonly workerId: string;
  readonly pc124BlueCollar: boolean;
  readonly sectorEntryOn: string | null;
}

export interface SafetyQualification extends SafetyValidity {
  readonly id: string;
  readonly workerId: string;
  readonly label: string | null;
  readonly issuer: string | null;
  readonly reference: string | null;
  readonly exemptionReason: string | null;
  readonly exemptionGround: ExemptionGround | null;
  /** Absent from an older server. */
  readonly trainingLevel?: TrainingLevel | null;
  readonly withdrawnOn: string | null;
  readonly version: number;
}

export interface SafetyRequirements {
  readonly worksiteId: string;
  readonly kinds: readonly SafetyKind[];
  /** 0 while none is recorded. */
  readonly version: number;
}

/** Whether a site is a temporary or mobile construction site (ADR 0039, 5 December 2026). */
export type TemporaryMobile = 'yes' | 'no' | 'unknown';

/** A site's recorded answer; a site without one is unknown and not listed. */
export interface SiteTemporaryMobile {
  readonly worksiteId: string;
  readonly answer: Exclude<TemporaryMobile, 'unknown'>;
}

/**
 * A worker's first planned or recorded day at a temporary or mobile construction site, or at a
 * site where the company requires basic safety training.
 */
export interface FirstSiteDay {
  readonly workerId: string;
  readonly firstDay: string;
}

/**
 * A worker's first planned or recorded day on one such site: the site information of art. 50bis,
 * § 4 is reminded up to it, for each new site (owner decision of 8 December 2026).
 */
export interface SiteFirstDay extends FirstSiteDay {
  readonly worksiteId: string;
}

export interface SafetyAnswer {
  readonly qualifications: readonly SafetyQualification[];
  readonly requirements: readonly SafetyRequirements[];
  readonly temporaryMobile: readonly SiteTemporaryMobile[];
  readonly firstSiteDays: readonly FirstSiteDay[];
  /** Per worker and site; absent where the page has not read them. */
  readonly siteFirstDays?: readonly SiteFirstDay[];
  readonly profiles: readonly SafetyProfile[];
  /** Products in use that somebody marked as containing diisocyanates; absent from an older server. */
  readonly diisocyanateProducts?: readonly {
    readonly worksiteId: string;
    readonly name: string;
  }[];
}

/** A site's requirements and its crew's validity, for administrators and its supervisors. */
export interface SiteSafety extends SafetyRequirements {
  readonly temporaryMobile: TemporaryMobile;
  readonly crew: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly firstSiteDay: string | null;
    /** The first planned or recorded day on this site; null while there is none. */
    readonly firstDayHere: string | null;
    readonly qualifications: readonly (SafetyValidity & { readonly exempt: boolean })[];
  }[];
}

export interface Worker {
  readonly id: string;
  readonly displayName: string;
  readonly userId: string | null;
  readonly active: boolean;
  readonly erased: boolean;
  readonly version: number;
  readonly engagements: readonly Engagement[];
}

export interface Project {
  readonly id: string;
  readonly label: string;
  /** In euro cents; null until recorded (ADR 0025, second amendment). */
  readonly contractValueExclVatCents: number | null;
  readonly contractRole: ContractRole | null;
  /** Subcontracting levels below the company: 0, 1, or 2 for two or more. */
  readonly subcontractingLevels: number | null;
  /** Whether the works need a prior notice under the Welfare Act; null unrecorded (ADR 0042). */
  readonly priorNotice: boolean | null;
  readonly state: RecordState;
  readonly version: number;
}

/** The company's place in a project's chain. */
export type ContractRole = 'main-contractor' | 'subcontractor';

/** The Belgian region a site lies in; regional rules read it. */
export type SiteRegion = 'flanders' | 'brussels' | 'wallonia';

export interface Worksite {
  readonly id: string;
  readonly projectId: string | null;
  readonly label: string;
  readonly address: string;
  readonly timezone: string;
  readonly latitude: number | null;
  readonly longitude: number | null;
  /** The official Check In and Out at Work link; opened only, never sent to. */
  readonly officialAttendanceUrl: string | null;
  /** Null until an administrator records it; regional rules stay unknown until then. */
  readonly region: SiteRegion | null;
  /** The site's country as an ISO code, 'BE' unless recorded otherwise (BC28, ADR 0048). */
  readonly country: string;
  readonly state: RecordState;
  readonly version: number;
}

export interface Assignment {
  readonly id: string;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly siteRole: SiteRole;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly version: number;
  readonly workerName: string;
}

export interface MyDay {
  readonly date: string;
  readonly worker: { readonly id: string; readonly displayName: string } | null;
  readonly assignments: readonly {
    readonly assignmentId: string;
    readonly siteRole: SiteRole;
    readonly worksite: Pick<Worksite, 'id' | 'label' | 'address' | 'timezone'> &
      Partial<Pick<Worksite, 'latitude' | 'longitude' | 'officialAttendanceUrl'>>;
  }[];
  /**
   * Which extra cards a worker's Today shows (company choices, all off by default). Absent from
   * a copy cached before they existed, which reads as all off.
   */
  readonly workerScreens?: WorkerScreens;
  /** The reader's receipts waiting for a decision or rejected; their way stays while any. */
  readonly receiptsToFollow?: number;
  /** Open snags of today's sites, sent only while the snags choice is on. */
  readonly openSnags?: readonly { readonly worksiteId: string; readonly count: number }[];
  /** The company's first-aid card (BC44), sent only while its choice is on and it says something. */
  readonly firstAidCard?: FirstAidCardContent | null;
  /** Today's sites where an order asks to photograph insulation first (BC62), a company choice. */
  readonly energyPhotoSites?: readonly string[];
}

/** What the first-aid card says; an empty text was not filled in. */
export interface FirstAidCardContent {
  readonly people: readonly string[];
  readonly reach: string;
  readonly boxPlace: string;
  readonly prevention: string;
  readonly workRulesPlace: string;
}

/** The company's choices for a worker's screens, as GET /me/day sends them. */
export interface WorkerScreens {
  readonly expenseReceipts: boolean;
  readonly timeOff: boolean;
  readonly snags: boolean;
  readonly trips: boolean;
  readonly materials: boolean;
  readonly signature: boolean;
  /** Absent in a day this phone kept from before the choice existed. */
  readonly deliveries?: boolean;
}

export const NO_WORKER_SCREENS: WorkerScreens = {
  expenseReceipts: false,
  timeOff: false,
  snags: false,
  trips: false,
  materials: false,
  signature: false,
  deliveries: false,
};

export type EventType = 'start' | 'break' | 'resume' | 'stop';
export type WorkState = 'off' | 'working' | 'on-break';

export interface DaySession {
  readonly startEventId: string;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly worksiteId: string | null;
  readonly worksiteLabel: string | null;
  readonly siteLinked: boolean;
  readonly workedMs: number;
  readonly breakMs: number;
}

export interface MyTime {
  readonly date: string;
  readonly state: WorkState;
  readonly workedTodayMs: number;
  readonly sessions: readonly DaySession[];
  readonly events: readonly {
    readonly id: string;
    readonly type: EventType;
    readonly occurredAt: string;
  }[];
  /** This week for "Hand in this week"; absent from a copy cached before it existed. */
  readonly handIn?: {
    readonly weekStart: string;
    /** The last day this week the published plan has the worker working; null without one. */
    readonly lastPlannedDay: string | null;
    readonly state: 'draft' | 'submitted' | 'approved';
  };
}

export interface SiteLabel {
  readonly id: string;
  readonly label: string;
  readonly latitude?: number | null;
  readonly longitude?: number | null;
}

export type TimesheetState = 'draft' | 'submitted' | 'approved';

export interface TimesheetRow {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly state: TimesheetState;
  readonly revision: string;
  readonly approvedRevision: string | null;
  readonly approvedAt: string | null;
  readonly complete: boolean;
  readonly dailyMs: readonly number[];
  readonly totalMs: number;
  readonly sessionCount: number;
  readonly openSessions: number;
  readonly pendingSiteSessions: number;
}

export type WorkOrderState = 'draft' | 'assigned' | 'in-progress' | 'completed' | 'accepted';
export type WorkOrderAction = 'assign' | 'start' | 'complete' | 'accept' | 'return';

export interface WorkOrder {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly title: string;
  readonly description: string;
  readonly plannedOn: string;
  readonly assigneeWorkerId: string | null;
  readonly assigneeName: string | null;
  readonly state: WorkOrderState;
  readonly completionNote: string | null;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;
  /** Marked as mechanical ground works by the office (BC27, ADR 0066). */
  readonly groundWorks?: boolean;
  /** Findings of unexpected cables or pipes nobody is recorded as told about yet. */
  readonly groundFindingsOpen?: number;
  /** The asbestos check (BC48, ADR 0096); absent while the company's choice is off. */
  readonly asbestos?: { readonly answer: string | null; readonly findsOpen: number };
  /** Made for an appliance or a complaint the technician may open (ADR 0176); absent otherwise. */
  readonly serviceJob?: true;
  /** While the company ticks risky work on orders (BC102, ADR 0237); absent otherwise. */
  readonly riskyWork?: true;
}

export interface WorkOrderOutcome {
  readonly workOrder: WorkOrder;
  readonly replayed: boolean;
}

/** Minutes in the last day in which a rate limit refused requests (administrators). */
export interface RateLimitAlerts {
  readonly asOf: string;
  readonly since: string;
  readonly refusals: readonly {
    readonly kind: 'auth' | 'mutation';
    readonly userId: string | null;
    readonly memberName: string | null;
    readonly minutes: number;
    readonly lastAt: string;
  }[];
}

export interface Dashboard {
  readonly asOf: string;
  readonly workingNow: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly state: 'working' | 'on-break';
    readonly since: string;
    readonly worksiteId: string | null;
    readonly worksiteLabel: string | null;
  }[];
  readonly pendingSites: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly startedAt: string;
  }[];
  readonly awaitingApproval: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly week: string;
  }[];
  readonly awaitingAcceptance: readonly {
    readonly id: string;
    readonly title: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly assigneeName: string | null;
  }[];
}

/** BC1: an obligation of the rule catalogue (ADR 0025). */
export type ObligationId =
  | 'attendance-ciaw'
  | 'attendance-ciao-construction'
  | 'attendance-ciao-cleaning'
  | 'declaration-of-works';

export type ComplianceState = 'required' | 'not-applicable' | 'unknown';

export type ComplianceNextAction =
  | 'register-ciaw-before-work'
  | 'provide-registration-means'
  | 'register-arrival-departure'
  | 'register-start-end-breaks'
  | 'record-declaration'
  | 'record-region'
  | 'configure-ciao-start'
  | 'declare-works-before-start'
  | 'inform-contractor-before-subcontracting'
  | 'record-contract-and-chain'
  | 'ask-adviser';

export interface ComplianceEvaluation {
  readonly obligation: ObligationId;
  readonly ruleVersion: number | null;
  readonly party: 'company' | 'person-on-site';
  readonly state: ComplianceState;
  readonly reason: string;
  readonly nextAction: ComplianceNextAction | null;
  /** When the duty is due; only on a required evaluation whose rule records it. */
  readonly timing?: ComplianceTiming;
}

export type ComplianceTiming = 'before-work-each-day' | 'in-real-time' | 'before-works-start';

export interface ComplianceRule {
  readonly obligation: ObligationId;
  readonly version: number;
  readonly jurisdiction: 'federal' | 'flanders' | 'brussels' | 'wallonia';
  readonly instruments: readonly { readonly citation: string; readonly url: string }[];
  readonly register: string;
  readonly validFrom: string;
  readonly validUntil: string | null;
  readonly validated: boolean;
}

export interface SiteCompliance {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /**
   * The site's country (BC28, ADR 0048 amendment of 7 December 2026); a site outside Belgium has
   * no evaluations. Absent from an answer of an older server: Belgium.
   */
  readonly country?: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly inputs: {
    readonly declarationId: string | null;
    readonly declarationVersion: number | null;
    readonly activity: string | null;
    readonly amountExclVatCents: number | null;
    readonly subcontractingLevels: number | null;
    readonly ciaoStartDate: string | null;
    /** Absent from a record kept before the second amendment of ADR 0025. */
    readonly region?: SiteRegion | null;
    readonly projectId?: string | null;
    readonly contractValueExclVatCents?: number | null;
    readonly contractRole?: ContractRole | null;
    readonly projectSubcontractingLevels?: number | null;
    /** From the project's chain or levels (ADR 0042); absent from older records. */
    readonly subcontractors?: 'none' | 'one' | 'several' | 'unclear' | null;
    readonly priorNotice?: boolean | null;
    readonly chainRole?: ContractRole | 'client' | null;
    /** The company's counting choice (ADR 0045); absent from older records. */
    readonly subcontractorCounting?: 'every-level' | 'direct-only';
  };
  readonly evaluations: readonly ComplianceEvaluation[];
  /** The people assigned to the site that day, supervisors first, with their own duties. */
  readonly people: readonly PersonOnSite[];
  /** Evaluations of this day kept as evidence, newest first. */
  readonly kept: readonly KeptEvaluation[];
}

/** A company in a project's chain, recorded by hand (BC2, ADR 0030). */
export type ChainRole = 'client' | 'main-contractor' | 'subcontractor';
export type ChainDeclarationStatus = 'not-declared' | 'declared' | 'not-required';

export interface ChainParty {
  readonly id: string;
  readonly projectId: string;
  readonly parentId: string | null;
  readonly role: ChainRole;
  readonly name: string;
  readonly companyNumber: string | null;
  readonly ownCompany: boolean;
  readonly contractValueExclVatCents: number | null;
  readonly startsOn: string | null;
  readonly endsOn: string | null;
  /** What a person recorded; null for the client. Never an authority's answer. */
  readonly declarationStatus: ChainDeclarationStatus | null;
  readonly declarationReference: string | null;
  readonly declaredOn: string | null;
  readonly declarationNote: string | null;
  /**
   * Ticked by an administrator: the written contract with the party that hired this one lists the
   * instructions the user company may give the other's workers (art. 31, ADR 0047 amendment).
   */
  readonly instructionsClause: boolean;
  readonly instructionsClauseOn: string | null;
  readonly instructionsClauseReference: string | null;
  /** The clauses ticked for a subcontractor's contract (BC4); absent from an older server. */
  readonly contractClauses?: readonly string[];
  /** Days received from a direct contractor on a Flemish project (ADR 0031); absent from an older server. */
  readonly statementReceivedOn?: string | null;
  readonly evidenceAskedOn?: string | null;
  readonly evidenceCompleteOn?: string | null;
  readonly evidenceReportedOn?: string | null;
  /** The statement on wages due that both signed (BC36, migration 0156). */
  readonly wageStatementSignedOn?: string | null;
  readonly wageStatementReference?: string | null;
  readonly version: number;
}

/** RSZ's Catena, read only when an administrator asks (BC33, ADR 0043). */
export type CatenaMode = 'mock' | 'simulation' | 'production';

export interface CatenaCompany {
  /** As Catena gives it; null when it gives none. */
  readonly name: string | null;
  /** The Belgian company number, or null for a foreign company or a person. */
  readonly companyNumber: string | null;
  /** A foreign company's VAT number or other identifier, as given. */
  readonly foreignNumber: string | null;
}

export interface CatenaDeclaration {
  /** 13 digits and capitals. */
  readonly reference: string;
  /** RSZ's own codes: the published contract names no closed list. */
  readonly status: string | null;
  readonly sector: string | null;
  /** For works with an end, or without one; null when Catena does not say. */
  readonly purpose: 'specific' | 'continuous' | null;
  /** The main place of work on one line. */
  readonly place: string | null;
  readonly client: CatenaCompany | null;
  readonly startsOn: string | null;
  readonly endsOn: string | null;
}

export interface CatenaContract {
  /** The declaration's reference, `/` and an index. */
  readonly reference: string;
  readonly status: string | null;
  readonly contractor: CatenaCompany | null;
  readonly startsOn: string | null;
  readonly endsOn: string | null;
  /** Euro cents. The contract does not say whether VAT is included. */
  readonly amountCents: number | null;
}

export interface CatenaRelationship {
  readonly id: string;
  /** Null for the contractor of the contract itself. */
  readonly parentId: string | null;
  readonly contractReference: string | null;
  readonly company: CatenaCompany | null;
  readonly startsOn: string | null;
  readonly endsOn: string | null;
}

export interface CatenaPage<T> {
  readonly items: readonly T[];
  /** How many there are in all, which can be more than were read; null when not said. */
  readonly total: number | null;
}

/** Why nothing could be read. `code` is the last part of RSZ's problem type, never its text. */
export type CatenaFailure =
  | { readonly kind: 'refused'; readonly code: string }
  | {
      readonly kind: 'unavailable';
      readonly note: 'no-token' | 'timeout' | 'transport-error' | 'server-error';
    }
  | { readonly kind: 'unreadable' };

export interface CatenaChain {
  readonly declaration: CatenaDeclaration;
  readonly contracts: CatenaPage<CatenaContract>;
  readonly relationships: CatenaPage<CatenaRelationship>;
}

export type CatenaReading = { readonly mode: CatenaMode } & (
  | { readonly outcome: 'declarations'; readonly declarations: CatenaPage<CatenaDeclaration> }
  | { readonly outcome: 'chain'; readonly reference: string; readonly chain: CatenaChain | null }
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure }
);

/** A subcontractor of the chain declared in Catena (BC33, ADR 0187). */
export interface CatenaSubmission {
  readonly id: string;
  readonly partyId: string;
  /** The declaration's reference, `/` and an index. */
  readonly contractReference: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  /** Unconfirmed: nobody knows yet what came of it. Absent: a person looked, it is not there. */
  readonly state: 'unconfirmed' | 'declared' | 'refused' | 'absent';
  readonly failure: string | null;
  readonly relationshipId: string | null;
  readonly createdAt: string;
}

export interface CatenaSubmissions {
  readonly canDeclare: boolean;
  readonly submissions: readonly CatenaSubmission[];
}

export type CatenaOutcome =
  | { readonly outcome: 'recorded'; readonly submission: CatenaSubmission }
  | { readonly outcome: 'found'; readonly found: readonly CatenaRelationship[] }
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure };

/** A code of RSZ's reference data, with RSZ's own words for it. */
export interface CatenaCode {
  readonly code: string;
  readonly labels: Readonly<Record<'nl' | 'fr' | 'de' | 'en', string | null>>;
}

export interface CatenaCodes {
  readonly activities: readonly CatenaCode[];
  readonly risks: readonly CatenaCode[];
}

export type CatenaCodesReading =
  | { readonly outcome: 'codes'; readonly codes: CatenaCodes }
  | { readonly outcome: 'failed'; readonly failure: CatenaFailure };

/** Units material is booked in (E1, ADR 0026). */
export type MaterialUnit =
  | 'piece'
  | 'metre'
  | 'square-metre'
  | 'cubic-metre'
  | 'kilogram'
  | 'tonne'
  | 'litre'
  | 'bag'
  | 'roll'
  | 'box'
  | 'pack';

/** One row of a work order's material ledger; a reversal has a negative quantity. */
export interface Material {
  readonly id: string;
  readonly workOrderId: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
  readonly reversesId: string | null;
  readonly reversedById: string | null;
  readonly bookedByName: string;
  readonly bookedAt: string;
  /** Booked by the reader. */
  readonly mine: boolean;
}

/** One delivered line of an order made for a work order; its booking takes `bookingId`. */
export interface DeliveredMaterial {
  readonly bookingId: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
  readonly deliveredOn: string;
  readonly supplierName: string;
}

/** A customer's signature on a completed work order (E1, ADR 0027). */
export interface Signature {
  readonly id: string;
  readonly orderVersion: number;
  readonly signerName: string;
  /** Points "x,y" on a 1000 by 400 grid; strokes separated by ";". Empty when signed by name. */
  readonly strokes: string;
  readonly digest: string;
  readonly signedAt: string;
  readonly capturedByName: string;
  /** The signed version is the order's last completion. */
  readonly current: boolean;
  /** The customer's address for their copy (ADR 0028); null when none was given. */
  readonly signerEmail: string | null;
  /** Copies e-mailed from the server. */
  readonly emails: readonly SignatureEmail[];
}

export interface SignatureEmail {
  readonly id: string;
  readonly recipient: string;
  readonly state: 'sent' | 'failed';
  readonly error: 'unauthorized' | 'rejected' | 'rate-limited' | 'unavailable' | null;
  readonly requestedAt: string;
}

export interface SignatureList {
  readonly signatures: readonly Signature[];
  /** The last customer address given at this site, to suggest. */
  readonly suggestedEmail: string | null;
  /** Whether the installation can e-mail copies from the server. */
  readonly serverMail: boolean;
}

/** A person assigned to a site on the day and the duties the rules give them there (BC1). */
export interface PersonOnSite {
  readonly workerId: string;
  readonly workerName: string;
  readonly siteRole: 'crew' | 'supervisor';
  readonly evaluations: readonly ComplianceEvaluation[];
}

/** The caller's own duties today at each site they are assigned to (GET /me/compliance). */
export interface MyComplianceDuties {
  readonly date: string;
  readonly evaluatedAt: string;
  readonly rules: readonly ComplianceRule[];
  readonly sites: readonly {
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly siteRole: 'crew' | 'supervisor';
    readonly evaluations: readonly ComplianceEvaluation[];
  }[];
}

/** A person's record about a kept, required obligation; never an authority's answer. */
export type EvidenceStatus = 'pending' | 'confirmed' | 'remarks' | 'refused';

export interface KeptEvaluation {
  readonly id: string;
  readonly worksiteId: string;
  readonly date: string;
  readonly evaluation: ComplianceEvaluation;
  readonly inputs: SiteCompliance['inputs'];
  readonly status: EvidenceStatus;
  readonly statusReference: string | null;
  readonly statusBy: string | null;
  readonly statusAt: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly version: number;
  readonly recordedByName?: string;
  readonly statusByName?: string | null;
  /** That day now evaluates differently: the facts or the rule changed since it was kept. */
  readonly stale?: boolean;
}

export interface ComplianceOverview {
  readonly date: string;
  readonly evaluatedAt: string;
  readonly rules: readonly ComplianceRule[];
  readonly sites: readonly SiteCompliance[];
  /** False when the company does not show this supervisor the contract value. */
  readonly contractValueShown: boolean;
}

/** Declared activity of the works, as far as official attendance needs it (BE2). */
export type DeclaredActivity = 'construction' | 'ready-mixed-concrete' | 'cleaning' | 'other';
export const DECLARED_ACTIVITIES: readonly DeclaredActivity[] = [
  'construction',
  'ready-mixed-concrete',
  'cleaning',
  'other',
];

export interface Declaration {
  readonly id: string;
  readonly worksiteId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly activity: DeclaredActivity;
  readonly declarationReference: string;
  readonly amountExclVatCents: number;
  readonly subcontractingLevels: number | null;
  readonly version: number;
}

export type OfficialProvider = 'ciaw' | 'ciao';

/** What the server's resolver decides; never a guess. */
export type Applicability =
  | { readonly kind: 'none'; readonly reason: string }
  | { readonly kind: 'review'; readonly reason: string }
  | { readonly kind: 'provider'; readonly provider: OfficialProvider; readonly model: string };

export interface SiteOfficialStatus {
  readonly date: string;
  readonly declarations: readonly Declaration[];
  readonly today: Applicability;
  readonly providerEnabled: boolean;
}

export type SubmissionState =
  'prepared' | 'dispatching' | 'received' | 'rejected' | 'outcome-unknown';

export interface OfficialSubmission {
  readonly id: string;
  readonly provider: OfficialProvider;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly action: 'in' | 'out' | 'presence';
  readonly occurredAt: string;
  readonly registrationDate: string;
  readonly state: SubmissionState;
  readonly receiptReference: string | null;
  readonly problems: readonly string[];
}

export interface MyOfficialStatus {
  readonly date: string;
  readonly workerId: string | null;
  readonly sites: readonly {
    readonly worksiteId: string;
    readonly provider: OfficialProvider;
    readonly actions: readonly ('in' | 'out')[];
  }[];
  readonly submissions: readonly OfficialSubmission[];
}

export interface OfficialDay {
  readonly date: string;
  readonly today: string;
  readonly sites: readonly {
    readonly worksiteId: string;
    readonly decision: Applicability;
    readonly providerEnabled: boolean;
    readonly workerIds: readonly string[];
  }[];
  readonly submissions: readonly OfficialSubmission[];
  readonly unsettled: readonly OfficialSubmission[];
}

/** Vehicles and trips (E3, ADR 0021): odometer readings only, never a location. */
export type OdometerUnit = 'km' | 'mi';
export const TRIP_PURPOSES = ['site', 'supplies', 'client', 'other'] as const;
export type TripPurpose = (typeof TRIP_PURPOSES)[number];

export interface Vehicle extends EmissionFacts {
  readonly id: string;
  readonly label: string;
  readonly plate: string | null;
  readonly unit: OdometerUnit;
  readonly state: RecordState;
  readonly version: number;
}

/**
 * Low-emission zones (BC21, ADR 0035). Flie ships no zone rule: the company records each zone
 * and versions of its criteria with their published source. Types only here; the lists and the
 * check live in shared/low-emission.ts, which loads with the pages that use them.
 */
export type Fuel = 'diesel' | 'petrol' | 'gas' | 'electric' | 'hydrogen';
/** M1 car, N1 van, N2 and N3 lorries. */
export type VehicleCategory = 'm1' | 'n1' | 'n2' | 'n3';
export type EuroStandard =
  | 'euro-0'
  | 'euro-1'
  | 'euro-2'
  | 'euro-3'
  | 'euro-4'
  | 'euro-5'
  | 'euro-6'
  | 'euro-6d-temp'
  | 'euro-6d'
  | 'euro-6e'
  | 'euro-6e-bis'
  | 'euro-vi-d'
  | 'euro-vi-e'
  | 'euro-7';
export type ZoneAccess = 'allowed' | 'banned' | 'minimum' | 'derogation';
/** The N1 weight class by reference mass: I up to 1,305 kg, II up to 1,760 kg, III above. */
export type N1Class = 'i' | 'ii' | 'iii';
/** An N2 lorry up to or above a reference mass of 2,610 kg. */
export type N2Mass = 'light' | 'heavy';
/** The region whose instrument a zone follows; it names the table an estimate is read from. */
export type LezRegion = 'flanders' | 'brussels' | 'wallonia';

/** What a vehicle's papers say; each null until an administrator records it. */
export interface EmissionFacts {
  readonly fuel: Fuel | null;
  readonly category: VehicleCategory | null;
  readonly euroStandard: EuroStandard | null;
  readonly n1Class: N1Class | null;
  /** The last three facts are absent from an older server. */
  readonly n2Mass?: N2Mass | null;
  readonly mobileCrane?: boolean;
  /** In g/km; null when the vehicle is no hybrid or it is not recorded. */
  readonly hybridCo2?: number | null;
  readonly firstRegisteredOn: string | null;
}

export interface ZoneCriterion {
  readonly fuel: Fuel;
  readonly categories: readonly VehicleCategory[];
  readonly access: ZoneAccess;
  readonly minimumEuro: EuroStandard | null;
  /** Only on a criterion for vans (N1) alone; absent, it covers every class. */
  readonly n1Classes?: readonly N1Class[];
  /** Only on a criterion for N2 lorries alone; absent, it covers both masses. */
  readonly n2Masses?: readonly N2Mass[];
  /** Only for N3 alone: the criterion is about mobile cranes. */
  readonly kind?: 'mobile-crane';
  /** The criterion is about hybrids with at most this CO2 in g/km. */
  readonly hybridMaxCo2?: number;
}

export interface ZoneRule {
  readonly id: string;
  readonly zoneId: string;
  readonly effectiveFrom: string;
  readonly sourceTitle: string;
  readonly sourceUrl: string;
  readonly sourceCheckedOn: string;
  readonly criteria: readonly ZoneCriterion[];
  /** Day passes per vehicle and calendar year as the office read it; null when not recorded. */
  readonly dayPassesPerYear: number | null;
  readonly recordedAt: string;
}

export interface LowEmissionZone {
  readonly id: string;
  readonly name: string;
  readonly state: RecordState;
  readonly region: LezRegion | null;
  readonly version: number;
  readonly rules: readonly ZoneRule[];
  readonly worksiteIds: readonly string[];
}

/** A plan kept against a "not allowed" warning, with the rule version it answered. */
export interface ZoneException {
  readonly id: string;
  readonly vehicleId: string;
  readonly worksiteId: string;
  readonly date: string;
  readonly ruleId: string;
  readonly reason: string;
  readonly recordedAt: string;
}

/** A derogation or permit the authority granted for a vehicle in a zone; Flie does not confirm it. */
export interface Derogation {
  readonly id: string;
  readonly vehicleId: string;
  readonly zoneId: string;
  readonly firstDay: string;
  readonly lastDay: string;
  readonly reference: string | null;
  readonly recordedAt: string;
}

/** A day pass the company bought for a vehicle in a zone; Flie does not confirm it. */
export interface DayPass {
  readonly id: string;
  readonly vehicleId: string;
  readonly zoneId: string;
  readonly date: string;
  readonly reference: string | null;
  readonly recordedAt: string;
  /** Set once an administrator withdrew the pass; the list holds passes not withdrawn only. */
  readonly withdrawnAt?: string | null;
  readonly withdrawalReason?: string | null;
}

export interface VehicleAssignment {
  readonly id: string;
  readonly vehicleId: string;
  readonly workerId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly version: number;
}

export interface VehicleView extends Vehicle {
  /** When the next service is due (ADR 0215); absent from an older server. */
  readonly serviceDueOn?: string | null;
  readonly serviceDueReading?: number | null;
  readonly assignments: readonly (VehicleAssignment & { readonly workerName: string })[];
  readonly lastReading: number | null;
  /** The highest reading typed with its costs (ADR 0215); absent from an older server. */
  readonly costReading?: number | null;
}

export interface MyVehicle {
  readonly id: string;
  readonly label: string;
  readonly plate: string | null;
  readonly unit: OdometerUnit;
  readonly lastReading: number | null;
  /** Present only while the company shows drivers the inspection certificate's last day (BC45). */
  readonly inspectionValidUntil?: string | null;
}

export interface MyVehicles {
  readonly date: string;
  readonly earliestDate: string;
  readonly workerId: string | null;
  readonly vehicles: readonly MyVehicle[];
}

export interface TripCorrection {
  readonly id: string;
  readonly tripId: string;
  readonly previousStartReading: number;
  readonly previousEndReading: number;
  readonly startReading: number;
  readonly endReading: number;
  readonly reason: string;
  readonly correctedBy: string;
  readonly correctedByName: string | null;
  readonly correctedAt: string;
}

export interface Trip {
  readonly id: string;
  readonly vehicleId: string;
  readonly vehicleLabel: string;
  readonly plate: string | null;
  readonly unit: OdometerUnit;
  readonly workerId: string;
  readonly workerName: string;
  readonly tripDate: string;
  readonly startReading: number;
  readonly endReading: number;
  readonly recordedStartReading: number;
  readonly recordedEndReading: number;
  readonly purpose: TripPurpose | null;
  readonly worksiteId: string | null;
  readonly worksiteLabel: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly version: number;
  /** Why an administrator recorded the trip for the worker late; null when the worker did. */
  readonly lateReason?: string | null;
  readonly corrections: readonly TripCorrection[];
}

export interface TripList {
  readonly from: string;
  readonly to: string;
  readonly complete: boolean;
  readonly trips: readonly Trip[];
  /** The reader's own trips they may correct themselves (ADR 0021, 26 December 2026). */
  readonly correctable?: readonly string[];
}

/** A site's configured place of work for official registrations (ADR 0019). */
export type OfficialPlace =
  | { readonly kind: 'coordinates'; readonly latitude: number; readonly longitude: number }
  | {
      readonly kind: 'address';
      readonly postCode: string;
      readonly municipalityName: string;
      readonly streetName: string;
      readonly houseNumber: string | null;
      readonly boxNumber: string | null;
    };

/** What an administrator sees of the restricted identifiers: never a national number. */
export interface OfficialIdentifiers {
  readonly workers: readonly {
    readonly workerId: string;
    readonly last4: string;
    readonly updatedAt: string;
  }[];
  readonly employers: readonly {
    readonly employerId: string;
    readonly kind: 'enterprise' | 'foreign-vat';
    readonly number: string;
    readonly updatedAt: string;
  }[];
  readonly sites: readonly {
    readonly worksiteId: string;
    readonly place: OfficialPlace;
    readonly updatedAt: string;
  }[];
  readonly canStoreNationalNumbers: boolean;
}

/* ---- Customer access (BC18, ADR 0029) ----------------------------------- */

export type CustomerState = 'active' | 'deactivated';

/** A customer's access to one project, from a date and optionally until one. */
export interface CustomerProjectAccess {
  readonly accessId: string;
  readonly projectId: string;
  readonly projectLabel: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly version: number;
}

/** A customer as an administrator manages them. Customers are not members. */
export interface Customer {
  readonly id: string;
  readonly displayName: string;
  readonly email: string;
  readonly state: CustomerState;
  readonly version: number;
  /** True once a sign-in identity is bound to the customer. */
  readonly signedIn: boolean;
  /** Erased: the name is a neutral label and the email address is empty. */
  readonly erased: boolean;
  readonly pendingInvitation: { readonly id: string; readonly expiresAt: string } | null;
  readonly projects: readonly CustomerProjectAccess[];
}

/** Returned once, when an invitation is created; the token is never shown again. */
export interface CustomerInvitationCreated {
  readonly invitationId: string;
  readonly token: string;
  readonly expiresAt: string;
}

export interface CustomerInvitationPreview {
  readonly displayName: string;
  readonly expiresAt: string;
}

export interface CustomerSessionInfo {
  readonly customerId: string;
  readonly displayName: string;
}

export const VISIT_WINDOWS = ['morning', 'afternoon', 'day'] as const;
export type VisitWindow = (typeof VISIT_WINDOWS)[number];
export type VisitState = 'planned' | 'confirmed' | 'done' | 'cancelled';

/** Where a visit was before its latest move. */
export interface VisitSlot {
  readonly date: string;
  readonly window: VisitWindow;
}

/** A visit as the customer sees it: never planned visits, workers, hours, costs or the address. */
export interface CustomerVisit {
  readonly id: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly window: VisitWindow;
  readonly state: Exclude<VisitState, 'planned'>;
  readonly prepareNote: string | null;
  readonly movedFrom: VisitSlot | null;
  readonly myFlag: { readonly note: string; readonly createdAt: string } | null;
}

/** A read-only project link as the office sees it (BC18 slice 2). Never its token. */
export interface ProjectLink {
  readonly id: string;
  readonly projectId: string;
  readonly label: string;
  /** The last local date the link works. */
  readonly expiresOn: string;
  readonly state: 'active' | 'expired' | 'revoked';
  readonly createdAt: string;
  readonly createdByName: string;
  readonly revokedAt: string | null;
  readonly openCount: number;
  readonly lastOpenedAt: string | null;
}

export interface ProjectLinkCreated {
  readonly link: ProjectLink;
  /** Only in the first answer; a repeated request gets null. */
  readonly token: string | null;
}

/** A visit as a read-only link shows it: a customer's view without flags. */
export type LinkVisit = Omit<CustomerVisit, 'myFlag'>;

/** What anyone holding a working link sees. */
export interface ProjectLinkView {
  readonly projectLabel: string;
  readonly companyName: string;
  readonly visits: readonly LinkVisit[];
  /** The photos the office shared with the project's customers, newest first (BC18 slice 3). */
  readonly photos: readonly CustomerPhoto[];
}

/** A progress photo the office shared, as customers and the read-only link see it. */
export interface CustomerPhoto {
  readonly id: string;
  readonly siteLabel: string;
  readonly uploadedAt: string;
}

export interface CustomerVisitFlag {
  readonly id: string;
  readonly note: string;
  readonly createdAt: string;
}

/** A customer's "I can't be there", as the office sees it. */
export interface StaffVisitFlag {
  readonly id: string;
  readonly customerName: string;
  readonly note: string;
  readonly createdAt: string;
  readonly resolvedAt: string | null;
}

export interface StaffVisit {
  readonly id: string;
  readonly projectId: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly window: VisitWindow;
  readonly state: VisitState;
  readonly prepareNote: string | null;
  readonly movedFrom: VisitSlot | null;
  readonly version: number;
  readonly flags: readonly StaffVisitFlag[];
}

export type VisitAction =
  | { readonly type: 'confirm' }
  | { readonly type: 'move'; readonly date: string; readonly window: VisitWindow }
  | { readonly type: 'editNote'; readonly prepareNote: string | null }
  | { readonly type: 'done' }
  | { readonly type: 'cancel' };

/** Expense receipts by photo (BC14, ADR 0037). The category is a label only, never a tax rule. */
export const EXPENSE_CATEGORIES = [
  'parking',
  'fuel',
  'toll',
  'public-transport',
  'small-material',
  'tools',
  'meal',
  'other',
] as const;
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface ExpenseReceipt {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly spentOn: string;
  /** Whole euro cents. */
  readonly amountCents: number;
  readonly category: ExpenseCategory;
  readonly note: string | null;
  /** The supplier on the receipt and its invoice number, optional (ADR 0037 amendment). */
  readonly supplierName: string | null;
  readonly invoiceNumber: string | null;
  readonly hasImage: boolean;
  readonly state: 'submitted' | 'approved' | 'rejected';
  readonly decisionReason: string | null;
  readonly decidedByName: string | null;
  readonly decidedAt: string | null;
  /** The day the company paid the person back, as an administrator recorded it. */
  readonly repaidOn: string | null;
  /** The company paid it itself, so nothing is paid back. */
  readonly repaymentNotNeeded: boolean;
  readonly version: number;
  readonly submittedAt: string | null;
  readonly submitterName: string;
  /** The submitter's worker record: the worker reference in the accountant's file. */
  readonly workerId: string | null;
  readonly mine: boolean;
  /** Earlier rejections its submitter corrected and sent again, oldest first (ADR 0037 amendment). */
  readonly rejections: readonly ReceiptRejection[];
}

export interface ReceiptRejection {
  readonly round: number;
  readonly worksiteLabel: string;
  readonly spentOn: string;
  readonly amountCents: number;
  readonly category: ExpenseCategory;
  readonly reason: string;
  readonly decidedByName: string | null;
  readonly decidedAt: string;
  readonly resubmittedAt: string;
}

/** The days on which the reader worked on each site, for a receipt (ADR 0037 amendment). */
export interface ReceiptSitePeriod {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly from: string;
  readonly to: string;
}

export interface ReceiptSites {
  readonly from: string;
  readonly to: string;
  /**
   * Whether the company asks workers for the supplier and invoice number (a company choice, off
   * by default). Absent in a copy this phone kept from before the choice existed: not asked.
   */
  readonly askInvoiceFields?: boolean;
  readonly periods: readonly ReceiptSitePeriod[];
}

export interface ExpenseReceiptReview {
  readonly from: string;
  readonly to: string;
  readonly complete: boolean;
  readonly receipts: readonly ExpenseReceipt[];
}

/**
 * An approved receipt as the export of the invoices for a period lists it (ADR 0045 amendment),
 * with the SHA-256 recorded when its file was sent.
 */
export interface InvoiceFile {
  readonly id: string;
  readonly spentOn: string;
  readonly submitterName: string;
  readonly workerId: string | null;
  readonly category: ExpenseCategory;
  readonly amountCents: number;
  readonly worksiteLabel: string;
  readonly projectLabel: string | null;
  readonly supplierName: string | null;
  readonly invoiceNumber: string | null;
  readonly hasFile: boolean;
  readonly contentType: 'image/webp' | 'image/jpeg' | 'image/png' | null;
  readonly sizeBytes: number | null;
  readonly sha256: string | null;
  readonly archiveUntil: string | null;
  readonly decidedAt: string | null;
}

/** One page of the invoices for a period, with the whole period's totals. */
export interface InvoicePage {
  readonly from: string;
  readonly to: string;
  readonly count: number;
  readonly bytes: number;
  readonly invoices: readonly InvoiceFile[];
  readonly next: { readonly afterDay: string; readonly afterId: string } | null;
}

/** Crew messages (BC20, ADR 0034). Codes from a fixed list, as the server checks them. */
export type CrewMessageKind = 'instruction' | 'safety';

export interface CrewMessageVersion {
  readonly language: string;
  readonly body: string;
  /**
   * Suggested by the sender's browser translator and sent by the sender (ADR 0034
   * amendment). Absent in lists cached before it.
   */
  readonly suggested?: boolean;
}

/** Who was asked to read a message, as its sender sees them. */
export interface CrewMessageRecipient {
  readonly workerId: string;
  readonly workerName: string;
  /** False for a worker without a login: tell them in person. */
  readonly canRead: boolean;
  readonly confirmedAt: string | null;
  readonly confirmedLanguage: string | null;
}

/** A message as its sender and the site's supervisors and administrators see it. */
/**
 * The crew a crew message would reach today or tomorrow, with employers, and whether the site's
 * chain records the art. 31 instructions clause (BC26, ADR 0047 amendment of 7 December 2026).
 */
export interface CrewEmployers {
  readonly date: string;
  /** One entry per recipient: their employer that day, not who they are. */
  readonly crew: readonly {
    readonly employerId: string;
    readonly employerName: string;
    readonly ownCompany: boolean;
    readonly temporaryAgency: boolean;
  }[];
  readonly instructionsClauseRecorded: boolean;
}

export interface SentCrewMessage {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly kind: CrewMessageKind;
  readonly originalLanguage: string;
  readonly requiresConfirmation: boolean;
  /** The original first, then the translations. */
  readonly versions: readonly CrewMessageVersion[];
  readonly senderName: string;
  readonly sentAt: string;
  readonly recipients: readonly CrewMessageRecipient[];
}

/** A message as its recipient sees it: their own confirmation only. */
export interface ReceivedCrewMessage {
  readonly id: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly kind: CrewMessageKind;
  readonly originalLanguage: string;
  readonly requiresConfirmation: boolean;
  readonly versions: readonly CrewMessageVersion[];
  readonly senderName: string;
  readonly sentAt: string;
  readonly confirmedAt: string | null;
  readonly confirmedLanguage: string | null;
}

/** Invoices and credit notes to customers (B3, ADR 0068). Money in cents, quantities in thousandths. */
export type InvoiceKind = 'invoice' | 'credit-note';
export type InvoiceState = 'draft' | 'issued';
export type InvoiceLineKind = 'labour' | 'material' | 'fixed' | 'progress' | 'other' | 'credit';

export interface Invoice {
  readonly id: string;
  readonly kind: InvoiceKind;
  readonly projectId: string;
  readonly creditsInvoiceId: string | null;
  readonly billToName: string;
  readonly billToAddress: string;
  readonly billToVatNumber: string | null;
  readonly customerReference: string | null;
  readonly note: string | null;
  readonly paymentTermDays: number | null;
  readonly state: InvoiceState;
  readonly number: string | null;
  readonly issuedOn: string | null;
  readonly dueOn: string | null;
  readonly issuedAt: string | null;
  readonly netCents: number | null;
  readonly taxCents: number | null;
  readonly grossCents: number | null;
  readonly sellerName: string | null;
  readonly sellerAddress: string | null;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
  /** The last day Flie keeps it as the company's invoice archive; null on a draft or when off. */
  readonly archiveUntil: string | null;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface InvoiceSummary extends Invoice {
  readonly projectLabel: string;
  readonly creditsInvoiceNumber: string | null;
  readonly lineCount: number;
}

export interface InvoiceLine {
  readonly id: string;
  readonly invoiceId: string;
  readonly position: number;
  readonly kind: InvoiceLineKind;
  readonly description: string;
  readonly quantityThousandths: number;
  readonly unit: string;
  readonly unitPriceCents: number;
  readonly netCents: number;
  readonly taxCodeId: string | null;
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly taxNote: string | null;
  readonly sourceKind:
    'approved-week' | 'material-booking' | 'work-order' | 'progress' | 'quotation-line' | null;
  readonly sourceId: string | null;
  readonly sourceKey: string | null;
  readonly sourceQuantity: number | null;
  readonly sourceRevision: number | null;
  readonly creditsLineId: string | null;
  readonly releasedByLineId: string | null;
  readonly creditedBy: {
    readonly invoiceId: string;
    readonly number: string | null;
    readonly state: InvoiceState;
  } | null;
  /** The VAT treatment the office confirmed (ADR 0165); a credit line shows the original's. */
  readonly vat: {
    readonly treatment: VatTreatment;
    readonly rulesVersion: number;
    readonly confirmedAt: string;
  } | null;
}

export type VatTreatment =
  | 'normal'
  | 'reverse-charge'
  | 'renovation'
  | 'rebuild'
  | 'heat-pump'
  | 'education'
  | 'social-housing'
  | 'adapted-home'
  | 'disability-housing'
  | 'public-housing'
  | 'social-letting';

export interface InvoiceDetail {
  readonly invoice: Invoice;
  readonly lines: readonly InvoiceLine[];
  readonly project: {
    readonly id: string;
    readonly label: string;
    readonly contractValueCents: number | null;
    readonly previousProgressCents: number;
  };
  readonly credited: { readonly invoice: Invoice; readonly lines: readonly InvoiceLine[] } | null;
  readonly creditNotes: readonly {
    readonly id: string;
    readonly number: string | null;
    readonly state: InvoiceState;
  }[];
  /** For a progress claim: the project's earlier issued claims and their credit notes. */
  readonly earlierDocuments: readonly {
    readonly id: string;
    readonly kind: InvoiceKind;
    readonly number: string;
    readonly issuedOn: string;
  }[];
  /** For a draft: the VAT confirmed on the last invoice of this project to the same customer. */
  readonly vatBefore: {
    readonly number: string;
    readonly issuedOn: string;
    readonly treatments: readonly VatTreatment[];
  } | null;
}

/** One of the company's own tax codes, for quotation and invoice lines alike. */
export interface TaxCode {
  readonly id: string;
  readonly label: string;
  readonly rateBasisPoints: number;
  readonly invoiceNote: string | null;
  readonly active: boolean;
  readonly version: number;
}

export interface InvoiceSettings {
  readonly sellerName: string;
  readonly sellerAddress: string;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
  readonly version: number;
}

export interface InvoiceOverview {
  readonly invoices: readonly InvoiceSummary[];
  readonly taxCodes: readonly TaxCode[];
  readonly settings: InvoiceSettings | null;
}

export interface BillableSources {
  readonly project: {
    readonly id: string;
    readonly label: string;
    readonly contractValueCents: number | null;
  };
  readonly weeks: readonly {
    readonly workerId: string;
    readonly workerName: string;
    readonly weekStart: string;
    readonly approvedMinutes: number;
    readonly billedMinutes: number;
  }[];
  readonly materials: readonly {
    readonly id: string;
    readonly workOrderId: string;
    readonly workOrderTitle: string;
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: string;
    readonly bookedAt: string;
    readonly reversed: boolean;
    readonly billedOn: string | null;
  }[];
  readonly workOrders: readonly {
    readonly id: string;
    readonly title: string;
    readonly plannedOn: string;
    readonly state: string;
    readonly signedVersion: number | null;
    readonly billedOn: string | null;
  }[];
  /** The lines of each quotation's current accepted version, with what invoices bill of them. */
  readonly quotationLines: readonly {
    readonly id: string;
    readonly quotationId: string;
    readonly quotationTitle: string;
    readonly quotationRevision: number;
    /** The same over every version the line was copied through; an invoice line's `sourceKey`. */
    readonly key: string;
    readonly description: string;
    readonly quantityThousandths: number;
    readonly unit: string;
    readonly unitPriceCents: number;
    readonly taxCodeId: string;
    readonly billedThousandths: number;
    readonly billedInOtherUnit: boolean;
    /** Extra work (ADR 0163), with the day the customer approved this version, if they did. */
    readonly extra?: { readonly approvedOn: string | null } | null;
  }[];
  readonly progressClaimedCents: number;
}

/** What is asked for or ordered (BC13, ADR 0086); quantities are thousandths of the unit. */
export interface PurchaseLine {
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
}

export interface PurchaseRequest {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly neededOn: string | null;
  readonly note: string | null;
  readonly state: 'open' | 'done' | 'declined' | 'withdrawn';
  readonly requestedByName: string;
  readonly requestedAt: string;
  readonly reason: string | null;
  readonly decidedByName: string | null;
  readonly decidedAt: string | null;
  readonly version: number;
  readonly mine: boolean;
  readonly lines: readonly PurchaseLine[];
}

export interface PurchaseDelivery {
  readonly id: string;
  readonly orderId: string;
  readonly deliveredOn: string;
  readonly noteNumber: string | null;
  readonly note: string | null;
  readonly state: 'recorded' | 'withdrawn';
  readonly hasImage: boolean;
  readonly mine: boolean;
  readonly recordedByName: string | null;
  readonly recordedAt: string;
  readonly withdrawnReason: string | null;
  readonly withdrawnByName: string | null;
  readonly withdrawnAt: string | null;
  /** Reported as damaged or incomplete (BC116); absent in an answer kept from before it. */
  readonly damaged?: boolean;
  /** Photos added to that report; absent likewise. */
  readonly damagePhotos?: readonly string[];
  readonly lines: readonly { readonly orderLine: number; readonly quantityThousandths: number }[];
}

export interface PurchaseOrder {
  readonly id: string;
  readonly requestId: string | null;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly supplierName: string;
  readonly supplierNumber: string | null;
  readonly reference: string | null;
  readonly orderedOn: string;
  readonly expectedOn: string | null;
  readonly state: 'ordered' | 'closed' | 'cancelled';
  readonly orderedByName: string | null;
  readonly createdAt: string;
  readonly reason: string | null;
  readonly closedByName: string | null;
  readonly closedAt: string | null;
  readonly version: number;
  /** `unitPriceCents` is null for everyone but an administrator. */
  readonly lines: readonly (PurchaseLine & {
    readonly requestLine: number | null;
    readonly unitPriceCents: number | null;
  })[];
  readonly deliveries: readonly PurchaseDelivery[];
}

export interface PurchaseList {
  readonly from: string;
  readonly to: string;
  readonly complete: boolean;
  readonly requests: readonly PurchaseRequest[];
  readonly orders: readonly PurchaseOrder[];
  /** Received invoices matched to these orders; empty for a supervisor. */
  readonly invoices: readonly OrderInvoice[];
}

export interface OrderInvoice {
  readonly invoiceId: string;
  readonly orderId: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly issuedOn: string;
  readonly netCents: number;
  readonly state: 'open' | 'approved';
  readonly reason: string | null;
  readonly approvedByName: string | null;
  readonly approvedAt: string | null;
  readonly version: number;
  readonly lines: readonly { readonly orderLine: number; readonly quantityThousandths: number }[];
}

/** A received invoice against its purchase orders (BC13); the server compares them. */
export interface InvoiceMatch {
  readonly invoice: {
    readonly id: string;
    readonly kind: 'invoice' | 'credit-note';
    readonly companyNumber: string;
    readonly supplierName: string;
    readonly number: string;
    readonly issuedOn: string;
    readonly netCents: number;
  };
  /** The state of the whole document; null until an order was chosen. */
  readonly match: Pick<
    OrderInvoice,
    'state' | 'reason' | 'approvedByName' | 'approvedAt' | 'version'
  > | null;
  readonly orders: readonly InvoiceOrderPart[];
  readonly amount: { readonly expectedCents: number | null; readonly differs: boolean } | null;
  readonly needsReason: boolean;
}

/** One order of a received invoice: what the document charges on it, compared with what arrived. */
export interface InvoiceOrderPart {
  readonly order: PurchaseOrder;
  readonly lines: OrderInvoice['lines'];
  readonly excess: readonly {
    readonly orderLine: number;
    readonly invoicedThousandths: number;
    readonly receivedThousandths: number;
  }[];
  readonly others: readonly OrderInvoice[];
}

/** A defect the customer reported, in their own words (BC64, ADR 0193). */
export interface CustomerDefectReport {
  readonly id: string;
  readonly siteLabel: string | null;
  readonly note: string;
  readonly reportedOn: string;
  readonly progress: 'received' | 'in-progress' | 'done' | 'not-taken-on';
  /** How many photos they added, and may still add; absent from an older server. */
  readonly photos?: number;
  readonly photosLeft?: number;
}
export interface CustomerDefects {
  readonly enabled: boolean;
  readonly sites: readonly { readonly id: string; readonly label: string }[];
  readonly reports: readonly CustomerDefectReport[];
}

/** Extra work a customer approves, on a quotation (BC10, BC18, ADR 0163). */
export interface ExtraAnswer {
  readonly revisionId: string;
  readonly answer: 'approved' | 'refused';
  readonly way: 'account' | 'paper';
  readonly customerName: string | null;
  readonly answeredOn: string;
  readonly reference: string | null;
}
export interface QuotationExtraPage {
  readonly extra: {
    readonly customerId: string | null;
    readonly measureLineId: string | null;
    readonly version: number;
  } | null;
  readonly customers: readonly { readonly id: string; readonly displayName: string }[];
  readonly answers: readonly ExtraAnswer[];
  /** The prevention measure this extra orders more of (BC59, ADR 0196). */
  readonly measure: {
    readonly lineId: string;
    readonly description: string;
    readonly quotationId: string;
    readonly title: string;
  } | null;
  /** The extras that order more of this quotation's measures, as their newest version is. */
  readonly ordered: readonly {
    readonly lineId: string;
    readonly quotationId: string;
    readonly title: string;
    readonly state: 'draft' | 'in-review' | 'accepted' | 'rejected';
    readonly netCents: number;
  }[];
}
/** The same work as the customer reads it: never what it costs the company. */
export interface CustomerExtra {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly state: 'in-review' | 'accepted' | 'rejected';
  readonly version: number;
  readonly sentAt: string;
  readonly lines: readonly {
    readonly description: string;
    readonly quantityThousandths: number;
    readonly unit: string;
    readonly unitPriceCents: number;
    readonly taxLabel: string;
    readonly taxRateBasisPoints: number;
    readonly netCents: number;
  }[];
  readonly totals: {
    readonly netCents: number;
    readonly taxCents: number;
    readonly grossCents: number;
    readonly byRate: readonly {
      readonly label: string;
      readonly rateBasisPoints: number;
      readonly baseCents: number;
      readonly taxCents: number;
    }[];
  };
  readonly answer: { readonly answer: 'approved' | 'refused'; readonly answeredOn: string } | null;
  readonly digest: string;
}

/** One line of a project's handover dossier (BC40, ADR 0085). */
export interface DossierLine {
  readonly section:
    | 'certificates'
    | 'work'
    | 'signatures'
    | 'photos'
    | 'materials'
    | 'energy'
    | 'documents'
    | 'snags';
  /** Stable over time within a section. */
  readonly key: string;
  /** What a person named it, or the code of a listed certificate. */
  readonly name: string;
  readonly state: string;
  readonly detail: string;
}

/** The handover file shared with a project's customers (BC40, BC18, ADR 0164). */
export interface HandoverShare {
  readonly id: string;
  readonly number: number;
  readonly sharedAt: string;
  readonly withdrawnAt: string | null;
  readonly lineCount: number;
}
export interface HandoverShares {
  readonly shares: readonly HandoverShare[];
  readonly receipts: readonly {
    readonly shareId: string;
    readonly customerName: string;
    readonly receivedAt: string;
  }[];
}
export interface CustomerHandoverPage {
  readonly handover: {
    readonly id: string;
    readonly number: number;
    readonly sharedAt: string;
    readonly sections: readonly DossierLine['section'][];
    readonly lines: readonly DossierLine[];
    readonly receivedAt: string | null;
    /** The documents in it that can still be opened (ADR 0188). */
    readonly documents?: readonly string[];
  } | null;
  /** The version shared before it, to say what changed. */
  readonly previous: { readonly number: number; readonly lines: readonly DossierLine[] } | null;
}

/** An issued invoice handed to the company's Peppol provider (BC38, ADR 0184). */
export interface InvoiceSend {
  id: string;
  invoiceId: string;
  provider: string;
  /** It went to the provider's test environment. */
  test: boolean;
  /** What the office can do about it (ADR 0205). */
  next: 'retry' | 'ask' | 'check' | 'return' | null;
  state: 'unconfirmed' | 'sent' | 'delivered' | 'refused';
  failure: 'rejected' | 'unknown-receiver' | 'unauthorized' | 'rate-limited' | 'unavailable' | null;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceSends {
  provider: { label: string; kind: 'api' | 'mail' | 'hand' | 'mock'; test: boolean } | null;
  sends: InvoiceSend[];
}
