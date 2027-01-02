/**
 * Company choices (ADR 0045): questions the saved law leaves open, which only the company can
 * answer with its accountant, social secretariat, RSZ or lawyer. Each has a default, the careful
 * reading. A choice changes advice, wording and defaults only; nothing reads one to refuse a
 * user's action. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { SIGN_ROUND_YEARS } from './site-logs';
import { STREET_RECORD_DAYS } from './street-records';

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
/**
 * Whether the company's normal activity is on the list of art. 1 of the royal decree of
 * 16 December 1981 on wages lost to bad weather (BC6, ADR 0091), or null (not known, the default).
 */
export type WeatherListActivity = 'yes' | 'no';
export const WEATHER_LIST_ACTIVITIES: readonly WeatherListActivity[] = ['yes', 'no'];
export const WITHHOLDING_YEARS_MIN = 1;
export const WITHHOLDING_YEARS_MAX = 30;

/** The RSZ size class that decides whether PC 124's sick-pay refund exists for the company (BC50). */
export type SickPaySize = 'below-20' | '20-or-more';
/** Who sends the certificates to the compensation office. */
export type SickPaySender = 'company' | 'social-secretariat';
export const SICK_PAY_SIZES: readonly SickPaySize[] = ['below-20', '20-or-more'];
export const SICK_PAY_SENDERS: readonly SickPaySender[] = ['company', 'social-secretariat'];
/** Whether the work rules name Flie as the way a variable schedule is notified (BC55). */
export type PartTimeAppNotice = 'yes' | 'no';
export const PART_TIME_APP_NOTICES: readonly PartTimeAppNotice[] = ['yes', 'no'];
/** Working days of notice for a variable schedule: never under three (Work Rules Act, art. 6). */
export const PART_TIME_NOTICE_MIN = 3;
export const PART_TIME_NOTICE_MAX = 30;
/** Longest office name or agreement number, and longest web address. */
export const CHOICE_TEXT_MAX = 120;
export const CHOICE_URL_MAX = 300;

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
  /** Today shows the company's first-aid card (BC44, ADR 0065 amendment of 23 December 2026). */
  readonly workerFirstAid: boolean;
  /** Workers record deliveries of ordered material (BC13, ADR 0086). */
  readonly workerDeliveries: boolean;
  /** Drivers read until when their vehicle's inspection certificate is valid (ADR 0049). */
  readonly workerVehiclePapers: boolean;
  /** Workers open the safety data sheets of their sites of today (BC49, ADR 0114). */
  readonly workerProductSheets: boolean;
  /**
   * The technician opens the appliance or complaint their work order is for, and records the work
   * (BC57, BC64, ADR 0176).
   */
  readonly workerServiceJobs: boolean;
  /** Workers read what the company handed to them and is not back; needs `workerItems` (BC72, ADR 0138). */
  readonly workerOwnItems: boolean;
  /** Workers read the daily travel the office recorded for them (BC35, ADR 0077). */
  readonly workerOwnTravel: boolean;
  /** Workers record a round along the signs on their own site (BC87, ADR 0151); needs `signRounds`. */
  readonly workerSignRounds: boolean;
  /** Workers read the hours with a supplement the office recorded for them (BC35, ADR 0118). */
  readonly workerOwnSupplements: boolean;
  /** Drivers correct the readings of their own recent trips (BC45, ADR 0021). */
  readonly workerTripCorrections: boolean;
  /**
   * A work order asks for a photo of the insulation before it is covered, on a project whose energy
   * evidence names insulation (BC62, ADR 0117).
   */
  readonly workerEnergyPhoto: boolean;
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
  /**
   * Whether the ready-to-start check notes planned ground works with no plans recorded as received
   * (ADR 0069). On by default, as accepted on 16 December 2026; each company may switch it off.
   */
  readonly groundPlansNote: boolean;
  /**
   * Whether the company keeps its register of equipment inspections in Flie (BC37, ADR 0111). Off
   * by default; while off the server lists and adds none, and what is there stays.
   */
  readonly equipmentRegister: boolean;
  /**
   * Whether the company keeps its log of accidents and first aid in Flie (BC37, ADR 0112): data
   * about a named worker's health. Off by default; while off the server lists and adds nothing.
   */
  readonly accidentLog: boolean;
  /** Years a line of that log is kept, also while it is off; the company's own choice. */
  readonly accidentYears: number;
  /**
   * Whether supervisors and the office record the state of the street and the neighbours before the
   * work, with photos (BC54, ADR 0127). Off by default; while off nothing is listed or added.
   */
  readonly neighbourPhotos: boolean;
  /** Years a site's photos are kept after its last round, also while it is off. */
  readonly neighbourPhotoYears: number;
  /** Whether photos inside a neighbour's home may be recorded too; off by default. */
  readonly neighbourInteriors: boolean;
  /**
   * Whether administrators record letters about a vehicle's traffic fines, with the last day to
   * answer (BC60, ADR 0128). Off by default; while off nothing is listed or added.
   */
  readonly vehicleLetters: boolean;
  /** Days the worker's name stays on a letter after it was answered. */
  readonly vehicleLetterDays: number;
  /** Years after the facts a letter is kept, also while it is off; never more than three. */
  readonly vehicleLetterYears: number;
  /**
   * Whether the 1981 decree's list covers the company's work, as the company answers. Null only
   * changes wording; 'no' also keeps hours lost to a weather stop out of the payroll file.
   */
  readonly weatherListActivity: WeatherListActivity | null;
  /**
   * Whether administrators record, per posted worker, the day they saw the Limosa receipt (ADR
   * 0031 amendment of 23 December 2026). Off by default: nothing is recorded or shown.
   */
  readonly limosaSeen: boolean;
  /**
   * Whether supervisors and administrators record who was told not to come because of the weather,
   * or arrived and could not start (ADR 0091 amendment). Off by default: nothing is recorded or
   * shown.
   */
  readonly weatherAbsences: boolean;
  /**
   * What administrators record per manual worker for the payroll office beside the wage category
   * and travel (BC35, ADR 0118), each its own choice: the hours of special, unhealthy or heavy
   * work, the hours in shifts, at night or with the tide, and whose tools the worker uses. All off
   * by default; while one is off, the server lists and adds none of it, and what is there stays.
   */
  readonly paySpecialWork: boolean;
  readonly payShiftHours: boolean;
  readonly payOwnTools: boolean;
  /**
   * Whether administrators keep a log of privacy requests and data incidents (BC63, ADR 0119).
   * Off by default; while off the server lists and adds nothing.
   */
  readonly privacyLog: boolean;
  /** Years a closed line of that log is kept, also while it is off; the company's own choice. */
  readonly privacyLogYears: number;
  /**
   * Whether the company keeps its waste removals per site in Flie (BC52, ADR 0115). Off by default;
   * while off the server lists, adds and changes none, and what is there stays.
   */
  readonly wasteRegister: boolean;
  readonly regionalWalloonSoil: boolean;
  readonly regionalBrusselsSoil: boolean;
  readonly regionalFlemishSoil: boolean;
  readonly regionalFlemishCrusher: boolean;
  /** Per region, what the gas network operator asks, beside a project's certificates (BC40). */
  readonly regionalGasProof: boolean;
  readonly federalAsbestos: boolean;
  /** When an electrical installation is checked, beside a project's certificates (BC40). */
  readonly federalElectricalCheck: boolean;
  readonly regionalBrusselsWaste: boolean;
  readonly regionalFlemishWaste: boolean;
  readonly regionalWalloonWaste: boolean;
  readonly regionalFinds: boolean;
  readonly regionalFlemishAsbestos: boolean;
  readonly regionalFlemishDischarge: boolean;
  readonly regionalBrusselsHours: boolean;
  readonly regionalBrusselsDewatering: boolean;
  /** Per region, the papers for the energy performance declaration, beside the certificates (BC40). */
  readonly regionalEnergyPapers: boolean;
  /**
   * Whether the ready-to-start check names a direct subcontractor on a planned Flemish site whose
   * statement or documents have no day recorded (ADR 0031 amendment of 23 December 2026). Off by
   * default; administrators only, advice only.
   */
  readonly chainCheck: boolean;
  /**
   * Whether work orders ask what is known about asbestos before the job, and take a find during it
   * (BC48, ADR 0096; Code of well-being at work, art. VI.3-10). Advice only; off by default.
   */
  readonly asbestosCheck: boolean;
  /**
   * Whether the company keeps the boilers and cooling it has in service in Flie (BC57, ADR 0116).
   * Off by default; while off the server lists and takes nothing, and what is there stays.
   */
  readonly maintenanceRegister: boolean;
  /**
   * Whether administrators keep a file per complaint after handover, with photos (BC64, ADR 0130).
   * Off by default; while off nothing is listed, added or changed.
   */
  readonly afterSales: boolean;
  /** Years a closed file is kept after the year it was closed, also while it is off. */
  readonly afterSalesYears: number;
  /**
   * Whether administrators collect, per project, what counts for the energy performance
   * declaration (BC62, ADR 0117). Off by default, on the same terms.
   */
  readonly energyEvidence: boolean;
  /** Whether the company records what it handed to each worker (BC72, ADR 0138); off by default. */
  readonly workerItems: boolean;
  /** Whether a weekly e-mail says how much office work is due, as counts (BC67, ADR 0137). */
  readonly officeMail: boolean;
  /** Whether administrators e-mail letters to customers and others from Flie (ADR 0190). */
  readonly letterMails: boolean;
  /** Whether a customer reports a defect from their own area (ADR 0193). */
  readonly customerDefects: boolean;
  /**
   * Whether the office records what customers paid and which reminders it sent (BC66, ADR 0133). Off
   * by default; private customers' payments are personal data, kept as many years as `paymentYears`.
   */
  readonly customerPayments: boolean;
  /**
   * Whether administrators keep a file for the claim when a customer or subcontractor goes bankrupt
   * (BC77, ADR 0136). Off by default; closed files go after `paymentYears`.
   */
  readonly bankruptcyFiles: boolean;
  /**
   * Whether administrators may mark that a private customer applies for a renovation loan (BC83,
   * ADR 0148). Off by default; the mark is stored encrypted and goes three years after its last
   * change.
   */
  readonly renovationLoans: boolean;
  /**
   * The sick-pay refund page's own facts about the company (BC50, ADR 0123): the size class and
   * the day it is known from, the compensation office and who sends the certificates. Null is not
   * known. Nothing about a worker or an absence is stored.
   */
  readonly sickPaySize: SickPaySize | null;
  readonly sickPaySizeOn: LocalDate | null;
  readonly sickPayOffice: string | null;
  readonly sickPayOfficeUrl: string | null;
  readonly sickPaySender: SickPaySender | null;
  /**
   * Whether administrators record part-time engagements and see their notice days and deviations
   * (BC55, ADR 0124). Off by default: nothing is recorded or shown.
   */
  readonly partTime: boolean;
  /** Working days of notice for a variable schedule, copied from the work rules. */
  readonly partTimeNoticeDays: number;
  /** The generally binding agreement that shortens the seven days, as the company typed it. */
  readonly partTimeAgreement: string | null;
  readonly partTimeAppNotice: PartTimeAppNotice | null;
  /**
   * Whether administrators confirm who worked as a team on site, for the list the wage-tax
   * exemption asks (BC51, ADR 0125). Off by default: nothing is recorded or shown.
   */
  readonly teamWork: boolean;
  /**
   * Whether the office records installed devices and the notices about them in Flie (BC56,
   * ADR 0122): customers' contact facts. Off by default; while off the server lists and adds none.
   */
  readonly installerNotices: boolean;
  /** Years a device is kept, also while it is off; the company's own choice. */
  readonly installerNoticeYears: number;
  /**
   * Whether administrators record, per worker, certificates sent and refunds received for PC 124's
   * sick-pay refund (ADR 0141): data about a named worker's health. Off by default, like the three
   * after it: while one is off the server lists and adds none of it, and what is there stays.
   */
  readonly sickPayList: boolean;
  /** Years a line of that list is kept, also while it is off; the company's own choice. */
  readonly sickPayListYears: number;
  /** Whether administrators type each worker's yearly holiday days to see what is left (BC71). */
  readonly leaveBalance: boolean;
  /** Whether trainings, who followed them and Constructiv's refunds are recorded (BC74). */
  readonly trainingRecords: boolean;
  /** Whether apprentices and young workers are recorded for notes beside the plan (BC75). */
  readonly apprentices: boolean;
  /**
   * Whether administrators record, encrypted (ADR 0153), flexi-jobs with the framework agreement
   * and pensioner status (BC89). Off by default, like the two after it.
   */
  readonly flexiJobs: boolean;
  /** Whether students' contracts and declared hours are recorded, encrypted (BC90). */
  readonly studentContracts: boolean;
  /** Whether workers' written requests with an answer day are recorded, encrypted (BC91). */
  readonly workerRequests: boolean;
  /**
   * Whether administrators record, encrypted (ADR 0153), the Dimona reference of an engagement
   * (BC11, ADR 0202). Off by default, like the three after it.
   */
  readonly dimonaReferences: boolean;
  /** Whether the days about a work permit's renewal are recorded, encrypted (BC36, ADR 0202). */
  readonly permitRenewals: boolean;
  /** Whether the answers of the nine-points sheet are kept, encrypted (BC85, ADR 0212). */
  readonly ninePointsAnswers: boolean;
  /** Whether the outcome of a worker's health assessment is recorded, encrypted (BC8, BC37, ADR 0210). */
  readonly fitnessDecisions: boolean;
  readonly awayStays: boolean;
  readonly wageClaims: boolean;
  /** Estimate the number of people and list what may change near 20 and 50 (BC115, ADR 0232). */
  readonly headcountNotice: boolean;
  readonly competentPersons: boolean;
  readonly preventionContacts: boolean;
  /** Whether the kind, end and signing day of a contract are recorded, encrypted (BC121, ADR 0240). */
  readonly temporaryContracts: boolean;
  /** Whether years of service are followed from a confirmed day, encrypted (BC126, ADR 0241). */
  readonly longService: boolean;
  /** Whether the days of drivers' tachograph cards are recorded, encrypted (BC119, ADR 0248). */
  readonly driverCards: boolean;
  /** Whether the premium sheet offers workers' recorded certificate numbers (BC17, ADR 0211). */
  readonly premiumCertificates: boolean;
  /** Whether a company's working partners and helpers are recorded, encrypted (BC4, ADR 0203). */
  readonly workingPartners: boolean;
  /** Whether contact persons at another company are recorded, encrypted (BC36, ADR 0203). */
  readonly companyContacts: boolean;
  /**
   * The company's size class under the Public Procurement Act, art. 12/3 (BC81, ADR 0157): it sets
   * the percentage of an advance on a public contract. Null is not known.
   */
  readonly companySize: CompanySize | null;
  /**
   * Whether administrators record letters that hold back a payment to a company (BC82, ADR 0158):
   * somebody's debt. Off by default; while off nothing is listed, added or changed.
   */
  readonly paymentHolds: boolean;
  /** Years a closed letter is kept, also while it is off; the company's own choice. */
  readonly paymentHoldYears: number;
  /**
   * Whether the company follows up visits by an inspectorate and stop orders (BC92, ADR 0159). Off
   * by default, on the same terms.
   */
  readonly inspectionVisits: boolean;
  /** Years a closed visit is kept, also while it is off; the company's own choice. */
  readonly inspectionVisitYears: number;
  /**
   * Whether supervisors and the office record pollution on a site and who was told (BC84, ADR
   * 0150). Off by default, like the two after it: while one is off nothing is listed or added.
   */
  readonly pollutionLog: boolean;
  /**
   * Whether they record who answers for the signs around the work, the rounds and the calls (BC87,
   * ADR 0151): names and numbers, kept encrypted.
   */
  readonly signRounds: boolean;
  /** Years a round, call or contact is kept, also while it is off; the company's own choice. */
  readonly signRoundYears: number;
  /** Whether they record pumping groundwater and its meter readings (BC88, ADR 0152). */
  readonly pumpingLog: boolean;
  /** Whether the office makes and dates the letter to the neighbours at a street permit (BC103, ADR 0245). */
  readonly neighbourLetters: boolean;
  /** Whether the signs that keep parking places free are recorded, with a photo (BC123, ADR 0246). */
  readonly parkingSigns: boolean;
  /** Days those two are kept after the permit's last day, also while they are off. */
  readonly streetRecordDays: number;
  /** Whether a site's temporary electricity connection is recorded (BC112, ADR 0247). */
  readonly sitePower: boolean;
  /**
   * Whether crews read the signal person's checklist beside a street permit (BC16, ADR 0167).
   */
  readonly signalChecklist: boolean;
  /** Whether photos of a signed fire permission are kept, encrypted (BC61, ADR 0189). */
  readonly signedPaperPhotos: boolean;
  /** Whether the company removes asbestos itself and records the notice (BC48, ADR 0198). */
  readonly asbestosRemoval: boolean;
  /** Whether supervisors record events on public works from the site (BC43, ADR 0097). */
  readonly publicSiteEvents: boolean;
  /** Whether workers see their own catch-up rest on Today (BC22, ADR 0044). */
  readonly workerCatchUp: boolean;
  /** Whether workers read on Today, once, to fill in the control card after bad weather (BC6, ADR 0091). */
  readonly weatherReturn: boolean;
  /** Whether supervisors see the day's notes about apprentices at their own sites (BC75, ADR 0144). */
  readonly apprenticeSiteNotes: boolean;
  /** Whether supervisors enter an accident at their own site in the log (BC37, ADR 0200); needs the log. */
  readonly siteAccidentEntry: boolean;
  /** Whether supervisors enter damage or theft at their own site (BC73, ADR 0200). */
  readonly siteDamageEntry: boolean;
  /** Whether supervisors see at their own sites what the customer accepted, without prices (ADR 0067). */
  readonly siteQuotedWork: boolean;
  /** Whether phones keep the documents opened to today's sites, to open without a signal (ADR 0188). */
  readonly keepSiteDocuments: boolean;
  /** Whether supervisors record hours with a sector supplement for their crew (BC35, ADR 0118). */
  readonly siteSupplementEntry: boolean;
  /** Whether supervisors record the daily travel of their crew (BC35, ADR 0077). */
  readonly siteTravelEntry: boolean;
  /** Whether the office makes statements of hours and workers read their own (BC125, ADR 0244). */
  readonly hoursStatement: boolean;
  /** Whether customers add photos to a defect they report; needs `customerDefects` (ADR 0193). */
  readonly customerDefectPhotos: boolean;
  /**
   * Whether the overtime recovery year runs from 1 July, as PC 124 sets for installers of heating,
   * ventilation, air conditioning and sanitary fittings, instead of 1 April (BC22, ADR 0168).
   */
  readonly recoveryYearJuly: boolean;
  /**
   * Days a price holds after a quotation is sent, filled in as its last day (BC69, ADR 0134
   * amendment). 0, the default, fills in nothing.
   */
  readonly quotationValidDays: number;
  /**
   * Days after which a supplier's invoice that is neither approved nor contested is named to the
   * office (BC124, ADR 0226). 0, the default, names none: the law gives no number.
   */
  readonly invoiceAnswerDays: number;
  /** Whom the company told about a faulty product, encrypted (BC106, ADR 0228); off by default. */
  readonly productRecalls: boolean;
  /** Years a solved line is kept: 1 to 10. */
  readonly productRecallYears: number;
}

