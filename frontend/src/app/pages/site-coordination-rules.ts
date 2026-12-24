/**
 * Prior notice and safety coordination advice for one site (BC23, ADR 0046), worked out in the
 * browser from the facts an administrator recorded. Read from the royal decree of 25 January
 * 2001 on temporary or mobile construction sites (saved copy `royal-decree-2001-01-25`,
 * consolidated to 14 April 2023), not validated by a specialist. Advice only: nothing here
 * blocks, files or decides. A fact that would decide and is not recorded makes the answer
 * unknown. Kept out of the models so it loads with the site page only.
 */
import { shiftDays } from '../shared/today';

export const RISK_ACTIVITIES = [
  'burial-sinking-falling',
  'chemical-biological',
  'ionising-radiation',
  'high-voltage-or-pressure',
  'drowning',
  'underground-tunnel',
  'diving',
  'overpressure',
  'explosives',
  'heavy-prefabricated',
] as const;
export type RiskActivity = (typeof RISK_ACTIVITIES)[number];
export type RiskActivityDays = Readonly<Partial<Record<RiskActivity, number>>>;
export type SiteSurface = 'under-500' | '500-or-more';

/** As `GET /worksites/{id}/coordination` returns them; null is not recorded. */
export interface SiteCoordination {
  readonly worksiteId: string;
  readonly startsOn: string | null;
  readonly surface: SiteSurface | null;
  readonly annexV: boolean | null;
  readonly riskActivities: readonly RiskActivity[] | null;
  /** Planned working days per activity, where recorded; absent in an answer kept from before. */
  readonly riskActivityDays?: RiskActivityDays | null;
  readonly workingDays: number | null;
  readonly peakWorkers: number | null;
  readonly manDays: number | null;
  readonly contractors: number | null;
  readonly noticeSentOn: string | null;
  readonly noticeReference: string | null;
  readonly coordinatorAppointedOn: string | null;
  readonly coordinatorCompany: string | null;
  /** The coordinator as a worker or member in Flie; null for a supervisor, who reads the name. */
  readonly coordinatorWorkerId: string | null;
  readonly coordinatorMemberId: string | null;
  readonly coordinatorName: string | null;
  readonly version: number;
}

export type CoordinationFact =
  | 'startsOn'
  | 'surface'
  | 'annexV'
  | 'riskActivities'
  | 'workingDays'
  | 'peakWorkers'
  | 'manDays'
  | 'contractors';

/** Three-valued: true, false, or null for unknown (Kleene logic). */
type Maybe = boolean | null;
const and = (a: Maybe, b: Maybe): Maybe =>
  a === false || b === false ? false : a === true && b === true ? true : null;
const or = (a: Maybe, b: Maybe): Maybe =>
  a === true || b === true ? true : a === false && b === false ? false : null;
const above = (value: number | null, limit: number): Maybe =>
  value === null ? null : value > limit;

export interface NoticeAdvice {
  /**
   * recorded: a notice is recorded as sent; likely: the facts meet art. 45; not-indicated: they
   * meet neither ground; unknown: a fact that would decide is missing.
   */
  readonly state: 'recorded' | 'likely' | 'not-indicated' | 'unknown';
  /** Which ground of art. 45 the facts meet: 1° risk activities, 2° size of art. 26, § 2. */
  readonly grounds: readonly ('risk' | 'size')[];
  /** The working days recorded for the site's risk activities, added up; null without any. */
  readonly activityDays: number | null;
  /**
   * Likely only because the site takes more than five days, while the activities, each with its
   * days recorded, take five or fewer together: art. 45, 1° can be read either way.
   */
  readonly readingsDiffer: boolean;
  /** At least 15 calendar days before the start (art. 46, first paragraph). */
  readonly sendBy: string | null;
  /** Posted on site at least 10 calendar days before the start (art. 46, second paragraph). */
  readonly postBy: string | null;
  /** Sent after the 15-day term: art. 47 allows a communication by the start in listed cases. */
  readonly late: boolean;
  /** Facts that would decide or date the advice and are not recorded. */
  readonly missing: readonly CoordinationFact[];
}

export interface CoordinatorAdvice {
  /** recorded: an appointment is recorded; needed: two or more contractors; not-indicated: one. */
  readonly state: 'recorded' | 'needed' | 'not-indicated' | 'unknown';
  /** Works may start only after the appointment (arts. 4undecies and 16, § 2). */
  readonly before: string | null;
  /**
   * principal: 500 m² or more, or annex V works (arts. 4septiesdecies and 15);
   * execution-management: below 500 m² and no annex V works (art. 4decies).
   */
  readonly appointer: 'principal' | 'execution-management' | 'unknown';
  /** Recorded as appointed after the expected start. */
  readonly late: boolean;
  readonly missing: readonly CoordinationFact[];
}

