/**
 * Company choices (ADR 0045): the administrator answers questions the law leaves open, each
 * with the careful reading as its default. Administrators read and change them; supervisors read
 * them, without who changed them, because the advice they see follows them. Workers are refused.
 * A choice changes advice, wording and defaults only, with one exception the company switches on
 * itself: an invoice archive keeps the invoice files Flie stores for the legal period.
 */
import {
  DEFAULT_COMPANY_CHOICES,
  changedCards,
  readChoiceValues,
  type ChoiceCard,
  type ChoiceChange,
  type CompanyChoiceValues,
  type CompanyChoices,
} from '../domain/company-choices';
import { hasPermission } from '../domain/roles';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';

export type ChoiceChangeView = ChoiceChange;
export type CompanyChoicesView = CompanyChoices;

export interface CompanyChoicesStore {
  /** Null until an administrator first saves. */
  get(): Promise<CompanyChoicesView | null>;
  /**
   * Saves the values, stamping the changed cards with the actor and time, and audits the save.
   * Turning the invoice archive on also sets the archive period of the invoice files already
   * kept. False when the expected version (0 for none saved yet) no longer matches.
   */
  save(
    values: CompanyChoiceValues,
    changed: readonly ChoiceCard[],
    expectedVersion: number,
    actorId: string,
    now: string,
  ): Promise<boolean>;
}

export interface CompanyChoicesDeps {
  readonly choices: CompanyChoicesStore;
  readonly clock: Clock;
}

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

/** The stored choices, or every default; for the server's own advice and rules. */
export async function currentChoices(
  store: Pick<CompanyChoicesStore, 'get'>,
): Promise<CompanyChoicesView> {
  return (await store.get()) ?? DEFAULT_COMPANY_CHOICES;
}