/** Under ten, fifty and two hundred and fifty people, each with its ceilings; else none of them. */
export const COMPANY_SIZES = ['micro', 'small', 'medium', 'large'] as const;
export type CompanySize = (typeof COMPANY_SIZES)[number];
/** The range an administrator can choose from, for held payments and for visits. */
export const LETTER_YEARS = [1, 10] as const;

/** The worker-screen choices, in page order; one card on the page holds them. */
export const WORKER_SCREEN_FIELDS = [
  'workerExpenseReceipts',
  'workerTimeOff',
  'workerSnags',
  'workerTrips',
  'workerMaterials',
  'workerSignature',
  'workerFirstAid',
  'workerDeliveries',
  'workerVehiclePapers',
  'workerEnergyPhoto',
  'workerProductSheets',
  'workerServiceJobs',
  'workerOwnItems',
  'workerOwnTravel',
  'workerSignRounds',
  'workerOwnSupplements',
  'workerTripCorrections',
] as const satisfies readonly (keyof CompanyChoiceValues)[];
export type WorkerScreenField = (typeof WORKER_SCREEN_FIELDS)[number];

/**
 * What a worker's phone shows, as the phone learns it from GET /me/day. The first-aid card is not
 * here: the day carries the card itself while its choice is on.
 The driver's note is not
 * here: GET /me/vehicles carries the date itself while its choice is on.
 */
