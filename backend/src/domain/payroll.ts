/**
 * Versioned payroll mappings (ticket E2, second slice; ADR 0023). A mapping names the code a
 * company's payroll provider uses for each kind of hours Flie exports: approved working time and
 * each absence category of ADR 0024. Codes are entered by an administrator; Flie ships none, so
 * nothing here claims to know a real provider's format.
 */
import { ABSENCE_CATEGORIES } from './absence-requests';
import { isWeekStart } from './timesheets';

/**
 * `public-holiday` and `rest-day` are days of an approved holiday that the company calendar marks
 * as such: art. 68 of the royal decree of 30 March 1967 does not count them as holiday days, and
 * payroll tells them apart by code (ADR 0024 and ADR 0023, amendments of 5 December 2026). The
 * browser decides which line a day gets; versions saved before these kinds existed read as
 * leaving them unmapped.
 */
export const PAYROLL_KINDS = [
  'worked',
  ...ABSENCE_CATEGORIES,
  'public-holiday',
  'rest-day',
  // Compensatory rest approved as construction catch-up rest: royal decree of 10 June 2001,
  // art. 16, 2° (ADR 0024 amendment of 5 December 2026). Last, so earlier kinds keep their order.
  'construction-catch-up-rest',
  // Hours lost to bad weather after the work had started: royal decree of 10 June 2001, art. 23,
  // 3° (BC6, ADR 0091). Last again, for the same reason.
  'weather-stop',
] as const;
export type PayrollKind = (typeof PAYROLL_KINDS)[number];

/** Each kind's code, or null when the company has not mapped it. */
export type PayrollCodes = Readonly<Record<PayrollKind, string | null>>;

export interface PayrollMappingInput {
  readonly effectiveFrom: string;
  readonly formatName: string;
  readonly codes: PayrollCodes;
}

export const MAX_CODE_LENGTH = 20;
export const MAX_FORMAT_NAME_LENGTH = 60;

/**
 * A code starts with a letter or digit, so a spreadsheet never reads it as a formula, and holds
 * only letters, digits, dot, underscore, hyphen and slash.
 */
const CODE = /^[A-Za-z0-9][A-Za-z0-9._/-]*$/;
// Control characters are refused in the name; it is written into every exported line.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001f\u007f]/;

export type MappingViolation =
  | { readonly field: 'effectiveFrom'; readonly reason: 'monday' }
  | { readonly field: 'formatName'; readonly reason: 'required' | 'too-long' | 'characters' }
  | { readonly field: 'codes'; readonly reason: 'required' | 'unknown-kind' | 'empty' }
  | { readonly field: `codes.${PayrollKind}`; readonly reason: 'too-long' | 'characters' };

const isKind = (value: string): value is PayrollKind =>
  (PAYROLL_KINDS as readonly string[]).includes(value);

/** Reads and normalises a new mapping version's fields; a blank code means "not mapped". */
export function readMapping(
  input: Readonly<Record<string, unknown>>,
): { ok: true; mapping: PayrollMappingInput } | { ok: false; violation: MappingViolation } {
  const effectiveFrom = input['effectiveFrom'];
  if (!isWeekStart(effectiveFrom))
    return { ok: false, violation: { field: 'effectiveFrom', reason: 'monday' } };
  const rawName = input['formatName'];
  const formatName = typeof rawName === 'string' ? rawName.trim() : '';
  if (formatName === '')
    return { ok: false, violation: { field: 'formatName', reason: 'required' } };
  if (formatName.length > MAX_FORMAT_NAME_LENGTH)
    return { ok: false, violation: { field: 'formatName', reason: 'too-long' } };
  if (CONTROL.test(formatName))
    return { ok: false, violation: { field: 'formatName', reason: 'characters' } };
  const rawCodes = input['codes'];
  if (typeof rawCodes !== 'object' || rawCodes === null || Array.isArray(rawCodes))
    return { ok: false, violation: { field: 'codes', reason: 'required' } };
  const given = rawCodes as Readonly<Record<string, unknown>>;
  if (Object.keys(given).some((key) => !isKind(key)))
    return { ok: false, violation: { field: 'codes', reason: 'unknown-kind' } };
  const codes = {} as Record<PayrollKind, string | null>;
  for (const kind of PAYROLL_KINDS) {
    const raw = given[kind];
    const code = typeof raw === 'string' ? raw.trim() : '';
    if (raw !== undefined && raw !== null && typeof raw !== 'string')
      return { ok: false, violation: { field: `codes.${kind}`, reason: 'characters' } };
    if (code.length > MAX_CODE_LENGTH)
      return { ok: false, violation: { field: `codes.${kind}`, reason: 'too-long' } };
    if (code !== '' && !CODE.test(code))
      return { ok: false, violation: { field: `codes.${kind}`, reason: 'characters' } };
    codes[kind] = code === '' ? null : code;
  }
  if (PAYROLL_KINDS.every((kind) => codes[kind] === null))
    return { ok: false, violation: { field: 'codes', reason: 'empty' } };
  return { ok: true, mapping: { effectiveFrom, formatName, codes } };
}

export const sameMapping = (a: PayrollMappingInput, b: PayrollMappingInput): boolean =>
  a.effectiveFrom === b.effectiveFrom &&
  a.formatName === b.formatName &&
  PAYROLL_KINDS.every((kind) => a.codes[kind] === b.codes[kind]);

/**
 * The version in force for a week: the one with the latest effective Monday on or before it.
 * Versions are numbered in the order of their effective dates, so this is also the highest number.
 */
export function mappingInForce<T extends { readonly effectiveFrom: string }>(
  versions: readonly T[],
  week: string,
): T | null {
  let found: T | null = null;
  for (const version of versions) {
    if (
      version.effectiveFrom <= week &&
      (found === null || version.effectiveFrom > found.effectiveFrom)
    )
      found = version;
  }
  return found;
}

/**
 * The company's choice for workers whose employer on a day is a temporary work agency (ADR 0038,
 * amendment of 3 December 2026): leave those days out of the payroll file and list them as paid
 * by the agency (the default), include them marked with the agency, or include them like any
 * other day. The browser applies it; the server stores it and sends it with the week.
 */
export const AGENCY_PAYROLL_CHOICES = ['leave-out', 'mark', 'include'] as const;
export type AgencyPayrollChoice = (typeof AGENCY_PAYROLL_CHOICES)[number];

export interface PayrollPolicy {
  readonly agencyWorkers: AgencyPayrollChoice;
  /** 0 while the company has not saved a choice. */
  readonly version: number;
}

export const DEFAULT_PAYROLL_POLICY: PayrollPolicy = { agencyWorkers: 'leave-out', version: 0 };

export const isAgencyPayrollChoice = (value: unknown): value is AgencyPayrollChoice =>
  typeof value === 'string' && (AGENCY_PAYROLL_CHOICES as readonly string[]).includes(value);
