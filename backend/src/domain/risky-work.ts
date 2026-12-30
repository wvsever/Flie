/**
 * Work that asks for a competent person (BC102, ADR 0237; royal decree of 25 January 2001, annex
 * III, B, II, 6, 11 and 12): what the office ticks on a work order, whom the company names as
 * competent, and the inspection of a scaffold. The company decides who is competent; Flie only asks
 * who supervises. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, shortText, type Body as RecordBody, type ReadFields } from './office-records';
import {
  answer,
  day,
  longText,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  whole,
  type Body,
  type Read,
} from './record-fields';

/** Work a person can be named competent for. */
export const COMPETENT_KINDS = ['demolition', 'formwork', 'structure', 'scaffold'] as const;
export type CompetentKind = (typeof COMPETENT_KINDS)[number];
/** `dust` belongs to the dust instruction (BC94, ADR 0238). */
export const RISK_KINDS = [...COMPETENT_KINDS, 'dust'] as const;
export type RiskKind = (typeof RISK_KINDS)[number];

export interface OrderRisk {
  readonly kind: RiskKind;
  /** The subcontractor's own person sees to it, so nothing is asked. */
  readonly bySubcontractor: boolean;
  /** The last day of this work; null when it is the order's planned day only. */
  readonly lastOn: LocalDate | null;
  /** Scaffolds only: after how many days the office wants a new inspection. */
  readonly repeatDays: number | null;
}

/** One tick on an order; `marked` false takes it back. */
export const readOrderRisk = (
  body: Body,
  plannedOn: LocalDate,
): Read<OrderRisk & { readonly marked: boolean }> =>
  reading(() => {
    const kind = required('kind', oneOf(body, 'kind', RISK_KINDS));
    const lastOn = day(body, 'lastOn');
    if (lastOn !== null && lastOn < plannedOn) refuse('lastOn', 'order');
    return {
      kind,
      marked: required('marked', answer(body, 'marked')),
      bySubcontractor: answer(body, 'bySubcontractor') ?? false,
      lastOn,
      repeatDays: kind === 'scaffold' ? whole(body, 'repeatDays', 1, 90) : null,
    };
  });

export interface CompetentPerson {
  readonly workerId: string;
  readonly engagementId: string;
  readonly kinds: readonly CompetentKind[];
  /** Why the company considers them competent, in its own words. */
  readonly reason: string | null;
}
export function readCompetentPerson(body: RecordBody): ReadFields<CompetentPerson> {
  const { workerId, engagementId, kinds } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  if (!Array.isArray(kinds) || kinds.length === 0) return bad('kinds', 'required');
  if (!kinds.every((kind) => (COMPETENT_KINDS as readonly unknown[]).includes(kind)))
    return bad('kinds', 'unknown');
  const reason = shortText(body['reason'], 300);
  if (reason === undefined) return bad('reason', 'length');
  return {
    ok: true,
    fields: {
      workerId,
      engagementId,
      kinds: COMPETENT_KINDS.filter((kind) => kinds.includes(kind)),
      reason,
    },
  };
}

export const SCAFFOLD_RESULTS = ['in-order', 'remark', 'do-not-use'] as const;
export interface ScaffoldInspection {
  readonly inspectedOn: LocalDate;
  readonly result: (typeof SCAFFOLD_RESULTS)[number];
  readonly remark: string | null;
}
export const readScaffoldInspection = (body: Body, today: LocalDate): Read<ScaffoldInspection> =>
  reading(() => {
    // Never a default: nobody's scaffold is in order because a field was left out.
    const result = required('result', oneOf(body, 'result', SCAFFOLD_RESULTS));
    const remark = longText(body, 'remark', 500);
    if (result !== 'in-order' && remark === null) refuse('remark', 'required');
    return {
      inspectedOn: required('inspectedOn', pastDay(body, 'inspectedOn', today)),
      result,
      remark,
    };
  });

/** Why a scaffold's inspection is asked for before a day's work. */
export type ScaffoldReason = 'never' | 'do-not-use' | 'weather' | 'interval';
export interface ScaffoldFacts {
  readonly last:
    (Pick<ScaffoldInspection, 'inspectedOn' | 'result'> & { recordedAt: string }) | null;
  /** The latest weather stop on the site up to that day. */
  readonly stop: { readonly date: LocalDate; readonly recordedAt: string } | null;
  readonly repeatDays: number | null;
}

/**
 * The inspection to ask for: none recorded, the last one said not to use it, a weather stop since,
 * or the office's own interval passed. A change to the scaffold or a pause is not known to Flie.
 */
export function scaffoldReason(
  { last, stop, repeatDays }: ScaffoldFacts,
  on: LocalDate,
  addDays: (day: LocalDate, days: number) => LocalDate,
): { readonly reason: ScaffoldReason; readonly day: LocalDate | null } | null {
  if (last === null) return { reason: 'never', day: null };
  if (last.result === 'do-not-use') return { reason: 'do-not-use', day: last.inspectedOn };
  if (
    stop !== null &&
    (stop.date > last.inspectedOn ||
      (stop.date === last.inspectedOn && stop.recordedAt > last.recordedAt))
  )
    return { reason: 'weather', day: stop.date };
  return repeatDays !== null && addDays(last.inspectedOn, repeatDays) < on
    ? { reason: 'interval', day: last.inspectedOn }
    : null;
}