export interface WorkerScreens {
  readonly expenseReceipts: boolean;
  readonly timeOff: boolean;
  readonly snags: boolean;
  readonly trips: boolean;
  readonly materials: boolean;
  readonly signature: boolean;
  readonly deliveries: boolean;
}

export function workerScreens(values: CompanyChoiceValues): WorkerScreens {
  return {
    expenseReceipts: values.workerExpenseReceipts,
    timeOff: values.workerTimeOff,
    snags: values.workerSnags,
    trips: values.workerTrips,
    materials: values.workerMaterials,
    signature: values.workerSignature,
    deliveries: values.workerDeliveries,
  };
}

/** The range an administrator can choose from. */
export const SICK_PAY_LIST_YEARS = [1, 10] as const;

/** The range an administrator can choose from. */
export const SITE_PHOTO_YEARS = [1, 30] as const;

/** The range an administrator can choose from; 0 fills in no last day. */
export const QUOTATION_VALID_DAYS = [0, 365] as const;
export const INVOICE_ANSWER_DAYS = [0, 90] as const;
/** The range an administrator can choose from. */
export const VEHICLE_LETTER_DAYS = [30, 365] as const;
/** The range an administrator can choose from. */
export const VEHICLE_LETTER_YEARS = [1, 3] as const;
/** The range an administrator can choose from. */
export const AFTER_SALES_YEARS = [1, 11] as const;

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
  | 'regionalRules'
  | 'groundPlansNote'
  | 'equipmentRegister'
  | 'accidentLog'
  | 'neighbourPhotos'
  | 'vehicleLetters'
  | 'weatherList'
  | 'limosaSeen'
  | 'chainCheck'
  | 'weatherAbsences'
  | 'asbestosCheck'
  | 'payRecords'
  | 'privacyLog'
  | 'maintenanceRegister'
  | 'afterSales'
  | 'energyEvidence'
  | 'customerPayments'
  | 'bankruptcyFiles'
  | 'renovationLoans'
  | 'workerItems'
  | 'officeMail'
  | 'letterMails'
  | 'customerDefects'
  | 'sickPay'
  | 'partTime'
  | 'teamWork'
  | 'wasteRegister'
  | 'installerNotices'
  | 'sickPayList'
  | 'leaveBalance'
  | 'trainingRecords'
  | 'apprentices'
  | 'flexiJobs'
  | 'studentContracts'
  | 'workerRequests'
  | 'dimonaReferences'
  | 'permitRenewals'
  | 'ninePointsAnswers'
  | 'fitnessDecisions'
  | 'awayStays'
  | 'wageClaims'
  | 'headcountNotice'
  | 'competentPersons'
  | 'preventionContacts'
  | 'temporaryContracts'
  | 'longService'
  | 'driverCards'
  | 'premiumCertificates'
  | 'workingPartners'
  | 'companyContacts'
  | 'companySize'
  | 'paymentHolds'
  | 'inspectionVisits'
  | 'pollutionLog'
  | 'signRounds'
  | 'pumpingLog'
  | 'neighbourLetters'
  | 'parkingSigns'
  | 'sitePower'
  | 'signalChecklist'
  | 'signedPaperPhotos'
  | 'asbestosRemoval'
  | 'publicSiteEvents'
  | 'workerCatchUp'
  | 'weatherReturn'
  | 'apprenticeSiteNotes'
  | 'siteAccidentEntry'
  | 'siteDamageEntry'
  | 'siteQuotedWork'
  | 'keepSiteDocuments'
  | 'siteSupplementEntry'
  | 'siteTravelEntry'
  | 'hoursStatement'
  | 'customerDefectPhotos'
  | 'recoveryYear'
  | 'quotationValidDays'
  | 'invoiceAnswerDays'
  | 'productRecalls';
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
  'groundPlansNote',
  'equipmentRegister',
  'accidentLog',
  'neighbourPhotos',
  'vehicleLetters',
  'weatherList',
  'limosaSeen',
  'chainCheck',
  'weatherAbsences',
  'asbestosCheck',
  'payRecords',
  'privacyLog',
  'maintenanceRegister',
  'afterSales',
  'energyEvidence',
  'customerPayments',
  'bankruptcyFiles',
  'renovationLoans',
  'workerItems',
  'officeMail',
  'letterMails',
  'customerDefects',
  'sickPay',
  'partTime',
  'teamWork',
  'wasteRegister',
  'installerNotices',
  'sickPayList',
  'leaveBalance',
  'trainingRecords',
  'apprentices',
  'flexiJobs',
  'studentContracts',
  'workerRequests',
  'dimonaReferences',
  'permitRenewals',
  'ninePointsAnswers',
  'fitnessDecisions',
  'awayStays',
  'wageClaims',
  'headcountNotice',
  'competentPersons',
  'preventionContacts',
  'temporaryContracts',
  'longService',
  'driverCards',
  'premiumCertificates',
  'workingPartners',
  'companyContacts',
  'companySize',
  'paymentHolds',
  'inspectionVisits',
  'pollutionLog',
  'signRounds',
  'pumpingLog',
  'neighbourLetters',
  'parkingSigns',
  'sitePower',
  'signalChecklist',
  'signedPaperPhotos',
  'asbestosRemoval',
  'publicSiteEvents',
  'workerCatchUp',
  'weatherReturn',
  'apprenticeSiteNotes',
  'siteAccidentEntry',
  'siteDamageEntry',
  'siteQuotedWork',
  'keepSiteDocuments',
  'siteSupplementEntry',
  'siteTravelEntry',
  'hoursStatement',
  'customerDefectPhotos',
  'recoveryYear',
  'quotationValidDays',
  'invoiceAnswerDays',
  'productRecalls',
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
  workerFirstAid: false,
  workerDeliveries: false,
  workerVehiclePapers: false,
  workerEnergyPhoto: false,
  workerProductSheets: false,
  workerServiceJobs: false,
  workerOwnItems: false,
  workerOwnTravel: false,
  workerSignRounds: false,
  workerOwnSupplements: false,
  workerTripCorrections: false,
  economicNoticeCount: null,
  economicNoticeAdvice: null,
  diaryTemperature: false,
  mobilityCount: false,
  // Shown since ADR 0075, before the choice existed; a further rule starts off.
  regionalDust: true,
  regionalDewatering: false,
  groundPlansNote: true,
  equipmentRegister: false,
  accidentLog: false,
  accidentYears: 10,
  neighbourPhotos: false,
  neighbourPhotoYears: 5,
  neighbourInteriors: false,
  vehicleLetters: false,
  vehicleLetterDays: 90,
  vehicleLetterYears: 3,
  weatherListActivity: null,
  limosaSeen: false,
  weatherAbsences: false,
  paySpecialWork: false,
  payShiftHours: false,
  payOwnTools: false,
  privacyLog: false,
  privacyLogYears: 5,
  wasteRegister: false,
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
  asbestosCheck: false,
  maintenanceRegister: false,
  afterSales: false,
  afterSalesYears: 10,
  energyEvidence: false,
  customerPayments: false,
  bankruptcyFiles: false,
  renovationLoans: false,
  workerItems: false,
  officeMail: false,
  letterMails: false,
  customerDefects: false,
  sickPaySize: null,
  sickPaySizeOn: null,
  sickPayOffice: null,
  sickPayOfficeUrl: null,
  sickPaySender: null,
  partTime: false,
  partTimeNoticeDays: 7,
  partTimeAgreement: null,
  partTimeAppNotice: null,
  teamWork: false,
  installerNotices: false,
  installerNoticeYears: 5,
  sickPayList: false,
  sickPayListYears: 2,
  leaveBalance: false,
  trainingRecords: false,
  apprentices: false,
  flexiJobs: false,
  studentContracts: false,
  workerRequests: false,
  dimonaReferences: false,
  permitRenewals: false,
  ninePointsAnswers: false,
  fitnessDecisions: false,
  awayStays: false,
  wageClaims: false,
  headcountNotice: false,
  competentPersons: false,
  preventionContacts: false,
  temporaryContracts: false,
  longService: false,
  driverCards: false,
  premiumCertificates: false,
  workingPartners: false,
  companyContacts: false,
  companySize: null,
  paymentHolds: false,
  paymentHoldYears: 5,
  inspectionVisits: false,
  inspectionVisitYears: 5,
  pollutionLog: false,
  signRounds: false,
  signRoundYears: 5,
  pumpingLog: false,
  neighbourLetters: false,
  parkingSigns: false,
  streetRecordDays: 90,
  sitePower: false,
  signalChecklist: false,
  signedPaperPhotos: false,
  asbestosRemoval: false,
  publicSiteEvents: false,
  workerCatchUp: false,
  weatherReturn: false,
  apprenticeSiteNotes: false,
  siteAccidentEntry: false,
  siteDamageEntry: false,
  siteQuotedWork: false,
  keepSiteDocuments: false,
  siteSupplementEntry: false,
  siteTravelEntry: false,
  hoursStatement: false,
  customerDefectPhotos: false,
  recoveryYearJuly: false,
  quotationValidDays: 0,
  invoiceAnswerDays: 0,
  productRecalls: false,
  productRecallYears: 10,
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
    groundPlansNote: null,
    equipmentRegister: null,
    accidentLog: null,
    neighbourPhotos: null,
    vehicleLetters: null,
    weatherList: null,
    limosaSeen: null,
    chainCheck: null,
    weatherAbsences: null,
    asbestosCheck: null,
    payRecords: null,
    privacyLog: null,
    maintenanceRegister: null,
    afterSales: null,
    energyEvidence: null,
    customerPayments: null,
    bankruptcyFiles: null,
    renovationLoans: null,
    workerItems: null,
    officeMail: null,
    letterMails: null,
    customerDefects: null,
    sickPay: null,
    partTime: null,
    teamWork: null,
    wasteRegister: null,
    installerNotices: null,
    sickPayList: null,
    leaveBalance: null,
    trainingRecords: null,
    apprentices: null,
    flexiJobs: null,
    studentContracts: null,
    workerRequests: null,
    dimonaReferences: null,
    permitRenewals: null,
    ninePointsAnswers: null,
    fitnessDecisions: null,
    awayStays: null,
    wageClaims: null,
    headcountNotice: null,
    competentPersons: null,
    preventionContacts: null,
    temporaryContracts: null,
    longService: null,
    driverCards: null,
    premiumCertificates: null,
    workingPartners: null,
    companyContacts: null,
    companySize: null,
    paymentHolds: null,
    inspectionVisits: null,
    pollutionLog: null,
    signRounds: null,
    pumpingLog: null,
    neighbourLetters: null,
    parkingSigns: null,
    sitePower: null,
    signalChecklist: null,
    signedPaperPhotos: null,
    asbestosRemoval: null,
    publicSiteEvents: null,
    workerCatchUp: null,
    weatherReturn: null,
    apprenticeSiteNotes: null,
    siteAccidentEntry: null,
    siteDamageEntry: null,
    siteQuotedWork: null,
    keepSiteDocuments: null,
    siteSupplementEntry: null,
    siteTravelEntry: null,
    hoursStatement: null,
    customerDefectPhotos: null,
    recoveryYear: null,
    quotationValidDays: null,
    invoiceAnswerDays: null,
    productRecalls: null,
  },
  version: 0,
};

