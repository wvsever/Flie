import {
  covers,
  isActiveOn,
  isValidRange,
  overlaps,
  type DateRange,
  type LocalDate,
} from './dates';

export type RecordState = 'active' | 'archived';
export type SiteRole = 'crew' | 'supervisor';
export const SITE_ROLES: readonly SiteRole[] = ['crew', 'supervisor'];

export interface Employer {
  readonly id: string;
  readonly displayName: string;
  /** True for the company that runs this installation; others are subcontractors. */
  readonly ownCompany: boolean;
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
  readonly version: number;
}

export interface Project {
  readonly id: string;
  readonly label: string;
  readonly state: RecordState;
  readonly version: number;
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