/** Whether the expected volume of work exceeds 500 man-days, from the man-days or the bounds. */
function overManDays(facts: SiteCoordination): Maybe {
  if (facts.manDays !== null) return facts.manDays > 500;
  // Without man-days, the expected days times the peak crew is an upper bound.
  if (facts.workingDays !== null && facts.peakWorkers !== null)
    return facts.workingDays * facts.peakWorkers > 500 ? null : false;
  return null;
}

/**
 * Art. 45: a prior notice for a site with one or more activities of art. 26, § 1, whose total
 * duration exceeds five working days (1°), or whose expected size is that of art. 26, § 2: more
 * than thirty working days with more than twenty workers at the same time, or more than 500
 * man-days (2°). "Waarvan de totale duur" can be the site's duration or the activities' own, so
 * either one above five days says "likely"; where only the site's is, `readingsDiffer` says so.
 */
export function noticeAdvice(facts: SiteCoordination): NoticeAdvice {
  const risk: Maybe = facts.riskActivities === null ? null : facts.riskActivities.length > 0;
  const days = (facts.riskActivities ?? []).map((activity) => facts.riskActivityDays?.[activity]);
  const recordedDays = days.filter((value) => value !== undefined);
  const activityDays =
    recordedDays.length === 0 ? null : recordedDays.reduce((sum, value) => sum + value, 0);
  const activitiesOver = activityDays !== null && activityDays > 5;
  const byRisk = and(risk, activitiesOver ? true : above(facts.workingDays, 5));
  const bySize = or(
    and(above(facts.workingDays, 30), above(facts.peakWorkers, 20)),
    overManDays(facts),
  );
  const likely = or(byRisk, bySize);
  const grounds = [
    ...(byRisk === true ? (['risk'] as const) : []),
    ...(bySize === true ? (['size'] as const) : []),
  ];
  const sendBy = facts.startsOn === null ? null : shiftDays(facts.startsOn, -15);
  const postBy = facts.startsOn === null ? null : shiftDays(facts.startsOn, -10);
  const missing: CoordinationFact[] = [];
  if (likely === null) {
    if (risk === null) missing.push('riskActivities');
    if (facts.workingDays === null) missing.push('workingDays');
    if (bySize === null && facts.peakWorkers === null) missing.push('peakWorkers');
    if (bySize === null && facts.manDays === null) missing.push('manDays');
  }
  if (facts.startsOn === null && likely !== false && facts.noticeSentOn === null)
    missing.unshift('startsOn');
  return {
    state:
      facts.noticeSentOn !== null
        ? 'recorded'
        : likely === true
          ? 'likely'
          : likely === false
            ? 'not-indicated'
            : 'unknown',
    grounds,
    activityDays,
    readingsDiffer:
      byRisk === true && bySize !== true && !activitiesOver && recordedDays.length === days.length,
    sendBy,
    postBy,
    late: facts.noticeSentOn !== null && sendBy !== null && facts.noticeSentOn > sendBy,
    missing,
  };
}

/**
 * Arts. 4 and 4septiesdecies: coordination applies where at least two contractors work, at the
 * same time or one after the other. Below 500 m², and outside annex V, the execution management
 * in charge of controlling execution appoints the execution coordinator, failing it the one in
 * charge of execution (art. 4decies); from 500 m², or for annex V works, the principal (art. 15).
 */
export function coordinatorAdvice(facts: SiteCoordination): CoordinatorAdvice {
  const needed: Maybe = facts.contractors === null ? null : facts.contractors >= 2;
  const principal = or(
    facts.surface === null ? null : facts.surface === '500-or-more',
    facts.annexV,
  );
  const missing: CoordinationFact[] = [];
  if (needed === null) missing.push('contractors');
  if (needed !== false && facts.coordinatorAppointedOn === null) {
    if (principal === null && facts.surface === null) missing.push('surface');
    if (principal === null && facts.annexV === null) missing.push('annexV');
    if (facts.startsOn === null) missing.unshift('startsOn');
  }
  return {
    state:
      facts.coordinatorAppointedOn !== null
        ? 'recorded'
        : needed === true
          ? 'needed'
          : needed === false
            ? 'not-indicated'
            : 'unknown',
    before: facts.startsOn,
    appointer:
      principal === true ? 'principal' : principal === false ? 'execution-management' : 'unknown',
    late:
      facts.coordinatorAppointedOn !== null &&
      facts.startsOn !== null &&
      facts.coordinatorAppointedOn > facts.startsOn,
    missing,
  };
}
