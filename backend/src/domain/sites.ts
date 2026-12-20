import {
  covers,
  isActiveOn,
  isValidRange,
  overlaps,
  type DateRange,
  type LocalDate,
} from './dates';
import { A1_COUNTRIES } from './dossier';

export type RecordState = 'active' | 'archived';
export type SiteRole = 'crew' | 'supervisor';
export const SITE_ROLES: readonly SiteRole[] = ['crew', 'supervisor'];

export interface Employer {
  readonly id: string;
  readonly displayName: string;
  /** True for the company that runs this installation; others are subcontractors. */
  readonly ownCompany: boolean;
  /**
   * A temporary work agency (BC15, ADR 0038): the legal employer of the workers it places here.
   * Never the company's own employer record.
   */
  readonly temporaryAgency: boolean;
  readonly state: RecordState;
  readonly version: number;
}

/** A person who works on sites. A subcontractor's worker may have no login (userId null). */
export interface Worker {
  readonly id: string;
  readonly displayName: string;
  readonly userId: string | null;
  readonly active: boolean;
  /** Erased under the privacy gate: the name is a neutral label and the record is read-only. */
  readonly erased: boolean;
  readonly version: number;
}

/** A dated working relationship between a worker and an employer. Conveys no access by itself. */
export interface Engagement extends DateRange {
  readonly id: string;
  readonly workerId: string;
  readonly employerId: string;
  /** Recorded by a person for the dossier (BC4, ADR 0031); 'unknown' until then. */
  readonly postingStatus?: 'unknown' | 'domestic' | 'posted' | 'exempt';
  /** Only for an exemption: why, according to the adviser. */
  readonly postingNote?: string | null;
  /**
   * Whether the worker mainly does manual work (BC29, ADR 0050 amendment accepted on 16 December
   * 2026); 'unknown' until an administrator records it. Words the PC 124 notes, refuses nothing.
   */
  readonly workerCategory?: WorkerCategory;
  readonly version: number;
}

export const WORKER_CATEGORIES = ['manual', 'other', 'unknown'] as const;
export type WorkerCategory = (typeof WORKER_CATEGORIES)[number];

export function isWorkerCategory(value: unknown): value is WorkerCategory {
  return typeof value === 'string' && (WORKER_CATEGORIES as readonly string[]).includes(value);
}

export interface Project {
  readonly id: string;
  readonly label: string;
  /**
   * The project's scope, as BC2's rules will read it (ADR 0025, second amendment). Each is null
   * until an administrator records it, and a rule that needs it stays unknown until then.
   * The contract value excluding VAT, in euro cents so amounts are exact.
   */
  readonly contractValueExclVatCents: number | null;
  /** The company's place in the chain: hired by the client, or by another contractor. */
  readonly contractRole: ContractRole | null;
  /** Subcontracting levels below the company: 0 none, 1 one, 2 two or more. */
  readonly subcontractingLevels: number | null;
  /**
   * Whether the works need a prior notice under the Welfare Act (ADR 0042): below the
   * declaration-of-works thresholds such works have no exemption. Null until recorded.
   */
  readonly priorNotice: boolean | null;
  readonly state: RecordState;
  readonly version: number;
}

export type ContractRole = 'main-contractor' | 'subcontractor';
export const CONTRACT_ROLES: readonly ContractRole[] = ['main-contractor', 'subcontractor'];

/** The Belgian region a site lies in; regional rules read it (ADR 0025, second amendment). */
export type SiteRegion = 'flanders' | 'brussels' | 'wallonia';
export const SITE_REGIONS: readonly SiteRegion[] = ['flanders', 'brussels', 'wallonia'];

/**
 * The country a site lies in (BC28, ADR 0048): Belgium unless recorded otherwise, and only a
 * country whose institutions issue A1 certificates (the EU, the EEA, Switzerland and the United
 * Kingdom), the list the dossier already accepts as an A1 issuer.
 */
export const HOME_COUNTRY = 'BE';
export function readSiteCountry(value: unknown): Read<string> {
  return typeof value === 'string' && (A1_COUNTRIES as readonly string[]).includes(value)
    ? { value }
    : { reason: 'unknown-country' };
}

/** The same ceiling as a declared amount of works (domain/declarations.ts). */
export const MAX_CONTRACT_VALUE_EUR = 10_000_000_000;

type Read<T> = { readonly value: T } | { readonly reason: string };

/** A region, or null to clear it. */
export function readRegion(value: unknown): Read<SiteRegion | null> {
  if (value === null) return { value: null };
  return typeof value === 'string' && (SITE_REGIONS as readonly string[]).includes(value)
    ? { value: value as SiteRegion }
    : { reason: 'unknown-region' };
}

/** A contract value in euro, at most to the cent, returned in cents; null clears it. */
export function readContractValue(value: unknown): Read<number | null> {
  if (value === null) return { value: null };
  if (
    typeof value !== 'number' ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > MAX_CONTRACT_VALUE_EUR
  )
    return { reason: 'range' };
  const cents = Math.round(value * 100);
  // More than two decimals would be rounded silently; refuse it instead.
  return Math.abs(cents - value * 100) > 1e-6 ? { reason: 'cents' } : { value: cents };
}

export function readContractRole(value: unknown): Read<ContractRole | null> {
  if (value === null) return { value: null };
  return typeof value === 'string' && (CONTRACT_ROLES as readonly string[]).includes(value)
    ? { value: value as ContractRole }
    : { reason: 'unknown-role' };
}

/** 0, 1 or 2 (two or more), as a declaration of works counts them; null clears it. */
export function readSubcontractingLevels(value: unknown): Read<number | null> {
  if (value === null) return { value: null };
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 2
    ? { value }
    : { reason: 'range' };
}

