/**
 * Reading safety qualifications on the page (BC8, ADR 0039): whether a record is valid on a day,
 * and which kinds the company requires at a planned site that a worker does not hold that day.
 * The requirement is the company's own choice per site, never a rule Flie ships, and a warning
 * never blocks planning or time recording. The server keeps the records; this only reads them.
 */
import type { SafetyAnswer, SafetyKind, SafetyRequirements, SafetyValidity } from '../api/models';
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

/** A required kind a worker does not hold on a day, and why. */
export interface SafetyLack {
  readonly kind: SafetyKind;
  /** none: nothing recorded; ended: the newest ended on `on`; future: valid only from `on`. */
  readonly why: 'none' | 'ended' | 'future';
  readonly on: string | null;
}

/** The required kinds not covered on the day by a record or an exemption, in the fixed order. */
export function lacking(
  required: readonly SafetyKind[],
  records: readonly SafetyValidity[],
  day: string,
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
 * One warning per planned worker, site and set of missing kinds, with the planned days it covers,
 * so a week of shifts does not repeat the same gap each day; by first day, then in planning order.
 */
export function planWarnings(
  shifts: readonly PlannedVisit[],
  safety: SafetyAnswer,
): SafetyWarning[] {
  const warnings = new Map<string, SafetyWarning>();
  const seen = new Set<string>();
  const ordered = [...shifts].sort((a, b) => a.date.localeCompare(b.date));
  for (const shift of ordered) {
    const visit = `${shift.date}/${shift.workerId}/${shift.worksiteId}`;
    if (seen.has(visit)) continue;
    seen.add(visit);
    const required = requiredAt(safety.requirements, shift.worksiteId);
    if (required.length === 0) continue;
    const records = safety.qualifications.filter((record) => record.workerId === shift.workerId);
    const lacks = lacking(required, records, shift.date);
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
