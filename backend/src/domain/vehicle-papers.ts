/**
 * A vehicle's papers, recorded by hand (BC45, ADR 0049): the "valid until" date of the periodic
 * inspection certificate and of an exceptional-transport authorisation, with an optional
 * reference and, for an authorisation, the category it states. Never a copy of the document.
 * Flie computes no inspection interval and no validity from a category: the regions have
 * amended the rule and the saved copies mix their versions, so the office types the date it
 * reads on the paper. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { addDays } from './timesheets';

export const VEHICLE_PAPER_KINDS = ['inspection-certificate', 'exceptional-transport'] as const;
export type VehiclePaperKind = (typeof VEHICLE_PAPER_KINDS)[number];

/** Papers recorded per vehicle, ended ones included; enough for years of renewals. */
export const PAPERS_PER_VEHICLE = 50;
export const PAPER_REFERENCE_MAX = 40;
/** The categories of an exceptional-transport authorisation, as the paper states them. */
export const TRANSPORT_CATEGORIES = [1, 2, 3, 4] as const;
export type TransportCategory = (typeof TRANSPORT_CATEGORIES)[number];

export interface VehiclePaper {
  readonly id: string;
  readonly vehicleId: string;
  readonly kind: VehiclePaperKind;
  readonly reference: string | null;
  /** Only for an exceptional-transport authorisation; null when not given. */
  readonly category: TransportCategory | null;
  /** The last day the paper is valid, as typed from it. */
  readonly validUntil: LocalDate;
  readonly version: number;
}

export type VehiclePaperFields = Pick<
  VehiclePaper,
  'kind' | 'reference' | 'category' | 'validUntil'
>;
export type PaperProblem = { readonly field: string; readonly reason: string };

export const isVehiclePaperKind = (raw: unknown): raw is VehiclePaperKind =>
  typeof raw === 'string' && (VEHICLE_PAPER_KINDS as readonly string[]).includes(raw);

/**
 * Reads a paper's fields over what is stored (`current`, absent for a new paper). A field left
 * out keeps its value; null clears an optional one. A category belongs to an authorisation only.
 */
export function readVehiclePaper(
  body: Readonly<Record<string, unknown>>,
  current?: VehiclePaperFields,
):
  | { readonly ok: true; readonly fields: VehiclePaperFields }
  | ({ readonly ok: false } & PaperProblem) {
  const bad = (field: string, reason: string): { ok: false } & PaperProblem => ({
    ok: false,
    field,
    reason,
  });
  const kind = body['kind'] ?? current?.kind;
  if (!isVehiclePaperKind(kind)) return bad('kind', 'unknown-kind');

  let reference = current?.reference ?? null;
  const rawReference = body['reference'];
  if (rawReference !== undefined) {
    if (rawReference === null || rawReference === '') reference = null;
    else if (typeof rawReference !== 'string') return bad('reference', 'length');
    else {
      const value = rawReference.trim().replace(/\s+/g, ' ');
      if (value.length > PAPER_REFERENCE_MAX) return bad('reference', 'length');
      reference = value === '' ? null : value;
    }
  }

  let category = current?.category ?? null;
  const rawCategory = body['category'];
  if (rawCategory !== undefined) {
    if (rawCategory === null) category = null;
    else if (!(TRANSPORT_CATEGORIES as readonly unknown[]).includes(rawCategory))
      return bad('category', 'range');
    else category = rawCategory as TransportCategory;
  }
  if (category !== null && kind !== 'exceptional-transport') return bad('category', 'not-allowed');

  const rawUntil = body['validUntil'] ?? current?.validUntil;
  if (!isLocalDate(rawUntil)) return bad('validUntil', 'date');
  return { ok: true, fields: { kind, reference, category, validUntil: rawUntil } };
}

/** Which audit action a change is: a later last day renews the paper. */
export function paperChangeAction(
  before: VehiclePaperFields,
  after: VehiclePaperFields,
): 'vehicle-paper.extended' | 'vehicle-paper.changed' {
  return after.validUntil > before.validUntil ? 'vehicle-paper.extended' : 'vehicle-paper.changed';
}

/**
 * Papers whose last day is today or within `reminderDays`, soonest first, leaving out those a
 * later paper of the same kind (and, for an authorisation, the same category) on the same
 * vehicle already continues. `vehicleIds` keeps only those vehicles' papers (the active ones).
 * The same rule as the Overview's reminder in the browser; the nightly e-mail reads it here
 * (ADR 0049 amendment of 7 December 2026).
 */
export function papersDue(
  papers: readonly VehiclePaper[],
  today: LocalDate,
  reminderDays: number,
  vehicleIds: ReadonlySet<string>,
): VehiclePaper[] {
  const horizon = addDays(today, reminderDays);
  return papers
    .filter((paper) => vehicleIds.has(paper.vehicleId))
    .filter((paper) => paper.validUntil >= today && paper.validUntil <= horizon)
    .filter(
      (paper) =>
        !papers.some(
          (other) =>
            other.id !== paper.id &&
            other.vehicleId === paper.vehicleId &&
            other.kind === paper.kind &&
            other.category === paper.category &&
            other.validUntil > paper.validUntil,
        ),
    )
    .sort((a, b) => a.validUntil.localeCompare(b.validUntil) || a.id.localeCompare(b.id));
}
