/**
 * Reading safety qualifications on the page (BC8, ADR 0039): whether a record is valid on a day,
 * and which kinds the company requires at a planned site that a worker does not hold that day.
 * The requirement is the company's own choice per site; since the amendment of 5 December 2026
 * basic safety training also applies by law on a temporary or mobile construction site, but only
 * once a safety professional's validation of that rule is recorded. A worker without it is due
 * within a month of their first day on a construction site. A warning never blocks planning or
 * time recording. The server keeps the records; this only reads them.
 */
import type {
  FirstSiteDay,
  SafetyAnswer,
  SafetyKind,
  SafetyRequirements,
  SafetyValidity,
  SiteTemporaryMobile,
  TemporaryMobile,
} from '../api/models';
import { ENDING_DAYS, type Validity } from './dossier-rules';
import { shiftDays } from '../shared/today';

export const SAFETY_KINDS: readonly SafetyKind[] = [
  'basic-safety',
  'work-at-height',
  'scaffolding',
  'forklift',
  'crane',
  'first-aid',
  'other',
];
/** 'other' has no meaning a plan could check, so a site cannot require it. */
export const REQUIRABLE_KINDS: readonly SafetyKind[] = SAFETY_KINDS.filter(
  (kind) => kind !== 'other',
);

/** How a record stands on a day: the dossier's four states, with the same 30-day window. */
export function safetyValidity(record: SafetyValidity, day: string): Validity {
  if (record.obtainedOn > day) return 'future';
  if (record.validUntil === null) return 'valid';
  if (record.validUntil < day) return 'ended';
  return record.validUntil <= shiftDays(day, ENDING_DAYS) ? 'ending' : 'valid';
}

const covers = (record: SafetyValidity, day: string): boolean => {
  const state = safetyValidity(record, day);
  return state === 'valid' || state === 'ending';
};

/**
 * A rule of law that makes a kind required, as the regulatory register records it. Flie derives
 * a requirement from it only once `validated` is true: the register asks for a safety
 * professional's validation, and until it is recorded the source is shown as information.
 */
export interface SafetyLaw {
  readonly kind: SafetyKind;
  readonly citation: string;
  /** The register entry that holds the research and, once given, the validation. */
  readonly register: string;
  readonly validated: boolean;
}

/**
 * Basic safety training on temporary or mobile construction sites (legal sources, read on
 * 5 December 2026). REG-1f24a830 records the safety professional's validation as pending.
 */
export const BASIC_SAFETY_LAW: SafetyLaw = {
  kind: 'basic-safety',
  citation:
    'Royal decree of 25 January 2001, arts. 50bis to 50septies, inserted by the royal decree of 7 April 2023, in force 15 April 2023',
  register: 'REG-1f24a830-60a9-4314-9290-4bfaa728e3d2',
  validated: false,
};

/**
 * What the law says about basic safety training on a site: it applies (a validated rule on a
 * temporary or mobile site), would apply but is not validated, the site fact is unknown, or the
 * site is not one.
 */
export type LawStatus = 'applies' | 'not-validated' | 'unknown' | 'not-applicable';

export function basicSafetyByLaw(
  answer: TemporaryMobile,
  law: SafetyLaw = BASIC_SAFETY_LAW,
): LawStatus {
  if (answer === 'no') return 'not-applicable';
  if (answer === 'unknown') return 'unknown';
  return law.validated ? 'applies' : 'not-validated';
}

/** A site's recorded answer, unknown without one. */
export function temporaryMobileAt(
  answers: readonly SiteTemporaryMobile[] | undefined,
  worksiteId: string,
): TemporaryMobile {
  return answers?.find((entry) => entry.worksiteId === worksiteId)?.answer ?? 'unknown';
}

/**
 * The decree's reasons a worker is presumed trained or exempt (art. 50bis, § 2, and art.
 * 50septies). Each is an optional choice the company makes; no evidence is asked.
 */
export const BASIC_SAFETY_EXEMPTIONS = [
  'other-training',
  'experience',
  'established-abroad',
] as const;
export type BasicSafetyExemption = (typeof BASIC_SAFETY_EXEMPTIONS)[number];

/** The exemption reasons offered for a kind: the decree's for basic safety training, none else. */
export function exemptionReasonsFor(kind: SafetyKind): readonly BasicSafetyExemption[] {
  return kind === 'basic-safety' ? BASIC_SAFETY_EXEMPTIONS : [];
}

/**
 * Whether Flie may suggest an end date for a kind: never for basic safety training, which the
 * decree gives no fixed validity; the office enters one only when the certificate states it.
 */
export const hasFixedValidity = (kind: SafetyKind): boolean => kind !== 'basic-safety';

/**
 * The last day of a worker's first month on a construction site: the same day a month later,
 * or the month's last day when it has none (31 January gives 28 or 29 February).
 */
export function firstMonthEnds(firstDay: string): string {
  const [year = 1970, month = 1, day = 1] = firstDay.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(day, last))).toISOString().slice(0, 10);
}

/** A worker's first day on a construction site, as the server worked it out; null without one. */
export function firstSiteDayOf(
  days: readonly FirstSiteDay[] | undefined,
  workerId: string,
): string | null {
  return days?.find((entry) => entry.workerId === workerId)?.firstDay ?? null;
}

/** A required kind a worker does not hold on a day, and why. */
export interface SafetyLack {
  readonly kind: SafetyKind;
  /**
   * none: nothing recorded; ended: the newest ended on `on`; future: valid only from `on`;
   * due: basic safety training in the worker's first month, due by `on` (null while the worker
   * has no first day on a construction site). Only `due` is not a gap.
   */
  readonly why: 'none' | 'ended' | 'future' | 'due';
  readonly on: string | null;
}

