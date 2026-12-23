/**
 * Prior notice and safety coordination facts per site (BC23, ADR 0046), recorded by hand. The
 * facts are what the royal decree of 25 January 2001 on temporary or mobile construction sites
 * turns on; the browser works out the advice from them. The server only checks their shape and
 * keeps them: no rule here decides whether a notice or a coordinator is needed, and nothing is
 * refused because of them. Null means not recorded. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

/** The surface of the construction, as arts. 4 and 4septiesdecies split it. */
export const SITE_SURFACES = ['under-500', '500-or-more'] as const;
export type SiteSurface = (typeof SITE_SURFACES)[number];

/** The ten activities of art. 26, § 1, in the decree's order. */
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

export interface SiteCoordinationFacts {
  readonly startsOn: LocalDate | null;
  readonly surface: SiteSurface | null;
  readonly annexV: boolean | null;
  /** [] when the site has none of them; null when not recorded. */
  readonly riskActivities: readonly RiskActivity[] | null;
  /** The planned working days of the activities above that have them recorded; null for none. */
  readonly riskActivityDays: RiskActivityDays | null;
  readonly workingDays: number | null;
  readonly peakWorkers: number | null;
  readonly manDays: number | null;
  readonly contractors: number | null;
  readonly noticeSentOn: LocalDate | null;
  readonly noticeReference: string | null;
  readonly coordinatorAppointedOn: LocalDate | null;
  readonly coordinatorCompany: string | null;
  /**
   * Optionally, the coordinator as a person already in Flie (ADR 0046 amendment of 6 December
   * 2026): one worker record or one member record, by Flie's own identifier, never both.
   */
  readonly coordinatorWorkerId: string | null;
  readonly coordinatorMemberId: string | null;
}

export interface SiteCoordination extends SiteCoordinationFacts {
  readonly worksiteId: string;
  /** The linked person's display name, so the site knows whom to contact; null without a link. */
  readonly coordinatorName: string | null;
  /** 0 until an administrator first saves the facts. */
  readonly version: number;
}

export const EMPTY_FACTS: SiteCoordinationFacts = {
  startsOn: null,
  surface: null,
  annexV: null,
  riskActivities: null,
  riskActivityDays: null,
  workingDays: null,
  peakWorkers: null,
  manDays: null,
  contractors: null,
  noticeSentOn: null,
  noticeReference: null,
  coordinatorAppointedOn: null,
  coordinatorCompany: null,
  coordinatorWorkerId: null,
  coordinatorMemberId: null,
};

const RECORD_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const COUNTS = {
  workingDays: 3650,
  peakWorkers: 10_000,
  manDays: 1_000_000,
  contractors: 999,
} as const;

export type CoordinationProblem = { readonly field: string; readonly reason: string };

const isWorkingDays = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= COUNTS.workingDays;

