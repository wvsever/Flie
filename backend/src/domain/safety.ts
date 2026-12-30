/**
 * Safety qualifications and the qualifications a company requires on a site (BC8, ADR 0039).
 *
 * An administrator records each worker's safety training and qualifications as a reference and
 * the days it is valid, or an exemption with a reason, never a copy of a certificate. Per site,
 * the company chooses which kinds it requires there: a company choice, not a legal rule, since
 * the regulatory register records no instrument that says which training a task needs. Whether a
 * record is valid on a day is worked out in the browser; the server only keeps the records valid.
 * Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const SAFETY_KINDS = [
  'basic-safety',
  'work-at-height',
  'scaffolding',
  'forklift',
  'crane',
  'first-aid',
  // The training for work with diisocyanates (PU foam, glue, coating), BC49, ADR 0114.
  'diisocyanate-training',
  // Placing road signs; contracts on SB250 ask proof of at most five years (BC87, ADR 0151).
  'road-signs',
  // Removing asbestos (Code of well-being at work, arts. VI.3-67 and VI.3-68; BC48, ADR 0198): the
  // basic training, the shorter one for simple operations only, and the yearly refresher.
  'asbestos-training',
  'asbestos-simple-training',
  'asbestos-refresher',
  // The yearly instruction about quartz, hardwood dust or diesel exhaust (Code, art. VI.2-12, § 1;
  // BC94, ADR 0238). The day only: nothing says who was exposed.
  'dust-instruction',
  'other',
] as const;
export type SafetyKind = (typeof SAFETY_KINDS)[number];

/**
 * The grounds a company may pick for an exemption from basic safety training (ADR 0039,
 * amendment of 5 December 2026): from the royal decree of 25 January 2001 (art. 50bis, § 2, and
 * art. 50septies) and from the PC 124 agreement of 12 May 2022 (art. 6, as amended on
 * 14 September 2023). Each needs proof the company keeps; Flie records the choice and does not
 * judge it. `agency-safety-pass` is art. 6's fifth dash, added by the owner's decision of
 * 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4, migration 0090): the worker meets the
 * conditions of art. 3 of the agency-work agreement of 4 December 2014 (125614/CO/124).
 */
export const EXEMPTION_GROUNDS = [
  'other-training',
  'experience',
  'established-abroad',
  'vca-certificate',
  'constructiv',
  'sector-experience',
  'agency-safety-pass',
] as const;
export type ExemptionGround = (typeof EXEMPTION_GROUNDS)[number];

export const isExemptionGround = (value: unknown): value is ExemptionGround =>
  typeof value === 'string' && (EXEMPTION_GROUNDS as readonly string[]).includes(value);

/** The level a certificate of diisocyanate training names; which one a task needs, the office decides. */
export const TRAINING_LEVELS = ['general', 'intermediate', 'advanced'] as const;
export type TrainingLevel = (typeof TRAINING_LEVELS)[number];

/** Trainings a text asks of everyone who does the work, without an exemption Flie read. */
const NO_EXEMPTION: readonly SafetyKind[] = [
  'diisocyanate-training',
  'asbestos-training',
  'asbestos-simple-training',
  'asbestos-refresher',
  'dust-instruction',
];

/** Current (not withdrawn) records per worker. */
export const QUALIFICATIONS_PER_WORKER = 30;

export interface SafetyQualification {
  readonly id: string;
  readonly workerId: string;
  readonly kind: SafetyKind;
  /** A name of the course or certificate; required for 'other'. */
  readonly label: string | null;
  readonly issuer: string | null;
  readonly reference: string | null;
  /** The day it was obtained, or from which the exemption applies. */
  readonly obtainedOn: LocalDate;
  readonly validUntil: LocalDate | null;
  /** Set for an exemption: why the worker is exempt, as the company recorded it. */
  readonly exemptionReason: string | null;
  /** For an exemption from basic safety training: the ground the company picked, if any. */
  readonly exemptionGround: ExemptionGround | null;
  /** For a diisocyanate training: the level its certificate names, if recorded. */
  readonly trainingLevel: TrainingLevel | null;
  readonly withdrawnOn: LocalDate | null;
  readonly version: number;
}

export type QualificationFields = Pick<
  SafetyQualification,
  | 'kind'
  | 'label'
  | 'issuer'
  | 'reference'
  | 'obtainedOn'
  | 'validUntil'
  | 'exemptionReason'
  | 'exemptionGround'
  | 'trainingLevel'
  | 'withdrawnOn'
>;

export type Problem = { readonly field: string; readonly reason: string };

export const isSafetyKind = (value: unknown): value is SafetyKind =>
  typeof value === 'string' && (SAFETY_KINDS as readonly string[]).includes(value);