/**
 * The required kinds not covered on the day by a record or an exemption, in the fixed order.
 * With a first day on a construction site (null while there is none yet), basic safety training
 * not yet obtained is due, not lacking, until a month after it. Left out, there is no first month.
 */
export function lacking(
  required: readonly SafetyKind[],
  records: readonly SafetyValidity[],
  day: string,
  firstDay?: string | null,
): SafetyLack[] {
  const lacks: SafetyLack[] = [];
  for (const kind of SAFETY_KINDS) {
    if (!required.includes(kind)) continue;
    const own = records.filter((record) => record.kind === kind);
    if (own.some((record) => covers(record, day))) continue;
    const ended = own
      .map((record) => record.validUntil)
      .filter((until): until is string => until !== null && until < day)
      .sort();
    const later = own
      .map((record) => record.obtainedOn)
      .filter((from) => from > day)
      .sort();
    if (ended.length > 0) lacks.push({ kind, why: 'ended', on: ended[ended.length - 1] ?? null });
    else if (
      kind === 'basic-safety' &&
      firstDay !== undefined &&
      (firstDay === null || day <= firstMonthEnds(firstDay))
    )
      lacks.push({ kind, why: 'due', on: firstDay === null ? null : firstMonthEnds(firstDay) });
    else if (later.length > 0) lacks.push({ kind, why: 'future', on: later[0] ?? null });
    else lacks.push({ kind, why: 'none', on: null });
  }
  return lacks;
}

/** A planned shift as the Plan page shows it. */
export interface PlannedVisit {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

/**
 * What a worker lacks at one site over the days shown, said once (ADR 0039 amendment of
 * 4 December 2026): the planned days with the same missing kinds, from the first to the last.
 */
export interface SafetyWarning {
  readonly key: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** The first and last planned day it applies to, and how many planned days that is. */
  readonly from: string;
  readonly to: string;
  readonly days: number;
  readonly lacks: readonly SafetyLack[];
}

/** The kinds the company requires at a site; none when it recorded nothing. */
export function requiredAt(
  requirements: readonly SafetyRequirements[],
  worksiteId: string,
): readonly SafetyKind[] {
  return requirements.find((entry) => entry.worksiteId === worksiteId)?.kinds ?? [];
}

/**
 * What a site requires: the company's choice, with basic safety training added where the law
 * applies, which needs a temporary or mobile site and a validated rule. Never from an
 * unvalidated rule or an unknown site fact.
 */
export function requiredKinds(
  requirements: readonly SafetyRequirements[],
  answers: readonly SiteTemporaryMobile[] | undefined,
  worksiteId: string,
  law: SafetyLaw = BASIC_SAFETY_LAW,
): readonly SafetyKind[] {
  const own = requiredAt(requirements, worksiteId);
  if (own.includes(law.kind)) return own;
  if (basicSafetyByLaw(temporaryMobileAt(answers, worksiteId), law) !== 'applies') return own;
  return SAFETY_KINDS.filter((kind) => kind === law.kind || own.includes(kind));
}

/** Whether any site requires anything, by the company's choice or by a validated law. */
export function anyRequired(safety: SafetyAnswer, law: SafetyLaw = BASIC_SAFETY_LAW): boolean {
  return (
    safety.requirements.some((entry) => entry.kinds.length > 0) ||
    (law.validated && safety.temporaryMobile.some((entry) => entry.answer === 'yes'))
  );
}

/**
 * One warning per planned worker, site and set of missing kinds, with the planned days it covers,
 * so a week of shifts does not repeat the same gap each day; by first day, then in planning order.
 */
export function planWarnings(
  shifts: readonly PlannedVisit[],
  safety: SafetyAnswer,
  law: SafetyLaw = BASIC_SAFETY_LAW,
): SafetyWarning[] {
  const warnings = new Map<string, SafetyWarning>();
  const seen = new Set<string>();
  const ordered = [...shifts].sort((a, b) => a.date.localeCompare(b.date));
  const required = (worksiteId: string): readonly SafetyKind[] =>
    requiredKinds(safety.requirements, safety.temporaryMobile, worksiteId, law);
  // A shift shown at a site requiring basic safety training is a day on a construction site,
  // even before the server has counted it.
  const firstDays = new Map<string, string>();
  for (const day of safety.firstSiteDays) firstDays.set(day.workerId, day.firstDay);
  for (const shift of ordered) {
    const known = firstDays.get(shift.workerId);
    if (required(shift.worksiteId).includes('basic-safety') && (known ?? '9') > shift.date)
      firstDays.set(shift.workerId, shift.date);
  }
  for (const shift of ordered) {
    const visit = `${shift.date}/${shift.workerId}/${shift.worksiteId}`;
    if (seen.has(visit)) continue;
    seen.add(visit);
    const kinds = required(shift.worksiteId);
    if (kinds.length === 0) continue;
    const records = safety.qualifications.filter((record) => record.workerId === shift.workerId);
    const lacks = lacking(kinds, records, shift.date, firstDays.get(shift.workerId) ?? null);
    if (lacks.length === 0) continue;
    const what = lacks.map((lack) => `${lack.kind}:${lack.why}:${lack.on ?? ''}`).join(',');
    const key = `${shift.workerId}/${shift.worksiteId}/${what}`;
    const existing = warnings.get(key);
    warnings.set(
      key,
      existing === undefined
        ? {
            key,
            workerId: shift.workerId,
            workerName: shift.workerName,
            worksiteId: shift.worksiteId,
            worksiteLabel: shift.worksiteLabel,
            from: shift.date,
            to: shift.date,
            days: 1,
            lacks,
          }
        : { ...existing, to: shift.date, days: existing.days + 1 },
    );
  }
  return [...warnings.values()];
}