type Field = keyof CompanyChoiceValues;

/** A trimmed text, null when empty, or undefined when it is no text or too long. */
function choiceText(value: unknown, max: number): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  if (text === '') return null;
  return text.length <= max ? text : undefined;
}

/** A web address over https without a user name or password. */
function isHttpsUrl(value: string): boolean {
  if (!value.startsWith('https://') || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return url.hostname !== '' && url.username === '' && url.password === '';
  } catch {
    return false;
  }
}

const isLetterYears = (value: unknown): value is number =>
  typeof value === 'number' &&
  Number.isInteger(value) &&
  value >= LETTER_YEARS[0] &&
  value <= LETTER_YEARS[1];
type SiteLogField =
  | 'pollutionLog'
  | 'signRounds'
  | 'signRoundYears'
  | 'pumpingLog'
  | 'neighbourLetters'
  | 'parkingSigns'
  | 'streetRecordDays'
  | 'sitePower';

type Added = Pick<
  CompanyChoiceValues,
  | 'sickPaySize'
  | 'sickPaySizeOn'
  | 'sickPayOffice'
  | 'sickPayOfficeUrl'
  | 'sickPaySender'
  | 'partTime'
  | 'partTimeNoticeDays'
  | 'partTimeAgreement'
  | 'partTimeAppNotice'
  | 'teamWork'
  | 'sickPayList'
  | 'sickPayListYears'
  | 'leaveBalance'
  | 'trainingRecords'
  | 'apprentices'
  | 'flexiJobs'
  | 'studentContracts'
  | 'workerRequests'
  | 'dimonaReferences'
  | 'permitRenewals'
  | 'ninePointsAnswers'
  | 'fitnessDecisions'
  | 'awayStays'
  | 'wageClaims'
  | 'headcountNotice'
  | 'competentPersons'
  | 'preventionContacts'
  | 'temporaryContracts'
  | 'longService'
  | 'driverCards'
  | 'premiumCertificates'
  | 'workingPartners'
  | 'companyContacts'
  | 'companySize'
  | 'paymentHolds'
  | 'paymentHoldYears'
  | 'inspectionVisits'
  | 'inspectionVisitYears'
  | SiteLogField
  | 'signalChecklist'
  | 'signedPaperPhotos'
  | 'asbestosRemoval'
  | 'publicSiteEvents'
  | 'workerCatchUp'
  | 'weatherReturn'
  | 'apprenticeSiteNotes'
  | 'siteAccidentEntry'
  | 'siteDamageEntry'
  | 'siteQuotedWork'
  | 'keepSiteDocuments'
  | 'siteSupplementEntry'
  | 'siteTravelEntry'
  | 'hoursStatement'
  | 'customerDefectPhotos'
  | 'recoveryYearJuly'
  | 'quotationValidDays'
  | 'invoiceAnswerDays'
  | 'productRecalls'
  | 'productRecallYears'
>;

