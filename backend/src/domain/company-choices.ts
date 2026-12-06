/**
 * Company choices (ADR 0045): questions the saved law leaves open, which only the company can
 * answer with its accountant, social secretariat, RSZ or lawyer. Each has a default, the careful
 * reading. A choice changes advice, wording and defaults only; nothing reads one to refuse a
 * user's action. Pure functions, no I/O.
 */

/** Who counts for the "one single subcontractor" exemption of the declaration of works. */
export type SubcontractorCounting = 'every-level' | 'direct-only';
/** How agency and posted workers' official attendance is registered. */
export type AgencyAttendance = 'rsz-service' | 'flie';
/** Whether each withholding check is reminded to carry evidence. */
export type WithholdingEvidence = 'optional' | 'every-check';

export const SUBCONTRACTOR_COUNTINGS: readonly SubcontractorCounting[] = [
  'every-level',
  'direct-only',
];
export const AGENCY_ATTENDANCES: readonly AgencyAttendance[] = ['rsz-service', 'flie'];
export const WITHHOLDING_EVIDENCES: readonly WithholdingEvidence[] = ['optional', 'every-check'];
export const WITHHOLDING_YEARS_MIN = 1;
export const WITHHOLDING_YEARS_MAX = 30;

/** The values an administrator chooses. */
export interface CompanyChoiceValues {
  readonly subcontractorCounting: SubcontractorCounting;
  readonly agencyAttendance: AgencyAttendance;
  readonly withholdingYears: number;
  readonly withholdingEvidence: WithholdingEvidence;
  /** Whether Flie keeps the invoice files it stores as the company's archive (VAT Code art. 60). */
  readonly invoiceArchive: boolean;
}

/** The cards whose last change is recorded; the withholding card holds two values. */
export type ChoiceCard =
  'subcontractorCounting' | 'agencyAttendance' | 'withholding' | 'invoiceArchive';
export const CHOICE_CARDS: readonly ChoiceCard[] = [
  'subcontractorCounting',
  'agencyAttendance',
  'withholding',
  'invoiceArchive',
];

/** When a card last changed and the member who changed it, as named now; null until changed. */
export interface ChoiceChange {
  readonly at: string;
  /** Null where the reader does not need to know who chose (a supervisor). */
  readonly byName: string | null;
}

export interface CompanyChoices extends CompanyChoiceValues {
  readonly changes: Readonly<Record<ChoiceCard, ChoiceChange | null>>;
  /** 0 until an administrator first saves. */
  readonly version: number;
}

export const DEFAULT_CHOICES: CompanyChoiceValues = {
  subcontractorCounting: 'every-level',
  agencyAttendance: 'rsz-service',
  withholdingYears: 7,
  withholdingEvidence: 'optional',
  invoiceArchive: false,
};

export const DEFAULT_COMPANY_CHOICES: CompanyChoices = {
  ...DEFAULT_CHOICES,
  changes: {
    subcontractorCounting: null,
    agencyAttendance: null,
    withholding: null,
    invoiceArchive: null,
  },
  version: 0,
};

type Field = keyof CompanyChoiceValues;

/** The values a body names, or the first field that is missing or out of range. */
export function readChoiceValues(
  body: Readonly<Record<string, unknown>>,
):
  | { readonly ok: true; readonly values: CompanyChoiceValues }
  | { readonly ok: false; readonly field: Field } {
  const counting = body['subcontractorCounting'];
  if (!(SUBCONTRACTOR_COUNTINGS as readonly unknown[]).includes(counting))
    return { ok: false, field: 'subcontractorCounting' };
  const attendance = body['agencyAttendance'];
  if (!(AGENCY_ATTENDANCES as readonly unknown[]).includes(attendance))
    return { ok: false, field: 'agencyAttendance' };
  const years = body['withholdingYears'];
  if (
    typeof years !== 'number' ||
    !Number.isInteger(years) ||
    years < WITHHOLDING_YEARS_MIN ||
    years > WITHHOLDING_YEARS_MAX
  )
    return { ok: false, field: 'withholdingYears' };
  const evidence = body['withholdingEvidence'];
  if (!(WITHHOLDING_EVIDENCES as readonly unknown[]).includes(evidence))
    return { ok: false, field: 'withholdingEvidence' };
  const archive = body['invoiceArchive'];
  if (typeof archive !== 'boolean') return { ok: false, field: 'invoiceArchive' };
  return {
    ok: true,
    values: {
      subcontractorCounting: counting as SubcontractorCounting,
      agencyAttendance: attendance as AgencyAttendance,
      withholdingYears: years,
      withholdingEvidence: evidence as WithholdingEvidence,
      invoiceArchive: archive,
    },
  };
}

/** The cards whose values differ, in page order. */
export function changedCards(
  before: CompanyChoiceValues,
  after: CompanyChoiceValues,
): ChoiceCard[] {
  const changed: ChoiceCard[] = [];
  if (before.subcontractorCounting !== after.subcontractorCounting)
    changed.push('subcontractorCounting');
  if (before.agencyAttendance !== after.agencyAttendance) changed.push('agencyAttendance');
  if (
    before.withholdingYears !== after.withholdingYears ||
    before.withholdingEvidence !== after.withholdingEvidence
  )
    changed.push('withholding');
  if (before.invoiceArchive !== after.invoiceArchive) changed.push('invoiceArchive');
  return changed;
}

/** Invoices are kept seven years from 1 January after the invoice date (VAT Code art. 60). */
export const INVOICE_ARCHIVE_YEARS = 7;

/**
 * The last day an invoice dated on this day is kept in the archive: 31 December of the seventh
 * year after its year, so seven full years run from the 1 January that follows it.
 */
export function invoiceArchiveUntil(invoiceDate: string): string {
  const year = Number(invoiceDate.slice(0, 4));
  return `${String(year + INVOICE_ARCHIVE_YEARS).padStart(4, '0')}-12-31`;
}