/** Yes or no; null clears it. */
export function readPriorNotice(value: unknown): Read<boolean | null> {
  if (value === null) return { value: null };
  return typeof value === 'boolean' ? { value } : { reason: 'boolean' };
}

/** The physical place where work happens. */
export interface Worksite {
  readonly id: string;
  readonly projectId: string | null;
  readonly label: string;
  readonly address: string;
  readonly timezone: string;
  readonly latitude: number | null;
  readonly longitude: number | null;
  /**
   * The site's official Check In and Out at Work link, which opens the government service.
   * Visible wherever the address is, and to no one else.
   */
  readonly officialAttendanceUrl: string | null;
  /** Null until an administrator records it; regional rules stay unknown until then. */
  readonly region: SiteRegion | null;
  /**
   * The site's country as an ISO code, 'BE' unless recorded otherwise (BC28, ADR 0048). A site
   * outside Belgium has no region.
   */
  readonly country: string;
  readonly state: RecordState;
  readonly version: number;
}

/**
 * Hosts an official attendance link may point to: the government service where a worker
 * registers attendance personally (RSZ, Check In and Out at Work). Kept in this one place.
 */
export const OFFICIAL_ATTENDANCE_HOSTS: readonly string[] = ['checkinout.socialsecurity.be'];
export const OFFICIAL_ATTENDANCE_URL_MAX = 500;

/**
 * Reads an official attendance link: null or '' clears it; otherwise only an HTTPS address on
 * an allowed host, with no credentials or port, is accepted. Returns the reason otherwise.
 */
export function readOfficialAttendanceUrl(
  value: unknown,
): { readonly url: string | null } | { readonly reason: 'type' | 'length' | 'https' | 'host' } {
  if (value === null || value === '') return { url: null };
  if (typeof value !== 'string') return { reason: 'type' };
  const text = value.trim();
  if (text.length > OFFICIAL_ATTENDANCE_URL_MAX) return { reason: 'length' };
  let url: URL;
  try {
    url = new URL(text);
  } catch {
    return { reason: 'https' };
  }
  if (url.protocol !== 'https:' || url.username !== '' || url.password !== '' || url.port !== '')
    return { reason: 'https' };
  if (!OFFICIAL_ATTENDANCE_HOSTS.includes(url.hostname)) return { reason: 'host' };
  return { url: url.toString() };
}

export interface Assignment extends DateRange {
  readonly id: string;
  readonly workerId: string;
  readonly worksiteId: string;
  readonly siteRole: SiteRole;
  readonly version: number;
}

export type AssignmentViolation =
  | 'invalid-range'
  | 'worker-inactive'
  | 'site-archived'
  | 'project-archived'
  | 'no-engagement'
  | 'overlapping-assignment';

/**
 * A new assignment needs an active worker, an active site in an active
 * project, an engagement covering the whole assignment, and no overlapping
 * assignment of the same worker to the same site.
 */
export function checkNewAssignment(input: {
  readonly range: DateRange;
  readonly worker: Worker;
  readonly worksite: Worksite;
  readonly project: Project | null;
  readonly engagements: readonly Engagement[];
  readonly existing: readonly Assignment[];
}): AssignmentViolation | null {
  if (!isValidRange(input.range)) return 'invalid-range';
  if (!input.worker.active) return 'worker-inactive';
  if (input.worksite.state !== 'active') return 'site-archived';
  if (input.project !== null && input.project.state !== 'active') return 'project-archived';
  if (!input.engagements.some((engagement) => covers(engagement, input.range)))
    return 'no-engagement';
  const clash = input.existing.some(
    (assignment) =>
      assignment.worksiteId === input.worksite.id && overlaps(assignment, input.range),
  );
  return clash ? 'overlapping-assignment' : null;
}

export type EndViolation = 'already-ended' | 'end-before-start';

/** Ending sets the last day; it never deletes the record or rewrites earlier dates. */
export function checkEnd(range: DateRange, endsOn: LocalDate): EndViolation | null {
  if (range.endsOn !== null && range.endsOn <= endsOn) return 'already-ended';
  if (endsOn < range.startsOn) return 'end-before-start';
  return null;
}

export type EngagementViolation = 'invalid-range' | 'employer-archived' | 'overlapping-engagement';

/** A worker has at most one engagement on any day, so time always resolves to one employer. */
export function checkNewEngagement(
  range: DateRange,
  employer: Employer,
  existing: readonly Engagement[],
): EngagementViolation | null {
  if (!isValidRange(range)) return 'invalid-range';
  if (employer.state !== 'active') return 'employer-archived';
  return existing.some((engagement) => overlaps(engagement, range))
    ? 'overlapping-engagement'
    : null;
}

/** A site is offered for new work only when it and its project are active. */
export function isSelectable(worksite: Worksite, project: Project | null): boolean {
  return worksite.state === 'active' && (project === null || project.state === 'active');
}

/** Assignments that count on a date: active range, active worker, engagement on that date. */
export function isEffectiveOn(
  assignment: Assignment,
  date: LocalDate,
  worker: Worker,
  engagements: readonly Engagement[],
): boolean {
  return (
    isActiveOn(assignment, date) &&
    worker.active &&
    engagements.some(
      (engagement) => engagement.workerId === worker.id && isActiveOn(engagement, date),
    )
  );
}

export function validCoordinates(latitude: unknown, longitude: unknown): boolean {
  if (latitude === null && longitude === null) return true;
  return (
    typeof latitude === 'number' &&
    typeof longitude === 'number' &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180
  );
}