/** The values of BC50, BC55, BC51, the office's registers (ADRs 0141 to 0144, 0154 to 0156) and BC81, BC82 and BC92 (ADRs 0157 to 0159), with the site's logs (ADRs 0150 to 0152); one a body leaves out keeps its current value. */
function readAddedChoices(
  body: Readonly<Record<string, unknown>>,
  current: CompanyChoiceValues,
): { readonly values: Added } | { readonly field: Field } {
  const sent = (field: keyof Added): unknown => (field in body ? body[field] : current[field]);
  const size = sent('sickPaySize');
  if (size !== null && !(SICK_PAY_SIZES as readonly unknown[]).includes(size))
    return { field: 'sickPaySize' };
  const sizeOn = sent('sickPaySizeOn');
  if (sizeOn !== null && !isLocalDate(sizeOn)) return { field: 'sickPaySizeOn' };
  const office = choiceText(sent('sickPayOffice'), CHOICE_TEXT_MAX);
  if (office === undefined) return { field: 'sickPayOffice' };
  const url = choiceText(sent('sickPayOfficeUrl'), CHOICE_URL_MAX);
  if (url === undefined || (url !== null && !isHttpsUrl(url))) return { field: 'sickPayOfficeUrl' };
  const sender = sent('sickPaySender');
  if (sender !== null && !(SICK_PAY_SENDERS as readonly unknown[]).includes(sender))
    return { field: 'sickPaySender' };
  const partTime = sent('partTime');
  if (typeof partTime !== 'boolean') return { field: 'partTime' };
  const days = sent('partTimeNoticeDays');
  if (
    typeof days !== 'number' ||
    !Number.isInteger(days) ||
    days < PART_TIME_NOTICE_MIN ||
    days > PART_TIME_NOTICE_MAX
  )
    return { field: 'partTimeNoticeDays' };
  const agreement = choiceText(sent('partTimeAgreement'), CHOICE_TEXT_MAX);
  if (agreement === undefined) return { field: 'partTimeAgreement' };
  const appNotice = sent('partTimeAppNotice');
  if (appNotice !== null && !(PART_TIME_APP_NOTICES as readonly unknown[]).includes(appNotice))
    return { field: 'partTimeAppNotice' };
  const teamWork = sent('teamWork');
  if (typeof teamWork !== 'boolean') return { field: 'teamWork' };
  const sickPayList = sent('sickPayList');
  if (typeof sickPayList !== 'boolean') return { field: 'sickPayList' };
  const sickPayListYears = sent('sickPayListYears');
  if (
    typeof sickPayListYears !== 'number' ||
    !Number.isInteger(sickPayListYears) ||
    sickPayListYears < SICK_PAY_LIST_YEARS[0] ||
    sickPayListYears > SICK_PAY_LIST_YEARS[1]
  )
    return { field: 'sickPayListYears' };
  const leaveBalance = sent('leaveBalance');
  if (typeof leaveBalance !== 'boolean') return { field: 'leaveBalance' };
  const trainingRecords = sent('trainingRecords');
  if (typeof trainingRecords !== 'boolean') return { field: 'trainingRecords' };
  const apprentices = sent('apprentices');
  if (typeof apprentices !== 'boolean') return { field: 'apprentices' };
  const flexiJobs = sent('flexiJobs');
  if (typeof flexiJobs !== 'boolean') return { field: 'flexiJobs' };
  const studentContracts = sent('studentContracts');
  if (typeof studentContracts !== 'boolean') return { field: 'studentContracts' };
  const workerRequests = sent('workerRequests');
  if (typeof workerRequests !== 'boolean') return { field: 'workerRequests' };
  const dimonaReferences = sent('dimonaReferences');
  if (typeof dimonaReferences !== 'boolean') return { field: 'dimonaReferences' };
  const permitRenewals = sent('permitRenewals');
  if (typeof permitRenewals !== 'boolean') return { field: 'permitRenewals' };
  const ninePointsAnswers = sent('ninePointsAnswers');
  if (typeof ninePointsAnswers !== 'boolean') return { field: 'ninePointsAnswers' };
  const fitnessDecisions = sent('fitnessDecisions');
  const awayStays = sent('awayStays');
  const wageClaims = sent('wageClaims');
  const headcountNotice = sent('headcountNotice');
  const competentPersons = sent('competentPersons');
  const preventionContacts = sent('preventionContacts');
  const temporaryContracts = sent('temporaryContracts');
  const longService = sent('longService');
  if (typeof fitnessDecisions !== 'boolean') return { field: 'fitnessDecisions' };
  if (typeof awayStays !== 'boolean') return { field: 'awayStays' };
  if (typeof wageClaims !== 'boolean') return { field: 'wageClaims' };
  if (typeof headcountNotice !== 'boolean') return { field: 'headcountNotice' };
  if (typeof competentPersons !== 'boolean') return { field: 'competentPersons' };
  if (typeof preventionContacts !== 'boolean') return { field: 'preventionContacts' };
  if (typeof temporaryContracts !== 'boolean') return { field: 'temporaryContracts' };
  if (typeof longService !== 'boolean') return { field: 'longService' };
  const driverCards = sent('driverCards');
  if (typeof driverCards !== 'boolean') return { field: 'driverCards' };
  const premiumCertificates = sent('premiumCertificates');
  if (typeof premiumCertificates !== 'boolean') return { field: 'premiumCertificates' };
  const workingPartners = sent('workingPartners');
  if (typeof workingPartners !== 'boolean') return { field: 'workingPartners' };
  const companyContacts = sent('companyContacts');
  if (typeof companyContacts !== 'boolean') return { field: 'companyContacts' };
  const companySize = sent('companySize');
  if (companySize !== null && !(COMPANY_SIZES as readonly unknown[]).includes(companySize))
    return { field: 'companySize' };
  const paymentHolds = sent('paymentHolds');
  if (typeof paymentHolds !== 'boolean') return { field: 'paymentHolds' };
  const paymentHoldYears = sent('paymentHoldYears');
  if (!isLetterYears(paymentHoldYears)) return { field: 'paymentHoldYears' };
  const inspectionVisits = sent('inspectionVisits');
  if (typeof inspectionVisits !== 'boolean') return { field: 'inspectionVisits' };
  const inspectionVisitYears = sent('inspectionVisitYears');
  if (!isLetterYears(inspectionVisitYears)) return { field: 'inspectionVisitYears' };
  const pollutionLog = sent('pollutionLog');
  if (typeof pollutionLog !== 'boolean') return { field: 'pollutionLog' };
  const signRounds = sent('signRounds');
  if (typeof signRounds !== 'boolean') return { field: 'signRounds' };
  const signRoundYears = sent('signRoundYears');
  if (
    typeof signRoundYears !== 'number' ||
    !Number.isInteger(signRoundYears) ||
    signRoundYears < SIGN_ROUND_YEARS[0] ||
    signRoundYears > SIGN_ROUND_YEARS[1]
  )
    return { field: 'signRoundYears' };
  const pumpingLog = sent('pumpingLog');
  if (typeof pumpingLog !== 'boolean') return { field: 'pumpingLog' };
  const neighbourLetters = sent('neighbourLetters');
  if (typeof neighbourLetters !== 'boolean') return { field: 'neighbourLetters' };
  const parkingSigns = sent('parkingSigns');
  if (typeof parkingSigns !== 'boolean') return { field: 'parkingSigns' };
  const streetRecordDays = sent('streetRecordDays');
  if (
    typeof streetRecordDays !== 'number' ||
    !Number.isInteger(streetRecordDays) ||
    streetRecordDays < STREET_RECORD_DAYS[0] ||
    streetRecordDays > STREET_RECORD_DAYS[1]
  )
    return { field: 'streetRecordDays' };
  const sitePower = sent('sitePower');
  if (typeof sitePower !== 'boolean') return { field: 'sitePower' };
  const signalChecklist = sent('signalChecklist');
  if (typeof signalChecklist !== 'boolean') return { field: 'signalChecklist' };
  const signedPaperPhotos = sent('signedPaperPhotos');
  if (typeof signedPaperPhotos !== 'boolean') return { field: 'signedPaperPhotos' };
  const asbestosRemoval = sent('asbestosRemoval');
  if (typeof asbestosRemoval !== 'boolean') return { field: 'asbestosRemoval' };
  const publicSiteEvents = sent('publicSiteEvents');
  if (typeof publicSiteEvents !== 'boolean') return { field: 'publicSiteEvents' };
  const workerCatchUp = sent('workerCatchUp');
  if (typeof workerCatchUp !== 'boolean') return { field: 'workerCatchUp' };
  const weatherReturn = sent('weatherReturn');
  if (typeof weatherReturn !== 'boolean') return { field: 'weatherReturn' };
  const apprenticeSiteNotes = sent('apprenticeSiteNotes');
  if (typeof apprenticeSiteNotes !== 'boolean') return { field: 'apprenticeSiteNotes' };
  const siteAccidentEntry = sent('siteAccidentEntry');
  if (typeof siteAccidentEntry !== 'boolean') return { field: 'siteAccidentEntry' };
  const siteDamageEntry = sent('siteDamageEntry');
  if (typeof siteDamageEntry !== 'boolean') return { field: 'siteDamageEntry' };
  const siteQuotedWork = sent('siteQuotedWork');
  if (typeof siteQuotedWork !== 'boolean') return { field: 'siteQuotedWork' };
  const keepSiteDocuments = sent('keepSiteDocuments');
  if (typeof keepSiteDocuments !== 'boolean') return { field: 'keepSiteDocuments' };
  const siteSupplementEntry = sent('siteSupplementEntry');
  if (typeof siteSupplementEntry !== 'boolean') return { field: 'siteSupplementEntry' };
  const siteTravelEntry = sent('siteTravelEntry');
  if (typeof siteTravelEntry !== 'boolean') return { field: 'siteTravelEntry' };
  const hoursStatement = sent('hoursStatement');
  if (typeof hoursStatement !== 'boolean') return { field: 'hoursStatement' };
  const customerDefectPhotos = sent('customerDefectPhotos');
  if (typeof customerDefectPhotos !== 'boolean') return { field: 'customerDefectPhotos' };
  const recoveryYearJuly = sent('recoveryYearJuly');
  if (typeof recoveryYearJuly !== 'boolean') return { field: 'recoveryYearJuly' };
  const quotationValidDays = sent('quotationValidDays');
  if (
    typeof quotationValidDays !== 'number' ||
    !Number.isInteger(quotationValidDays) ||
    quotationValidDays < QUOTATION_VALID_DAYS[0] ||
    quotationValidDays > QUOTATION_VALID_DAYS[1]
  )
    return { field: 'quotationValidDays' };
  const invoiceAnswerDays = sent('invoiceAnswerDays');
  if (
    typeof invoiceAnswerDays !== 'number' ||
    !Number.isInteger(invoiceAnswerDays) ||
    invoiceAnswerDays < INVOICE_ANSWER_DAYS[0] ||
    invoiceAnswerDays > INVOICE_ANSWER_DAYS[1]
  )
    return { field: 'invoiceAnswerDays' };
  const productRecalls = sent('productRecalls');
  if (typeof productRecalls !== 'boolean') return { field: 'productRecalls' };
  const productRecallYears = sent('productRecallYears');
  if (!isLetterYears(productRecallYears)) return { field: 'productRecallYears' };
  return {
    values: {
      sickPaySize: size as SickPaySize | null,
      // A day without a class says nothing.
      sickPaySizeOn: size === null ? null : sizeOn,
      sickPayOffice: office,
      sickPayOfficeUrl: url,
      sickPaySender: sender as SickPaySender | null,
      partTime,
      partTimeNoticeDays: days,
      partTimeAgreement: agreement,
      partTimeAppNotice: appNotice as PartTimeAppNotice | null,
      teamWork,
      sickPayList,
      sickPayListYears,
      leaveBalance,
      trainingRecords,
      apprentices,
      flexiJobs,
      studentContracts,
      workerRequests,
      dimonaReferences,
      permitRenewals,
      ninePointsAnswers,
      fitnessDecisions,
      awayStays,
      wageClaims,
      headcountNotice,
      competentPersons,
      preventionContacts,
      temporaryContracts,
      longService,
      driverCards,
      premiumCertificates,
      workingPartners,
      companyContacts,
      companySize: companySize as CompanySize | null,
      paymentHolds,
      paymentHoldYears,
      inspectionVisits,
      inspectionVisitYears,
      pollutionLog,
      signRounds,
      signRoundYears,
      pumpingLog,
      neighbourLetters,
      parkingSigns,
      streetRecordDays,
      sitePower,
      signalChecklist,
      signedPaperPhotos,
      asbestosRemoval,
      publicSiteEvents,
      workerCatchUp,
      weatherReturn,
      apprenticeSiteNotes,
      siteAccidentEntry,
      siteDamageEntry,
      siteQuotedWork,
      keepSiteDocuments,
      siteSupplementEntry,
      siteTravelEntry,
      hoursStatement,
      customerDefectPhotos,
      recoveryYearJuly,
      quotationValidDays,
      invoiceAnswerDays,
      productRecalls,
      productRecallYears,
    },
  };
}

