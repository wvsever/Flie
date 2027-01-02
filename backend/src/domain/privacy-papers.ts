/**
 * The company's privacy papers (BC63, ADR 0119). The browser writes the drafts; the server says
 * which settings and kinds of records they are made from, and keeps what the company filled in.
 */
import type { CompanyChoiceValues } from './company-choices';
import { isLocalDate, type LocalDate } from './dates';

/** The kinds of records the drafts list, each with a legal basis only the company can give. */
export const PRIVACY_KINDS = [
  'members',
  'workers',
  'identifiers',
  'time',
  'planning',
  'work-orders',
  'photos',
  'signatures',
  'acceptances',
  'receipts',
  'purchases',
  'mileage',
  'vehicles',
  'pay-records',
  'safety',
  'accidents',
  'sick-pay',
  'fitness',
  'prevention-contacts',
  'competent-persons',
  'signs',
  'street',
  'driver-cards',
  'dossier',
  'attendance',
  'customers',
  'customer-payments',
  'letter-mails',
  'invoices',
  'installed-devices',
  'counterparties',
  'company-people',
  'bankruptcies',
  'renovation-loans',
  'payment-holds',
  'recall-notices',
  'inspection-visits',
  'messages',
  'agents',
  'privacy-log',
  'audit',
] as const;
export type PrivacyKind = (typeof PRIVACY_KINDS)[number];

/**
 * Whether each company choice changes what is kept about people, and so belongs to the drafts. A
 * new choice does not compile until it is listed here. One that is `true` and starts a new kind of
 * record also needs a line in the browser's list (`privacy-papers-data.ts`).
 */
export const PRIVACY_CHOICES = {
  subcontractorCounting: false,
  agencyAttendance: false,
  withholdingYears: true,
  withholdingEvidence: false,
  paymentYears: true,
  invoiceArchive: true,
  workerInvoiceFields: false,
  workerExpenseReceipts: true,
  workerTimeOff: false,
  workerSnags: false,
  workerTrips: true,
  workerMaterials: false,
  workerSignature: true,
  workerFirstAid: false,
  workerDeliveries: true,
  workerVehiclePapers: false,
  economicNoticeCount: false,
  economicNoticeAdvice: false,
  diaryTemperature: false,
  mobilityCount: true,
  regionalDust: false,
  regionalDewatering: false,
  groundPlansNote: false,
  equipmentRegister: false,
  accidentLog: true,
  accidentYears: true,
  weatherListActivity: false,
  limosaSeen: true,
  weatherAbsences: true,
  asbestosCheck: false,
  asbestosRemoval: false,
  neighbourPhotos: true,
  neighbourPhotoYears: true,
  neighbourInteriors: true,
  vehicleLetters: true,
  vehicleLetterDays: true,
  vehicleLetterYears: true,
  installerNotices: true,
  installerNoticeYears: true,
  workerProductSheets: false,
  workerServiceJobs: false,
  workerOwnItems: false,
  workerOwnTravel: false,
  workerSignRounds: false,
  workerOwnSupplements: false,
  workerTripCorrections: false,
  wasteRegister: false,
  sickPaySize: false,
  sickPaySizeOn: false,
  sickPayOffice: false,
  sickPayOfficeUrl: false,
  sickPaySender: false,
  partTime: true,
  partTimeNoticeDays: false,
  partTimeAgreement: false,
  partTimeAppNotice: false,
  teamWork: true,
  maintenanceRegister: true,
  afterSales: true,
  afterSalesYears: true,
  energyEvidence: false,
  customerPayments: true,
  bankruptcyFiles: true,
  renovationLoans: true,
  workerItems: true,
  officeMail: false,
  letterMails: true,
  customerDefects: true,
  workerEnergyPhoto: true,
  paySpecialWork: true,
  payShiftHours: true,
  payOwnTools: true,
  privacyLog: true,
  privacyLogYears: true,
  regionalWalloonSoil: false,
  regionalBrusselsSoil: false,
  regionalFlemishSoil: false,
  regionalFlemishCrusher: false,
  regionalGasProof: false,
  federalAsbestos: false,
  federalElectricalCheck: false,
  regionalBrusselsWaste: false,
  regionalFlemishWaste: false,
  regionalWalloonWaste: false,
  regionalFinds: false,
  regionalFlemishAsbestos: false,
  regionalFlemishDischarge: false,
  regionalBrusselsHours: false,
  regionalBrusselsDewatering: false,
  regionalEnergyPapers: false,
  chainCheck: false,
  sickPayList: true,
  sickPayListYears: true,
  leaveBalance: true,
  trainingRecords: true,
  apprentices: true,
  flexiJobs: true,
  studentContracts: true,
  workerRequests: true,
  dimonaReferences: true,
  permitRenewals: true,
  ninePointsAnswers: true,
  fitnessDecisions: true,
  awayStays: true,
  wageClaims: true,
  headcountNotice: false,
  competentPersons: true,
  preventionContacts: true,
  temporaryContracts: true,
  longService: true,
  driverCards: true,
  premiumCertificates: true,
  workingPartners: true,
  companyContacts: true,
  companySize: false,
  paymentHolds: true,
  paymentHoldYears: true,
  inspectionVisits: true,
  inspectionVisitYears: true,
  pollutionLog: false,
  signRounds: true,
  signRoundYears: true,
  pumpingLog: false,
  neighbourLetters: true,
  parkingSigns: true,
  streetRecordDays: true,
  sitePower: false,
  signalChecklist: false,
  signedPaperPhotos: true,
  publicSiteEvents: false,
  workerCatchUp: false,
  weatherReturn: false,
  apprenticeSiteNotes: true,
  siteAccidentEntry: true,
  siteDamageEntry: true,
  siteQuotedWork: false,
  keepSiteDocuments: false,
  siteSupplementEntry: true,
  siteTravelEntry: true,
  hoursStatement: false,
  customerDefectPhotos: true,
  recoveryYearJuly: false,
  quotationValidDays: false,
  invoiceAnswerDays: false,
  productRecalls: true,
  productRecallYears: true,
} as const satisfies Readonly<Record<keyof CompanyChoiceValues, boolean>>;