const values = (view: CompanyChoiceValues): CompanyChoiceValues => ({
  subcontractorCounting: view.subcontractorCounting,
  agencyAttendance: view.agencyAttendance,
  withholdingYears: view.withholdingYears,
  withholdingEvidence: view.withholdingEvidence,
  paymentYears: view.paymentYears,
  invoiceArchive: view.invoiceArchive,
  workerInvoiceFields: view.workerInvoiceFields,
  workerExpenseReceipts: view.workerExpenseReceipts,
  workerTimeOff: view.workerTimeOff,
  workerSnags: view.workerSnags,
  workerTrips: view.workerTrips,
  workerMaterials: view.workerMaterials,
  workerSignature: view.workerSignature,
  workerFirstAid: view.workerFirstAid,
  workerDeliveries: view.workerDeliveries,
  workerVehiclePapers: view.workerVehiclePapers,
  workerEnergyPhoto: view.workerEnergyPhoto,
  workerProductSheets: view.workerProductSheets,
  workerServiceJobs: view.workerServiceJobs,
  workerOwnItems: view.workerOwnItems,
  workerOwnTravel: view.workerOwnTravel,
  workerSignRounds: view.workerSignRounds,
  workerOwnSupplements: view.workerOwnSupplements,
  workerTripCorrections: view.workerTripCorrections,
  economicNoticeCount: view.economicNoticeCount,
  economicNoticeAdvice: view.economicNoticeAdvice,
  diaryTemperature: view.diaryTemperature,
  mobilityCount: view.mobilityCount,
  regionalDust: view.regionalDust,
  regionalDewatering: view.regionalDewatering,
  groundPlansNote: view.groundPlansNote,
  equipmentRegister: view.equipmentRegister,
  accidentLog: view.accidentLog,
  accidentYears: view.accidentYears,
  neighbourPhotos: view.neighbourPhotos,
  neighbourPhotoYears: view.neighbourPhotoYears,
  neighbourInteriors: view.neighbourInteriors,
  vehicleLetters: view.vehicleLetters,
  vehicleLetterDays: view.vehicleLetterDays,
  vehicleLetterYears: view.vehicleLetterYears,
  weatherListActivity: view.weatherListActivity,
  limosaSeen: view.limosaSeen,
  weatherAbsences: view.weatherAbsences,
  paySpecialWork: view.paySpecialWork,
  payShiftHours: view.payShiftHours,
  payOwnTools: view.payOwnTools,
  privacyLog: view.privacyLog,
  privacyLogYears: view.privacyLogYears,
  wasteRegister: view.wasteRegister,
  regionalWalloonSoil: view.regionalWalloonSoil,
  regionalBrusselsSoil: view.regionalBrusselsSoil,
  regionalFlemishSoil: view.regionalFlemishSoil,
  regionalFlemishCrusher: view.regionalFlemishCrusher,
  regionalGasProof: view.regionalGasProof,
  federalAsbestos: view.federalAsbestos,
  federalElectricalCheck: view.federalElectricalCheck,
  regionalBrusselsWaste: view.regionalBrusselsWaste,
  regionalFlemishWaste: view.regionalFlemishWaste,
  regionalWalloonWaste: view.regionalWalloonWaste,
  regionalFinds: view.regionalFinds,
  regionalFlemishAsbestos: view.regionalFlemishAsbestos,
  regionalFlemishDischarge: view.regionalFlemishDischarge,
  regionalBrusselsHours: view.regionalBrusselsHours,
  regionalBrusselsDewatering: view.regionalBrusselsDewatering,
  regionalEnergyPapers: view.regionalEnergyPapers,
  chainCheck: view.chainCheck,
  asbestosCheck: view.asbestosCheck,
  maintenanceRegister: view.maintenanceRegister,
  afterSales: view.afterSales,
  afterSalesYears: view.afterSalesYears,
  energyEvidence: view.energyEvidence,
  customerPayments: view.customerPayments,
  bankruptcyFiles: view.bankruptcyFiles,
  renovationLoans: view.renovationLoans,
  workerItems: view.workerItems,
  officeMail: view.officeMail,
  letterMails: view.letterMails,
  customerDefects: view.customerDefects,
  sickPaySize: view.sickPaySize,
  sickPaySizeOn: view.sickPaySizeOn,
  sickPayOffice: view.sickPayOffice,
  sickPayOfficeUrl: view.sickPayOfficeUrl,
  sickPaySender: view.sickPaySender,
  partTime: view.partTime,
  partTimeNoticeDays: view.partTimeNoticeDays,
  partTimeAgreement: view.partTimeAgreement,
  partTimeAppNotice: view.partTimeAppNotice,
  teamWork: view.teamWork,
  installerNotices: view.installerNotices,
  installerNoticeYears: view.installerNoticeYears,
  sickPayList: view.sickPayList,
  sickPayListYears: view.sickPayListYears,
  leaveBalance: view.leaveBalance,
  trainingRecords: view.trainingRecords,
  apprentices: view.apprentices,
  flexiJobs: view.flexiJobs,
  studentContracts: view.studentContracts,
  workerRequests: view.workerRequests,
  dimonaReferences: view.dimonaReferences,
  permitRenewals: view.permitRenewals,
  ninePointsAnswers: view.ninePointsAnswers,
  fitnessDecisions: view.fitnessDecisions,
  awayStays: view.awayStays,
  wageClaims: view.wageClaims,
  headcountNotice: view.headcountNotice,
  competentPersons: view.competentPersons,
  preventionContacts: view.preventionContacts,
  temporaryContracts: view.temporaryContracts,
  longService: view.longService,
  driverCards: view.driverCards,
  premiumCertificates: view.premiumCertificates,
  workingPartners: view.workingPartners,
  companyContacts: view.companyContacts,
  companySize: view.companySize,
  paymentHolds: view.paymentHolds,
  paymentHoldYears: view.paymentHoldYears,
  inspectionVisits: view.inspectionVisits,
  inspectionVisitYears: view.inspectionVisitYears,
  pollutionLog: view.pollutionLog,
  signRounds: view.signRounds,
  signRoundYears: view.signRoundYears,
  pumpingLog: view.pumpingLog,
  neighbourLetters: view.neighbourLetters,
  parkingSigns: view.parkingSigns,
  streetRecordDays: view.streetRecordDays,
  sitePower: view.sitePower,
  signalChecklist: view.signalChecklist,
  signedPaperPhotos: view.signedPaperPhotos,
  asbestosRemoval: view.asbestosRemoval,
  publicSiteEvents: view.publicSiteEvents,
  workerCatchUp: view.workerCatchUp,
  weatherReturn: view.weatherReturn,
  apprenticeSiteNotes: view.apprenticeSiteNotes,
  siteAccidentEntry: view.siteAccidentEntry,
  siteDamageEntry: view.siteDamageEntry,
  siteQuotedWork: view.siteQuotedWork,
  keepSiteDocuments: view.keepSiteDocuments,
  siteSupplementEntry: view.siteSupplementEntry,
  siteTravelEntry: view.siteTravelEntry,
  hoursStatement: view.hoursStatement,
  customerDefectPhotos: view.customerDefectPhotos,
  recoveryYearJuly: view.recoveryYearJuly,
  quotationValidDays: view.quotationValidDays,
  invoiceAnswerDays: view.invoiceAnswerDays,
  productRecalls: view.productRecalls,
  productRecallYears: view.productRecallYears,
});

export async function getCompanyChoices(
  deps: CompanyChoicesDeps,
  actor: Actor | null,
): Promise<Result<CompanyChoicesView>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const current = await currentChoices(deps.choices);
  if (admin) return ok(current);
  const anonymous = Object.fromEntries(
    Object.entries(current.changes).map(([card, change]) => [
      card,
      change === null ? null : { at: change.at, byName: null },
    ]),
  ) as Record<ChoiceCard, ChoiceChangeView | null>;
  return ok({ ...current, changes: anonymous });
}

/**
 * Saves the administrator's choices against the version read. Sending the values already stored
 * changes nothing and answers the stored choices, so a retried save is safe.
 */
export async function updateCompanyChoices(
  deps: CompanyChoicesDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<CompanyChoicesView>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const current = await currentChoices(deps.choices);
  const read = readChoiceValues(body, values(current));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: 'range' });
  const changed = changedCards(values(current), read.values);
  if (changed.length === 0) return ok(current);
  if (!(await deps.choices.save(read.values, changed, version, actor.userId, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(await currentChoices(deps.choices));
}