/**
 * The values a body names, or the first field that is missing or out of range. A body without
 * `paymentYears`, `workerInvoiceFields`, a worker-screen choice, the notice count, `diaryTemperature`,
 * `mobilityCount`, a regional rule, `groundPlansNote`, `limosaSeen`, `chainCheck`, `weatherAbsences`,
 * `asbestosCheck`, `wasteRegister`, the pay records, the
 * privacy log or its years, `maintenanceRegister`, `afterSales` or its years, `energyEvidence`, `workerItems`, `officeMail`, `letterMails`, `customerDefects`, the equipment register, the
 * accident log or its years, the installer's notices or their years, the weather-list answer or a choice of BC50, BC51, BC55, BC81, BC82, BC92 or ADRs 0141 to 0144, 0150 to 0152, 0167, 0168 and 0198, from a page saved before that choice existed,
 * keeps the current value; null clears the count to unknown.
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
  const groundPlansNote = body['groundPlansNote'] ?? current.groundPlansNote;
  if (typeof groundPlansNote !== 'boolean') return { ok: false, field: 'groundPlansNote' };
  const equipmentRegister = body['equipmentRegister'] ?? current.equipmentRegister;
  if (typeof equipmentRegister !== 'boolean') return { ok: false, field: 'equipmentRegister' };
  const accidentLog = body['accidentLog'] ?? current.accidentLog;
  if (typeof accidentLog !== 'boolean') return { ok: false, field: 'accidentLog' };
  const accidentYears = body['accidentYears'] ?? current.accidentYears;
  if (
    typeof accidentYears !== 'number' ||
    !Number.isInteger(accidentYears) ||
    accidentYears < WITHHOLDING_YEARS_MIN ||
    accidentYears > WITHHOLDING_YEARS_MAX
  )
    return { ok: false, field: 'accidentYears' };
  const neighbourPhotos = body['neighbourPhotos'] ?? current.neighbourPhotos;
  if (typeof neighbourPhotos !== 'boolean') return { ok: false, field: 'neighbourPhotos' };
  const neighbourPhotoYears = body['neighbourPhotoYears'] ?? current.neighbourPhotoYears;
  if (
    typeof neighbourPhotoYears !== 'number' ||
    !Number.isInteger(neighbourPhotoYears) ||
    neighbourPhotoYears < SITE_PHOTO_YEARS[0] ||
    neighbourPhotoYears > SITE_PHOTO_YEARS[1]
  )
    return { ok: false, field: 'neighbourPhotoYears' };
  const neighbourInteriors = body['neighbourInteriors'] ?? current.neighbourInteriors;
  if (typeof neighbourInteriors !== 'boolean') return { ok: false, field: 'neighbourInteriors' };
  const vehicleLetters = body['vehicleLetters'] ?? current.vehicleLetters;
  if (typeof vehicleLetters !== 'boolean') return { ok: false, field: 'vehicleLetters' };
  const vehicleLetterDays = body['vehicleLetterDays'] ?? current.vehicleLetterDays;
  if (
    typeof vehicleLetterDays !== 'number' ||
    !Number.isInteger(vehicleLetterDays) ||
    vehicleLetterDays < VEHICLE_LETTER_DAYS[0] ||
    vehicleLetterDays > VEHICLE_LETTER_DAYS[1]
  )
    return { ok: false, field: 'vehicleLetterDays' };
  const vehicleLetterYears = body['vehicleLetterYears'] ?? current.vehicleLetterYears;
  if (
    typeof vehicleLetterYears !== 'number' ||
    !Number.isInteger(vehicleLetterYears) ||
    vehicleLetterYears < VEHICLE_LETTER_YEARS[0] ||
    vehicleLetterYears > VEHICLE_LETTER_YEARS[1]
  )
    return { ok: false, field: 'vehicleLetterYears' };
  const weatherList =
    'weatherListActivity' in body ? body['weatherListActivity'] : current.weatherListActivity;
  if (
    weatherList !== null &&
    !(WEATHER_LIST_ACTIVITIES as readonly unknown[]).includes(weatherList)
  )
    return { ok: false, field: 'weatherListActivity' };
  const limosaSeen = body['limosaSeen'] ?? current.limosaSeen;
  if (typeof limosaSeen !== 'boolean') return { ok: false, field: 'limosaSeen' };
  const weatherAbsences = body['weatherAbsences'] ?? current.weatherAbsences;
  if (typeof weatherAbsences !== 'boolean') return { ok: false, field: 'weatherAbsences' };
  const paySpecialWork = body['paySpecialWork'] ?? current.paySpecialWork;
  if (typeof paySpecialWork !== 'boolean') return { ok: false, field: 'paySpecialWork' };
  const payShiftHours = body['payShiftHours'] ?? current.payShiftHours;
  if (typeof payShiftHours !== 'boolean') return { ok: false, field: 'payShiftHours' };
  const payOwnTools = body['payOwnTools'] ?? current.payOwnTools;
  if (typeof payOwnTools !== 'boolean') return { ok: false, field: 'payOwnTools' };
  const privacyLog = body['privacyLog'] ?? current.privacyLog;
  if (typeof privacyLog !== 'boolean') return { ok: false, field: 'privacyLog' };
  const privacyLogYears = body['privacyLogYears'] ?? current.privacyLogYears;
  if (
    typeof privacyLogYears !== 'number' ||
    !Number.isInteger(privacyLogYears) ||
    privacyLogYears < WITHHOLDING_YEARS_MIN ||
    privacyLogYears > WITHHOLDING_YEARS_MAX
  )
    return { ok: false, field: 'privacyLogYears' };
  const wasteRegister = body['wasteRegister'] ?? current.wasteRegister;
  if (typeof wasteRegister !== 'boolean') return { ok: false, field: 'wasteRegister' };
  const walloonSoil = body['regionalWalloonSoil'] ?? current.regionalWalloonSoil;
  if (typeof walloonSoil !== 'boolean') return { ok: false, field: 'regionalWalloonSoil' };
  const brusselsSoil = body['regionalBrusselsSoil'] ?? current.regionalBrusselsSoil;
  if (typeof brusselsSoil !== 'boolean') return { ok: false, field: 'regionalBrusselsSoil' };
  const flemishSoil = body['regionalFlemishSoil'] ?? current.regionalFlemishSoil;
  if (typeof flemishSoil !== 'boolean') return { ok: false, field: 'regionalFlemishSoil' };
  const flemishCrusher = body['regionalFlemishCrusher'] ?? current.regionalFlemishCrusher;
  if (typeof flemishCrusher !== 'boolean') return { ok: false, field: 'regionalFlemishCrusher' };
  const gasProof = body['regionalGasProof'] ?? current.regionalGasProof;
  if (typeof gasProof !== 'boolean') return { ok: false, field: 'regionalGasProof' };
  const asbestos = body['federalAsbestos'] ?? current.federalAsbestos;
  if (typeof asbestos !== 'boolean') return { ok: false, field: 'federalAsbestos' };
  const electrical = body['federalElectricalCheck'] ?? current.federalElectricalCheck;
  if (typeof electrical !== 'boolean') return { ok: false, field: 'federalElectricalCheck' };
  const brusselsWaste = body['regionalBrusselsWaste'] ?? current.regionalBrusselsWaste;
  if (typeof brusselsWaste !== 'boolean') return { ok: false, field: 'regionalBrusselsWaste' };
  const flemishWaste = body['regionalFlemishWaste'] ?? current.regionalFlemishWaste;
  if (typeof flemishWaste !== 'boolean') return { ok: false, field: 'regionalFlemishWaste' };
  const walloonWaste = body['regionalWalloonWaste'] ?? current.regionalWalloonWaste;
  if (typeof walloonWaste !== 'boolean') return { ok: false, field: 'regionalWalloonWaste' };
  const finds = body['regionalFinds'] ?? current.regionalFinds;
  if (typeof finds !== 'boolean') return { ok: false, field: 'regionalFinds' };
  const flemishAsbestos = body['regionalFlemishAsbestos'] ?? current.regionalFlemishAsbestos;
  if (typeof flemishAsbestos !== 'boolean') return { ok: false, field: 'regionalFlemishAsbestos' };
  const flemishDischarge = body['regionalFlemishDischarge'] ?? current.regionalFlemishDischarge;
  if (typeof flemishDischarge !== 'boolean')
    return { ok: false, field: 'regionalFlemishDischarge' };
  const brusselsHours = body['regionalBrusselsHours'] ?? current.regionalBrusselsHours;
  if (typeof brusselsHours !== 'boolean') return { ok: false, field: 'regionalBrusselsHours' };
  const brusselsDewatering =
    body['regionalBrusselsDewatering'] ?? current.regionalBrusselsDewatering;
  if (typeof brusselsDewatering !== 'boolean')
    return { ok: false, field: 'regionalBrusselsDewatering' };
  const energyPapers = body['regionalEnergyPapers'] ?? current.regionalEnergyPapers;
  if (typeof energyPapers !== 'boolean') return { ok: false, field: 'regionalEnergyPapers' };
  const chainCheck = body['chainCheck'] ?? current.chainCheck;
  if (typeof chainCheck !== 'boolean') return { ok: false, field: 'chainCheck' };
  const asbestosCheck = body['asbestosCheck'] ?? current.asbestosCheck;
  if (typeof asbestosCheck !== 'boolean') return { ok: false, field: 'asbestosCheck' };
  const maintenanceRegister = body['maintenanceRegister'] ?? current.maintenanceRegister;
  if (typeof maintenanceRegister !== 'boolean') return { ok: false, field: 'maintenanceRegister' };
  const afterSales = body['afterSales'] ?? current.afterSales;
  if (typeof afterSales !== 'boolean') return { ok: false, field: 'afterSales' };
  const afterSalesYears = body['afterSalesYears'] ?? current.afterSalesYears;
  if (
    typeof afterSalesYears !== 'number' ||
    !Number.isInteger(afterSalesYears) ||
    afterSalesYears < AFTER_SALES_YEARS[0] ||
    afterSalesYears > AFTER_SALES_YEARS[1]
  )
    return { ok: false, field: 'afterSalesYears' };
  const energyEvidence = body['energyEvidence'] ?? current.energyEvidence;
  if (typeof energyEvidence !== 'boolean') return { ok: false, field: 'energyEvidence' };
  const customerPayments = body['customerPayments'] ?? current.customerPayments;
  if (typeof customerPayments !== 'boolean') return { ok: false, field: 'customerPayments' };
  const bankruptcyFiles = body['bankruptcyFiles'] ?? current.bankruptcyFiles;
  if (typeof bankruptcyFiles !== 'boolean') return { ok: false, field: 'bankruptcyFiles' };
  const renovationLoans = body['renovationLoans'] ?? current.renovationLoans;
  if (typeof renovationLoans !== 'boolean') return { ok: false, field: 'renovationLoans' };
  const workerItems = body['workerItems'] ?? current.workerItems;
  if (typeof workerItems !== 'boolean') return { ok: false, field: 'workerItems' };
  const officeMail = body['officeMail'] ?? current.officeMail;
  if (typeof officeMail !== 'boolean') return { ok: false, field: 'officeMail' };
  const letterMails = body['letterMails'] ?? current.letterMails;
  if (typeof letterMails !== 'boolean') return { ok: false, field: 'letterMails' };
  const customerDefects = body['customerDefects'] ?? current.customerDefects;
  if (typeof customerDefects !== 'boolean') return { ok: false, field: 'customerDefects' };
  const added = readAddedChoices(body, current);
  if ('field' in added) return { ok: false, field: added.field };
  const installerNotices = body['installerNotices'] ?? current.installerNotices;
  if (typeof installerNotices !== 'boolean') return { ok: false, field: 'installerNotices' };
  const installerNoticeYears = body['installerNoticeYears'] ?? current.installerNoticeYears;
  if (
    typeof installerNoticeYears !== 'number' ||
    !Number.isInteger(installerNoticeYears) ||
    installerNoticeYears < WITHHOLDING_YEARS_MIN ||
    installerNoticeYears > WITHHOLDING_YEARS_MAX
  )
    return { ok: false, field: 'installerNoticeYears' };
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
      groundPlansNote,
      equipmentRegister,
      accidentLog,
      accidentYears,
      neighbourPhotos,
      neighbourPhotoYears,
      neighbourInteriors,
      vehicleLetters,
      vehicleLetterDays,
      vehicleLetterYears,
      weatherListActivity: weatherList as WeatherListActivity | null,
      limosaSeen,
      weatherAbsences,
      paySpecialWork,
      payShiftHours,
      payOwnTools,
      privacyLog,
      privacyLogYears,
      wasteRegister,
      regionalWalloonSoil: walloonSoil,
      regionalBrusselsSoil: brusselsSoil,
      regionalFlemishSoil: flemishSoil,
      regionalFlemishCrusher: flemishCrusher,
      regionalGasProof: gasProof,
      federalAsbestos: asbestos,
      federalElectricalCheck: electrical,
      regionalBrusselsWaste: brusselsWaste,
      regionalFlemishWaste: flemishWaste,
      regionalWalloonWaste: walloonWaste,
      regionalFinds: finds,
      regionalFlemishAsbestos: flemishAsbestos,
      regionalFlemishDischarge: flemishDischarge,
      regionalBrusselsHours: brusselsHours,
      regionalBrusselsDewatering: brusselsDewatering,
      regionalEnergyPapers: energyPapers,
      chainCheck,
      asbestosCheck,
      maintenanceRegister,
      afterSales,
      afterSalesYears,
      energyEvidence,
      customerPayments,
      bankruptcyFiles,
      renovationLoans,
      workerItems,
      officeMail,
      letterMails,
      customerDefects,
      ...added.values,
      installerNotices,
      installerNoticeYears,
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
  if (
    REGIONAL_RULE_FIELDS.some((field) => before[field] !== after[field]) ||
    before.regionalGasProof !== after.regionalGasProof ||
    before.federalElectricalCheck !== after.federalElectricalCheck ||
    before.regionalEnergyPapers !== after.regionalEnergyPapers
  )
    changed.push('regionalRules');
  if (before.groundPlansNote !== after.groundPlansNote) changed.push('groundPlansNote');
  if (before.equipmentRegister !== after.equipmentRegister) changed.push('equipmentRegister');
  if (before.accidentLog !== after.accidentLog || before.accidentYears !== after.accidentYears)
    changed.push('accidentLog');
  if (
    before.neighbourPhotos !== after.neighbourPhotos ||
    before.neighbourPhotoYears !== after.neighbourPhotoYears ||
    before.neighbourInteriors !== after.neighbourInteriors
  )
    changed.push('neighbourPhotos');
  if (
    before.vehicleLetters !== after.vehicleLetters ||
    before.vehicleLetterDays !== after.vehicleLetterDays ||
    before.vehicleLetterYears !== after.vehicleLetterYears
  )
    changed.push('vehicleLetters');
  if (before.weatherListActivity !== after.weatherListActivity) changed.push('weatherList');
  if (before.limosaSeen !== after.limosaSeen) changed.push('limosaSeen');
  if (before.chainCheck !== after.chainCheck) changed.push('chainCheck');
  if (before.weatherAbsences !== after.weatherAbsences) changed.push('weatherAbsences');
  if (before.asbestosCheck !== after.asbestosCheck) changed.push('asbestosCheck');
  if (
    before.paySpecialWork !== after.paySpecialWork ||
    before.payShiftHours !== after.payShiftHours ||
    before.payOwnTools !== after.payOwnTools
  )
    changed.push('payRecords');
  if (before.privacyLog !== after.privacyLog || before.privacyLogYears !== after.privacyLogYears)
    changed.push('privacyLog');
  if (before.maintenanceRegister !== after.maintenanceRegister) changed.push('maintenanceRegister');
  if (before.afterSales !== after.afterSales || before.afterSalesYears !== after.afterSalesYears)
    changed.push('afterSales');
  if (before.energyEvidence !== after.energyEvidence) changed.push('energyEvidence');
  if (before.customerPayments !== after.customerPayments) changed.push('customerPayments');
  if (before.bankruptcyFiles !== after.bankruptcyFiles) changed.push('bankruptcyFiles');
  if (before.renovationLoans !== after.renovationLoans) changed.push('renovationLoans');
  if (before.workerItems !== after.workerItems) changed.push('workerItems');
  if (before.officeMail !== after.officeMail) changed.push('officeMail');
  if (before.letterMails !== after.letterMails) changed.push('letterMails');
  if (before.customerDefects !== after.customerDefects) changed.push('customerDefects');
  const differs = (...fields: readonly Field[]): boolean =>
    fields.some((field) => before[field] !== after[field]);
  if (differs('sickPaySize', 'sickPaySizeOn', 'sickPayOffice', 'sickPayOfficeUrl', 'sickPaySender'))
    changed.push('sickPay');
  if (differs('partTime', 'partTimeNoticeDays', 'partTimeAgreement', 'partTimeAppNotice'))
    changed.push('partTime');
  if (differs('teamWork')) changed.push('teamWork');
  if (before.wasteRegister !== after.wasteRegister) changed.push('wasteRegister');
  if (
    before.installerNotices !== after.installerNotices ||
    before.installerNoticeYears !== after.installerNoticeYears
  )
    changed.push('installerNotices');
  if (differs('sickPayList', 'sickPayListYears')) changed.push('sickPayList');
  if (differs('leaveBalance')) changed.push('leaveBalance');
  if (differs('trainingRecords')) changed.push('trainingRecords');
  if (differs('apprentices')) changed.push('apprentices');
  if (differs('flexiJobs')) changed.push('flexiJobs');
  if (differs('studentContracts')) changed.push('studentContracts');
  if (differs('workerRequests')) changed.push('workerRequests');
  if (differs('dimonaReferences')) changed.push('dimonaReferences');
  if (differs('permitRenewals')) changed.push('permitRenewals');
  if (differs('ninePointsAnswers')) changed.push('ninePointsAnswers');
  if (differs('fitnessDecisions')) changed.push('fitnessDecisions');
  if (differs('awayStays')) changed.push('awayStays');
  if (differs('wageClaims')) changed.push('wageClaims');
  if (differs('headcountNotice')) changed.push('headcountNotice');
  if (differs('competentPersons')) changed.push('competentPersons');
  if (differs('preventionContacts')) changed.push('preventionContacts');
  if (differs('temporaryContracts')) changed.push('temporaryContracts');
  if (differs('longService')) changed.push('longService');
  if (differs('driverCards')) changed.push('driverCards');
  if (differs('premiumCertificates')) changed.push('premiumCertificates');
  if (differs('workingPartners')) changed.push('workingPartners');
  if (differs('companyContacts')) changed.push('companyContacts');
  if (differs('companySize')) changed.push('companySize');
  if (differs('paymentHolds', 'paymentHoldYears')) changed.push('paymentHolds');
  if (differs('inspectionVisits', 'inspectionVisitYears')) changed.push('inspectionVisits');
  if (differs('pollutionLog')) changed.push('pollutionLog');
  if (differs('signRounds', 'signRoundYears')) changed.push('signRounds');
  if (differs('pumpingLog')) changed.push('pumpingLog');
  // One number of days for both: it is part of each answer.
  if (differs('neighbourLetters', 'streetRecordDays')) changed.push('neighbourLetters');
  if (differs('parkingSigns', 'streetRecordDays')) changed.push('parkingSigns');
  if (differs('sitePower')) changed.push('sitePower');
  if (differs('signalChecklist')) changed.push('signalChecklist');
  if (differs('signedPaperPhotos')) changed.push('signedPaperPhotos');
  if (differs('asbestosRemoval')) changed.push('asbestosRemoval');
  if (differs('publicSiteEvents')) changed.push('publicSiteEvents');
  if (differs('workerCatchUp')) changed.push('workerCatchUp');
  if (differs('weatherReturn')) changed.push('weatherReturn');
  if (differs('apprenticeSiteNotes')) changed.push('apprenticeSiteNotes');
  if (differs('siteAccidentEntry')) changed.push('siteAccidentEntry');
  if (differs('siteDamageEntry')) changed.push('siteDamageEntry');
  if (differs('siteQuotedWork')) changed.push('siteQuotedWork');
  if (differs('keepSiteDocuments')) changed.push('keepSiteDocuments');
  if (differs('siteSupplementEntry')) changed.push('siteSupplementEntry');
  if (differs('siteTravelEntry')) changed.push('siteTravelEntry');
  if (differs('hoursStatement')) changed.push('hoursStatement');
  if (differs('customerDefectPhotos')) changed.push('customerDefectPhotos');
  if (differs('recoveryYearJuly')) changed.push('recoveryYear');
  if (differs('quotationValidDays')) changed.push('quotationValidDays');
  if (differs('invoiceAnswerDays')) changed.push('invoiceAnswerDays');
  if (differs('productRecalls', 'productRecallYears')) changed.push('productRecalls');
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

/** The site rules Flie holds; each is shown only where its region, if any, and its choice allow. */
export type RegionalRule =
  | 'dust'
  | 'dewatering'
  | 'walloon-soil'
  | 'brussels-soil'
  | 'brussels-waste'
  | 'flemish-waste'
  | 'walloon-waste'
  | 'finds'
  | 'flemish-asbestos'
  | 'flemish-discharge'
  | 'brussels-hours'
  | 'brussels-dewatering'
  | 'flemish-soil'
  | 'flemish-crusher'
  | 'asbestos';

