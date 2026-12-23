/**
 * The subcontractor and posted-worker dossier, recorded by hand (BC4, ADR 0031): documents for a
 * worker or an employer, with a reference and the days they are valid, and a posting status per
 * engagement. Flie stores no copies and says nothing about what is required; no rule reads these
 * facts yet. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const WORKER_DOCUMENT_KINDS = ['limosa', 'a1', 'work-permit', 'qualification'] as const;
export const EMPLOYER_DOCUMENT_KINDS = [
  'liability-insurance',
  'accident-insurance',
  'ten-year-insurance',
  'recognition',
  'other',
] as const;
export type DocumentKind =
  (typeof WORKER_DOCUMENT_KINDS)[number] | (typeof EMPLOYER_DOCUMENT_KINDS)[number];
export const POSTING_STATUSES = ['unknown', 'domestic', 'posted', 'exempt'] as const;
export type PostingStatus = (typeof POSTING_STATUSES)[number];
/** Current (not withdrawn) documents per worker and per employer. */
export const DOCUMENTS_PER_SUBJECT = 20;

/** The kinds that carry a name of their own. */
const LABELLED: readonly DocumentKind[] = ['qualification', 'other'];
/** The kinds that may name the insurer, or the category and class (BC36). */
const MAY_BE_LABELLED: readonly DocumentKind[] = ['ten-year-insurance', 'recognition'];

/**
 * The countries whose institutions issue A1 certificates: the EU, EEA and Switzerland, plus the
 * United Kingdom for certificates under its agreement with the EU. Only a list of what may be
 * typed; nothing is decided from it. The EU states follow from Regulation (EC) No 987/2009, art.
 * 19(2) (`regulation-987-2009`); the EEA, Swiss and United Kingdom agreements that extend it are not
 * in the saved texts, so their entries are not verified (rule check, 6 December 2026).
 */
export const A1_COUNTRIES = [
  'AT',
  'BE',
  'BG',
  'CH',
  'CY',
  'CZ',
  'DE',
  'DK',
  'EE',
  'ES',
  'FI',
  'FR',
  'GB',
  'GR',
  'HR',
  'HU',
  'IE',
  'IS',
  'IT',
  'LI',
  'LT',
  'LU',
  'LV',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'SE',
  'SI',
  'SK',
] as const;

export interface DossierDocument {
  readonly id: string;
  /** Exactly one of the two is set. */
  readonly workerId: string | null;
  readonly employerId: string | null;
  readonly kind: DocumentKind;
  readonly label: string | null;
  readonly reference: string | null;
  readonly issuingCountry: string | null;
  readonly validFrom: LocalDate;
  readonly validUntil: LocalDate | null;
  readonly note: string | null;
  readonly checkedOn: LocalDate | null;
  readonly checkedBy: string | null;
  readonly withdrawnOn: LocalDate | null;
  readonly version: number;
}

export type Problem = { readonly field: string; readonly reason: string };
export type DocumentFields = Pick<
  DossierDocument,
  | 'kind'
  | 'label'
  | 'reference'
  | 'issuingCountry'
  | 'validFrom'
  | 'validUntil'
  | 'note'
  | 'checkedOn'
  | 'withdrawnOn'
>;

const text = (raw: unknown, max: number): string | null | undefined => {
  if (raw === null || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

/**
 * Reads a document's fields over what is stored (`current`, absent for a new document). A field
 * left out keeps its value; null clears an optional one. `subject` says whose document it is, so
 * a worker's kind cannot be given to an employer.
 */
export function readDocument(
  body: Readonly<Record<string, unknown>>,
  subject: 'worker' | 'employer',
  current?: DocumentFields,
): { readonly ok: true; readonly fields: DocumentFields } | ({ readonly ok: false } & Problem) {
  const bad = (field: string, reason: string): { ok: false } & Problem => ({
    ok: false,
    field,
    reason,
  });
  const kinds: readonly string[] =
    subject === 'worker' ? WORKER_DOCUMENT_KINDS : EMPLOYER_DOCUMENT_KINDS;
  const kind = body['kind'] ?? current?.kind;
  if (typeof kind !== 'string' || !kinds.includes(kind)) return bad('kind', 'unknown-kind');
  const known = kind as DocumentKind;

  const optional = (
    key: keyof DocumentFields,
    max: number,
  ): { readonly valid: true; readonly value: string | null } | { readonly valid: false } => {
    if (body[key] === undefined) return { valid: true, value: current?.[key] ?? null };
    const value = text(body[key], max);
    return value === undefined ? { valid: false } : { valid: true, value };
  };
  const date = (
    key: keyof DocumentFields,
  ): { readonly valid: true; readonly value: LocalDate | null } | { readonly valid: false } => {
    const raw = body[key];
    if (raw === undefined) return { valid: true, value: current?.[key] ?? null };
    if (raw === null || raw === '') return { valid: true, value: null };
    return isLocalDate(raw) ? { valid: true, value: raw } : { valid: false };
  };

  const label = optional('label', 60);
  if (!label.valid) return bad('label', 'length');
  if (!MAY_BE_LABELLED.includes(known) && LABELLED.includes(known) !== (label.value !== null))
    return bad('label', LABELLED.includes(known) ? 'required' : 'not-allowed');
  const reference = optional('reference', 40);
  if (!reference.valid) return bad('reference', 'length');
  const note = optional('note', 160);
  if (!note.valid) return bad('note', 'length');

  let issuingCountry =
    body['issuingCountry'] === undefined ? (current?.issuingCountry ?? null) : null;
  if (body['issuingCountry'] !== undefined && body['issuingCountry'] !== null) {
    const raw = body['issuingCountry'];
    if (typeof raw !== 'string' || !(A1_COUNTRIES as readonly string[]).includes(raw))
      return bad('issuingCountry', 'unknown-country');
    issuingCountry = raw;
  }
  if (known !== 'a1' && issuingCountry !== null) return bad('issuingCountry', 'not-allowed');

  const from = date('validFrom');
  if (!from.valid || from.value === null) return bad('validFrom', 'date');
  const until = date('validUntil');
  if (!until.valid) return bad('validUntil', 'date');
  if (until.value !== null && until.value < from.value) return bad('validUntil', 'before-start');
  const checked = date('checkedOn');
  if (!checked.valid) return bad('checkedOn', 'date');
  const withdrawn = date('withdrawnOn');
  if (!withdrawn.valid) return bad('withdrawnOn', 'date');
  return {
    ok: true,
    fields: {
      kind: known,
      label: label.value,
      reference: reference.value,
      issuingCountry,
      validFrom: from.value,
      validUntil: until.value,
      note: note.value,
      checkedOn: checked.value,
      withdrawnOn: withdrawn.value,
    },
  };
}

/** Reads an engagement's posting status and its optional note, kept only for an exemption. */
export function readPosting(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly status: PostingStatus; readonly note: string | null }
  | ({ readonly ok: false } & Problem) {
  const status = body['postingStatus'];
  if (typeof status !== 'string' || !(POSTING_STATUSES as readonly string[]).includes(status))
    return { ok: false, field: 'postingStatus', reason: 'unknown-status' };
  const note = body['postingNote'] === undefined ? null : text(body['postingNote'], 160);
  if (note === undefined) return { ok: false, field: 'postingNote', reason: 'length' };
  return { ok: true, status: status as PostingStatus, note: status === 'exempt' ? note : null };
}
