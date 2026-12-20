/**
 * The joint committee per staff group, from a date (BC29, ADR 0050), as the company recorded it
 * (`GET /joint-committees`). Worked out in the browser; Flie decides no committee and nothing
 * here refuses anything.
 */
export type StaffGroup = 'manual' | 'other';

export interface JointCommittee {
  readonly id: string;
  readonly staffGroup: StaffGroup;
  /** The number as the social secretariat writes it; null: not stated from this date. */
  readonly committee: string | null;
  readonly startsOn: string;
}

/** The construction committee: its collective agreements are registered as …/CO/124. */
export const CONSTRUCTION_COMMITTEE = '124';

/** The value of a staff group in force on a day: the latest one starting on or before it. */
export function inForce(
  values: readonly JointCommittee[],
  group: StaffGroup,
  date: string,
): JointCommittee | null {
  let found: JointCommittee | null = null;
  for (const value of values) {
    if (value.staffGroup !== group || value.startsOn > date) continue;
    if (found === null || value.startsOn > found.startsOn) found = value;
  }
  return found;
}

/**
 * Whether advice written for manual workers of the construction committee fits the company's
 * manual workers on a day: 'yes' when it recorded 124, 'no' when it recorded another committee,
 * 'unknown' when it recorded nothing or "not stated". Later slices word their notes from it; an
 * unknown keeps the careful "if this worker is under PC 124".
 */
export function constructionScope(
  values: readonly JointCommittee[],
  date: string,
): 'yes' | 'no' | 'unknown' {
  const value = inForce(values, 'manual', date);
  if (value === null || value.committee === null) return 'unknown';
  return value.committee === CONSTRUCTION_COMMITTEE ? 'yes' : 'no';
}

/** Manual or not, per engagement (BC29, ADR 0050 amendment accepted on 16 December 2026). */
export type WorkerCategory = 'manual' | 'other' | 'unknown';

/** One engagement's category with its dates, as `GET /worker-categories` returns it. */
export interface EngagementCategory {
  readonly workerId: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly workerCategory: WorkerCategory;
}

/** What `GET /worker-categories` returns: per engagement, and the company's manual committee. */
export interface WorkerCategories {
  readonly engagements: readonly EngagementCategory[];
  readonly manualCommittee: readonly {
    readonly committee: string | null;
    readonly startsOn: string;
  }[];
}

/**
 * The worker's category on a day: that of the engagement covering it, or 'unknown' without one.
 * Where engagements overlap, a recorded answer wins over unknown, and 'other' over 'manual' only
 * when no engagement says manual, so a note is never hidden by an unanswered engagement.
 */
export function categoryOn(
  engagements: readonly EngagementCategory[],
  workerId: string,
  date: string,
): WorkerCategory {
  let found: WorkerCategory = 'unknown';
  for (const engagement of engagements) {
    if (engagement.workerId !== workerId || engagement.startsOn > date) continue;
    if (engagement.endsOn !== null && engagement.endsOn < date) continue;
    if (engagement.workerCategory === 'manual') return 'manual';
    if (engagement.workerCategory === 'other') found = 'other';
  }
  return found;
}

/**
 * Whether a PC 124 note fits one worker on a day (ADR 0050 amendment): 'yes' for a manual worker
 * when the company records 124 for its manual workers; 'if' (worded "if this worker is under
 * PC 124") when the worker's category or the company's value is unknown; 'no' for other staff or
 * when the company records another committee for its manual workers. Advice only.
 */
export type Pc124Fit = 'yes' | 'if' | 'no';

export function pc124Fit(category: WorkerCategory, scope: 'yes' | 'no' | 'unknown'): Pc124Fit {
  if (category === 'other' || scope === 'no') return 'no';
  return category === 'manual' && scope === 'yes' ? 'yes' : 'if';
}

/** The fit for a worker on a day, from what `GET /worker-categories` returned. */
export function pc124FitOn(
  categories: WorkerCategories | null,
  workerId: string,
  date: string,
): Pc124Fit {
  if (categories === null) return 'if';
  const values: JointCommittee[] = categories.manualCommittee.map((value, index) => ({
    id: String(index),
    staffGroup: 'manual',
    committee: value.committee,
    startsOn: value.startsOn,
  }));
  return pc124Fit(
    categoryOn(categories.engagements, workerId, date),
    constructionScope(values, date),
  );
}
