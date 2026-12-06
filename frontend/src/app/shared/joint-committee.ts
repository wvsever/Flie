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