export const REGIONAL_RULE_FIELDS = [
  'regionalDust',
  'regionalDewatering',
  'regionalWalloonSoil',
  'regionalBrusselsSoil',
  'regionalFlemishSoil',
  'regionalFlemishCrusher',
  'regionalBrusselsWaste',
  'regionalFlemishWaste',
  'regionalWalloonWaste',
  'regionalFinds',
  'regionalFlemishAsbestos',
  'regionalFlemishDischarge',
  'regionalBrusselsHours',
  'regionalBrusselsDewatering',
  'federalAsbestos',
] as const satisfies readonly (keyof CompanyChoiceValues)[];

/** A rule each region has in its own version. */
const EVERY_REGION = 'every';

const REGIONAL_RULES: Readonly<
  Record<(typeof REGIONAL_RULE_FIELDS)[number], { rule: RegionalRule; region: string | null }>
> = {
  regionalDust: { rule: 'dust', region: 'flanders' },
  regionalDewatering: { rule: 'dewatering', region: 'flanders' },
  regionalWalloonSoil: { rule: 'walloon-soil', region: 'wallonia' },
  regionalBrusselsSoil: { rule: 'brussels-soil', region: 'brussels' },
  regionalFlemishSoil: { rule: 'flemish-soil', region: 'flanders' },
  regionalFlemishCrusher: { rule: 'flemish-crusher', region: 'flanders' },
  regionalBrusselsWaste: { rule: 'brussels-waste', region: 'brussels' },
  regionalFlemishWaste: { rule: 'flemish-waste', region: 'flanders' },
  regionalWalloonWaste: { rule: 'walloon-waste', region: 'wallonia' },
  // Each region has its own text, so a site without a recorded region shows none.
  regionalFinds: { rule: 'finds', region: EVERY_REGION },
  regionalFlemishAsbestos: { rule: 'flemish-asbestos', region: 'flanders' },
  regionalFlemishDischarge: { rule: 'flemish-discharge', region: 'flanders' },
  regionalBrusselsHours: { rule: 'brussels-hours', region: 'brussels' },
  regionalBrusselsDewatering: { rule: 'brussels-dewatering', region: 'brussels' },
  // Federal: in every region, and on a site whose region is not recorded.
  federalAsbestos: { rule: 'asbestos', region: null },
};

/** The rules a site's page shows; only the federal ones while its region is not recorded. */
export function regionalRulesFor(
  region: string | null,
  choices: Pick<CompanyChoiceValues, (typeof REGIONAL_RULE_FIELDS)[number]>,
): readonly RegionalRule[] {
  return REGIONAL_RULE_FIELDS.filter(
    (field) =>
      choices[field] &&
      (REGIONAL_RULES[field].region === null ||
        REGIONAL_RULES[field].region === region ||
        (REGIONAL_RULES[field].region === EVERY_REGION && region !== null)),
  ).map((field) => REGIONAL_RULES[field].rule);
}
