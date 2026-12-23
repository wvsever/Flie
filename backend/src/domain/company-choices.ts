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
/**
 * Which count of "vier werkdagen" the company applies to the notice of a full economic-unemployment
 * suspension in PC 124 (ADR 0064, amendment of 16 December 2026): Monday to Saturday as the RVA's
 * leaflet E21 counts, or Monday to Friday. The royal decree of 30 July 2010 defines no working day,
 * so no legal instrument gives a value and the default is unknown (null): the page shows both
 * counts (D-047877e9-2593-41f5-8123-bc55b8264a28, Q-815241d0-7ca9-43fa-af7e-952bc450058d).
 */
export type EconomicNoticeCount = 'rva-e21' | 'weekdays';
/** On whose advice the company chose, as a kind of adviser; never a person's name. */
export type ChoiceAdvice = 'social-secretariat' | 'accountant' | 'lawyer' | 'other';
export const ECONOMIC_NOTICE_COUNTS: readonly EconomicNoticeCount[] = ['rva-e21', 'weekdays'];
export const CHOICE_ADVICES: readonly ChoiceAdvice[] = [
  'social-secretariat',
  'accountant',
  'lawyer',
  'other',
];
export const WITHHOLDING_YEARS_MIN = 1;
export const WITHHOLDING_YEARS_MAX = 30;