export type SettingValue = boolean | number | string | null;
/**
 * What the drafts are made from, flat so that two can be compared: `choice.*` (Company choices),
 * `period.*` (years or days records are kept; null while unset), `holds.*` (whether such records
 * exist) and `service.*` (what the installation is connected to).
 */
export type PrivacySettings = Readonly<Record<string, SettingValue>>;

/**
 * Who else gets personal data, outside Flie: a payroll office, an accountant (arts. 13(1)(e),
 * 14(1)(e) and 30(1)(d)). The company says whether one handles the data on its behalf (a
 * processor, which needs an agreement, art. 28(3)) or for reasons of its own; null while it does
 * not know. Flie does not judge which it is.
 */
export interface PrivacyRecipient {
  readonly name: string;
  readonly purpose: string;
  readonly about: 'workers' | 'customers' | 'both';
  readonly role: 'processor' | 'own' | null;
  /** The day of the agreement with a processor; null while none is recorded. */
  readonly agreementOn: LocalDate | null;
}
export const RECIPIENT_MAX = 200;
export const RECIPIENTS_MAX = 30;

/** The blanks Flie cannot fill. */
export interface PrivacyAnswers {
  readonly contact: string;
  readonly officer: string;
  readonly transfers: string;
  /** What people must give, and what happens if they do not (art. 13(2)(e)). */
  readonly duty: string;
  /** The same for customers, whose reasons to give data are others. */
  readonly customerDuty: string;
  readonly measures: string;
  readonly recipients: readonly PrivacyRecipient[];
  /** Per kind of record; a kind left out is still to complete. */
  readonly bases: Readonly<Partial<Record<PrivacyKind, string>>>;
}

export const EMPTY_ANSWERS: PrivacyAnswers = {
  contact: '',
  officer: '',
  transfers: '',
  duty: '',
  customerDuty: '',
  measures: '',
  recipients: [],
  bases: {},
};
const ANSWER_FIELDS = [
  'contact',
  'officer',
  'transfers',
  'duty',
  'customerDuty',
  'measures',
] as const;
export const ANSWER_MAX = 1000;
export const BASIS_MAX = 300;

const record = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Readonly<Record<string, unknown>>)
    : {};

function readRecipient(input: unknown): PrivacyRecipient | null {
  const { name, purpose, about, role = null, agreementOn = null } = record(input);
  const text = (value: unknown): value is string =>
    typeof value === 'string' && value.trim() !== '' && value.trim().length <= RECIPIENT_MAX;
  if (!text(name) || !text(purpose)) return null;
  if (about !== 'workers' && about !== 'customers' && about !== 'both') return null;
  if (role !== null && role !== 'processor' && role !== 'own') return null;
  if (agreementOn !== null && (role !== 'processor' || !isLocalDate(agreementOn))) return null;
  return { name: name.trim(), purpose: purpose.trim(), about, role, agreementOn };
}

/**
 * The company's answers from an untrusted body, trimmed, or the first field that is wrong. A body
 * without `recipients`, from a page opened before they existed, keeps the stored ones.
 */
export function readPrivacyAnswers(
  input: unknown,
  stored: readonly PrivacyRecipient[] = [],
):
  | { readonly ok: true; readonly answers: PrivacyAnswers }
  | { readonly ok: false; readonly field: string } {
  const body = record(input);
  const read: Record<(typeof ANSWER_FIELDS)[number], string> = {
    contact: '',
    officer: '',
    transfers: '',
    duty: '',
    customerDuty: '',
    measures: '',
  };
  for (const field of ANSWER_FIELDS) {
    const value = body[field] ?? '';
    if (typeof value !== 'string' || value.trim().length > ANSWER_MAX) return { ok: false, field };
    read[field] = value.trim();
  }
  const listed = body['recipients'] ?? stored;
  if (!Array.isArray(listed) || listed.length > RECIPIENTS_MAX)
    return { ok: false, field: 'recipients' };
  const recipients: PrivacyRecipient[] = [];
  for (const one of listed as readonly unknown[]) {
    const recipient = readRecipient(one);
    if (recipient === null) return { ok: false, field: 'recipients' };
    recipients.push(recipient);
  }
  const bases: Partial<Record<PrivacyKind, string>> = {};
  for (const [key, value] of Object.entries(record(body['bases']))) {
    const kind = PRIVACY_KINDS.find((one) => one === key);
    if (kind === undefined || typeof value !== 'string' || value.trim().length > BASIS_MAX)
      return { ok: false, field: 'bases' };
    if (value.trim() !== '') bases[kind] = value.trim();
  }
  return { ok: true, answers: { ...read, recipients, bases } };
}

/**
 * Whether the page lists a change since the draft: a setting that is not in one of the two counts
 * as empty, as `changesSince` in the browser reads it.
 */
export const settingsChanged = (draft: PrivacySettings, now: PrivacySettings): boolean =>
  [...Object.keys(draft), ...Object.keys(now)].some(
    (key) => (draft[key] ?? null) !== (now[key] ?? null),
  );

export function sameSettings(a: PrivacySettings, b: unknown): boolean {
  const other = record(b);
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(other).length && keys.every((key) => Object.is(a[key], other[key]))
  );
}