/** One line of text: trimmed, inner whitespace collapsed; undefined when not a string or too long. */
const line = (raw: unknown, max: number): string | null | undefined => {
  if (raw === null || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

/**
 * Reads the facts from a request body. Every field is optional and null clears it; a field left
 * out keeps what is stored (`current`). The risk activities come back in the decree's order.
 */
export function readCoordinationFacts(
  body: Readonly<Record<string, unknown>>,
  current: SiteCoordinationFacts = EMPTY_FACTS,
):
  | { readonly ok: true; readonly facts: SiteCoordinationFacts }
  | ({ readonly ok: false } & CoordinationProblem) {
  const bad = (field: string, reason: string): { ok: false } & CoordinationProblem => ({
    ok: false,
    field,
    reason,
  });
  const has = (key: keyof SiteCoordinationFacts): boolean => body[key] !== undefined;
  const date = (
    key: 'startsOn' | 'noticeSentOn' | 'coordinatorAppointedOn',
  ): LocalDate | null | undefined => {
    if (!has(key)) return current[key];
    const raw = body[key];
    return raw === null || raw === '' ? null : isLocalDate(raw) ? raw : undefined;
  };
  const count = (key: keyof typeof COUNTS): number | null | undefined => {
    if (!has(key)) return current[key];
    const raw = body[key];
    if (raw === null) return null;
    return typeof raw === 'number' && Number.isInteger(raw) && raw >= 1 && raw <= COUNTS[key]
      ? raw
      : undefined;
  };

  const startsOn = date('startsOn');
  if (startsOn === undefined) return bad('startsOn', 'date');
  let surface = current.surface;
  if (has('surface')) {
    const raw = body['surface'];
    if (raw === null) surface = null;
    else if (typeof raw === 'string' && (SITE_SURFACES as readonly string[]).includes(raw))
      surface = raw as SiteSurface;
    else return bad('surface', 'unknown-surface');
  }
  let annexV = current.annexV;
  if (has('annexV')) {
    const raw = body['annexV'];
    if (raw !== null && typeof raw !== 'boolean') return bad('annexV', 'boolean');
    annexV = raw;
  }
  let riskActivities = current.riskActivities;
  if (has('riskActivities')) {
    const raw = body['riskActivities'];
    if (raw === null) riskActivities = null;
    else if (
      Array.isArray(raw) &&
      raw.every(
        (item) => typeof item === 'string' && (RISK_ACTIVITIES as readonly string[]).includes(item),
      )
    )
      riskActivities = RISK_ACTIVITIES.filter((activity) => raw.includes(activity));
    else return bad('riskActivities', 'unknown-activity');
  }
  let riskActivityDays = current.riskActivityDays;
  if (has('riskActivityDays')) {
    const raw = body['riskActivityDays'];
    if (raw === null) riskActivityDays = null;
    else if (typeof raw !== 'object' || Array.isArray(raw))
      return bad('riskActivityDays', 'unknown-activity');
    else {
      const entries = Object.entries(raw as Record<string, unknown>);
      if (entries.some(([activity]) => !(RISK_ACTIVITIES as readonly string[]).includes(activity)))
        return bad('riskActivityDays', 'unknown-activity');
      if (entries.some(([, days]) => !isWorkingDays(days))) return bad('riskActivityDays', 'range');
      riskActivityDays = raw;
    }
  }
  riskActivityDays = daysOfActivities(riskActivityDays, riskActivities);
  const workingDays = count('workingDays');
  if (workingDays === undefined) return bad('workingDays', 'range');
  const peakWorkers = count('peakWorkers');
  if (peakWorkers === undefined) return bad('peakWorkers', 'range');
  const manDays = count('manDays');
  if (manDays === undefined) return bad('manDays', 'range');
  const contractors = count('contractors');
  if (contractors === undefined) return bad('contractors', 'range');
  const noticeSentOn = date('noticeSentOn');
  if (noticeSentOn === undefined) return bad('noticeSentOn', 'date');
  const noticeReference = has('noticeReference')
    ? line(body['noticeReference'], 60)
    : current.noticeReference;
  if (noticeReference === undefined) return bad('noticeReference', 'length');
  const coordinatorAppointedOn = date('coordinatorAppointedOn');
  if (coordinatorAppointedOn === undefined) return bad('coordinatorAppointedOn', 'date');
  const coordinatorCompany = has('coordinatorCompany')
    ? line(body['coordinatorCompany'], 120)
    : current.coordinatorCompany;
  if (coordinatorCompany === undefined) return bad('coordinatorCompany', 'length');
  const person = (
    key: 'coordinatorWorkerId' | 'coordinatorMemberId',
  ): string | null | undefined => {
    if (!has(key)) return current[key];
    const raw = body[key];
    return raw === null ? null : typeof raw === 'string' && RECORD_ID.test(raw) ? raw : undefined;
  };
  let coordinatorWorkerId = person('coordinatorWorkerId');
  if (coordinatorWorkerId === undefined) return bad('coordinatorWorkerId', 'record-id');
  let coordinatorMemberId = person('coordinatorMemberId');
  if (coordinatorMemberId === undefined) return bad('coordinatorMemberId', 'record-id');
  // One person at most: a link of one kind sent alone replaces a stored link of the other kind.
  if (coordinatorWorkerId !== null && coordinatorMemberId !== null) {
    if (has('coordinatorWorkerId') && has('coordinatorMemberId'))
      return bad('coordinatorMemberId', 'one-person');
    if (has('coordinatorWorkerId')) coordinatorMemberId = null;
    else coordinatorWorkerId = null;
  }
  return {
    ok: true,
    facts: {
      startsOn,
      surface,
      annexV,
      riskActivities,
      riskActivityDays,
      workingDays,
      peakWorkers,
      manDays,
      contractors,
      noticeSentOn,
      noticeReference,
      coordinatorAppointedOn,
      coordinatorCompany,
      coordinatorWorkerId,
      coordinatorMemberId,
    },
  };
}

/** The days of the activities the site has, in the decree's order; null when none is left. */
function daysOfActivities(
  days: RiskActivityDays | null,
  activities: readonly RiskActivity[] | null,
): RiskActivityDays | null {
  const kept = (activities ?? []).flatMap((activity) => {
    const value = days?.[activity];
    return value === undefined ? [] : [[activity, value] as const];
  });
  return kept.length === 0 ? null : Object.fromEntries(kept);
}

/** Whether two sets of facts are the same, so saving them again changes nothing. */
export function sameFacts(a: SiteCoordinationFacts, b: SiteCoordinationFacts): boolean {
  return (Object.keys(EMPTY_FACTS) as (keyof SiteCoordinationFacts)[]).every((key) =>
    // Both the list and the days come in the decree's order.
    key === 'riskActivities' || key === 'riskActivityDays'
      ? JSON.stringify(a[key]) === JSON.stringify(b[key])
      : a[key] === b[key],
  );
}