/** The values an administrator chooses. */
export interface CompanyChoiceValues {
  readonly subcontractorCounting: SubcontractorCounting;
  readonly agencyAttendance: AgencyAttendance;
  readonly withholdingYears: number;
  readonly withholdingEvidence: WithholdingEvidence;
  /** How many years the company keeps payments recorded by hand (ADR 0053 amendment). */
  readonly paymentYears: number;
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
  /**
   * The company's own count for the economic-unemployment notice, or null (unknown, the default).
   * Shown as the company's unvalidated value; it changes the page's advice only.
   */
  readonly economicNoticeCount: EconomicNoticeCount | null;
  /** On whose advice the count was chosen, where given. */
  readonly economicNoticeAdvice: ChoiceAdvice | null;
  /** Whether the site diary offers the cold and heat tick list (BC37, ADR 0051 amendment). */
  readonly diaryTemperature: boolean;
  /**
   * Whether the daily travel page adds up each worker's kilometres of a year towards the PC 124
   * mobility day (ADR 0077 amendment); off by default.
   */
  readonly mobilityCount: boolean;
  /** Regional rules shown on a site's page, each its own choice (BC39, ADR 0093). */
  readonly regionalDust: boolean;
  readonly regionalDewatering: boolean;
  readonly regionalWalloonSoil: boolean;
  readonly regionalBrusselsSoil: boolean;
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
  | 'payments'
  | 'invoiceArchive'
  | 'workerInvoiceFields'
  | 'workerScreens'
  | 'economicNotice'
  | 'diaryTemperature'
  | 'mobilityCount'
  | 'regionalRules';
export const CHOICE_CARDS: readonly ChoiceCard[] = [
  'subcontractorCounting',
  'agencyAttendance',
  'withholding',
  'payments',
  'invoiceArchive',
  'workerInvoiceFields',
  'workerScreens',
  'economicNotice',
  'diaryTemperature',
  'mobilityCount',
  'regionalRules',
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
  paymentYears: 7,
  invoiceArchive: false,
  workerInvoiceFields: false,
  workerExpenseReceipts: false,
  workerTimeOff: false,
  workerSnags: false,
  workerTrips: false,
  workerMaterials: false,
  workerSignature: false,
  economicNoticeCount: null,
  economicNoticeAdvice: null,
  diaryTemperature: false,
  mobilityCount: false,
  // Shown since ADR 0075, before the choice existed; a further rule starts off.
  regionalDust: true,
  regionalDewatering: false,
  regionalWalloonSoil: false,
  regionalBrusselsSoil: false,
};

export const DEFAULT_COMPANY_CHOICES: CompanyChoices = {
  ...DEFAULT_CHOICES,
  changes: {
    subcontractorCounting: null,
    agencyAttendance: null,
    withholding: null,
    payments: null,
    invoiceArchive: null,
    workerInvoiceFields: null,
    workerScreens: null,
    economicNotice: null,
    diaryTemperature: null,
    mobilityCount: null,
    regionalRules: null,
  },
  version: 0,
};

type Field = keyof CompanyChoiceValues;

/**
 * The values a body names, or the first field that is missing or out of range. A body without
 * `paymentYears`, `workerInvoiceFields`, `diaryTemperature`, `mobilityCount`, a regional rule, a worker-screen choice or the notice count,
 * from a page saved before that choice existed, keeps the current value; null clears the count to
 * unknown.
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
  const paymentYears = body['paymentYears'] ?? current.paymentYears;
  if (
    typeof paymentYears !== 'number' ||
    !Number.isInteger(paymentYears) ||
    paymentYears < WITHHOLDING_YEARS_MIN ||
    paymentYears > WITHHOLDING_YEARS_MAX
  )
    return { ok: false, field: 'paymentYears' };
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
  const count =
    'economicNoticeCount' in body ? body['economicNoticeCount'] : current.economicNoticeCount;
  if (count !== null && !(ECONOMIC_NOTICE_COUNTS as readonly unknown[]).includes(count))
    return { ok: false, field: 'economicNoticeCount' };
  const advice =
    'economicNoticeAdvice' in body ? body['economicNoticeAdvice'] : current.economicNoticeAdvice;
  if (advice !== null && !(CHOICE_ADVICES as readonly unknown[]).includes(advice))
    return { ok: false, field: 'economicNoticeAdvice' };
  const temperature = body['diaryTemperature'] ?? current.diaryTemperature;
  if (typeof temperature !== 'boolean') return { ok: false, field: 'diaryTemperature' };
  const mobility = body['mobilityCount'] ?? current.mobilityCount;
  if (typeof mobility !== 'boolean') return { ok: false, field: 'mobilityCount' };
  const dust = body['regionalDust'] ?? current.regionalDust;
  if (typeof dust !== 'boolean') return { ok: false, field: 'regionalDust' };
  const dewatering = body['regionalDewatering'] ?? current.regionalDewatering;
  if (typeof dewatering !== 'boolean') return { ok: false, field: 'regionalDewatering' };
  const walloonSoil = body['regionalWalloonSoil'] ?? current.regionalWalloonSoil;
  if (typeof walloonSoil !== 'boolean') return { ok: false, field: 'regionalWalloonSoil' };
  const brusselsSoil = body['regionalBrusselsSoil'] ?? current.regionalBrusselsSoil;
  if (typeof brusselsSoil !== 'boolean') return { ok: false, field: 'regionalBrusselsSoil' };
  return {
    ok: true,
    values: {
      subcontractorCounting: counting as SubcontractorCounting,
      agencyAttendance: attendance as AgencyAttendance,
      withholdingYears: years,
      withholdingEvidence: evidence as WithholdingEvidence,
      paymentYears,
      invoiceArchive: archive,
      workerInvoiceFields: workerFields,
      ...screens,
      economicNoticeCount: count as EconomicNoticeCount | null,
      // An adviser without a count says nothing: unknown stays without one.
      economicNoticeAdvice: count === null ? null : (advice as ChoiceAdvice | null),
      diaryTemperature: temperature,
      mobilityCount: mobility,
      regionalDust: dust,
      regionalDewatering: dewatering,
      regionalWalloonSoil: walloonSoil,
      regionalBrusselsSoil: brusselsSoil,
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
  if (before.paymentYears !== after.paymentYears) changed.push('payments');
  if (before.invoiceArchive !== after.invoiceArchive) changed.push('invoiceArchive');
  if (before.workerInvoiceFields !== after.workerInvoiceFields) changed.push('workerInvoiceFields');
  if (WORKER_SCREEN_FIELDS.some((field) => before[field] !== after[field]))
    changed.push('workerScreens');
  if (
    before.economicNoticeCount !== after.economicNoticeCount ||
    before.economicNoticeAdvice !== after.economicNoticeAdvice
  )
    changed.push('economicNotice');
  if (before.diaryTemperature !== after.diaryTemperature) changed.push('diaryTemperature');
  if (before.mobilityCount !== after.mobilityCount) changed.push('mobilityCount');
  if (REGIONAL_RULE_FIELDS.some((field) => before[field] !== after[field]))
    changed.push('regionalRules');
  return changed;
}

/** Invoices are kept seven years from 1 January after the invoice date (VAT Code art. 60 § 3). */
export const INVOICE_ARCHIVE_YEARS = 7;

/**
 * Hours added to a UTC timestamp before reading its year: the largest time-zone offset, so a
 * receipt sent in on 1 January in the company's time zone counts as sent in that year. It can
 * count a receipt sent in on 31 December as the next year, which only keeps it a year longer.
 */
export const SENT_IN_YEAR_SHIFT_HOURS = 14;

/**
 * The last day the invoice archive keeps a receipt: 31 December of the seventh year after the
 * later of the year it was paid and the year it was sent in, so seven full years run from the
 * 1 January that follows. VAT Code art. 60 § 3 counts from the invoice's date of issue, which
 * Flie does not record; an invoice is issued no later than it is sent in, and the later of the
 * two years never ends the archive before the law does (D-470ba215-7ab8-42d4-859a-212bd28412c4).
 */
export function invoiceArchiveUntil(spentOn: string, sentInAt: string): string {
  const paid = Number(spentOn.slice(0, 4));
  const sentIn = new Date(
    Date.parse(sentInAt) + SENT_IN_YEAR_SHIFT_HOURS * 3_600_000,
  ).getUTCFullYear();
  return `${String(Math.max(paid, sentIn) + INVOICE_ARCHIVE_YEARS).padStart(4, '0')}-12-31`;
}

/**
 * The same day as `invoiceArchiveUntil`, as an SQL expression over an `expense_receipts` row.
 * `years` is the SQL for the number of years: a bound parameter such as `?7`, or the literal by
 * default. Kept beside the TypeScript rule so the two stay equal.
 */
export function invoiceArchiveUntilSql(years = String(INVOICE_ARCHIVE_YEARS)): string {
  const shift = `'+${String(SENT_IN_YEAR_SHIFT_HOURS)} hours'`;
  return `printf('%04d-12-31', max(CAST(substr(spent_on, 1, 4) AS INTEGER),
    CAST(strftime('%Y', COALESCE(submitted_at, created_at), ${shift}) AS INTEGER)) + ${years})`;
}

/**
 * The last day the invoice archive keeps an invoice or credit note Flie issued: 31 December of the
 * seventh year after the year of its date of issue. VAT Code art. 60, § 3 keeps invoices "gedurende
 * zeven jaar te rekenen vanaf 1 januari van het jaar volgend op" their date
 * (legal-sources/vat-code-art-60.html), and art. 53, § 2 makes a document that corrects an invoice
 * count as an invoice (legal-sources/vat-code-art-53.html). Flie records the date of issue as the
 * company's local day, so no time-zone margin is needed (ADR 0068, amendment of 15 December 2026).
 */
export function issuedInvoiceArchiveUntil(issuedOn: string): string {
  return `${String(Number(issuedOn.slice(0, 4)) + INVOICE_ARCHIVE_YEARS).padStart(4, '0')}-12-31`;
}

/**
 * The same day as `issuedInvoiceArchiveUntil`, as SQL: `year` is the SQL for the year of issue
 * (a bound parameter or a column expression), `years` the SQL for the number of years.
 */
export function issuedInvoiceArchiveUntilSql(
  year = 'CAST(substr(issued_on, 1, 4) AS INTEGER)',
  years = String(INVOICE_ARCHIVE_YEARS),
): string {
  return `printf('%04d-12-31', CAST(${year} AS INTEGER) + ${years})`;
}

/** The regional site rules Flie holds; each is shown only where its region and its choice allow. */
export type RegionalRule = 'dust' | 'dewatering' | 'walloon-soil' | 'brussels-soil';

export const REGIONAL_RULE_FIELDS = [
  'regionalDust',
  'regionalDewatering',
  'regionalWalloonSoil',
  'regionalBrusselsSoil',
] as const satisfies readonly (keyof CompanyChoiceValues)[];

const REGIONAL_RULES: Readonly<
  Record<(typeof REGIONAL_RULE_FIELDS)[number], { rule: RegionalRule; region: string }>
> = {
  regionalDust: { rule: 'dust', region: 'flanders' },
  regionalDewatering: { rule: 'dewatering', region: 'flanders' },
  regionalWalloonSoil: { rule: 'walloon-soil', region: 'wallonia' },
  regionalBrusselsSoil: { rule: 'brussels-soil', region: 'brussels' },
};

/** The rules a site's page shows; none while the site's region is not recorded. */
export function regionalRulesFor(
  region: string | null,
  choices: Pick<CompanyChoiceValues, (typeof REGIONAL_RULE_FIELDS)[number]>,
): readonly RegionalRule[] {
  return REGIONAL_RULE_FIELDS.filter(
    (field) => choices[field] && REGIONAL_RULES[field].region === region,
  ).map((field) => REGIONAL_RULES[field].rule);
}
