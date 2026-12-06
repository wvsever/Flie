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
  /**
   * Whether the worker's receipt form asks for the supplier's name and the invoice number. Off by
   * default: a worker's screens stay simple and the office fills them in at review (decision of
   * 6 December 2026). The server accepts them from a phone either way.
   */
  readonly workerInvoiceFields: boolean;
  /**
   * Which extra cards a worker's phone shows (decision of 6 December 2026): each off by default,
   * so a worker's Today holds the day and the time card. A choice shapes the screens only; the
   * server accepts a receipt, trip, request or snag either way, so a queued one is never lost.
   */
  readonly workerExpenseReceipts: boolean;
  readonly workerTimeOff: boolean;
  readonly workerSnags: boolean;
  readonly workerTrips: boolean;
  readonly workerMaterials: boolean;
  readonly workerSignature: boolean;
}

/** The six worker-screen choices, in page order; one card on the page holds them. */
export const WORKER_SCREEN_FIELDS = [
  'workerExpenseReceipts',
  'workerTimeOff',
  'workerSnags',
  'workerTrips',
  'workerMaterials',
  'workerSignature',
] as const satisfies readonly (keyof CompanyChoiceValues)[];
export type WorkerScreenField = (typeof WORKER_SCREEN_FIELDS)[number];

/** What a worker's phone shows, as the phone learns it from GET /me/day. */
export interface WorkerScreens {
  readonly expenseReceipts: boolean;
  readonly timeOff: boolean;
  readonly snags: boolean;
  readonly trips: boolean;
  readonly materials: boolean;
  readonly signature: boolean;
}

export function workerScreens(values: CompanyChoiceValues): WorkerScreens {
  return {
    expenseReceipts: values.workerExpenseReceipts,
    timeOff: values.workerTimeOff,
    snags: values.workerSnags,
    trips: values.workerTrips,
    materials: values.workerMaterials,
    signature: values.workerSignature,
  };
}

/** The cards whose last change is recorded; the withholding card holds two values. */
export type ChoiceCard =
  | 'subcontractorCounting'
  | 'agencyAttendance'
  | 'withholding'
  | 'invoiceArchive'
  | 'workerInvoiceFields'
  | 'workerScreens';
export const CHOICE_CARDS: readonly ChoiceCard[] = [
  'subcontractorCounting',
  'agencyAttendance',
  'withholding',
  'invoiceArchive',
  'workerInvoiceFields',
  'workerScreens',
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
  workerInvoiceFields: false,
  workerExpenseReceipts: false,
  workerTimeOff: false,
  workerSnags: false,
  workerTrips: false,
  workerMaterials: false,
  workerSignature: false,
};

export const DEFAULT_COMPANY_CHOICES: CompanyChoices = {
  ...DEFAULT_CHOICES,
  changes: {
    subcontractorCounting: null,
    agencyAttendance: null,
    withholding: null,
    invoiceArchive: null,
    workerInvoiceFields: null,
    workerScreens: null,
  },
  version: 0,
};

type Field = keyof CompanyChoiceValues;

/**
 * The values a body names, or the first field that is missing or out of range. A body without
 * `workerInvoiceFields` or a worker-screen choice, from a page saved before that choice existed,
 * keeps the current value.
 */
export function readChoiceValues(
  body: Readonly<Record<string, unknown>>,
  current: CompanyChoiceValues = DEFAULT_CHOICES,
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
  const workerFields = body['workerInvoiceFields'] ?? current.workerInvoiceFields;
  if (typeof workerFields !== 'boolean') return { ok: false, field: 'workerInvoiceFields' };
  const screens = {} as Record<WorkerScreenField, boolean>;
  for (const field of WORKER_SCREEN_FIELDS) {
    const value = body[field] ?? current[field];
    if (typeof value !== 'boolean') return { ok: false, field };
    screens[field] = value;
  }
  return {
    ok: true,
    values: {
      subcontractorCounting: counting as SubcontractorCounting,
      agencyAttendance: attendance as AgencyAttendance,
      withholdingYears: years,
      withholdingEvidence: evidence as WithholdingEvidence,
      invoiceArchive: archive,
      workerInvoiceFields: workerFields,
      ...screens,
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
  if (before.workerInvoiceFields !== after.workerInvoiceFields) changed.push('workerInvoiceFields');
  if (WORKER_SCREEN_FIELDS.some((field) => before[field] !== after[field]))
    changed.push('workerScreens');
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