const text = (raw: unknown, max: number): string | null | undefined => {
  if (raw === null || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

/**
 * Reads a record's fields over what is stored (`current`, absent for a new record). A field left
 * out keeps its value; null clears an optional one. An exemption carries a reason and no issuer
 * or reference: it is not a certificate.
 */
export function readQualification(
  body: Readonly<Record<string, unknown>>,
  current?: QualificationFields,
):
  { readonly ok: true; readonly fields: QualificationFields } | ({ readonly ok: false } & Problem) {
  const bad = (field: string, reason: string): { ok: false } & Problem => ({
    ok: false,
    field,
    reason,
  });
  const kind = body['kind'] ?? current?.kind;
  if (!isSafetyKind(kind)) return bad('kind', 'unknown-kind');

  const optional = (
    key: 'label' | 'issuer' | 'reference' | 'exemptionReason',
    max: number,
  ): { readonly valid: true; readonly value: string | null } | { readonly valid: false } => {
    if (body[key] === undefined) return { valid: true, value: current?.[key] ?? null };
    const value = text(body[key], max);
    return value === undefined ? { valid: false } : { valid: true, value };
  };
  const date = (
    key: 'obtainedOn' | 'validUntil' | 'withdrawnOn',
  ): { readonly valid: true; readonly value: LocalDate | null } | { readonly valid: false } => {
    const raw = body[key];
    if (raw === undefined) return { valid: true, value: current?.[key] ?? null };
    if (raw === null || raw === '') return { valid: true, value: null };
    return isLocalDate(raw) ? { valid: true, value: raw } : { valid: false };
  };

  const label = optional('label', 60);
  if (!label.valid) return bad('label', 'length');
  if (kind === 'other' && label.value === null) return bad('label', 'required');
  const issuer = optional('issuer', 60);
  if (!issuer.valid) return bad('issuer', 'length');
  const reference = optional('reference', 40);
  if (!reference.valid) return bad('reference', 'length');
  const exemption = optional('exemptionReason', 160);
  if (!exemption.valid) return bad('exemptionReason', 'length');
  if (exemption.value !== null && (issuer.value !== null || reference.value !== null))
    return bad(issuer.value !== null ? 'issuer' : 'reference', 'not-allowed');

  // A ground belongs to an exemption from basic safety training, and to nothing else.
  const rawGround = body['exemptionGround'];
  const ground: unknown =
    rawGround === undefined
      ? (current?.exemptionGround ?? null)
      : rawGround === ''
        ? null
        : rawGround;
  if (ground !== null && !isExemptionGround(ground))
    return bad('exemptionGround', 'unknown-ground');
  if (ground !== null && (exemption.value === null || kind !== 'basic-safety'))
    return bad('exemptionGround', 'not-allowed');

  // Flie records no exemption from the diisocyanate and asbestos trainings; a level belongs to the
  // first only.
  const diisocyanates = kind === 'diisocyanate-training';
  if (NO_EXEMPTION.includes(kind) && exemption.value !== null)
    return bad('exemptionReason', 'not-allowed');
  const rawLevel =
    body['trainingLevel'] === undefined
      ? diisocyanates
        ? (current?.trainingLevel ?? null)
        : null
      : body['trainingLevel'];
  const level = TRAINING_LEVELS.find((known) => known === rawLevel) ?? null;
  if (rawLevel !== null && rawLevel !== '' && level === null)
    return bad('trainingLevel', 'unknown-level');
  if (level !== null && !diisocyanates) return bad('trainingLevel', 'not-allowed');

  const obtained = date('obtainedOn');
  if (!obtained.valid || obtained.value === null) return bad('obtainedOn', 'date');
  const until = date('validUntil');
  if (!until.valid) return bad('validUntil', 'date');
  if (until.value !== null && until.value < obtained.value)
    return bad('validUntil', 'before-start');
  const withdrawn = date('withdrawnOn');
  if (!withdrawn.valid) return bad('withdrawnOn', 'date');
  return {
    ok: true,
    fields: {
      kind,
      label: label.value,
      issuer: issuer.value,
      reference: reference.value,
      obtainedOn: obtained.value,
      validUntil: until.value,
      exemptionReason: exemption.value,
      exemptionGround: ground,
      trainingLevel: level,
      withdrawnOn: withdrawn.value,
    },
  };
}

const UNREQUIRABLE: readonly SafetyKind[] = [...NO_EXEMPTION, 'other'];

/**
 * Reads the kinds a company requires on a site: a list of known kinds without repeats, returned
 * in the fixed order. 'other' cannot be required: it has no meaning the plan could check. Nor can the
 * diisocyanate training, an asbestos one or the dust instruction: the site's products and work orders say whether it matters.
 */
export function readRequiredKinds(
  raw: unknown,
): { readonly ok: true; readonly kinds: SafetyKind[] } | ({ readonly ok: false } & Problem) {
  if (!Array.isArray(raw)) return { ok: false, field: 'kinds', reason: 'list' };
  const values: unknown[] = raw;
  if (values.some((value) => !isSafetyKind(value) || UNREQUIRABLE.includes(value)))
    return { ok: false, field: 'kinds', reason: 'unknown-kind' };
  if (new Set(values).size !== values.length)
    return { ok: false, field: 'kinds', reason: 'repeated' };
  return { ok: true, kinds: SAFETY_KINDS.filter((kind) => values.includes(kind)) };
}

/**
 * Whether a site is a temporary or mobile construction site (ADR 0039, amendment of 5 December
 * 2026): a fact an administrator or the site's supervisor records, unknown until then.
 */
export const TEMPORARY_MOBILE_ANSWERS = ['yes', 'no', 'unknown'] as const;
export type TemporaryMobile = (typeof TEMPORARY_MOBILE_ANSWERS)[number];

export const isTemporaryMobile = (value: unknown): value is TemporaryMobile =>
  typeof value === 'string' && (TEMPORARY_MOBILE_ANSWERS as readonly string[]).includes(value);
