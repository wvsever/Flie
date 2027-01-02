import { cloudflareLegalKnowledgeStore, readLegalKnowledge } from './legal-knowledge';
import { LIMITS, limitFor, rateLimiter, refusalNotes } from './rate-limit';
import { deleteOldRefusals, minuteOf, rateLimitAlerts } from '../application/rate-limit-alerts';
import { D1RefusalStore } from './adapters/d1-refusal-store';
import { checkHealth } from '../application/check-health';
import type { Actor, OidcProvider, ReviewerSession } from '../application/identity-ports';
import {
  PERSONA_CHANGED,
  authenticateReviewer,
  completeReviewerSignIn,
  developmentReviewerSignIn,
  listPersonas,
  selectPersona,
  signOutReviewer,
  type ReviewerDeps,
} from '../application/demo-reviewers';
import { D1ReviewerStore } from './adapters/d1-reviewer-store';
import type { ObjectStore } from '../application/ports';
import {
  authenticate,
  beginOidcSignIn,
  changeMemberRole,
  createInvitation,
  developmentSignIn,
  getCompany,
  listInvitations,
  listMembers,
  previewInvitation,
  revokeInvitation,
  setMemberActive,
  signOut,
  updateCompany,
  type IdentityDeps,
  type IssuedSession,
  type OidcProviders,
} from '../application/identity';
import type { Failure, Result } from '../application/result';
import * as recordFiles from '../application/record-files';
import * as sites from '../application/sites';
import * as declarations from '../application/declarations';
import {
  reconcileSubmission,
  submitOfficialAttendance,
  type OfficialAttendanceDeps,
} from '../application/official-attendance';
import { D1DeclarationStore } from './adapters/d1-declaration-store';
import * as vehicles from '../application/vehicles';
import { D1VehicleStore } from './adapters/d1-vehicle-store';
import * as zones from '../application/low-emission-zones';
import { D1LowEmissionStore } from './adapters/d1-low-emission-store';
import { D1SubmissionStore } from './adapters/d1-submission-store';
import { ciaoStartDate, officialProviders } from './official-providers';
import * as officialIds from '../application/official-identifiers';
import type { OfficialContextSource } from '../application/official-attendance-ports';
import { D1OfficialContexts, D1OfficialIdStore } from './adapters/d1-official-id-store';
import { OfficialIdCipher } from './adapters/official-id-cipher';
import * as siteFacilities from '../application/site-facilities';
import * as siteLogs from '../application/site-logs';
import * as sitePower from '../application/site-power';
import * as streetRecords from '../application/street-records';
import * as tachographs from '../application/tachographs';
import { MissingRecordKey, UnreadableRecord } from '../application/sealed-records';
import * as workerContracts from '../application/worker-contracts';
import { contractEngagementStore } from './adapters/d1-contract-engagement-store';
import {
  companyContactStore,
  D1EngagementPapers,
  dimonaStore,
  flexiJobStore,
  awayStayStore,
  wageClaimStore,
  competentPersonStore,
  preventionContactStore,
  contractKindStore,
  driverCardStore,
  ninePointsStore,
  noticeNumberStore,
  permitRenewalStore,
  fitnessStore,
  studentContractStore,
  workerRequestStore,
  workingPartnerStore,
} from './adapters/d1-sealed-record-store';
import { recordSealer } from './adapters/record-cipher';
import * as time from '../application/time';
import * as corrections from '../application/corrections';
import { myCatchUpRest } from '../application/catch-up-rest';
import * as timesheets from '../application/timesheets';
import type { TimesheetDeps } from '../application/timesheets';
import * as workOrders from '../application/work-orders';
import * as visits from '../application/visits';
import type { VisitDeps } from '../application/visits';
import { D1VisitStore } from './adapters/d1-visit-store';
import * as crewMessages from '../application/crew-messages';
import type { CrewMessageDeps } from '../application/crew-messages';
import { D1CrewMessageStore } from './adapters/d1-crew-message-store';
import { readRegionalRules } from '../application/regional-rules';
import * as siteDiary from '../application/site-diary';
import type { SiteDiaryDeps } from '../application/site-diary';
import { D1SiteDiaryStore } from './adapters/d1-site-diary-store';
import * as snags from '../application/snags';
import type { SnagDeps } from '../application/snags';
import { D1SnagStore } from './adapters/d1-snag-store';
import { D1RiskyWorkStore, D1ScaffoldLog } from './adapters/d1-risky-work-store';
import * as riskyWork from '../application/risky-work';
import * as weatherStops from '../application/weather-stops';
import { D1WeatherStopStore } from './adapters/d1-weather-stop-store';
import * as weekendWork from '../application/weekend-work';
import { D1WeekendNoticeStore } from './adapters/d1-weekend-notice-store';
import * as asbestosCheck from '../application/asbestos-check';
import type * as attachedFiles from '../application/attached-files';
import * as projectDocuments from '../application/project-documents';
import { DOCUMENT_MAX_BYTES, downloadName } from '../domain/attached-files';
import * as firePermissions from '../application/fire-permissions';
import * as groundWorks from '../application/ground-works';
import { D1AsbestosCheckStore } from './adapters/d1-asbestos-check-store';
import { D1InstalledDeviceStore } from './adapters/d1-installed-device-store';
import { D1FirePermissionStore } from './adapters/d1-fire-permission-store';
import { D1GroundWorksStore } from './adapters/d1-ground-works-store';
import * as projectLinks from '../application/project-links';
import { D1ProjectLinkStore } from './adapters/d1-project-link-store';
import * as snagLinks from '../application/snag-links';
import { D1SnagLinkStore } from './adapters/d1-snag-link-store';
import { dashboard } from '../application/dashboard';
import {
  complianceOverview,
  myDuties,
  getCompliancePolicy,
  keepEvaluation,
  recordEvidenceStatus,
  updateCompliancePolicy,
  type ComplianceDeps,
} from '../application/compliance';
import { D1CompliancePolicyStore } from './adapters/d1-compliance-policy-store';
import { D1CompanyChoicesStore } from './adapters/d1-company-choices-store';
import { myDayWithScreens } from '../application/worker-screens';
import {
  currentChoices,
  getCompanyChoices,
  updateCompanyChoices,
  type CompanyChoicesDeps,
} from '../application/company-choices';
import { D1EvidenceStore } from './adapters/d1-evidence-store';
import * as photos from '../application/photos';
import * as sharedPhotos from '../application/shared-photos';
import * as planning from '../application/planning';
import * as calendar from '../application/calendar';
import * as absenceRequests from '../application/absence-requests';
import type { AbsenceRequestDeps } from '../application/absence-requests';
import { D1AbsenceRequestStore } from './adapters/d1-absence-request-store';
import * as payroll from '../application/payroll';
import type { PayrollDeps } from '../application/payroll';
import { D1PayrollStore } from './adapters/d1-payroll-store';
import {
  markPayrollGiven,
  readPayrollGiven,
  type PayrollGivenDeps,
  payrollChanges,
} from '../application/payroll-given';
import { D1PayrollGivenStore } from './adapters/d1-payroll-given-store';
import {
  eraseCustomer,
  erasePerson,
  exportCustomerData,
  exportPersonalData,
} from '../application/privacy';
import * as retention from '../application/retention';
import type { RetentionDeps } from '../application/retention';
import { D1RecordFileStore } from './adapters/d1-record-file-store';
import { D1RetentionStore } from './adapters/d1-retention-store';
import { D1PrivacyStore } from './adapters/d1-privacy-store';
import { D1AttachedFileStore } from './adapters/d1-attached-file-store';
import { D1HandoverShareStore } from './adapters/d1-handover-share-store';
import { D1QuotationExtraStore } from './adapters/d1-quotation-extra-store';
import { D1RenovationLoanStore } from './adapters/d1-renovation-loan-store';
import { D1CustomerPrivacyStore } from './adapters/d1-customer-privacy-store';
import type { PlanningDeps } from '../application/planning';
import { D1PlanningStore } from './adapters/d1-planning-store';
import type { PhotoDeps } from '../application/photos';
import { bookMaterial, listMaterials, type MaterialDeps } from '../application/materials';
import { D1MaterialStore } from './adapters/d1-material-store';
import * as expenseReceipts from '../application/expense-receipts';
import * as deliveryDamages from '../application/delivery-damages';
import * as purchases from '../application/purchases';
import { D1PurchaseInvoiceStore } from './adapters/d1-purchase-invoice-store';
import * as recycledLoads from '../application/recycled-loads';
import { D1RecycledLoadStore } from './adapters/d1-recycled-load-store';
import { D1DeliveryDamageStore } from './adapters/d1-delivery-damage-store';
import { D1PurchaseStore } from './adapters/d1-purchase-store';
import { D1ExpenseReceiptStore } from './adapters/d1-expense-receipt-store';
import {
  addChainParty,
  getSiteWorksDeclarations,
  listChain,
  updateChainParty,
  type ChainDeps,
} from '../application/chain';
import { readCatena } from '../application/catena';
import * as catenaDeclarations from '../application/catena-declarations';
import { D1CatenaSubmissionStore } from './adapters/d1-catena-submission-store';
import { D1ChainStore } from './adapters/d1-chain-store';
import { catenaDeclarer, catenaReader } from './catena-reader';
import {
  addDocument,
  readDossier,
  readSiteDossier,
  setLimosaSeen,
  setPosting,
  updateDocument,
  type DossierDeps,
  removeWorkPermit,
} from '../application/dossier';
import * as agents from '../application/agents';
import * as proposals from '../application/agent-proposals';
import type { AgentActor } from '../application/agent-ports';
import { D1AgentProposalStore } from './adapters/d1-agent-proposal-store';
import { agentDeps, resolveAgent } from './agent-auth';
import type { AgentOAuth, AssistantRequest } from './agent-oauth';
import {
  CONNECT_PAGE,
  MCP_PATH,
  RESOURCE_METADATA_PATH,
  SERVER_METADATA_PATH,
  oauthSettings,
} from './agent-oauth-settings';
import {
  explain,
  FlieError,
  isRecord,
  proposalIdFrom,
  type AgentApi,
} from '../agent-mcp/agent-api';
import { deleteExpiredOAuthRecords } from './adapters/d1-oauth-store';
import { D1DossierStore } from './adapters/d1-dossier-store';
import * as safety from '../application/safety';
import { D1SafetyStore } from './adapters/d1-safety-store';
import {
  addInvoiceLine,
  changeInvoiceLine,
  decideInvoiceLine,
  readAgencyWeek,
  type AgencyInvoiceDeps,
} from '../application/agency-invoices';
import { D1AgencyInvoiceStore } from './adapters/d1-agency-invoice-store';
import * as invoices from '../application/invoices';
import { D1InvoiceStore } from './adapters/d1-invoice-store';
import * as sitePermits from '../application/site-permits';
import { PERMIT_FILE_MAX_BYTES } from '../domain/site-permits';
import type { SitePowerCard } from '../domain/site-power';
import { readyCheckInputs } from '../application/ready-check';
import { D1SiteFacilitiesStore } from './adapters/d1-site-facilities-store';
import { D1TachographStore } from './adapters/d1-tachograph-store';
import {
  D1LogPhotoStore,
  d1PollutionStores,
  d1PumpingStores,
  d1ReadyPower,
  d1SignStores,
  d1OpenPower,
  d1SitePowerStore,
  d1StreetStores,
} from './adapters/d1-site-log-store';
import { D1SitePermitStore } from './adapters/d1-site-permit-store';
import { REMINDERS_PER_NIGHT } from '../application/reminder-mail';
import { sendPermitReminders } from '../application/site-permit-reminders';
import { sendVehiclePaperReminders } from '../application/vehicle-paper-reminders';
import * as longService from '../application/long-service';
import { D1LongServiceStore, serviceEngagements } from './adapters/d1-long-service-store';
import * as lendingNotes from '../application/lending-notes';
import * as welcome from '../application/welcome';
import { D1WelcomeStore } from './adapters/d1-welcome-store';
import * as tenders from '../application/tenders';
import { D1TenderStore } from './adapters/d1-tender-store';
import * as contractChecks from '../application/contract-checks';
import * as premiumSheets from '../application/premium-sheets';
import { D1ContractCheckStore } from './adapters/d1-contract-check-store';
import {
  getFirstAidCard,
  updateFirstAidCard,
  type FirstAidCardDeps,
} from '../application/first-aid-card';
import { D1FirstAidCardStore } from './adapters/d1-first-aid-card-store';
import { D1PremiumSheetStore } from './adapters/d1-premium-sheet-store';
import * as quotations from '../application/quotations';
import * as quotedWork from '../application/quoted-work';
import { D1QuotationStore } from './adapters/d1-quotation-store';
import { D1QuotedWorkStore } from './adapters/d1-quoted-work-store';
import * as taxCodes from '../application/tax-codes';
import { D1TaxCodeStore } from './adapters/d1-tax-code-store';
import { D1LendingNoteStore } from './adapters/d1-lending-note-store';
import * as vehiclePapers from '../application/vehicle-papers';
import {
  D1VehiclePaperReminderStore,
  D1VehiclePaperStore,
} from './adapters/d1-vehicle-paper-store';
import * as siteCoordination from '../application/site-coordination';
import { D1SiteCoordinationStore } from './adapters/d1-site-coordination-store';
import * as siteSafetyRecords from '../application/site-safety-records';
import { D1SiteSafetyRecordStore } from './adapters/d1-site-safety-record-store';
import * as equipmentInspections from '../application/equipment-inspections';
import * as damagePhotos from '../application/damage-photos';
import { sendOfficeMail } from '../application/office-mail';
import * as officeRegisters from '../application/office-registers';
import { REGISTERS, type RegisterSpec } from '../domain/office-registers';
import { D1DamagePhotoStore } from './adapters/d1-damage-photo-store';
import { sealOlderPermits } from './adapters/d1-work-permits';
import { D1InvoiceAnswerStore } from './adapters/d1-invoice-answer-store';
import { D1OfficeMailLog } from './adapters/d1-office-mail-log';
import { D1OfficeRegisterStore } from './adapters/d1-office-register-store';
import { D1EquipmentInspectionStore } from './adapters/d1-equipment-inspection-store';
import * as handoverShares from '../application/handover-shares';
import * as quotationExtras from '../application/quotation-extras';
import * as renovationLoans from '../application/renovation-loans';
import * as uninvoicedWork from '../application/uninvoiced-work';
import { getProjectCosts, listProjectCosts } from '../application/project-costs';
import { D1UninvoicedStore } from './adapters/d1-uninvoiced-store';
import { D1ProjectCostStore } from './adapters/d1-project-cost-store';
import * as projectStops from '../application/project-stops';
import { D1ProjectStopStore } from './adapters/d1-project-stop-store';
import * as shortcomings from '../application/shortcomings';
import { D1ShortcomingStore } from './adapters/d1-shortcoming-store';
import * as afterSales from '../application/after-sales';
import { D1AfterSalesStore } from './adapters/d1-after-sales-store';
import * as suppliedProducts from '../application/supplied-products';
import { D1SuppliedProductStore } from './adapters/d1-supplied-product-store';
import * as customerDefects from '../application/customer-defects';
import { D1CustomerDefectStore } from './adapters/d1-customer-defect-store';
import { handoverReminders } from '../application/handover-reminders';
import * as hoursStatement from '../application/hours-statement';
import { D1HoursStatementStore } from './adapters/d1-hours-statement-store';
import * as heldAmounts from '../application/held-amounts';
import { D1HeldAmountStore } from './adapters/d1-held-amount-store';
import * as maintenanceContracts from '../application/maintenance-contracts';
import { D1MaintenanceContractStore } from './adapters/d1-maintenance-contract-store';
import * as publicAdvances from '../application/public-advances';
import { D1PublicAdvanceStore } from './adapters/d1-public-advance-store';
import * as projectTerms from '../application/project-terms';
import * as publicTerms from '../application/public-terms';
import { D1PublicTermStore } from './adapters/d1-public-term-store';
import * as projectReferences from '../application/project-references';
import { D1ProjectReferenceStore } from './adapters/d1-project-reference-store';
import * as acceptanceRecords from '../application/acceptance-records';
import { D1AcceptanceRecordStore } from './adapters/d1-acceptance-record-store';
import * as energyDeclarations from '../application/energy-declarations';
import * as roofPremiums from '../application/roof-premiums';
import * as projectAcceptances from '../application/project-acceptances';
import { D1EnergyDeclarationStore } from './adapters/d1-energy-declaration-store';
import { D1ProjectTermStore } from './adapters/d1-project-term-store';
import { D1RoofPremiumStore } from './adapters/d1-roof-premium-store';
import { D1ProjectAcceptanceStore } from './adapters/d1-project-acceptance-store';
import * as serviceJobs from '../application/service-jobs';
import { D1ServiceJobStore } from './adapters/d1-service-job-store';
import * as maintainedAppliances from '../application/maintained-appliances';
import { D1MaintainedApplianceStore } from './adapters/d1-maintained-appliance-store';
import type { Apprentice } from '../domain/apprentices';
import type { ContractKind } from '../domain/contract-kinds';
import type { SickPayClaim } from '../domain/sick-pay-claims';
import type { WeatherNoticeNumber } from '../domain/weather-notice-numbers';
import type { WorkerRequest } from '../domain/worker-requests';
import type { Training } from '../domain/trainings';
import * as energyEvidence from '../application/energy-evidence';
import { D1EnergyEvidenceStore } from './adapters/d1-energy-evidence-store';
import * as hazardousProducts from '../application/hazardous-products';
import { SHEET_MAX_BYTES } from '../domain/hazardous-products';
import { D1HazardousProductStore } from './adapters/d1-hazardous-product-store';
import * as wasteRemovals from '../application/waste-removals';
import { D1WasteRemovalStore } from './adapters/d1-waste-removal-store';
import * as accidentLog from '../application/accident-log';
import * as siteReports from '../application/site-reports';
import * as siteSupplements from '../application/site-supplement-hours';
import * as siteTravel from '../application/site-travel-days';
import * as installedDevices from '../application/installed-devices';
import { D1AccidentStore } from './adapters/d1-accident-store';
import { D1SiteReportStore } from './adapters/d1-site-report-store';
import * as siteCondition from '../application/site-condition';
import { D1SiteConditionStore } from './adapters/d1-site-condition-store';
import * as officeRecords from '../application/office-records';
import * as vehicleLetters from '../application/vehicle-letters';
import {
  apprenticeStore,
  D1TrainingStore,
  leaveAllowanceStore,
  ownEngagements,
  sickPayClaimStore,
} from './adapters/d1-office-record-store';
import { D1VehicleLetterStore } from './adapters/d1-vehicle-letter-store';
import * as inspectionDossier from '../application/inspection-dossier';
import { D1InspectionDossierLog } from './adapters/d1-inspection-dossier-log';
import * as withholdingChecks from '../application/withholding-checks';
import { consultRetainment } from '../application/bill-retainment';
import { billRetainmentReader } from './bill-retainment-reader';
import { D1WithholdingCheckStore } from './adapters/d1-withholding-check-store';
import * as invoiceAnswers from '../application/invoice-answers';
import * as purchaseInvoices from '../application/purchase-invoices';
import * as supplierInvoices from '../application/supplier-invoices';
import * as supplierSettlements from '../application/supplier-settlements';
import { D1SettlementStore } from './adapters/d1-settlement-store';
import * as customerPayments from '../application/customer-payments';
import * as invoiceSends from '../application/e-invoice-sends';
import * as eInvoiceInbox from '../application/e-invoice-inbox';
import { D1ReceiptStore } from './adapters/d1-receipt-store';
import * as letterMails from '../application/letter-mails';
import { D1LetterMailStore } from './adapters/d1-letter-mail-store';
import { D1InvoiceSendStore } from './adapters/d1-invoice-send-store';
import * as eInvoiceConnection from '../application/e-invoice-connection';
import type { EInvoiceProvider } from '../application/e-invoice-ports';
import { D1EInvoiceConnectionStore } from './adapters/d1-e-invoice-connection-store';
import { eInvoiceProvider, isDemo, providerCatalog } from './e-invoice-provider';
import { D1CustomerPaymentStore } from './adapters/d1-customer-payment-store';
import * as interestRates from '../application/interest-rates';
import { D1InterestRateStore } from './adapters/d1-interest-rate-store';
import * as quotationFollowUps from '../application/quotation-follow-ups';
import { D1FollowUpStore } from './adapters/d1-follow-up-store';
import * as paymentHolds from '../application/payment-holds';
import * as productRecalls from '../application/product-recalls';
import { D1ProductSearchStore, D1RecallNoticeStore } from './adapters/d1-product-recall-store';
import { D1PaymentHoldStore } from './adapters/d1-payment-hold-store';
import * as inspectionVisits from '../application/inspection-visits';
import { photoSealer } from './adapters/photo-cipher';
import { D1InspectionVisitStore } from './adapters/d1-inspection-visit-store';
import * as bankruptcyFiles from '../application/bankruptcy-files';
import { D1BankruptcyStore } from './adapters/d1-bankruptcy-store';
import { readOfficeReminders, readSiteReminders } from '../application/office-reminders';
import { readSitePaperwork } from './adapters/d1-open-paperwork';
import { D1OfficeReminderStore } from './adapters/d1-office-reminder-store';
import { D1SupplierInvoiceStore } from './adapters/d1-supplier-invoice-store';
import * as counterpartyPayments from '../application/counterparty-payments';
import { D1CounterpartyPaymentStore } from './adapters/d1-counterparty-payment-store';
import * as workingTimeArrangements from '../application/working-time-arrangements';
import * as wageCategories from '../application/wage-categories';
import { D1WageCategoryStore } from './adapters/d1-wage-category-store';
import * as partTime from '../application/part-time';
import * as wageNotices from '../application/wage-notices';
import * as teamWork from '../application/team-work';
import { readWorkedDays } from '../application/worked-days';
import * as travelDays from '../application/travel-days';
import * as payRecords from '../application/pay-records';
import * as privacyLog from '../application/privacy-log';
import * as privacyPapers from '../application/privacy-papers';
import * as projectCertificates from '../application/project-certificates';
import * as publicContracts from '../application/public-contracts';
import { D1PublicContractStore } from './adapters/d1-public-contract-store';
import * as prevention from '../application/prevention-documents';
import { D1PreventionDocumentStore } from './adapters/d1-prevention-document-store';
import * as companyAgreements from '../application/company-agreements';
import * as recognitions from '../application/recognitions';
import { D1CompanyAgreementStore } from './adapters/d1-company-agreement-store';
import { D1RecognitionStore } from './adapters/d1-recognition-store';
import { D1ProjectCertificateStore } from './adapters/d1-project-certificate-store';
import { D1PartTimeStore } from './adapters/d1-part-time-store';
import { D1WageNoticeStore } from './adapters/d1-wage-notice-store';
import { D1TeamWorkStore } from './adapters/d1-team-work-store';
import { D1TravelDayStore } from './adapters/d1-travel-day-store';
import { D1PayRecordStore } from './adapters/d1-pay-record-store';
import { D1PrivacyLogStore } from './adapters/d1-privacy-log-store';
import { D1PrivacyPapersStore } from './adapters/d1-privacy-papers-store';
import { D1WorkingTimeArrangementStore } from './adapters/d1-working-time-arrangement-store';
import * as workRulesHours from '../application/work-rules-hours';
import { D1WorkRulesHoursStore } from './adapters/d1-work-rules-hours-store';
import * as jointCommittees from '../application/joint-committees';
import * as workerCategories from '../application/worker-categories';
import { getOpenEnds } from '../application/open-ends';
import { D1OpenEnds } from './adapters/d1-open-ends';
import { getWorkerOpenWork } from '../application/worker-open-work';
import { D1WorkerOpenWork } from './adapters/d1-worker-open-work';
import * as economicUnemployment from '../application/economic-unemployment';
import { D1EconomicNoticeStore } from './adapters/d1-economic-notice-store';
import { closuresSoon } from './adapters/d1-closure-days';
import { D1JointCommitteeStore } from './adapters/d1-joint-committee-store';
import {
  emailSignature,
  listSignatures,
  signWorkOrder,
  type SignatureDeps,
} from '../application/signatures';
import { D1SignatureStore } from './adapters/d1-signature-store';
import { ResendSender } from '../integrations/mail/resend';
import { MockMailSender } from '../integrations/mail/mock';
import type { MailSender } from '../application/mail-ports';

/**
 * The configured mail provider (ADR 0028), or none. Fails closed: an incomplete configuration,
 * or any demo mode, sends nothing.
 */
function mailSender(env: Env): MailSender | null {
  const from = env.MAIL_FROM?.trim() ?? '';
  if (env.DEMO_MODE !== undefined && env.DEMO_MODE !== '') return null;
  if (from === '') return null;
  if (env.MAIL_PROVIDER === 'mock') return new MockMailSender(from);
  const key = env.MAIL_API_KEY?.trim() ?? '';
  if (env.MAIL_PROVIDER === 'resend' && key !== '')
    return new ResendSender(from, key, (input, init) => fetch(input, init));
  return null;
}
import { countSetting, MATERIAL_ROWS_PER_ORDER } from '../domain/materials';
import { PHOTO_MAX_BYTES } from '../domain/photos';
import { D1PhotoStore } from './adapters/d1-photo-store';
import { R2ObjectStore } from './adapters/r2-object-store';
import { NoObjectStore } from './adapters/no-object-store';
import { KvObjectStore } from './adapters/kv-object-store';
import type { WorkOrderDeps } from '../application/work-orders';
import type { Member } from '../domain/members';
import { D1DatabaseProbe } from './adapters/d1-database-probe';
import { D1IdentityStore } from './adapters/d1-identity-store';
import { D1SiteStore } from './adapters/d1-site-store';
import { D1TimeStore } from './adapters/d1-time-store';
import { D1TimesheetStore } from './adapters/d1-timesheet-store';
import { D1WorkOrderStore } from './adapters/d1-work-order-store';
import {
  providerBrand,
  readSignInProviders,
  type ProviderBrand,
  type SignInProviderKind,
  type SignInProviderReading,
} from '../domain/sign-in-providers';
import demoSeedSql from '../../../database/seed/demo.sql';
import {
  DEMO_DISABLED,
  demoMode,
  demoResetStatements,
  demoRestricted,
  demoCiSignIn,
  demoResets,
  resetDemoData,
  type DemoMode,
} from './demo';
import { OauthOidcProvider } from './adapters/oidc-provider';
import {
  SESSION_COOKIE,
  clearedConnectCookie,
  clearedSessionCookie,
  connectCookie,
  isCrossSiteMutation,
  readConnectCookie,
  readCookie,
  sessionCookie,
} from './cookies';
import type { Env } from './env';
import {
  jsonResponse,
  MAX_LINES_JSON_BYTES,
  problemResponse,
  readJson,
  type ProblemDetails,
} from './http';
import { API_VERSION, classifyRoute, isAgentRoute, isCustomerRoute, type RouteId } from './routes';
import * as customers from '../application/customers';
import type { CustomerDeps } from '../application/customers';
import type {
  CustomerAccessView,
  CustomerActor,
  CustomerView,
} from '../application/customer-ports';
import { customerAccess, customerDeps, resolveCustomerActor } from './customer-auth';
import { sha256Hex, sha256OfBytes, webRandom } from './tokens';

interface Context {
  readonly request: Request;
  readonly url: URL;
  readonly env: Env;
  readonly requestId: string;
  readonly params: Readonly<Record<string, string>>;
  readonly deps: IdentityDeps;
  readonly sites: TimesheetDeps &
    WorkOrderDeps &
    VisitDeps &
    CrewMessageDeps &
    SiteDiaryDeps &
    SnagDeps &
    groundWorks.GroundWorksDeps &
    asbestosCheck.AsbestosCheckDeps &
    firePermissions.FirePermissionDeps &
    weatherStops.WeatherStopDeps &
    weekendWork.WeekendNoticeDeps &
    PhotoDeps &
    MaterialDeps &
    ChainDeps &
    DossierDeps &
    AgencyInvoiceDeps &
    invoices.InvoiceDeps &
    taxCodes.TaxCodeDeps &
    safety.SafetyDeps &
    SignatureDeps &
    PlanningDeps &
    RetentionDeps &
    AbsenceRequestDeps &
    PayrollDeps &
    expenseReceipts.ExpenseReceiptDeps &
    purchases.PurchaseDeps;
  readonly actor: Actor | null;
  readonly signIn: SignInProviders;
  readonly demo: DemoMode;
  /** The reviewer behind an authenticated demo request; always null elsewhere. */
  readonly reviewer: ReviewerSession | null;
  readonly reviewerDeps: ReviewerDeps;
  /** The customer behind a request to a customer route (BC18); always null on staff routes. */
  readonly customer: CustomerActor | null;
  readonly customers: CustomerDeps;
  /** The agent behind a request to an agent route (ADR 0071); always null elsewhere. */
  readonly agent: AgentActor | null;
  readonly agents: agents.AgentDeps;
  /** A secret of that agent, for the ids of its proposals. */
  readonly agentIdSecret: string;
  /** Connecting assistants by signing in (ADR 0076); null where it is off. */
  readonly oauth: (() => Promise<AgentOAuth>) | null;
}

/** Loads the OAuth library only when a request needs it. Off on every demo. */
function oauthLoader(
  env: Env,
  origin: string,
  agentsDeps: agents.AgentDeps,
  demo: DemoMode,
): Context['oauth'] {
  const settings = demo === 'none' ? oauthSettings(origin, env.AGENT_CLIENT_HOSTS) : null;
  if (settings === null) return null;
  let loaded: Promise<AgentOAuth> | null = null;
  return () =>
    (loaded ??= import('./agent-oauth').then(
      (module) => new module.AgentOAuth(env.DB, settings, agentsDeps),
    ));
}

type Handler = (context: Context) => Promise<Response>;

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

function developmentSignInEnabled(context: Context): boolean {
  return context.env.DEV_SIGN_IN === 'enabled' && LOOPBACK_HOSTS.has(context.url.hostname);
}

/** Public demo mode (ADR 0016): only with the flag set and no sign-in provider configured. */
function publicDemo(context: Context): boolean {
  return context.demo === 'public';
}

/**
 * One-click sign-in as a synthetic member: local development, or a public demo installation.
 * Never on an authenticated demo, not even on loopback: reviewers sign in first.
 */
function memberSignInEnabled(context: Context): boolean {
  return (developmentSignInEnabled(context) && context.demo === 'none') || publicDemo(context);
}

/** A sign-in provider is offered only where provider sign-in may be used at all. */
function providersOffered(context: Context): SignInProviders['offered'] {
  return context.demo === 'misconfigured' ? [] : context.signIn.offered;
}

function demoDisabled(context: Context): Response {
  return problemResponse(
    {
      status: 403,
      title: 'Forbidden',
      detail: 'This feature is turned off in the demo.',
      extensions: { reason: DEMO_DISABLED },
    },
    context.requestId,
  );
}

interface SignInProviders {
  /** What the sign-in page may show: never issuers, client ids or secrets. */
  readonly offered: readonly {
    readonly id: string;
    readonly name: string | null;
    /** From the issuer: the app may show that provider's own branded button. */
    readonly brand: ProviderBrand | null;
    /** From the configuration: the page names the sign-in method in its own words. */
    readonly kind: SignInProviderKind | null;
  }[];
  readonly find: OidcProviders;
}

/**
 * Once per configuration an isolate reads: why sign-in is off, or which providers lack a secret.
 * Names settings, ids and rules only, never a secret or the text that held one.
 */
function logSignInProviderReading(reading: SignInProviderReading): void {
  if (reading.problem !== null) {
    console.error(
      JSON.stringify({
        level: 'error',
        message: 'sign-in providers not configured',
        problem: reading.problem,
        setting: reading.problem.startsWith('secret') ? 'OIDC_CLIENT_SECRETS' : 'OIDC_PROVIDERS',
        ...(reading.entry === undefined ? {} : { entry: reading.entry }),
      }),
    );
    return;
  }
  const withoutSecret = reading.providers
    .filter((provider) => provider.clientSecret === undefined || provider.clientSecret === '')
    .map((provider) => provider.id);
  if (withoutSecret.length > 0 || reading.unmatchedSecretIds.length > 0)
    console.warn(
      JSON.stringify({
        level: 'warn',
        message: 'sign-in provider secrets do not match',
        providersWithoutSecret: withoutSecret,
        secretIdsWithoutProvider: reading.unmatchedSecretIds,
      }),
    );
}

/**
 * Why a provider callback ended on the sign-in page. Never the code, state or anything the
 * provider sent back except its standard OAuth error code, which names no person.
 */
function logCallbackRefused(context: Context, reason: string): void {
  const providerError = context.url.searchParams.get('error');
  console.warn(
    JSON.stringify({
      level: 'warn',
      requestId: context.requestId,
      message: 'sign-in callback refused',
      reason,
      ...(providerError !== null && /^[a-z_]{1,64}$/.test(providerError) ? { providerError } : {}),
    }),
  );
}

let cachedProviders: { key: string; providers: SignInProviders } | null = null;
function signInProviders(env: Env): SignInProviders {
  const key = JSON.stringify([
    env.OIDC_PROVIDERS,
    env.OIDC_CLIENT_SECRETS,
    env.OIDC_ISSUER,
    env.OIDC_CLIENT_ID,
    env.OIDC_CLIENT_SECRET,
  ]);
  if (cachedProviders?.key !== key) {
    const reading = readSignInProviders({
      providersJson: env.OIDC_PROVIDERS,
      secretsJson: env.OIDC_CLIENT_SECRETS,
      issuer: env.OIDC_ISSUER,
      clientId: env.OIDC_CLIENT_ID,
      clientSecret: env.OIDC_CLIENT_SECRET,
    });
    logSignInProviderReading(reading);
    const configs = reading.providers;
    const adapters = new Map<string, OidcProvider>(
      configs.map((config) => [config.id, new OauthOidcProvider(config)]),
    );
    cachedProviders = {
      key,
      providers: {
        offered: configs.map(({ id, name, issuer, kind }) => ({
          id,
          name,
          brand: providerBrand(issuer),
          kind: kind ?? null,
        })),
        find: (providerId) => adapters.get(providerId) ?? null,
      },
    };
  }
  return cachedProviders.providers;
}

const FAILURE_STATUS: Readonly<Record<Failure['kind'], readonly [number, string]>> = {
  unauthenticated: [401, 'Unauthorized'],
  forbidden: [403, 'Forbidden'],
  'not-found': [404, 'Not Found'],
  conflict: [409, 'Conflict'],
  invalid: [422, 'Unprocessable Content'],
  unavailable: [503, 'Service Unavailable'],
};

function failureResponse(failure: Failure, requestId: string): Response {
  const [status, title] = FAILURE_STATUS[failure.kind];
  const extensions: Record<string, string | readonly string[]> = {};
  if (failure.kind === 'conflict' || failure.kind === 'unavailable')
    extensions['reason'] = failure.reason;
  if (failure.kind === 'conflict' && failure.details !== undefined)
    extensions['blockers'] = failure.details;
  if (failure.kind === 'invalid') {
    extensions['field'] = failure.field;
    extensions['reason'] = failure.reason;
  }
  return problemResponse({ status, title, extensions }, requestId);
}

/**
 * A private photo's bytes: never kept by shared caches or the browser cache, never sniffed as
 * another type, and never embedded by another origin.
 */
function photoResponse(
  context: Context,
  contentType: string,
  sizeBytes: number,
  body: ReadableStream<Uint8Array> | Uint8Array,
): Response {
  return new Response(body, {
    headers: {
      'content-type': contentType,
      'content-length': String(sizeBytes),
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
      'content-disposition': 'inline',
      'cross-origin-resource-policy': 'same-origin',
      'referrer-policy': 'no-referrer',
      'x-request-id': context.requestId,
    },
  });
}

/** Photo storage is missing on an installation without a bucket (ADR 0010, ADR 0016). */
function noPhotoStorage(context: Context): Response {
  return problemResponse(
    {
      status: 503,
      title: 'Service Unavailable',
      detail: 'No photo storage is configured for this installation.',
      extensions: { reason: 'no-photo-storage' },
    },
    context.requestId,
  );
}

function respond<T>(
  context: Context,
  result: Result<T>,
  map: (value: T) => unknown,
  status = 200,
): Response {
  return result.ok
    ? jsonResponse(map(result.value), status, context.requestId)
    : failureResponse(result.failure, context.requestId);
}

function memberJson(member: Member): unknown {
  return {
    id: member.id,
    displayName: member.displayName,
    role: member.role,
    status: member.status,
    version: member.version,
  };
}

function customerAccessJson(access: CustomerAccessView): unknown {
  return {
    accessId: access.id,
    projectId: access.projectId,
    projectLabel: access.projectLabel,
    startsOn: access.startsOn,
    endsOn: access.endsOn,
    version: access.version,
  };
}

function customerJson(customer: CustomerView): unknown {
  return {
    id: customer.id,
    displayName: customer.displayName,
    email: customer.email,
    state: customer.state,
    version: customer.version,
    signedIn: customer.signedIn,
    erased: customer.erased,
    pendingInvitation: customer.pendingInvitation,
    projects: customer.projects.map(customerAccessJson),
  };
}

const noContent = (context: Context): Response =>
  new Response(null, {
    status: 204,
    headers: { 'cache-control': 'no-store', 'x-request-id': context.requestId },
  });

/** What the customer's visit routes need: the visit store, the access check and the zone. */
function customerVisitDeps(c: Context): visits.CustomerVisitDeps & sharedPhotos.CustomerPhotoDeps {
  return { ...c.sites, customerAccess: customerAccess(c.env.DB) };
}

/** What the read-only project link routes need (BC18 slice 2). */
function projectLinkDeps(c: Context): projectLinks.ProjectLinkDeps {
  return {
    ...c.sites,
    links: new D1ProjectLinkStore(c.env.DB),
    hash: c.deps.hash,
  };
}

/** What the read-only snag link routes need (BC19 second slice). */
function snagLinkDeps(c: Context): snagLinks.SnagLinkDeps {
  return {
    ...c.sites,
    snagLinks: new D1SnagLinkStore(c.env.DB),
    hash: c.deps.hash,
  };
}

/** One answer for every unusable link and for a photo the link does not show, alike. */
function linkUnusable(c: Context, detail?: string): Response {
  return problemResponse(
    {
      status: 404,
      title: 'Not Found',
      ...(detail === undefined ? {} : { detail }),
      extensions: { reason: 'link-unusable' },
    },
    c.requestId,
  );
}

async function withJson(
  context: Context,
  use: (body: unknown) => Promise<Response>,
  maxBytes?: number,
): Promise<Response> {
  const body = await readJson(context.request, maxBytes);
  if (!body.ok) return problemResponse(body.response, context.requestId);
  return use(body.value);
}

function sessionResponse(context: Context, session: IssuedSession): Response {
  return new Response(null, {
    status: 204,
    headers: {
      'set-cookie': sessionCookie(session.token, session.expiresAt),
      'cache-control': 'no-store',
      'x-request-id': context.requestId,
    },
  });
}

function redirect(location: string, requestId: string, cookie?: string): Response {
  const headers: Record<string, string> = {
    location,
    'cache-control': 'no-store',
    'x-request-id': requestId,
  };
  if (cookie !== undefined) headers['set-cookie'] = cookie;
  return new Response(null, { status: 302, headers });
}

function callbackUrl(context: Context): string {
  return `${context.url.origin}/api/${API_VERSION}/auth/callback`;
}

const id = (context: Context): string => context.params['id'] ?? '';
/**
 * The agent routes for the MCP tools: the same handlers, inputs, checks and answers as over HTTP.
 * Limits were counted once, for the message.
 */
function agentApi(c: Context): AgentApi {
  const call = async (
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Record<string, unknown>> => {
    const url = new URL(`${c.url.origin}/api/${API_VERSION}/agent${path}`);
    const match = classifyRoute(method, url.pathname);
    if (match.kind !== 'api' || !isAgentRoute(match.route) || match.route === 'agent.mcp')
      throw new FlieError('Flie does not know this id.');
    const response = await HANDLERS[match.route]({
      ...c,
      url,
      params: match.params,
      request: new Request(url, {
        method,
        ...(body === undefined
          ? {}
          : { body: JSON.stringify(body), headers: { 'content-type': 'application/json' } }),
      }),
    });
    const answer: unknown = await response.json();
    if (!response.ok) throw new FlieError(explain(response.status, isRecord(answer) ? answer : {}));
    return isRecord(answer) ? answer : {};
  };
  return {
    get: (path) => call('GET', path),
    post: (path, body) => call('POST', path, body),
    proposalId: (content) => proposalIdFrom(c.agentIdSecret, content),
  };
}

/** Runs `use` with the request an assistant left in this browser, for an administrator. */
async function withConnection(
  c: Context,
  use: (oauth: AgentOAuth, search: string) => Promise<Response>,
): Promise<Response> {
  const allowed = agents.mayConnect(c.actor);
  if (!allowed.ok) return failureResponse(allowed.failure, c.requestId);
  const search = readConnectCookie(c.request);
  if (c.oauth === null || search === null)
    return failureResponse({ kind: 'not-found' }, c.requestId);
  const { RefusedRequest } = await import('./agent-oauth');
  try {
    return await use(await c.oauth(), search);
  } catch (error) {
    if (error instanceof RefusedRequest)
      return failureResponse({ kind: 'conflict', reason: error.reason }, c.requestId);
    throw error;
  }
}

async function shownRequest(
  oauth: AgentOAuth,
  search: string,
): Promise<AssistantRequest & { readonly id: string }> {
  return { ...(await oauth.describe(search)), id: await sha256Hex(search) };
}

const proposalDeps = (context: Context): proposals.ProposalDeps => ({
  ...context.sites,
  proposals: new D1AgentProposalStore(context.env.DB, () => recordSealer(context.env)),
});

/** Body-taking site handlers: parse JSON, run the use case, map the result. */
function siteMutation<T>(
  run: (context: Context, body: unknown) => Promise<Result<T>>,
  status = 200,
  maxBytes?: number,
): Handler {
  return (context) =>
    withJson(
      context,
      async (body) => respond(context, await run(context, body), (value) => value, status),
      maxBytes,
    );
}

function siteRead<T>(
  run: (context: Context) => Promise<Result<T>>,
  wrap: (value: T) => unknown,
): Handler {
  return async (context) => respond(context, await run(context), wrap);
}

/** A route of the customer's own: a customer session, or 401. */
function customerRead<T>(
  run: (context: Context, customer: CustomerActor) => Promise<Result<T>>,
): Handler {
  return async (context) =>
    context.customer === null
      ? failureResponse({ kind: 'unauthenticated' }, context.requestId)
      : respond(context, await run(context, context.customer), (value) => value);
}

const catenaDeclareDeps = (c: Context): catenaDeclarations.CatenaDeclareDeps => ({
  store: c.sites.store,
  chain: c.sites.chain,
  clock: c.sites.clock,
  submissions: new D1CatenaSubmissionStore(c.env.DB),
  declarer: catenaDeclarer(c.env, c.url.hostname),
});

const SITE_HANDLERS = {
  'employers.list': siteRead(
    (c) => sites.listEmployers(c.sites, c.actor),
    (employers) => ({ employers }),
  ),
  'employers.create': siteMutation((c, b) => sites.createEmployer(c.sites, c.actor, b), 201),
  'employer.update': siteMutation((c, b) => sites.updateEmployer(c.sites, c.actor, id(c), b)),
  'workers.list': siteRead(
    (c) => sites.listWorkers(c.sites, c.actor),
    (workers) => ({ workers }),
  ),
  'workers.create': siteMutation((c, b) => sites.createWorker(c.sites, c.actor, b), 201),
  'worker.update': siteMutation((c, b) => sites.updateWorker(c.sites, c.actor, id(c), b)),
  'worker.openWork.get': siteRead(
    (c) =>
      getWorkerOpenWork({ ...c.sites, openWork: new D1WorkerOpenWork(c.env.DB) }, c.actor, id(c)),
    (value) => value,
  ),
  'worker.engagements.create': siteMutation(
    (c, b) => sites.addEngagement(c.sites, c.actor, id(c), b),
    201,
  ),
  'engagement.end': siteMutation((c, b) => sites.endEngagement(c.sites, c.actor, id(c), b)),
  'projects.list': siteRead(
    (c) => sites.listProjects(c.sites, c.actor),
    (projects) => ({ projects }),
  ),
  'projects.create': siteMutation((c, b) => sites.createProject(c.sites, c.actor, b), 201),
  'project.openEnds.get': siteRead(
    (c) =>
      getOpenEnds({ ...c.sites, openEnds: new D1OpenEnds(c.env.DB) }, c.actor, 'project', id(c)),
    (value) => value,
  ),
  'worksite.openEnds.get': siteRead(
    (c) => getOpenEnds({ ...c.sites, openEnds: new D1OpenEnds(c.env.DB) }, c.actor, 'site', id(c)),
    (value) => value,
  ),
  'project.update': siteMutation((c, b) => sites.updateProject(c.sites, c.actor, id(c), b)),
  'project.chain.list': async (c) =>
    respond(c, await listChain(c.sites, c.actor, id(c)), (parties) => ({
      parties,
      catena: catenaReader(c.env, c.url.hostname)?.mode ?? null,
    })),
  // Reads from RSZ when a person asks; it stores nothing and declares nothing (ADR 0043).
  'project.catena.read': siteMutation((c, b) =>
    readCatena({ ...c.sites, catena: catenaReader(c.env, c.url.hostname) }, c.actor, id(c), b),
  ),
  // Declaring a subcontractor there: only the local mock can (ADR 0187).
  'project.catenaSubmissions.list': siteRead(
    (c) => catenaDeclarations.listCatenaSubmissions(catenaDeclareDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.catenaSubmissions.declare': siteMutation((c, b) =>
    catenaDeclarations.declareInCatena(catenaDeclareDeps(c), c.actor, id(c), b),
  ),
  'catenaSubmission.lookUp': siteMutation((c, b) =>
    catenaDeclarations.lookUpInCatena(catenaDeclareDeps(c), c.actor, id(c), b),
  ),
  'catenaCodes.read': siteRead(
    (c) => catenaDeclarations.readCatenaCodes(catenaDeclareDeps(c), c.actor),
    (value) => value,
  ),
  'project.chain.add': (c) =>
    withJson(c, async (body) => {
      const result = await addChainParty(c.sites, c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'chainParty.update': siteMutation((c, b) => updateChainParty(c.sites, c.actor, id(c), b)),
  'dossier.get': siteRead(
    (c) => readDossier(c.sites, c.actor),
    (value) => value,
  ),
  'dossierDocuments.create': (c) =>
    withJson(c, async (body) => {
      const result = await addDocument(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'dossierDocument.update': siteMutation((c, b) => updateDocument(c.sites, c.actor, id(c), b)),
  'dossierDocument.remove': siteRead(
    (c) => removeWorkPermit(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'worksite.regionalRules.get': siteRead(
    (c) => readRegionalRules(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'worksite.dossier.get': siteRead(
    (c) => readSiteDossier(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'engagement.posting.set': siteMutation((c, b) => setPosting(c.sites, c.actor, id(c), b)),
  'engagement.limosaSeen.set': siteMutation((c, b) => setLimosaSeen(c.sites, c.actor, id(c), b)),
  'agencyInvoices.get': siteRead(
    (c) => readAgencyWeek(c.sites, c.actor, c.url.searchParams.get('week')),
    (value) => value,
  ),
  'agencyInvoiceLines.create': (c) =>
    withJson(c, async (body) => {
      const result = await addInvoiceLine(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'agencyInvoiceLine.update': siteMutation((c, b) => changeInvoiceLine(c.sites, c.actor, id(c), b)),
  'agencyInvoiceLine.decide': siteMutation((c, b) => decideInvoiceLine(c.sites, c.actor, id(c), b)),
  'invoices.list': siteRead(
    (c) => invoices.listInvoices(c.sites, c.actor),
    (value) => value,
  ),
  'invoices.register': siteRead(
    (c) => invoices.readRegister(c.sites, c.actor, c.url.searchParams),
    (value) => value,
  ),
  'invoices.create': (c) =>
    withJson(c, async (body) => {
      const result = await invoices.createInvoice(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'invoice.get': siteRead(
    (c) => invoices.readInvoice(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'invoice.update': siteMutation((c, b) => invoices.updateInvoice(c.sites, c.actor, id(c), b)),
  'invoice.discard': siteMutation((c, b) => invoices.discardInvoice(c.sites, c.actor, id(c), b)),
  'invoice.issue': siteMutation((c, b) => invoices.issueInvoice(c.sites, c.actor, id(c), b)),
  'invoice.lines.add': (c) =>
    withJson(c, async (body) => {
      const result = await invoices.addInvoiceLine(c.sites, c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'invoice.line.remove': siteMutation((c, b) =>
    invoices.removeInvoiceLine(c.sites, c.actor, id(c), c.params['lineId'] ?? '', b),
  ),
  'invoice.vat.confirm': siteMutation((c, b) =>
    invoices.confirmInvoiceVat(c.sites, c.actor, id(c), b),
  ),
  'project.billable': siteRead(
    (c) => invoices.readBillable(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'invoiceSettings.save': siteMutation((c, b) => invoices.saveInvoiceSettings(c.sites, c.actor, b)),
  'safety.get': siteRead(
    (c) => safety.readSafety(c.sites, c.actor),
    (value) => value,
  ),
  'safetyQualifications.create': (c) =>
    withJson(c, async (body) => {
      const result = await safety.addQualification(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'safetyQualification.update': siteMutation((c, b) =>
    safety.updateQualification(c.sites, c.actor, id(c), b),
  ),
  'worksite.safety.get': siteRead(
    (c) => safety.readSiteSafety(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'worksite.safetyRequirements.set': siteMutation((c, b) =>
    safety.setSiteRequirements(c.sites, c.actor, id(c), b),
  ),
  'worksite.temporaryMobile.set': siteMutation((c, b) =>
    safety.setTemporaryMobile(c.sites, c.actor, id(c), b),
  ),
  'worker.safetyProfile.set': siteMutation((c, b) =>
    safety.setSafetyProfile(c.sites, c.actor, id(c), b),
  ),
  'me.safety': siteRead(
    (c) => safety.readMySafety(c.sites, c.actor),
    (qualifications) => ({ qualifications }),
  ),
  'worksites.list': siteRead(
    (c) => sites.listWorksites(c.sites, c.actor),
    (worksites) => ({ worksites }),
  ),
  'worksites.create': siteMutation((c, b) => sites.createWorksite(c.sites, c.actor, b), 201),
  'worksite.get': siteRead(
    (c) => sites.getWorksite(c.sites, c.actor, id(c)),
    (worksite) => worksite,
  ),
  'worksite.update': siteMutation((c, b) => sites.updateWorksite(c.sites, c.actor, id(c), b)),
  'worksite.assignments.list': siteRead(
    (c) => sites.listSiteAssignments(c.sites, c.actor, id(c)),
    (assignments) => ({ assignments }),
  ),
  'worksite.assignments.create': siteMutation(
    (c, b) => sites.createAssignment(c.sites, c.actor, id(c), b),
    201,
  ),
  'assignment.end': siteMutation((c, b) => sites.endAssignment(c.sites, c.actor, id(c), b)),
  'me.day': siteRead(
    (c) =>
      myDayWithScreens(
        c.sites,
        c.actor,
        new D1CompanyChoicesStore(c.env.DB),
        new D1FirstAidCardStore(c.env.DB),
        new D1EnergyEvidenceStore(c.env.DB),
      ),
    (day) => day,
  ),
  'siteLabels.list': siteRead(
    (c) => sites.siteLabels(c.sites, c.actor),
    (labels) => ({ sites: labels }),
  ),
  'me.time': siteRead(
    (c) => timesheets.myTimeWithWeek(c.sites, c.actor),
    (value) => value,
  ),
  'me.catchUpRest': siteRead(
    (c) => myCatchUpRest(c.sites, c.actor),
    (value) => value,
  ),
  'me.workerItems': siteRead(
    (c) => officeRegisters.myWorkerItems(officeDeps(c), c.actor),
    (value) => value,
  ),
  'me.weatherReturn': siteRead(
    (c) => weatherStops.myWeatherReturn(c.sites, c.actor),
    (value) => value,
  ),
  'me.timeEvents.create': (context) =>
    withJson(context, async (body) => {
      const result = await time.recordEvent(context.sites, context.actor, body);
      if (!result.ok) return failureResponse(result.failure, context.requestId);
      const { event, replayed } = result.value;
      // A replay answers 200 with the original event, so a retried request is safe.
      return jsonResponse(
        {
          id: event.id,
          sequence: event.sequence,
          type: event.type,
          occurredAt: event.occurredAt,
          receivedAt: event.receivedAt,
          worksiteId: event.worksiteId,
          replayed,
        },
        replayed ? 200 : 201,
        context.requestId,
      );
    }),
  'me.timeEvent.linkSite': siteMutation((c, b) => time.linkSite(c.sites, c.actor, id(c), b), 201),
  'privacy.export': async (c) => {
    const result = await exportPersonalData(
      {
        privacy: new D1PrivacyStore(c.env.DB, undefined, () => recordSealer(c.env)),
        clock: c.deps.clock,
        includeComplianceEvidence: async () =>
          (await new D1CompliancePolicyStore(c.env.DB).getPolicy())?.exportIncludesEvidence ??
          false,
      },
      c.actor,
      c.url.searchParams.get('userId'),
      c.url.searchParams.get('workerId'),
    );
    if (!result.ok) return respond(c, result, () => null);
    const name = result.value.subject.workerId ?? result.value.subject.userId ?? 'person';
    return jsonResponse(result.value, 200, c.requestId, {
      'content-disposition': `attachment; filename="flie-personal-data-${name}.json"`,
    });
  },
  'privacy.erase': siteMutation((c, b) =>
    erasePerson(
      {
        erasure: new D1PrivacyStore(c.env.DB),
        objects: c.sites.objects,
        clock: c.deps.clock,
        companyTimeZone: c.sites.companyTimeZone,
      },
      c.actor,
      b,
    ),
  ),
  'timesheets.approvals': siteRead(
    (c) =>
      timesheets.approvalHistory(
        c.sites,
        c.actor,
        c.url.searchParams.get('workerId'),
        c.url.searchParams.get('week'),
      ),
    (approvals) => ({ approvals }),
  ),
  'timesheets.list': siteRead(
    (c) => timesheets.listTimesheets(c.sites, c.actor, c.url.searchParams.get('week')),
    (rows) => ({ timesheets: rows }),
  ),
  'timesheets.approve': siteMutation((c, b) => timesheets.approveTimesheet(c.sites, c.actor, b)),
  'timesheets.reopen': siteMutation((c, b) => timesheets.reopenTimesheet(c.sites, c.actor, b)),
  'timesheets.entries': siteRead(
    (c) =>
      corrections.weekEntries(
        c.sites,
        c.actor,
        c.url.searchParams.get('workerId'),
        c.url.searchParams.get('week'),
      ),
    (value) => value,
  ),
  'timesheets.corrections': siteMutation(
    (c, b) => corrections.correctTime(c.sites, c.actor, b),
    201,
  ),
  'me.timesheets.submit': siteMutation((c, b) => timesheets.submitOwnWeek(c.sites, c.actor, b)),
  'worksite.workOrders.list': siteRead(
    (c) => workOrders.listSiteWorkOrders(c.sites, c.actor, id(c)),
    (orders) => ({ workOrders: orders }),
  ),
  'worksite.workOrders.create': siteMutation(
    (c, b) => workOrders.createWorkOrder(c.sites, c.actor, id(c), b),
    201,
  ),
  'workOrder.get': siteRead(
    (c) => workOrders.getWorkOrder(c.sites, c.actor, id(c)),
    (order) => order,
  ),
  'workOrder.update': siteMutation((c, b) => workOrders.editWorkOrder(c.sites, c.actor, id(c), b)),
  'workOrder.act': siteMutation((c, b) => workOrders.actOnWorkOrder(c.sites, c.actor, id(c), b)),
  'project.visits.list': siteRead(
    (c) => visits.listProjectVisits(c.sites, c.actor, id(c)),
    (list) => ({ visits: list }),
  ),
  'project.visits.create': siteMutation(
    (c, b) => visits.createVisit(c.sites, c.actor, id(c), b),
    201,
  ),
  'visit.act': siteMutation((c, b) => visits.actOnVisit(c.sites, c.actor, id(c), b)),
  'visitFlag.resolve': siteMutation((c, b) => visits.resolveVisitFlag(c.sites, c.actor, id(c), b)),
  'worksite.crewMessages.list': siteRead(
    (c) =>
      crewMessages.listSiteMessages(
        c.sites,
        c.actor,
        id(c),
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (messages) => ({ messages }),
  ),
  'worksite.crewMessages.create': (c) =>
    withJson(c, async (body) => {
      const result = await crewMessages.sendCrewMessage(c.sites, c.actor, id(c), body);
      // A replay answers 200 with the stored message, so a retried send is safe.
      return respond(
        c,
        result,
        (value) => value.message,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'worksite.crewMessages.crew': siteRead(
    (c) => crewMessages.readCrewEmployers(c.sites, c.actor, id(c), c.url.searchParams.get('date')),
    (value) => value,
  ),
  'me.crewMessages': siteRead(
    (c) => crewMessages.myMessages(c.sites, c.actor),
    (messages) => ({ messages }),
  ),
  'me.crewMessage.confirm': siteMutation((c, b) =>
    crewMessages.confirmMessage(c.sites, c.actor, id(c), b),
  ),
  // The site diary (BC7 first slice, ADR 0051).
  'worksite.diary.get': siteRead(
    (c) => siteDiary.readDiaryDay(c.sites, c.actor, id(c), c.url.searchParams.get('date')),
    (value) => value,
  ),
  'worksite.diary.period': siteRead(
    (c) =>
      siteDiary.readDiaryPeriod(
        c.sites,
        c.actor,
        id(c),
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (value) => value,
  ),
  'worksite.diary.write': (c) =>
    withJson(c, async (body) => {
      const result = await siteDiary.writeDiaryEntry(c.sites, c.actor, id(c), body);
      return respond(c, result, (value) => value);
    }),
  // Weather stops (BC6, ADR 0091).
  'worksite.weatherStops.list': siteRead(
    (c) => weatherStops.readSiteStops(c.sites, c.actor, id(c), c.url.searchParams.get('date')),
    (value) => value,
  ),
  'worksite.weatherStops.create': (c) =>
    withJson(c, async (body) => {
      const result = await weatherStops.recordStop(c.sites, c.actor, id(c), body);
      // A replay answers 200 with the stored stop, so a resend from the outbox is safe.
      return respond(
        c,
        result,
        (value) => value.stop,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'weatherStop.act': siteMutation(async (c, b) => {
    const result = await weatherStops.actOnStop(c.sites, c.actor, id(c), b);
    return result.ok ? { ok: true, value: result.value.stop } : result;
  }),
  'weatherStops.list': siteRead(
    (c) =>
      weatherStops.listStops(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (stops) => ({ stops }),
  ),
  'worksite.snags.list': siteRead(
    (c) => snags.listSiteSnags(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'worksite.snags.create': (c) =>
    withJson(c, async (body) => {
      const result = await snags.recordSnag(c.sites, c.actor, id(c), body);
      // A replay answers 200 with the stored snag, so a resend from the outbox is safe.
      return respond(
        c,
        result,
        (value) => value.snag,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'project.snags.list': siteRead(
    (c) => snags.listProjectSnags(c.sites, c.actor, id(c)),
    (list) => ({ snags: list }),
  ),
  'snags.open': siteRead(
    (c) => snags.listOpenSnags(c.sites, c.actor),
    (value) => value,
  ),
  'snag.act': siteMutation(async (c, b) => {
    const result = await snags.actOnSnag(c.sites, c.actor, id(c), b);
    return result.ok ? { ok: true, value: result.value.snag } : result;
  }),
  'snag.photo.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const tooLarge = (): Response =>
      problemResponse(
        { status: 413, title: 'Content Too Large', extensions: { field: 'body', reason: 'size' } },
        c.requestId,
      );
    if (Number(c.request.headers.get('content-length') ?? '0') > PHOTO_MAX_BYTES) return tooLarge();
    const bytes = new Uint8Array(await c.request.arrayBuffer());
    if (bytes.byteLength > PHOTO_MAX_BYTES) return tooLarge();
    const contentType = (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null;
    const result = await snags.uploadSnagPhoto(
      c.sites,
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
      contentType,
      bytes,
    );
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  // Fire permission in a customer's business (BC61, ADR 0121): a record, nothing waits for it.
  'workOrder.firePermission.get': siteRead(
    async (c) => firePermissions.readFirePermissionPage(await attachedDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'workOrder.firePermission.put': siteMutation((c, b) =>
    firePermissions.saveFirePermission(c.sites, c.actor, id(c), b),
  ),
  // Ground works and utility plans (BC27, ADR 0066): records only, no rule.
  'workOrder.groundWorks.get': siteRead(
    (c) => groundWorks.readGroundWorksPage(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'workOrder.groundWorks.put': siteMutation((c, b) =>
    groundWorks.saveGroundWorks(c.sites, c.actor, id(c), b),
  ),
  'workOrder.groundFindings.create': (c) =>
    withJson(c, async (body) => {
      const result = await groundWorks.recordFinding(c.sites, c.actor, id(c), body);
      // A replay answers 200 with the stored finding, so a resend from the outbox is safe.
      return respond(
        c,
        result,
        (value) => value.finding,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'groundFinding.report': siteMutation(async (c, b) => {
    const result = await groundWorks.reportFinding(c.sites, c.actor, id(c), b);
    return result.ok ? { ok: true, value: result.value.finding } : result;
  }),
  // The asbestos check before a job and a find during it (BC48, ADR 0096): records only.
  'workOrder.asbestos.get': siteRead(
    (c) => asbestosCheck.readAsbestosPage(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'workOrder.asbestos.put': siteMutation((c, b) =>
    asbestosCheck.saveAsbestosAnswer(c.sites, c.actor, id(c), b),
  ),
  'workOrder.asbestosRemoval.put': siteMutation((c, b) =>
    asbestosCheck.saveAsbestosRemoval(c.sites, c.actor, id(c), b),
  ),
  'workOrder.asbestosFinds.create': (c) =>
    withJson(c, async (body) => {
      const result = await asbestosCheck.recordAsbestosFind(c.sites, c.actor, id(c), body);
      return respond(
        c,
        result,
        (value) => value.find,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'groundFinding.asbestosOutcome': siteMutation((c, b) =>
    asbestosCheck.saveAsbestosOutcome(c.sites, c.actor, id(c), b),
  ),
  'groundFinding.photo.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const tooLarge = (): Response =>
      problemResponse(
        { status: 413, title: 'Content Too Large', extensions: { field: 'body', reason: 'size' } },
        c.requestId,
      );
    if (Number(c.request.headers.get('content-length') ?? '0') > PHOTO_MAX_BYTES) return tooLarge();
    const bytes = new Uint8Array(await c.request.arrayBuffer());
    if (bytes.byteLength > PHOTO_MAX_BYTES) return tooLarge();
    const contentType = (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null;
    const result = await groundWorks.uploadFindingPhoto(
      c.sites,
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
      contentType,
      bytes,
    );
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'groundFinding.photo.get': async (c) => {
    const result = await groundWorks.readFindingPhoto(
      c.sites,
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.photo.contentType,
      result.value.photo.sizeBytes,
      result.value.object.body,
    );
  },
  'snag.photo.get': async (c) => {
    const result = await snags.readSnagPhoto(c.sites, c.actor, id(c), c.params['photoId'] ?? '');
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.photo.contentType,
      result.value.photo.sizeBytes,
      result.value.object.body,
    );
  },
  'photoPolicy.get': siteRead(
    (c) => photos.getPhotoPolicy(c.sites, c.actor),
    (policy) => policy,
  ),
  'photoPolicy.update': siteMutation((c, b) => photos.updatePhotoPolicy(c.sites, c.actor, b)),
  'retentionPolicy.get': siteRead(
    (c) => retention.getRetentionPolicy(c.sites, c.actor),
    (policy) => policy,
  ),
  'rateLimitAlerts.get': siteRead(
    (c) =>
      rateLimitAlerts({ refusals: new D1RefusalStore(c.env.DB), clock: c.deps.clock }, c.actor),
    (alerts) => alerts,
  ),
  'retentionPolicy.update': siteMutation((c, b) =>
    retention.updateRetentionPolicy(c.sites, c.actor, b),
  ),
  'workOrder.materials.list': siteRead(
    (c) => listMaterials(c.sites, c.actor, id(c)),
    (list) => ({ materials: list }),
  ),
  'workOrder.deliveries': siteRead(
    (c) => purchases.deliveredForWorkOrder(c.sites, c.actor, id(c)),
    (lines) => ({ lines }),
  ),
  'workOrder.materials.book': (c) =>
    withJson(c, async (body) => {
      const result = await bookMaterial(c.sites, c.actor, id(c), body);
      // A replay answers 200 with the stored row, so a resent booking is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'workOrder.signatures.list': siteRead(
    (c) => listSignatures(c.sites, c.actor, id(c)),
    (list) => list,
  ),
  'workOrder.signature.email': (c) =>
    withJson(c, async (body) => {
      // The demo never e-mails anyone, whatever its configuration says.
      if (demoRestricted(c.demo)) return demoDisabled(c);
      const result = await emailSignature(
        c.sites,
        c.actor,
        id(c),
        c.params['signatureId'] ?? '',
        body,
      );
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'workOrder.signatures.sign': (c) =>
    withJson(c, async (body) => {
      const result = await signWorkOrder(c.sites, c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'workOrder.photos.list': siteRead(
    (c) => sharedPhotos.listPhotosWithShares(c.sites, c.actor, id(c)),
    (list) => ({ photos: list }),
  ),
  // Sharing with customers (BC18 slice 3) is unavailable wherever uploading is.
  'workOrder.photo.share': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    return respond(
      c,
      await sharedPhotos.sharePhoto(c.sites, c.actor, id(c), c.params['photoId'] ?? ''),
      (photo) => photo,
    );
  },
  'workOrder.photo.unshare': async (c) =>
    respond(
      c,
      await sharedPhotos.unsharePhoto(c.sites, c.actor, id(c), c.params['photoId'] ?? ''),
      (photo) => photo,
    ),
  'workOrder.photo.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    // Refuse an oversized body before reading it; the declared length is checked again on the bytes.
    const tooLarge = (): Response =>
      problemResponse(
        { status: 413, title: 'Content Too Large', extensions: { field: 'body', reason: 'size' } },
        c.requestId,
      );
    if (Number(c.request.headers.get('content-length') ?? '0') > PHOTO_MAX_BYTES) return tooLarge();
    const bytes = new Uint8Array(await c.request.arrayBuffer());
    if (bytes.byteLength > PHOTO_MAX_BYTES) return tooLarge();
    const contentType = (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null;
    const result = await photos.uploadPhoto(
      c.sites,
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
      contentType,
      bytes,
    );
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'workOrder.photo.get': async (c) => {
    const result = await photos.readPhoto(c.sites, c.actor, id(c), c.params['photoId'] ?? '');
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.photo.contentType,
      result.value.photo.sizeBytes,
      result.value.object.body,
    );
  },
  'plan.get': siteRead(
    (c) =>
      planning.planFor(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (plan) => plan,
  ),
  'plan.shifts.create': siteMutation((c, b) => planning.addShift(c.sites, c.actor, b), 201),
  'plan.shift.delete': siteRead(
    (c) => planning.removeShift(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'plan.absences.create': siteMutation((c, b) => planning.addAbsence(c.sites, c.actor, b), 201),
  'plan.absence.delete': siteRead(
    (c) => planning.removeAbsence(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'plan.publish': siteMutation((c, b) => planning.publishPlan(c.sites, c.actor, b), 201),
  'calendar.list': siteRead(
    (c) =>
      calendar.listCalendar(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (list) => ({ ...list }),
  ),
  'calendar.entries.add': siteMutation(
    (c, b) => calendar.addCalendarEntries(c.sites, c.actor, b),
    201,
  ),
  'calendar.entry.delete': siteRead(
    (c) => calendar.removeCalendarEntry(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'me.schedule': siteRead(
    (c) => planning.mySchedule(c.sites, c.actor),
    (schedule) => schedule,
  ),
  'me.absenceRequests': siteRead(
    (c) => absenceRequests.myAbsenceRequests(c.sites, c.actor),
    (mine) => mine,
  ),
  'me.absenceRequests.create': (c) =>
    withJson(c, async (body) => {
      const result = await absenceRequests.requestAbsence(c.sites, c.actor, body);
      // A replay answers 200 with the stored request, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'absenceRequests.list': siteRead(
    (c) => absenceRequests.openAbsenceRequests(c.sites, c.actor),
    (open) => open,
  ),
  'absenceRequest.get': siteRead(
    (c) => absenceRequests.getAbsenceRequest(c.sites, c.actor, id(c)),
    (request) => request,
  ),
  'absenceRequest.act': siteMutation((c, b) =>
    absenceRequests.actOnAbsenceRequest(c.sites, c.actor, id(c), b),
  ),
  'payrollMappings.list': siteRead(
    (c) => payroll.listPayrollMappings(c.sites, c.actor),
    (mappings) => ({ mappings }),
  ),
  'payrollMappings.create': (c) =>
    withJson(c, async (body) => {
      const result = await payroll.createPayrollMapping(c.sites, c.actor, body);
      // A replay answers 200 with the stored version, so a retried save is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'payrollWeek.get': siteRead(
    (c) =>
      payroll.payrollWeek(
        c.sites,
        c.actor,
        c.url.searchParams.get('week'),
        c.url.searchParams.get('version'),
      ),
    (week) => week,
  ),
  'payrollGiven.read': siteRead(
    (c) => readPayrollGiven(payrollGivenDeps(c), c.actor, c.url.searchParams),
    (value) => value,
  ),
  'payrollGiven.changes': siteRead(
    (c) => payrollChanges(payrollGivenDeps(c), c.actor),
    (value) => value,
  ),
  // Room for a year of a crew: each approval is about 140 bytes.
  'payrollGiven.mark': siteMutation(
    (c, body) => markPayrollGiven(payrollGivenDeps(c), c.actor, body),
    200,
    400_000,
  ),
  'payrollPolicy.get': siteRead(
    (c) => payroll.getPayrollPolicy(c.sites, c.actor),
    (policy) => policy,
  ),
  'payrollPolicy.update': siteMutation((c, b) => payroll.updatePayrollPolicy(c.sites, c.actor, b)),
  'companyChoices.get': siteRead(
    (c) => getCompanyChoices(choicesDeps(c), c.actor),
    (choices) => choices,
  ),
  'companyChoices.update': siteMutation((c, b) => updateCompanyChoices(choicesDeps(c), c.actor, b)),
  'dashboard.get': siteRead(
    (c) => dashboard(c.sites, c.actor),
    (figures) => figures,
  ),
  'legalKnowledge.read': async (c) => {
    if (c.actor === null)
      return problemResponse({ status: 401, title: 'Unauthorized' }, c.requestId);
    if (c.actor.role !== 'admin' || c.demo !== 'none')
      return problemResponse({ status: 403, title: 'Forbidden' }, c.requestId);
    if (!c.env.LEGAL_DB || !c.env.LEGAL_OBJECTS)
      return problemResponse({ status: 503, title: 'Legal knowledge unavailable' }, c.requestId);
    const response = await readLegalKnowledge(
      c.request,
      cloudflareLegalKnowledgeStore(c.env.LEGAL_DB, c.env.LEGAL_OBJECTS),
    );
    response.headers.set('x-request-id', c.requestId);
    return response;
  },
  'compliance.get': siteRead(
    (c) => complianceOverview(complianceDeps(c), c.actor, c.url.searchParams.get('date')),
    (overview) => overview,
  ),
  'me.compliance': siteRead(
    (c) => myDuties(complianceDeps(c), c.actor),
    (duties) => duties,
  ),
  'complianceEvidence.create': (c) =>
    withJson(c, async (body) => {
      const result = await keepEvaluation(complianceDeps(c), c.actor, body);
      // A replay answers 200 with the stored evaluation, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'complianceEvidence.status': siteMutation((c, b) =>
    recordEvidenceStatus(complianceDeps(c), c.actor, id(c), b),
  ),
  'compliancePolicy.get': siteRead(
    (c) => getCompliancePolicy(complianceDeps(c), c.actor),
    (policy) => policy,
  ),
  'compliancePolicy.update': siteMutation((c, b) =>
    updateCompliancePolicy(complianceDeps(c), c.actor, b),
  ),
  'me.workOrders': siteRead(
    (c) => workOrders.myWorkOrders(c.sites, c.actor),
    (orders) => ({ workOrders: orders }),
  ),
  'timesheets.export': async (context) => {
    const week = context.url.searchParams.get('week');
    const result = await timesheets.exportWeek(
      context.sites,
      context.actor,
      week,
      context.url.searchParams.get('approval'),
    );
    if (!result.ok) return failureResponse(result.failure, context.requestId);
    return new Response(result.value, {
      status: 200,
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': `attachment; filename="flie-timesheets-${week ?? 'week'}.csv"`,
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
        'x-request-id': context.requestId,
      },
    });
  },
  'worksite.official.get': siteRead(
    (c) => declarations.siteOfficialStatus(officialDeps(c), c.actor, id(c)),
    (status) => status,
  ),
  'worksite.declarations.create': siteMutation(
    (c, b) => declarations.createDeclaration(officialDeps(c), c.actor, id(c), b),
    201,
  ),
  'declaration.remove': siteMutation((c, b) =>
    declarations.removeDeclaration(officialDeps(c), c.actor, id(c), b),
  ),
  'officialIdentifiers.get': siteRead(
    async (c) => officialIds.officialIdentifiers(await idDeps(c), c.actor),
    (summary) => summary,
  ),
  'worker.nationalNumber.set': siteMutation(async (c, b) =>
    officialIds.setNationalNumber(await idDeps(c), c.actor, id(c), b),
  ),
  'worker.nationalNumber.remove': siteRead(
    async (c) => officialIds.removeNationalNumber(await idDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'employer.officialNumber.set': siteMutation(async (c, b) =>
    officialIds.setEmployerNumber(await idDeps(c), c.actor, id(c), b),
  ),
  'employer.officialNumber.remove': siteRead(
    async (c) => officialIds.removeEmployerNumber(await idDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.officialPlace.set': siteMutation(async (c, b) =>
    officialIds.setSitePlace(await idDeps(c), c.actor, id(c), b),
  ),
  'worksite.officialPlace.remove': siteRead(
    async (c) => officialIds.removeSitePlace(await idDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'officialDay.get': siteRead(
    (c) => declarations.officialDay(officialDeps(c), c.actor, c.url.searchParams.get('date')),
    (day) => day,
  ),
  'me.official': siteRead(
    (c) => declarations.myOfficialStatus(officialDeps(c), c.actor),
    (status) => status,
  ),
  'officialSubmissions.create': siteMutation((c, b) =>
    submitOfficialAttendance(officialDeps(c), c.actor, b),
  ),
  'officialSubmission.reconcile': siteMutation((c) =>
    reconcileSubmission(officialDeps(c), c.actor, id(c)),
  ),
  'vehicles.list': siteRead(
    (c) => vehicles.listVehicles(vehicleDeps(c), c.actor),
    (list) => ({ vehicles: list }),
  ),
  'vehicles.create': siteMutation(
    (c, b) => vehicles.createVehicle(vehicleDeps(c), c.actor, b),
    201,
  ),
  'vehicle.update': siteMutation((c, b) =>
    vehicles.updateVehicle(vehicleDeps(c), c.actor, id(c), b),
  ),
  'vehicle.assignments.create': siteMutation(
    (c, b) => vehicles.assignVehicle(vehicleDeps(c), c.actor, id(c), b),
    201,
  ),
  'vehicleAssignment.end': siteMutation((c, b) =>
    vehicles.endVehicleAssignment(vehicleDeps(c), c.actor, id(c), b),
  ),
  'me.vehicles': siteRead(
    (c) =>
      vehicles.myVehicles(
        {
          ...vehicleDeps(c),
          driverNote: {
            choices: new D1CompanyChoicesStore(c.env.DB),
            papers: new D1VehiclePaperStore(c.env.DB),
          },
        },
        c.actor,
      ),
    (value) => value,
  ),
  'me.trips.create': (c) =>
    withJson(c, async (body) => {
      const result = await vehicles.recordTrip(vehicleDeps(c), c.actor, body);
      // A replay answers 200 with the stored trip, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'trips.list': siteRead(
    (c) =>
      vehicles.listTrips(
        vehicleDeps(c),
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (list) => list,
  ),
  'trips.create': (c) =>
    withJson(c, async (body) => {
      const result = await vehicles.recordMissedTrip(vehicleDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'trip.get': siteRead(
    (c) => vehicles.getTrip(vehicleDeps(c), c.actor, id(c)),
    (trip) => trip,
  ),
  'trip.corrections.create': (c) =>
    withJson(c, async (body) => {
      const result = await vehicles.correctTrip(vehicleDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'lowEmissionZones.list': siteRead(
    (c) => zones.listZones(zoneDeps(c), c.actor),
    (list) => ({ zones: list }),
  ),
  'lowEmissionZones.create': siteMutation((c, b) => zones.createZone(zoneDeps(c), c.actor, b), 201),
  'lowEmissionZone.update': siteMutation((c, b) =>
    zones.updateZone(zoneDeps(c), c.actor, id(c), b),
  ),
  'lowEmissionZone.rules.create': siteMutation(
    (c, b) => zones.addRule(zoneDeps(c), c.actor, id(c), b),
    201,
  ),
  'worksite.lowEmissionZone.set': siteMutation((c, b) =>
    zones.setSiteZone(zoneDeps(c), c.actor, id(c), b),
  ),
  'lowEmissionExceptions.list': siteRead(
    (c) =>
      zones.listExceptions(
        zoneDeps(c),
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (list) => ({ exceptions: list }),
  ),
  'lowEmissionExceptions.create': (c) =>
    withJson(c, async (body) => {
      const result = await zones.keepPlan(zoneDeps(c), c.actor, body);
      // A replay answers 200 with the stored exception, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'lowEmissionDayPasses.list': siteRead(
    (c) =>
      zones.listDayPasses(
        zoneDeps(c),
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (list) => ({ dayPasses: list }),
  ),
  'lowEmissionDayPasses.create': (c) =>
    withJson(c, async (body) => {
      const result = await zones.recordDayPass(zoneDeps(c), c.actor, body);
      // A replay answers 200 with the stored pass, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'lowEmissionDayPass.withdraw': siteMutation((c, b) =>
    zones.withdrawDayPass(zoneDeps(c), c.actor, id(c), b),
  ),
  'lowEmissionDerogations.list': siteRead(
    (c) =>
      zones.listDerogations(
        zoneDeps(c),
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (list) => ({ derogations: list }),
  ),
  'lowEmissionDerogations.create': (c) =>
    withJson(c, async (body) => {
      const result = await zones.recordDerogation(zoneDeps(c), c.actor, body);
      // A replay answers 200 with the stored derogation, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'lowEmissionDerogation.withdraw': siteMutation((c, b) =>
    zones.withdrawDerogation(zoneDeps(c), c.actor, id(c), b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Low-emission zones (BC21, ADR 0035). */
function zoneDeps(c: Context): zones.ZoneDeps {
  return {
    zones: new D1LowEmissionStore(c.env.DB),
    clock: c.sites.clock,
    random: c.sites.random,
    companyTimeZone: c.sites.companyTimeZone,
  };
}

/** Site permits (BC16, ADR 0036). */
function sitePermitDeps(c: Context): sitePermits.SitePermitDeps {
  return { ...c.sites, permits: new D1SitePermitStore(c.env.DB) };
}

/** With the installation's key, for the permit itself (ADR 0167). */
async function permitFileDeps(c: Context): Promise<sitePermits.PermitFileDeps> {
  return { ...sitePermitDeps(c), sealer: await recordSealer(c.env) };
}

const SITE_PERMIT_HANDLERS = {
  'sitePermits.list': siteRead(
    (c) =>
      sitePermits.listSitePermits(sitePermitDeps(c), c.actor, c.url.searchParams.get('worksiteId')),
    (value) => value,
  ),
  'sitePermits.create': (c) =>
    withJson(c, async (body) => {
      const result = await sitePermits.addSitePermit(sitePermitDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'sitePermit.update': siteMutation((c, b) =>
    sitePermits.updateSitePermit(sitePermitDeps(c), c.actor, id(c), b),
  ),
  'sitePermit.remove': siteMutation((c, b) =>
    sitePermits.removeSitePermit(sitePermitDeps(c), c.actor, id(c), b),
  ),
  'sitePermit.file.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const bytes = await uploadedBytes(c, PERMIT_FILE_MAX_BYTES);
    if (bytes instanceof Response) return bytes;
    const deps = await permitFileDeps(c);
    const result = await sitePermits.storePermitFile(deps, c.actor, id(c), bytes);
    return respond(c, result, (value) => value);
  },
  // Downloaded, never shown in Flie's own origin: a PDF from outside may hold anything.
  'sitePermit.file.get': async (c) => {
    const result = await sitePermits.readPermitFile(await permitFileDeps(c), c.actor, id(c));
    if (!result.ok) return respond(c, result, () => null);
    const { value } = result;
    const response = photoResponse(c, 'application/pdf', value.byteLength, value);
    response.headers.set('content-disposition', 'attachment; filename="permit.pdf"');
    response.headers.set('content-security-policy', "default-src 'none'; sandbox");
    return response;
  },
  'sitePermit.file.remove': siteRead(
    (c) => sitePermits.removePermitFile(sitePermitDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'me.sitePermits': siteRead(
    (c) =>
      sitePermits.listMySitePermits(
        sitePermitDeps(c),
        c.actor,
        c.url.searchParams.get('worksiteId'),
      ),
    (value) => value,
  ),
  'sitePermitSettings.get': siteRead(
    (c) =>
      sitePermits.getSitePermitSettings(
        sitePermitDeps(c),
        c.actor,
        // A demo never sends, whatever its configuration says (ADR 0052).
        demoRestricted(c.demo) ? 'demo' : c.sites.mail === null ? 'not-configured' : 'configured',
      ),
    (value) => value,
  ),
  'sitePermitReminders.list': siteRead(
    (c) => sitePermits.listPermitReminders(sitePermitDeps(c), c.actor),
    (value) => value,
  ),
  'sitePermitSettings.update': siteMutation((c, b) =>
    sitePermits.updateSitePermitSettings(sitePermitDeps(c), c.actor, b),
  ),
  // The ready-to-start check's reads for one day (BC11, ADR 0032 amendment).
  'readyCheck.get': siteRead(
    (c) =>
      readyCheckInputs(
        {
          ...c.sites,
          permits: new D1SitePermitStore(c.env.DB),
          welcome: new D1WelcomeStore(c.env.DB),
          coordination: new D1SiteCoordinationStore(c.env.DB),
          choices: new D1CompanyChoicesStore(c.env.DB),
          products: new D1HazardousProductStore(c.env.DB),
          condition: new D1SiteConditionStore(c.env.DB),
          contractChecks: new D1ContractCheckStore(c.env.DB),
          facilities: new D1SiteFacilitiesStore(c.env.DB),
          power: d1ReadyPower(c.env.DB),
          devices: new D1InstalledDeviceStore(c.env.DB),
          apprentices: apprenticeStore(c.env.DB),
          papers: new D1EngagementPapers(c.env.DB, () => recordSealer(c.env)),
          risks: riskStore(c),
        },
        c.actor,
        c.url.searchParams.get('date'),
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** A new worker's welcome and an agency worker's workstation sheet (BC44, ADR 0065). */
function firstAidDeps(c: Context): FirstAidCardDeps {
  return { card: new D1FirstAidCardStore(c.env.DB), clock: c.sites.clock };
}

function welcomeDeps(c: Context): welcome.WelcomeDeps {
  return { ...c.sites, welcome: new D1WelcomeStore(c.env.DB) };
}

const WELCOME_HANDLERS = {
  'firstAidCard.get': siteRead(
    (c) => getFirstAidCard(firstAidDeps(c), c.actor),
    (card) => card,
  ),
  'firstAidCard.update': siteMutation((c, b) => updateFirstAidCard(firstAidDeps(c), c.actor, b)),
  'engagement.welcome.get': siteRead(
    (c) => welcome.readEngagementWelcome(welcomeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'welcomeRecords.create': (c) =>
    withJson(c, async (body) => {
      const result = await welcome.recordWelcome(welcomeDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'welcomeRecord.remove': siteMutation((c, b) =>
    welcome.withdrawWelcome(welcomeDeps(c), c.actor, id(c), b),
  ),
  'workstationSheet.save': siteMutation((c, b) =>
    welcome.saveWorkstationSheet(welcomeDeps(c), c.actor, id(c), b),
  ),
  'workstationSheet.remove': siteMutation((c, b) =>
    welcome.removeWorkstationSheet(welcomeDeps(c), c.actor, id(c), b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Itemised quotations (B1, ADR 0067); administrators only. */
function quotationDeps(c: Context): quotations.QuotationDeps {
  return {
    quotations: new D1QuotationStore(c.env.DB),
    taxCodes: c.sites.taxCodes,
    sites: c.sites.store,
    choices: new D1CompanyChoicesStore(c.env.DB),
    companyTimeZone: c.sites.companyTimeZone,
    clock: c.sites.clock,
    newId: () => crypto.randomUUID(),
  };
}

/** The dates of a public tender (BC58, ADR 0126); administrators only. */
function tenderDeps(c: Context): tenders.TenderDeps {
  return {
    tenders: new D1TenderStore(c.env.DB),
    quotations: new D1QuotationStore(c.env.DB),
    clock: c.sites.clock,
  };
}

/** Extra work a customer approves (BC10, BC18, ADR 0163), for the office and the customer. */
const extraDeps = (c: Context): quotationExtras.CustomerExtraDeps => ({
  ...c.sites,
  extras: new D1QuotationExtraStore(c.env.DB),
  quotations: new D1QuotationStore(c.env.DB),
  customerAccess: customerAccess(c.env.DB),
});

const defectDeps = (c: Context): customerDefects.CustomerDefectDeps => ({
  ...c.sites,
  defects: new D1CustomerDefectStore(c.env.DB),
  customerAccess: customerAccess(c.env.DB),
  fileSealer: () => recordSealer(c.env),
});

/** The handover file shared with a project's customers (BC40, BC18, ADR 0164). */
const handoverDeps = (c: Context): handoverShares.CustomerHandoverDeps => ({
  ...c.sites,
  handovers: new D1HandoverShareStore(c.env.DB),
  attached: new D1AttachedFileStore(c.env.DB),
  customerAccess: customerAccess(c.env.DB),
});

/** A customer's renovation loan, stored encrypted (BC83, ADR 0148); administrators only. */
const loanDeps = async (c: Context): Promise<renovationLoans.RenovationLoanDeps> => ({
  ...c.sites,
  loans: new D1RenovationLoanStore(c.env.DB),
  quotations: new D1QuotationStore(c.env.DB),
  sealer: await recordSealer(c.env),
});

/** Private-customer contract checks (BC24, ADR 0087); administrators only. */
function contractCheckDeps(c: Context): contractChecks.ContractCheckDeps {
  return {
    checks: new D1ContractCheckStore(c.env.DB),
    quotations: new D1QuotationStore(c.env.DB),
    clock: c.sites.clock,
  };
}

/** Renovation premium sheet of an invoice (BC17, ADR 0088); administrators only. */
function premiumSheetDeps(c: Context): premiumSheets.PremiumSheetDeps {
  return {
    premiums: new D1PremiumSheetStore(c.env.DB),
    choices: c.sites.choices,
    clock: c.sites.clock,
  };
}

const QUOTATION_HANDLERS = {
  'invoice.premiumSheet.get': siteRead(
    (c) => premiumSheets.getPremiumSheet(premiumSheetDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'invoice.premiumSheet.save': siteMutation((c, b) =>
    premiumSheets.savePremiumSheet(premiumSheetDeps(c), c.actor, id(c), b),
  ),
  'invoice.premiumStatements.issue': (c) =>
    withJson(c, async (body) => {
      const deps = premiumSheetDeps(c);
      const result = await premiumSheets.issuePremiumStatement(deps, c.actor, id(c), body);
      return respond(
        c,
        result,
        (value) => value.statement,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'tenders.list': siteRead(
    (c) => tenders.listTenders(tenderDeps(c), c.actor),
    (value) => value,
  ),
  'quotation.tender.get': siteRead(
    (c) => tenders.getTender(tenderDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotation.tender.save': siteMutation((c, b) =>
    tenders.saveTender(tenderDeps(c), c.actor, id(c), b),
  ),
  'quotation.tender.remove': siteRead(
    (c) => tenders.removeTender(tenderDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotation.extra.get': siteRead(
    (c) => quotationExtras.getExtra(extraDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotation.extra.save': siteMutation((c, b) =>
    quotationExtras.saveExtra(extraDeps(c), c.actor, id(c), b),
  ),
  'quotation.extra.remove': siteRead(
    (c) => quotationExtras.removeExtra(extraDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotationRevision.approveOnPaper': siteMutation((c, b) =>
    quotationExtras.approveOnPaper(extraDeps(c), c.actor, id(c), b),
  ),
  'project.handoverShares.list': siteRead(
    (c) => handoverShares.listHandoverShares(handoverDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.handoverShares.create': (c) =>
    withJson(
      c,
      async (body) => {
        const result = await handoverShares.shareHandover(handoverDeps(c), c.actor, id(c), body);
        return respond(
          c,
          result,
          (value) => value.share,
          result.ok && result.value.replayed ? 200 : 201,
        );
      },
      // The lines themselves, and the JSON around them.
      handoverShares.SHARE_MAX_BYTES + 100_000,
    ),
  'handoverShare.withdraw': siteRead(
    (c) => handoverShares.withdrawHandover(handoverDeps(c), c.actor, id(c)),
    (value) => value.share,
  ),
  'quotation.renovationLoan.get': siteRead(
    async (c) => renovationLoans.getRenovationLoan(await loanDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotation.renovationLoan.save': siteMutation(async (c, b) =>
    renovationLoans.saveRenovationLoan(await loanDeps(c), c.actor, id(c), b),
  ),
  'quotation.renovationLoan.remove': siteRead(
    async (c) => renovationLoans.removeRenovationLoan(await loanDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotation.contractChecks.get': siteRead(
    (c) => contractChecks.getContractChecks(contractCheckDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'openWithdrawals.list': siteRead(
    (c) => contractChecks.listOpenWithdrawals({ ...c.sites, ...contractCheckDeps(c) }, c.actor),
    (value) => value,
  ),
  'quotation.contractChecks.save': siteMutation((c, b) =>
    contractChecks.saveContractChecks(contractCheckDeps(c), c.actor, id(c), b),
  ),
  'liabilityInsurance.get': siteRead(
    (c) => contractChecks.getLiabilityInsurance(contractCheckDeps(c), c.actor),
    (value) => value,
  ),
  'liabilityInsurance.save': siteMutation((c, b) =>
    contractChecks.saveLiabilityInsurance(contractCheckDeps(c), c.actor, b),
  ),
  'taxCodes.list': siteRead(
    (c) => taxCodes.listTaxCodes(c.sites, c.actor),
    (value) => value,
  ),
  'taxCodes.create': (c) =>
    withJson(c, async (body) => {
      const result = await taxCodes.addTaxCode(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'taxCode.update': siteMutation((c, b) => taxCodes.updateTaxCode(c.sites, c.actor, id(c), b)),
  'quotations.list': siteRead(
    (c) => quotations.listQuotations(quotationDeps(c), c.actor),
    (value) => value,
  ),
  'quotations.create': (c) =>
    withJson(c, async (body) => {
      const result = await quotations.addQuotation(quotationDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'quotation.get': siteRead(
    (c) => quotations.getQuotation(quotationDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotation.revisions.create': (c) =>
    withJson(c, async (body) => {
      const result = await quotations.amendQuotation(quotationDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'quotationRevision.save': siteMutation(
    (c, b) => quotations.saveDraft(quotationDeps(c), c.actor, id(c), b),
    200,
    MAX_LINES_JSON_BYTES,
  ),
  'quotationRevision.move': siteMutation((c, b) =>
    quotations.moveRevision(quotationDeps(c), c.actor, id(c), b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Lending notes (BC26, ADR 0047 amendment); administrators only. */
function lendingNoteDeps(c: Context): lendingNotes.LendingNoteDeps {
  return { notes: new D1LendingNoteStore(c.env.DB), sites: c.sites.store, clock: c.sites.clock };
}

const LENDING_NOTE_HANDLERS = {
  'lendingNotes.list': siteRead(
    (c) => lendingNotes.listLendingNotes(lendingNoteDeps(c), c.actor),
    (value) => value,
  ),
  'lendingNotes.create': (c) =>
    withJson(c, async (body) => {
      const result = await lendingNotes.addLendingNote(lendingNoteDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'lendingNote.update': siteMutation((c, b) =>
    lendingNotes.updateLendingNote(lendingNoteDeps(c), c.actor, id(c), b),
  ),
  'lendingNote.remove': siteMutation((c, b) =>
    lendingNotes.removeLendingNote(lendingNoteDeps(c), c.actor, id(c), b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** A vehicle's papers (BC45, ADR 0049); the reminder period is the site permits' (ADR 0036). */
function vehiclePaperDeps(c: Context): vehiclePapers.VehiclePaperDeps {
  const permits = new D1SitePermitStore(c.env.DB);
  return {
    papers: new D1VehiclePaperStore(c.env.DB),
    reminders: new D1VehiclePaperReminderStore(c.env.DB),
    vehicles: new D1VehicleStore(c.env.DB),
    reminderDays: async () => (await permits.settings())?.reminderDays ?? null,
    clock: c.sites.clock,
  };
}

const tachographDeps = (c: Context): tachographs.TachographDeps => ({
  ...c.sites,
  vehicles: new D1VehicleStore(c.env.DB),
  tachographs: new D1TachographStore(c.env.DB),
});

const VEHICLE_PAPER_HANDLERS = {
  // Tachographs (BC119, ADR 0248); drivers' cards are an encrypted register of their own.
  'tachographs.list': siteRead(
    (c) => tachographs.listTachographs(tachographDeps(c), c.actor),
    (value) => value,
  ),
  'vehicle.tachograph.save': siteMutation((c, b) =>
    tachographs.saveTachograph(tachographDeps(c), c.actor, id(c), b),
  ),
  'vehiclePapers.list': siteRead(
    (c) => vehiclePapers.listVehiclePapers(vehiclePaperDeps(c), c.actor),
    (value) => value,
  ),
  'vehiclePapers.create': (c) =>
    withJson(c, async (body) => {
      const result = await vehiclePapers.addVehiclePaper(vehiclePaperDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'vehiclePaper.update': siteMutation((c, b) =>
    vehiclePapers.updateVehiclePaper(vehiclePaperDeps(c), c.actor, id(c), b),
  ),
  'vehiclePaper.remove': siteMutation((c, b) =>
    vehiclePapers.removeVehiclePaper(vehiclePaperDeps(c), c.actor, id(c), b),
  ),
  'vehiclePaperReminders.list': siteRead(
    (c) => vehiclePapers.listVehiclePaperReminders(vehiclePaperDeps(c), c.actor),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Prior notice and safety coordination facts per site (BC23, ADR 0046). */
function siteCoordinationDeps(c: Context): siteCoordination.SiteCoordinationDeps {
  return { ...c.sites, coordination: new D1SiteCoordinationStore(c.env.DB) };
}

const SITE_COORDINATION_HANDLERS = {
  'worksite.coordination.get': siteRead(
    (c) => siteCoordination.readSiteCoordination(siteCoordinationDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.coordination.set': siteMutation((c, b) =>
    siteCoordination.saveSiteCoordination(siteCoordinationDeps(c), c.actor, id(c), b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Risk assessments and toolbox talks per site, as references (BC37, ADR 0089). */
function siteSafetyRecordDeps(c: Context): siteSafetyRecords.SiteSafetyRecordDeps {
  return { ...c.sites, safetyRecords: new D1SiteSafetyRecordStore(c.env.DB) };
}

function equipmentDeps(c: Context): equipmentInspections.EquipmentInspectionDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    equipment: new D1EquipmentInspectionStore(c.env.DB),
  };
}

/** The routes of one office register: list, add, change and remove. */
const registerRoutes = (
  spec: RegisterSpec,
): Readonly<Record<'list' | 'add' | 'update' | 'remove', Handler>> => ({
  list: siteRead(
    (c) => officeRegisters.listRegister(officeDeps(c), c.actor, spec),
    (value) => value,
  ),
  add: ((c) =>
    withJson(c, async (body) => {
      const result = await officeRegisters.addToRegister(officeDeps(c), c.actor, spec, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    })) satisfies Handler,
  update: siteMutation((c, b) =>
    officeRegisters.changeInRegister(officeDeps(c), c.actor, spec, id(c), b),
  ),
  remove: siteRead(
    (c) => officeRegisters.removeFromRegister(officeDeps(c), c.actor, spec, id(c)),
    (value) => value,
  ),
});

function officeDeps(c: Context): officeRegisters.OfficeRegisterDeps {
  return { ...c.sites, registers: new D1OfficeRegisterStore(c.env.DB) };
}
const damageDeps = (c: Context): damagePhotos.DamagePhotoDeps => ({
  ...officeDeps(c),
  ...c.sites,
  damage: new D1DamagePhotoStore(c.env.DB),
});

const companyPapersRoutes = registerRoutes(REGISTERS.companyPapers);
const paperCopiesRoutes = registerRoutes(REGISTERS.paperCopies);
const officeTasksRoutes = registerRoutes(REGISTERS.officeTasks);
const officeLineDaysRoutes = registerRoutes(REGISTERS.officeLineDays);
const officeTicksRoutes = registerRoutes(REGISTERS.officeTicks);
const toolsRoutes = registerRoutes(REGISTERS.tools);
const workerItemsRoutes = registerRoutes(REGISTERS.workerItems);
const damageFilesRoutes = registerRoutes(REGISTERS.damageFiles);
const vehicleLoadsRoutes = registerRoutes(REGISTERS.vehicleLoads);
const vehicleCostsRoutes = registerRoutes(REGISTERS.vehicleCosts);
const ownPremisesRoutes = registerRoutes(REGISTERS.ownPremises);
const premiseChecksRoutes = registerRoutes(REGISTERS.premiseChecks);
const payLinesRoutes = registerRoutes(REGISTERS.payLines);
const payDaysRoutes = registerRoutes(REGISTERS.payDays);
const headcountTicksRoutes = registerRoutes(REGISTERS.headcountTicks);
const firePartsRoutes = registerRoutes(REGISTERS.fireParts);
const fireDrillsRoutes = registerRoutes(REGISTERS.fireDrills);
const termRequestsRoutes = registerRoutes(REGISTERS.termRequests);
const projectReferencesRoutes = registerRoutes(REGISTERS.projectReferences);
const referenceDeps = (c: Context): projectReferences.ProjectReferenceDeps => ({
  clock: c.sites.clock,
  references: new D1ProjectReferenceStore(c.env.DB),
});
const vehicleCardsRoutes = registerRoutes(REGISTERS.vehicleCards);
const heatPumpModelsRoutes = registerRoutes(REGISTERS.heatPumpModels);
const dustKindsRoutes = registerRoutes(REGISTERS.dustKinds);
const workRulesCopiesRoutes = registerRoutes(REGISTERS.workRulesCopies);
const workRulesChangesRoutes = registerRoutes(REGISTERS.workRulesChanges);
const workRulesItemsRoutes = registerRoutes(REGISTERS.workRulesItems);
const preventionNoticesRoutes = registerRoutes(REGISTERS.preventionNotices);
const preventionServiceYearsRoutes = registerRoutes(REGISTERS.preventionServiceYears);
const equipmentAbroadRoutes = registerRoutes(REGISTERS.equipmentAbroad);

/** The office's plain registers (BC67, BC72, BC73 and BC78, ADRs 0137 to 0140). */
const OFFICE_HANDLERS = {
  'companyPapers.list': companyPapersRoutes.list,
  'companyPapers.add': companyPapersRoutes.add,
  'companyPaper.update': companyPapersRoutes.update,
  'companyPaper.remove': companyPapersRoutes.remove,
  'paperCopies.list': paperCopiesRoutes.list,
  'paperCopies.add': paperCopiesRoutes.add,
  'paperCopy.update': paperCopiesRoutes.update,
  'paperCopy.remove': paperCopiesRoutes.remove,
  'officeTasks.list': officeTasksRoutes.list,
  'officeTasks.add': officeTasksRoutes.add,
  'officeTask.update': officeTasksRoutes.update,
  'officeTask.remove': officeTasksRoutes.remove,
  'officeLineDays.list': officeLineDaysRoutes.list,
  'officeLineDays.add': officeLineDaysRoutes.add,
  'officeLineDay.update': officeLineDaysRoutes.update,
  'officeLineDay.remove': officeLineDaysRoutes.remove,
  'officeTicks.list': officeTicksRoutes.list,
  'officeTicks.add': officeTicksRoutes.add,
  'officeTick.update': officeTicksRoutes.update,
  'officeTick.remove': officeTicksRoutes.remove,
  'tools.list': toolsRoutes.list,
  'tools.add': toolsRoutes.add,
  'tool.places': siteRead(
    (c) => officeRegisters.listToolPlaces(officeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.tools': siteRead(
    (c) => officeRegisters.listSiteTools(officeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'tool.update': toolsRoutes.update,
  'tool.remove': toolsRoutes.remove,
  'workerItems.list': workerItemsRoutes.list,
  'workerItems.add': workerItemsRoutes.add,
  'workerItem.update': workerItemsRoutes.update,
  'workerItem.remove': workerItemsRoutes.remove,
  'damageFiles.list': damageFilesRoutes.list,
  'damageFiles.add': damageFilesRoutes.add,
  'damageFile.update': damageFilesRoutes.update,
  'vehicleLoads.list': vehicleLoadsRoutes.list,
  'vehicleLoads.add': vehicleLoadsRoutes.add,
  'vehicleLoad.update': vehicleLoadsRoutes.update,
  'vehicleLoad.remove': vehicleLoadsRoutes.remove,
  'equipmentAbroad.list': equipmentAbroadRoutes.list,
  'equipmentAbroad.add': equipmentAbroadRoutes.add,
  'equipmentAbroad.update': equipmentAbroadRoutes.update,
  'equipmentAbroad.remove': equipmentAbroadRoutes.remove,
  'vehicleCosts.list': vehicleCostsRoutes.list,
  'vehicleCosts.add': vehicleCostsRoutes.add,
  'vehicleCost.update': vehicleCostsRoutes.update,
  'vehicleCost.remove': vehicleCostsRoutes.remove,
  'ownPremises.list': ownPremisesRoutes.list,
  'ownPremises.add': ownPremisesRoutes.add,
  'ownPremise.update': ownPremisesRoutes.update,
  'ownPremise.remove': ownPremisesRoutes.remove,
  'premiseChecks.list': premiseChecksRoutes.list,
  'premiseChecks.add': premiseChecksRoutes.add,
  'premiseCheck.update': premiseChecksRoutes.update,
  'premiseCheck.remove': premiseChecksRoutes.remove,
  'payLines.list': payLinesRoutes.list,
  'payLines.add': payLinesRoutes.add,
  'payLine.update': payLinesRoutes.update,
  'payLine.remove': payLinesRoutes.remove,
  'payDays.list': payDaysRoutes.list,
  'payDays.add': payDaysRoutes.add,
  'payDay.update': payDaysRoutes.update,
  'payDay.remove': payDaysRoutes.remove,
  'headcountTicks.list': headcountTicksRoutes.list,
  'headcountTicks.add': headcountTicksRoutes.add,
  'headcountTick.update': headcountTicksRoutes.update,
  'headcountTick.remove': headcountTicksRoutes.remove,
  'fireParts.list': firePartsRoutes.list,
  'fireParts.add': firePartsRoutes.add,
  'firePart.update': firePartsRoutes.update,
  'firePart.remove': firePartsRoutes.remove,
  'fireDrills.list': fireDrillsRoutes.list,
  'fireDrills.add': fireDrillsRoutes.add,
  'fireDrill.update': fireDrillsRoutes.update,
  'fireDrill.remove': fireDrillsRoutes.remove,
  'termRequests.list': termRequestsRoutes.list,
  'termRequests.add': termRequestsRoutes.add,
  'termRequest.update': termRequestsRoutes.update,
  'termRequest.remove': termRequestsRoutes.remove,
  'projectReferences.list': projectReferencesRoutes.list,
  'projectReferences.add': projectReferencesRoutes.add,
  'projectReference.update': projectReferencesRoutes.update,
  'projectReference.remove': projectReferencesRoutes.remove,
  'projectReferences.finished': siteRead(
    (c) => projectReferences.listFinishedProjects(referenceDeps(c), c.actor),
    (value) => value,
  ),
  'project.referenceAnswer.save': siteMutation((c, b) =>
    projectReferences.answerReference(referenceDeps(c), c.actor, id(c), b),
  ),
  'vehicleCards.list': vehicleCardsRoutes.list,
  'vehicleCards.add': vehicleCardsRoutes.add,
  'vehicleCard.update': vehicleCardsRoutes.update,
  'vehicleCard.remove': vehicleCardsRoutes.remove,
  'heatPumpModels.list': heatPumpModelsRoutes.list,
  'heatPumpModels.add': heatPumpModelsRoutes.add,
  'heatPumpModel.update': heatPumpModelsRoutes.update,
  'heatPumpModel.remove': heatPumpModelsRoutes.remove,
  'dustKinds.list': dustKindsRoutes.list,
  'dustKinds.add': dustKindsRoutes.add,
  'dustKind.update': dustKindsRoutes.update,
  'dustKind.remove': dustKindsRoutes.remove,
  'workRulesCopies.list': workRulesCopiesRoutes.list,
  'workRulesCopies.add': workRulesCopiesRoutes.add,
  'workRulesCopy.update': workRulesCopiesRoutes.update,
  'workRulesCopy.remove': workRulesCopiesRoutes.remove,
  'workRulesChanges.list': workRulesChangesRoutes.list,
  'workRulesChanges.add': workRulesChangesRoutes.add,
  'workRulesChange.update': workRulesChangesRoutes.update,
  'workRulesChange.remove': workRulesChangesRoutes.remove,
  'workRulesItems.list': workRulesItemsRoutes.list,
  'workRulesItems.add': workRulesItemsRoutes.add,
  'workRulesItem.update': workRulesItemsRoutes.update,
  'workRulesItem.remove': workRulesItemsRoutes.remove,
  'preventionNotices.list': preventionNoticesRoutes.list,
  'preventionNotices.add': preventionNoticesRoutes.add,
  'preventionNotice.update': preventionNoticesRoutes.update,
  'preventionNotice.remove': preventionNoticesRoutes.remove,
  'preventionServiceYears.list': preventionServiceYearsRoutes.list,
  'preventionServiceYears.add': preventionServiceYearsRoutes.add,
  'preventionServiceYear.update': preventionServiceYearsRoutes.update,
  'preventionServiceYear.remove': preventionServiceYearsRoutes.remove,
  // Its photos go first.
  'damageFile.remove': siteRead(
    (c) => damagePhotos.removeDamageFile(damageDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'damageFile.photos': siteRead(
    (c) => damagePhotos.listDamagePhotos(damageDeps(c), c.actor, id(c)),
    (photos) => ({ photos }),
  ),
  'damageFile.photo.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const bytes = await uploadedBytes(c, PHOTO_MAX_BYTES);
    if (bytes instanceof Response) return bytes;
    const contentType = (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null;
    const result = await damagePhotos.storeDamagePhoto(
      damageDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
      contentType,
      bytes,
    );
    return respond(c, result, (value) => value);
  },
  'damageFile.photo.get': async (c) => {
    const result = await damagePhotos.readDamagePhoto(
      damageDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    const { photo, object } = result.value;
    return photoResponse(c, photo.contentType, photo.sizeBytes, object.body);
  },
  'damageFile.photo.remove': siteRead(
    (c) => damagePhotos.removeDamagePhoto(damageDeps(c), c.actor, id(c), c.params['photoId'] ?? ''),
    (value) => value,
  ),
  'headcount.get': siteRead(
    (c) => officeRegisters.headcount(officeDeps(c), c.actor),
    (value) => value,
  ),
  'officeDue.get': siteRead(
    (c) => officeRegisters.officeDue(officeDeps(c), c.actor),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

function accidentDeps(c: Context): accidentLog.AccidentDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    accidents: new D1AccidentStore(c.env.DB, () => recordSealer(c.env)),
  };
}

/** The log of accidents and first aid, while the company keeps one (BC37, ADR 0112). */
const ACCIDENT_HANDLERS = {
  'accidents.list': siteRead(
    (c) => accidentLog.listAccidents(accidentDeps(c), c.actor),
    (value) => value,
  ),
  'accidents.add': (c) =>
    withJson(c, async (body) => {
      const result = await accidentLog.addAccident(accidentDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'accident.update': siteMutation((c, b) =>
    accidentLog.updateAccident(accidentDeps(c), c.actor, id(c), b),
  ),
  'accident.remove': siteRead(
    (c) => accidentLog.removeAccident(accidentDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

const siteReportDeps = (c: Context): siteReports.SiteReportDeps => ({
  ...officeDeps(c),
  ...accidentDeps(c),
  reports: new D1SiteReportStore(c.env.DB),
  crewMessages: new D1CrewMessageStore(c.env.DB),
});

/** Accidents, damage and theft a supervisor enters from the site (BC37, BC73, ADR 0200). */
const SITE_REPORT_HANDLERS = {
  'siteReports.list': siteRead(
    (c) => siteReports.listSiteReports(siteReportDeps(c), c.actor),
    (value) => value,
  ),
  'worksite.report.form': siteRead(
    (c) =>
      siteReports.siteReportForm(siteReportDeps(c), c.actor, id(c), c.url.searchParams.get('day')),
    (value) => value,
  ),
  'worksite.report.add': (c) =>
    withJson(c, async (body) => {
      const result = await siteReports.addSiteReport(siteReportDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
} satisfies Partial<Record<RouteId, Handler>>;

function deviceDeps(c: Context): installedDevices.InstalledDeviceDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    devices: new D1InstalledDeviceStore(c.env.DB),
  };
}

/** Installed devices and the installer's notices, while the company records them (BC56). */
const INSTALLED_DEVICE_HANDLERS = {
  'workOrder.devices.list': siteRead(
    (c) => installedDevices.readOrderDevices(deviceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'workOrder.devices.add': (c) =>
    withJson(c, async (body) => {
      const result = await installedDevices.addDevice(deviceDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'device.update': siteMutation((c, b) =>
    installedDevices.updateDevice(deviceDeps(c), c.actor, id(c), b),
  ),
  'device.remove': siteRead(
    (c) => installedDevices.removeDevice(deviceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'installerNotices.list': siteRead(
    (c) => installedDevices.listNoticeDevices(deviceDeps(c), c.actor),
    (value) => value,
  ),
  'installerNotices.markSent': siteMutation((c, b) =>
    installedDevices.markDevicesSent(deviceDeps(c), c.actor, b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Most attendance lines of one training are about 120 bytes each. */
const MAX_TRAINING_BYTES = 80_000;

const sickPayDeps = (c: Context): officeRecords.OfficeRecordDeps<SickPayClaim> => ({
  ...c.sites,
  records: sickPayClaimStore(c.env.DB),
});
const leaveDeps = (c: Context): officeRecords.LeaveYearDeps => ({
  ...c.sites,
  records: leaveAllowanceStore(c.env.DB),
  engagements: ownEngagements(c.env.DB),
});
const trainingDeps = (c: Context): officeRecords.OfficeRecordDeps<Training> => ({
  ...c.sites,
  records: new D1TrainingStore(c.env.DB),
});
const apprenticeDeps = (c: Context): officeRecords.OfficeRecordDeps<Apprentice> => ({
  ...c.sites,
  records: apprenticeStore(c.env.DB),
});

/** Adds a record of a register: 201 the first time, 200 when the same request comes again. */
const registerAdd =
  <F extends object>(
    register: officeRecords.Register<F>,
    deps: (c: Context) => officeRecords.OfficeRecordDeps<F>,
    maxBytes?: number,
  ): Handler =>
  (c) =>
    withJson(
      c,
      async (body) => {
        const result = await officeRecords.addOfficeRecord(register, deps(c), c.actor, body);
        const status = result.ok && !result.value.replayed ? 201 : 200;
        return respond(c, result, ({ record }) => record, status);
      },
      maxBytes,
    );
const registerUpdate =
  <F extends object>(
    register: officeRecords.Register<F>,
    deps: (c: Context) => officeRecords.OfficeRecordDeps<F>,
    maxBytes?: number,
  ): Handler =>
  (c) =>
    withJson(
      c,
      async (body) =>
        respond(
          c,
          await officeRecords.updateOfficeRecord(register, deps(c), c.actor, id(c), body),
          (value) => value,
        ),
      maxBytes,
    );

/** The office's registers about workers, each a company choice (ADRs 0141 to 0144). */
const OFFICE_RECORD_HANDLERS = {
  'sickPayClaims.list': siteRead(
    (c) =>
      officeRecords.listOfficeRecords(officeRecords.SICK_PAY_REGISTER, sickPayDeps(c), c.actor),
    (value) => value,
  ),
  'sickPayClaims.due': siteRead(
    (c) => officeRecords.dueCertificates(sickPayDeps(c), c.actor),
    (certificates) => ({ certificates }),
  ),
  'sickPayClaims.add': registerAdd(officeRecords.SICK_PAY_REGISTER, sickPayDeps),
  'sickPayClaim.update': registerUpdate(officeRecords.SICK_PAY_REGISTER, sickPayDeps),
  'sickPayClaim.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(sickPayDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'leaveYear.get': siteRead(
    (c) => officeRecords.readLeaveYear(leaveDeps(c), c.actor, c.url.searchParams.get('year')),
    (value) => value,
  ),
  'leaveAllowances.add': registerAdd(officeRecords.LEAVE_REGISTER, leaveDeps),
  'leaveAllowance.update': registerUpdate(officeRecords.LEAVE_REGISTER, leaveDeps),
  'leaveAllowance.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(leaveDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'trainings.list': siteRead(
    (c) =>
      officeRecords.listOfficeRecords(officeRecords.TRAINING_REGISTER, trainingDeps(c), c.actor),
    (value) => value,
  ),
  'trainings.add': registerAdd(officeRecords.TRAINING_REGISTER, trainingDeps, MAX_TRAINING_BYTES),
  'training.update': registerUpdate(
    officeRecords.TRAINING_REGISTER,
    trainingDeps,
    MAX_TRAINING_BYTES,
  ),
  'training.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(trainingDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'apprentices.list': siteRead(
    (c) =>
      officeRecords.listOfficeRecords(
        officeRecords.APPRENTICE_REGISTER,
        apprenticeDeps(c),
        c.actor,
      ),
    (value) => value,
  ),
  'apprentices.add': registerAdd(officeRecords.APPRENTICE_REGISTER, apprenticeDeps),
  'apprentice.update': registerUpdate(officeRecords.APPRENTICE_REGISTER, apprenticeDeps),
  'apprentice.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(apprenticeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** The four routes of a register whose store needs only the database and the key. */
const sealedRegister = <F extends object, P extends string, S extends string>(
  list: P,
  one: S,
  register: officeRecords.Register<F>,
  store: (
    db: D1Database,
    key: () => ReturnType<typeof recordSealer>,
  ) => officeRecords.OfficeRecordStore<F>,
): Record<`${P}.list` | `${P}.add` | `${S}.update` | `${S}.remove`, Handler> => {
  const deps = (c: Context): officeRecords.OfficeRecordDeps<F> => ({
    ...c.sites,
    records: store(c.env.DB, () => recordSealer(c.env)),
  });
  return {
    [`${list}.list`]: siteRead(
      (c) => officeRecords.listOfficeRecords(register, deps(c), c.actor),
      (value) => value,
    ),
    [`${list}.add`]: registerAdd(register, deps),
    [`${one}.update`]: registerUpdate(register, deps),
    [`${one}.remove`]: siteRead(
      (c) => officeRecords.removeOfficeRecord(deps(c), c.actor, id(c)),
      (value) => value,
    ),
  } as Record<`${P}.list` | `${P}.add` | `${S}.update` | `${S}.remove`, Handler>;
};

const contractKindDeps = (c: Context): workerContracts.ContractDeps<ContractKind> => ({
  ...c.sites,
  records: contractKindStore(c.env.DB, () => recordSealer(c.env)),
  contracts: contractEngagementStore(c.env.DB),
});
const longServiceDeps = (c: Context): longService.LongServiceDeps => ({
  ...c.sites,
  records: new D1LongServiceStore(c.env.DB, () => recordSealer(c.env)),
  service: serviceEngagements(c.env.DB),
  committees: new D1JointCommitteeStore(c.env.DB),
  allowances: leaveAllowanceStore(c.env.DB),
});
const contractDateDeps = (c: Context): longService.ContractDateDeps => ({
  ...longServiceDeps(c),
  contractKinds: contractKindDeps(c).records,
  closuresSoon: (day) => closuresSoon(c.env.DB, day),
});

/** Papers beside an engagement (ADRs 0202 and 0212) and people at a company (ADR 0203), all encrypted. */
const PEOPLE_PAPER_HANDLERS = {
  ...sealedRegister(
    'dimonaReferences',
    'dimonaReference',
    officeRecords.DIMONA_REGISTER,
    dimonaStore,
  ),
  ...sealedRegister(
    'permitRenewals',
    'permitRenewal',
    officeRecords.PERMIT_RENEWAL_REGISTER,
    permitRenewalStore,
  ),
  ...sealedRegister(
    'competentPersons',
    'competentPerson',
    officeRecords.COMPETENT_PERSON_REGISTER,
    competentPersonStore,
  ),
  ...sealedRegister(
    'driverCards',
    'driverCard',
    officeRecords.DRIVER_CARD_REGISTER,
    driverCardStore,
  ),
  ...sealedRegister('wageClaims', 'wageClaim', officeRecords.WAGE_CLAIM_REGISTER, wageClaimStore),
  ...sealedRegister('awayStays', 'awayStay', officeRecords.AWAY_STAY_REGISTER, awayStayStore),
  ...sealedRegister(
    'preventionContacts',
    'preventionContact',
    officeRecords.PREVENTION_CONTACT_REGISTER,
    preventionContactStore,
  ),
  ...sealedRegister(
    'contractKinds',
    'contractKind',
    officeRecords.CONTRACT_KIND_REGISTER,
    contractKindStore,
  ),
  'contractKinds.list': siteRead(
    (c) => workerContracts.listContracts('temporaryContracts', contractKindDeps(c), c.actor),
    (value) => value,
  ),
  ...sealedRegister(
    'longService',
    'longServiceOne',
    officeRecords.LONG_SERVICE_REGISTER,
    (db, key) => new D1LongServiceStore(db, key),
  ),
  'longService.list': siteRead(
    (c) =>
      longService.readLongServiceYear(longServiceDeps(c), c.actor, c.url.searchParams.get('year')),
    (value) => value,
  ),
  'longServiceOne.addLeave': siteMutation((c, b) =>
    longService.addServiceLeave(longServiceDeps(c), c.actor, id(c), b),
  ),
  'contractDates.due': siteRead(
    (c) => longService.dueContractDates(contractDateDeps(c), c.actor),
    (value) => value,
  ),
  ...sealedRegister('ninePoints', 'ninePoint', officeRecords.NINE_POINTS_REGISTER, ninePointsStore),
  ...sealedRegister(
    'fitnessDecisions',
    'fitnessDecision',
    officeRecords.FITNESS_REGISTER,
    fitnessStore,
  ),
  ...sealedRegister(
    'workingPartners',
    'workingPartner',
    officeRecords.WORKING_PARTNER_REGISTER,
    workingPartnerStore,
  ),
  ...sealedRegister(
    'companyContacts',
    'companyContact',
    officeRecords.COMPANY_CONTACT_REGISTER,
    companyContactStore,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

const flexiJobDeps = (
  c: Context,
): workerContracts.FlexiDayDeps & workerContracts.FlexiRecordDeps => ({
  ...c.sites,
  records: flexiJobStore(c.env.DB, () => recordSealer(c.env)),
  contracts: contractEngagementStore(c.env.DB),
});
const studentContractDeps = (
  c: Context,
): workerContracts.StudentHoursDeps & workerContracts.StudentPlanDeps => ({
  ...c.sites,
  records: studentContractStore(c.env.DB, () => recordSealer(c.env)),
  contracts: contractEngagementStore(c.env.DB),
  notices: new D1EconomicNoticeStore(c.env.DB),
});
const workerRequestDeps = (c: Context): officeRecords.OfficeRecordDeps<WorkerRequest> => ({
  ...c.sites,
  records: workerRequestStore(c.env.DB, () => recordSealer(c.env)),
});
const noticeNumberDeps = (c: Context): officeRecords.OfficeRecordDeps<WeatherNoticeNumber> => ({
  ...c.sites,
  records: noticeNumberStore(c.env.DB, () => recordSealer(c.env)),
});
const period = (c: Context): { readonly from: string | null; readonly to: string | null } => ({
  from: c.url.searchParams.get('from'),
  to: c.url.searchParams.get('to'),
});

/** The encrypted registers about workers (ADRs 0153 to 0156). Without a key they answer 503. */
const SEALED_RECORD_HANDLERS = {
  'flexiJobs.list': siteRead(
    (c) => workerContracts.listContracts('flexiJobs', flexiJobDeps(c), c.actor),
    (value) => value,
  ),
  'flexiJobs.day': siteRead(
    (c) => workerContracts.readFlexiDay(flexiJobDeps(c), c.actor, c.url.searchParams.get('date')),
    (value) => value,
  ),
  'flexiJobs.add': registerAdd(officeRecords.FLEXI_JOB_REGISTER, flexiJobDeps),
  'flexiJob.update': registerUpdate(officeRecords.FLEXI_JOB_REGISTER, flexiJobDeps),
  'flexiJob.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(flexiJobDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'flexiJob.records': siteRead(
    (c) => workerContracts.readFlexiRecords(flexiJobDeps(c), c.actor, id(c), period(c)),
    (value) => value,
  ),
  'studentContracts.list': siteRead(
    (c) => workerContracts.listContracts('studentContracts', studentContractDeps(c), c.actor),
    (value) => value,
  ),
  'studentContracts.plan': siteRead(
    (c) => workerContracts.readStudentPlan(studentContractDeps(c), c.actor, period(c)),
    (value) => value,
  ),
  'studentContracts.add': registerAdd(officeRecords.STUDENT_CONTRACT_REGISTER, studentContractDeps),
  'studentContract.update': registerUpdate(
    officeRecords.STUDENT_CONTRACT_REGISTER,
    studentContractDeps,
  ),
  'studentContract.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(studentContractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'studentContract.hours': siteRead(
    (c) =>
      workerContracts.readStudentHours(
        studentContractDeps(c),
        c.actor,
        id(c),
        c.url.searchParams.get('year'),
      ),
    (value) => value,
  ),
  'workerRequests.list': siteRead(
    (c) =>
      officeRecords.listOfficeRecords(
        officeRecords.WORKER_REQUEST_REGISTER,
        workerRequestDeps(c),
        c.actor,
      ),
    (value) => value,
  ),
  'workerRequests.due': siteRead(
    (c) => workerContracts.dueRequests(workerRequestDeps(c), c.actor),
    (requests) => ({ requests }),
  ),
  'workerRequests.add': registerAdd(officeRecords.WORKER_REQUEST_REGISTER, workerRequestDeps),
  'workerRequest.update': registerUpdate(officeRecords.WORKER_REQUEST_REGISTER, workerRequestDeps),
  'workerRequest.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(workerRequestDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'noticeNumbers.list': siteRead(
    (c) =>
      officeRecords.listOfficeRecords(
        officeRecords.NOTICE_NUMBER_REGISTER,
        noticeNumberDeps(c),
        c.actor,
      ),
    (value) => value,
  ),
  'noticeNumbers.add': registerAdd(officeRecords.NOTICE_NUMBER_REGISTER, noticeNumberDeps),
  'noticeNumber.update': registerUpdate(officeRecords.NOTICE_NUMBER_REGISTER, noticeNumberDeps),
  'noticeNumber.remove': siteRead(
    (c) => officeRecords.removeOfficeRecord(noticeNumberDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

function vehicleLetterDeps(c: Context): vehicleLetters.VehicleLetterDeps {
  return {
    ...c.sites,
    vehicles: new D1VehicleStore(c.env.DB),
    letters: new D1VehicleLetterStore(c.env.DB),
  };
}

/** Letters about a vehicle's traffic fines, while the company records them (BC60, ADR 0128). */
const VEHICLE_LETTER_HANDLERS = {
  'vehicleLetters.list': siteRead(
    (c) => vehicleLetters.listLetters(vehicleLetterDeps(c), c.actor),
    (value) => value,
  ),
  'vehicleLetters.due': siteRead(
    (c) => vehicleLetters.dueLetters(vehicleLetterDeps(c), c.actor),
    (letters) => ({ letters }),
  ),
  'vehicleLetters.add': (c) =>
    withJson(c, async (body) => {
      const result = await vehicleLetters.addLetter(vehicleLetterDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    }),
  'vehicleLetter.update': siteMutation((c, b) =>
    vehicleLetters.updateLetter(vehicleLetterDeps(c), c.actor, id(c), b),
  ),
  'vehicleLetter.remove': siteRead(
    (c) => vehicleLetters.removeLetter(vehicleLetterDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

function conditionDeps(c: Context): siteCondition.SiteConditionDeps {
  return { ...c.sites, condition: new D1SiteConditionStore(c.env.DB) };
}

/** The street and the neighbours before and after the work, and access notices (BC54, ADR 0127). */
const CONDITION_HANDLERS = {
  'worksite.condition.get': siteRead(
    (c) => siteCondition.readSiteCondition(conditionDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  // A replay answers 200 with the stored record, so a resend from the outbox is safe.
  'worksite.condition.addRound': (c) =>
    withJson(c, async (body) => {
      const result = await siteCondition.addRound(conditionDeps(c), c.actor, id(c), body);
      return respond(
        c,
        result,
        (outcome) => outcome.value,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'conditionRound.update': siteMutation((c, b) =>
    siteCondition.updateRound(conditionDeps(c), c.actor, id(c), b),
  ),
  'conditionRound.remove': siteRead(
    (c) => siteCondition.removePart(conditionDeps(c), c.actor, { kind: 'round', id: id(c) }),
    (value) => value,
  ),
  'conditionRound.addPlace': (c) =>
    withJson(c, async (body) => {
      const result = await siteCondition.addPlace(conditionDeps(c), c.actor, id(c), body);
      return respond(
        c,
        result,
        (outcome) => outcome.value,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'conditionPlace.remove': siteRead(
    (c) => siteCondition.removePart(conditionDeps(c), c.actor, { kind: 'place', id: id(c) }),
    (value) => value,
  ),
  'conditionPhoto.remove': siteRead(
    (c) =>
      siteCondition.removePart(
        conditionDeps(c),
        c.actor,
        { kind: 'photo', id: c.params['photoId'] ?? '' },
        id(c),
      ),
    (value) => value,
  ),
  'conditionPhoto.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const tooLarge = (): Response =>
      problemResponse(
        { status: 413, title: 'Content Too Large', extensions: { field: 'body', reason: 'size' } },
        c.requestId,
      );
    if (Number(c.request.headers.get('content-length') ?? '0') > PHOTO_MAX_BYTES) return tooLarge();
    const bytes = new Uint8Array(await c.request.arrayBuffer());
    if (bytes.byteLength > PHOTO_MAX_BYTES) return tooLarge();
    const result = await siteCondition.uploadConditionPhoto(conditionDeps(c), c.actor, {
      placeId: id(c),
      photoId: c.params['photoId'] ?? '',
      declaredType: (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null,
      takenAt: c.url.searchParams.get('takenAt'),
      bytes,
    });
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'conditionPhoto.get': async (c) => {
    const result = await siteCondition.readConditionPhoto(
      conditionDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.photo.contentType,
      result.value.photo.sizeBytes,
      result.value.object.body,
    );
  },
  'worksite.accessNotices.add': (c) =>
    withJson(c, async (body) => {
      const result = await siteCondition.addAccessNotice(conditionDeps(c), c.actor, id(c), body);
      return respond(
        c,
        result,
        (outcome) => outcome.value,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'accessNotice.update': siteMutation((c, b) =>
    siteCondition.updateAccessNotice(conditionDeps(c), c.actor, id(c), b),
  ),
  'accessNotice.remove': siteRead(
    (c) => siteCondition.removeAccessNotice(conditionDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

const SITE_SAFETY_RECORD_HANDLERS = {
  'worksite.safetyRecords.list': siteRead(
    (c) => siteSafetyRecords.listSiteSafetyRecords(siteSafetyRecordDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.safetyRecords.add': (c) =>
    withJson(c, async (body) => {
      const result = await siteSafetyRecords.addSiteSafetyRecord(
        siteSafetyRecordDeps(c),
        c.actor,
        id(c),
        body,
      );
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  // An inspection dossier for a site and period (BC37, from BC7, ADR 0110): each one is audited.
  'worksite.inspectionDossiers.list': siteRead(
    (c) =>
      inspectionDossier.listInspectionDossiers(
        { ...c.sites, dossiers: new D1InspectionDossierLog(c.env.DB) },
        c.actor,
        id(c),
      ),
    (value) => value,
  ),
  'worksite.inspectionDossier.make': siteMutation((c, b) =>
    inspectionDossier.makeInspectionDossier(
      {
        ...c.sites,
        declarations: new D1DeclarationStore(c.env.DB),
        safety: new D1SafetyStore(c.env.DB),
        coordination: new D1SiteCoordinationStore(c.env.DB),
        safetyRecords: new D1SiteSafetyRecordStore(c.env.DB),
        dossiers: new D1InspectionDossierLog(c.env.DB),
        prevention: new D1PreventionDocumentStore(c.env.DB),
        choices: new D1CompanyChoicesStore(c.env.DB),
        equipment: new D1EquipmentInspectionStore(c.env.DB),
        products: new D1HazardousProductStore(c.env.DB),
        submissions: new D1SubmissionStore(c.env.DB),
      },
      c.actor,
      id(c),
      b,
    ),
  ),
  'siteSafetyRecord.remove': siteRead(
    (c) => siteSafetyRecords.removeSiteSafetyRecord(siteSafetyRecordDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  // The register of equipment inspections, while the company keeps one (BC37, ADR 0111).
  'equipmentInspections.list': siteRead(
    (c) => equipmentInspections.listEquipmentInspections(equipmentDeps(c), c.actor),
    (value) => value,
  ),
  'worksite.equipmentInspections': siteRead(
    (c) => equipmentInspections.listSiteInspections(equipmentDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'equipmentInspections.add': (c) =>
    withJson(c, async (body) => {
      const result = await equipmentInspections.addEquipmentInspection(
        equipmentDeps(c),
        c.actor,
        body,
      );
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'equipmentInspection.remove': siteRead(
    (c) => equipmentInspections.removeEquipmentInspection(equipmentDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

const acceptanceDeps = (c: Context): projectAcceptances.ProjectAcceptanceDeps => ({
  ...c.sites,
  acceptances: new D1ProjectAcceptanceStore(c.env.DB),
});
const energyDeclarationDeps = (c: Context): energyDeclarations.EnergyDeclarationDeps => ({
  ...c.sites,
  declarations: new D1EnergyDeclarationStore(c.env.DB),
});
const roofPremiumDeps = (c: Context): roofPremiums.RoofPremiumDeps => ({
  ...c.sites,
  premiums: new D1RoofPremiumStore(c.env.DB),
});
const acceptanceRecordDeps = async (
  c: Context,
): Promise<acceptanceRecords.AcceptanceRecordDeps> => ({
  ...c.sites,
  records: new D1AcceptanceRecordStore(c.env.DB),
  companyName: async () =>
    (await new D1IdentityStore(c.env.DB).getCompany())?.displayName ?? 'Flie',
  sealer: await recordSealer(c.env),
});
const afterSalesDeps = (c: Context): afterSales.AfterSalesDeps => ({
  ...c.sites,
  afterSales: new D1AfterSalesStore(c.env.DB),
  fileSealer: () => recordSealer(c.env),
});
/** What a customer got and chose, stored encrypted (BC95, ADR 0220); administrators only. */
const suppliedProductDeps = async (c: Context): Promise<suppliedProducts.SuppliedProductDeps> => ({
  ...c.sites,
  products: new D1SuppliedProductStore(c.env.DB),
  files: new D1AfterSalesStore(c.env.DB),
  sealer: await recordSealer(c.env),
});
const stopDeps = (c: Context): projectStops.ProjectStopDeps => ({
  ...c.sites,
  stops: new D1ProjectStopStore(c.env.DB),
});
const shortcomingDeps = (c: Context): shortcomings.ShortcomingDeps => ({
  ...c.sites,
  shortcomings: new D1ShortcomingStore(c.env.DB),
});
const heldDeps = (c: Context): heldAmounts.HeldAmountDeps => ({
  ...c.sites,
  held: new D1HeldAmountStore(c.env.DB),
});
const contractDeps = (
  c: Context,
): maintenanceContracts.MaintenanceContractDeps & planning.PlanningDeps => ({
  ...c.sites,
  contracts: new D1MaintenanceContractStore(c.env.DB),
});

/** An added record: 201, or 200 with what is stored when the same request came before. */
const added =
  <T extends { readonly replayed: boolean }>(
    run: (c: Context, body: unknown) => Promise<Result<T>>,
  ): Handler =>
  (c) =>
    withJson(c, async (body) => {
      const result = await run(c, body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    });

/** A photo's bytes and declared type, or the answer that refuses them. */
async function photoUpload(
  c: Context,
): Promise<Response | { readonly bytes: Uint8Array; readonly declaredType: string | null }> {
  if (demoRestricted(c.demo)) return demoDisabled(c);
  if (c.env.FILES === undefined) return noPhotoStorage(c);
  const bytes = await photoBody(c);
  if (bytes instanceof Response) return bytes;
  const declaredType = (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null;
  return { bytes, declaredType };
}

const facilitiesDeps = (c: Context): siteFacilities.SiteFacilitiesDeps => ({
  ...c.sites,
  facilities: new D1SiteFacilitiesStore(c.env.DB),
  committees: new D1JointCommitteeStore(c.env.DB),
});
const riskStore = (c: Context): D1RiskyWorkStore =>
  new D1RiskyWorkStore(c.env.DB, () => recordSealer(c.env));
const scaffolds = async (c: Context): Promise<D1ScaffoldLog> =>
  new D1ScaffoldLog(c.env.DB, await recordSealer(c.env));
const logDeps = (c: Context): siteLogs.SiteLogDeps => ({
  ...c.sites,
  logPhotos: new D1LogPhotoStore(c.env.DB),
});
const signDeps = async (c: Context): Promise<siteLogs.SignDeps> => ({
  ...logDeps(c),
  signs: d1SignStores(c.env.DB, await recordSealer(c.env)),
  permits: new D1SitePermitStore(c.env.DB),
});
const streetDeps = async (c: Context): Promise<streetRecords.StreetDeps> => ({
  ...logDeps(c),
  street: d1StreetStores(c.env.DB, await recordSealer(c.env)),
  permits: new D1SitePermitStore(c.env.DB),
  planning: c.sites.planning,
  power: d1OpenPower(c.env.DB),
});
const powerLog = (c: Context): siteLogs.SiteLog<SitePowerCard> =>
  sitePower.sitePowerLog(d1SitePowerStore(c.env.DB));
const pollutionStores = (c: Context): siteLogs.PollutionStores => d1PollutionStores(c.env.DB);
const pumpingStores = (c: Context): siteLogs.PumpingStores => d1PumpingStores(c.env.DB);

/** The bytes of an uploaded photo, or the refusal of a body that is too large. */
async function photoBody(c: Context): Promise<Uint8Array | Response> {
  const tooLarge = (): Response =>
    problemResponse(
      { status: 413, title: 'Content Too Large', extensions: { field: 'body', reason: 'size' } },
      c.requestId,
    );
  if (Number(c.request.headers.get('content-length') ?? '0') > PHOTO_MAX_BYTES) return tooLarge();
  const bytes = new Uint8Array(await c.request.arrayBuffer());
  return bytes.byteLength > PHOTO_MAX_BYTES ? tooLarge() : bytes;
}

/** Takes a photo of a record as the request's body, under the id the phone chose. */
const ownedPhotoUpload =
  (
    store: (c: Context, upload: siteLogs.PhotoUpload) => ReturnType<typeof siteLogs.uploadLogPhoto>,
  ): Handler =>
  async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const bytes = await photoBody(c);
    if (bytes instanceof Response) return bytes;
    const result = await store(c, {
      ownerId: id(c),
      photoId: c.params['photoId'] ?? '',
      declaredType: (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null,
      bytes,
    });
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  };

/** Reading, storing and removing a photo of a record in one of the logs. */
const logPhotoHandlers = (
  of: (c: Context) => Promise<{ deps: siteLogs.SiteLogDeps; log: siteLogs.PhotoLog }>,
): Record<'get' | 'put' | 'remove', Handler> => ({
  get: async (c) => {
    const { deps, log } = await of(c);
    const result = await siteLogs.readLogPhoto(
      deps,
      log,
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    const { photo, body } = result.value;
    return photoResponse(c, photo.contentType, photo.sizeBytes, body);
  },
  put: ownedPhotoUpload(async (c, upload) => {
    const { deps, log } = await of(c);
    return siteLogs.uploadLogPhoto(deps, log, c.actor, upload);
  }),
  remove: siteRead(
    async (c) => {
      const { deps, log } = await of(c);
      return siteLogs.removeLogPhoto(deps, log, c.actor, id(c), c.params['photoId'] ?? '');
    },
    (value) => value,
  ),
});
const pollutionPhotos = logPhotoHandlers((c) =>
  Promise.resolve({ deps: logDeps(c), log: siteLogs.pollutionLog(pollutionStores(c)) }),
);
const signPhotos = logPhotoHandlers(async (c) => {
  const deps = await signDeps(c);
  return { deps, log: siteLogs.signLogs(deps).round };
});
const streetPhotos = logPhotoHandlers(async (c) => {
  const deps = await streetDeps(c);
  return { deps, log: streetRecords.streetLogs(deps).parking };
});

/** What stands on a site (BC80) and its logs: pollution, signs and pumping (BC84, BC87, BC88). */
const SITE_LOG_HANDLERS = {
  'worksite.facilities.get': siteRead(
    (c) => siteFacilities.getFacilities(facilitiesDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.facilities.save': siteMutation((c, b) =>
    siteFacilities.saveFacilities(facilitiesDeps(c), c.actor, id(c), b),
  ),
  'worksite.facilities.remove': siteRead(
    (c) => siteFacilities.removeFacilities(facilitiesDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.pollution.get': siteRead(
    (c) => siteLogs.readPollutionLog(logDeps(c), pollutionStores(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.pollution.add': added((c, b) =>
    siteLogs.addToLog(logDeps(c), siteLogs.pollutionLog(pollutionStores(c)), c.actor, id(c), b),
  ),
  'pollutionEvent.update': siteMutation((c, b) =>
    siteLogs.changeInLog(logDeps(c), siteLogs.pollutionLog(pollutionStores(c)), c.actor, id(c), b),
  ),
  'pollutionEvent.remove': siteRead(
    (c) =>
      siteLogs.removeFromLog(logDeps(c), siteLogs.pollutionLog(pollutionStores(c)), c.actor, id(c)),
    (value) => value,
  ),
  'pollutionEvent.addNotice': added((c, b) =>
    siteLogs.addPollutionNotice(logDeps(c), pollutionStores(c), c.actor, id(c), b),
  ),
  'pollutionNotice.remove': siteRead(
    (c) =>
      siteLogs.removeFromLog(logDeps(c), { store: pollutionStores(c).notices }, c.actor, id(c)),
    (value) => value,
  ),
  'pollutionPhoto.get': pollutionPhotos.get,
  'pollutionPhoto.put': pollutionPhotos.put,
  'pollutionPhoto.remove': pollutionPhotos.remove,
  // Risky work on an order and the scaffold inspections of a site (BC102, ADR 0237).
  'workOrder.risks.get': siteRead(
    (c) => riskyWork.readOrderRisks({ ...c.sites, risks: riskStore(c) }, c.actor, id(c)),
    (value) => value,
  ),
  'workOrder.risks.put': siteMutation((c, b) =>
    riskyWork.saveOrderRisk({ ...c.sites, risks: riskStore(c) }, c.actor, id(c), b),
  ),
  'worksite.scaffolds.get': siteRead(
    async (c) =>
      riskyWork.readScaffoldLog(
        { ...logDeps(c), risks: riskStore(c) },
        await scaffolds(c),
        c.actor,
        id(c),
      ),
    (value) => value,
  ),
  'worksite.scaffolds.add': added(async (c, b) =>
    siteLogs.addToLog(logDeps(c), riskyWork.scaffoldLog(await scaffolds(c)), c.actor, id(c), b),
  ),
  'scaffoldInspection.update': siteMutation(async (c, b) =>
    siteLogs.changeInLog(logDeps(c), riskyWork.scaffoldLog(await scaffolds(c)), c.actor, id(c), b),
  ),
  'scaffoldInspection.remove': siteRead(
    async (c) => siteLogs.removeFromLog(logDeps(c), { store: await scaffolds(c) }, c.actor, id(c)),
    (value) => value,
  ),
  'worksite.signs.get': siteRead(
    async (c) => siteLogs.readSignLog(await signDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.signs.remove': siteRead(
    async (c) => siteLogs.removeSignLog(await signDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.signs.addContact': added(async (c, b) => {
    const deps = await signDeps(c);
    return siteLogs.addToLog(deps, siteLogs.signLogs(deps).contact, c.actor, id(c), b);
  }),
  'worksite.signs.addRound': added(async (c, b) => {
    const deps = await signDeps(c);
    return siteLogs.addSignRound(deps, c.actor, id(c), b);
  }),
  'worksite.signs.addCall': added(async (c, b) => {
    const deps = await signDeps(c);
    return siteLogs.addToLog(deps, siteLogs.signLogs(deps).call, c.actor, id(c), b);
  }),
  'signContact.update': siteMutation(async (c, b) => {
    const deps = await signDeps(c);
    return siteLogs.changeInLog(deps, siteLogs.signLogs(deps).contact, c.actor, id(c), b);
  }),
  'me.signRounds': siteRead(
    async (c) => siteLogs.mySignSites(await signDeps(c), c.actor),
    (value) => value,
  ),
  'signRounds.missing': siteRead(
    async (c) => siteLogs.missingRounds(await signDeps(c), c.actor),
    (value) => value,
  ),
  'signRound.update': siteMutation(async (c, b) => {
    const deps = await signDeps(c);
    return siteLogs.changeInLog(deps, siteLogs.signLogs(deps).round, c.actor, id(c), b);
  }),
  'signCall.update': siteMutation(async (c, b) => {
    const deps = await signDeps(c);
    return siteLogs.changeInLog(deps, siteLogs.signLogs(deps).call, c.actor, id(c), b);
  }),
  'signRecord.remove': siteRead(
    async (c) => {
      const deps = await signDeps(c);
      return siteLogs.removeFromLog(deps, siteLogs.anySign(deps), c.actor, id(c));
    },
    (value) => value,
  ),
  'signPhoto.get': signPhotos.get,
  'signPhoto.put': signPhotos.put,
  'signPhoto.remove': signPhotos.remove,
  'worksite.street.get': siteRead(
    async (c) => streetRecords.readStreetPage(await streetDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.street.remove': siteRead(
    async (c) => streetRecords.removeStreetRecords(await streetDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.street.addLetter': added(async (c, b) => {
    const deps = await streetDeps(c);
    return siteLogs.addToLog(deps, streetRecords.streetLogs(deps).letter, c.actor, id(c), b);
  }),
  'worksite.street.addParking': added(async (c, b) => {
    const deps = await streetDeps(c);
    return siteLogs.addToLog(deps, streetRecords.streetLogs(deps).parking, c.actor, id(c), b);
  }),
  'neighbourLetter.update': siteMutation(async (c, b) => {
    const deps = await streetDeps(c);
    return siteLogs.changeInLog(deps, streetRecords.streetLogs(deps).letter, c.actor, id(c), b);
  }),
  'parkingSigns.update': siteMutation(async (c, b) => {
    const deps = await streetDeps(c);
    return siteLogs.changeInLog(deps, streetRecords.streetLogs(deps).parking, c.actor, id(c), b);
  }),
  'streetRecord.remove': siteRead(
    async (c) => {
      const deps = await streetDeps(c);
      return siteLogs.removeFromLog(deps, streetRecords.anyStreet(deps), c.actor, id(c));
    },
    (value) => value,
  ),
  'streetPhoto.get': streetPhotos.get,
  'streetPhoto.put': streetPhotos.put,
  'streetPhoto.remove': streetPhotos.remove,
  'streetReminders.get': siteRead(
    async (c) => streetRecords.streetReminders(await streetDeps(c), c.actor),
    (value) => value,
  ),
  'worksite.power.get': siteRead(
    (c) => sitePower.readSitePowerPage(logDeps(c), d1SitePowerStore(c.env.DB), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.power.add': added((c, b) =>
    siteLogs.addToLog(logDeps(c), powerLog(c), c.actor, id(c), b),
  ),
  'sitePower.update': siteMutation((c, b) =>
    siteLogs.changeInLog(logDeps(c), powerLog(c), c.actor, id(c), b),
  ),
  'sitePower.remove': siteRead(
    (c) => siteLogs.removeFromLog(logDeps(c), powerLog(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.pumping.get': siteRead(
    (c) => siteLogs.readPumpingLog(logDeps(c), pumpingStores(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.pumping.add': added((c, b) =>
    siteLogs.addToLog(logDeps(c), siteLogs.pumpingLog(pumpingStores(c)), c.actor, id(c), b),
  ),
  'pumpingJob.update': siteMutation((c, b) =>
    siteLogs.changeInLog(logDeps(c), siteLogs.pumpingLog(pumpingStores(c)), c.actor, id(c), b),
  ),
  'pumpingJob.remove': siteRead(
    (c) =>
      siteLogs.removeFromLog(logDeps(c), siteLogs.pumpingLog(pumpingStores(c)), c.actor, id(c)),
    (value) => value,
  ),
  'pumpingJob.addReading': added((c, b) =>
    siteLogs.addPumpingReading(logDeps(c), pumpingStores(c), c.actor, id(c), b),
  ),
  'pumpingReading.remove': siteRead(
    (c) => siteLogs.removeFromLog(logDeps(c), { store: pumpingStores(c).readings }, c.actor, id(c)),
    (value) => value,
  ),
  'runningPumps.list': siteRead(
    (c) => siteLogs.runningPumps(logDeps(c), pumpingStores(c), c.actor),
    (value) => value,
  ),
  'pumpingYear.get': siteRead(
    (c) =>
      siteLogs.readPumpingYear(
        logDeps(c),
        pumpingStores(c),
        c.actor,
        c.url.searchParams.get('year'),
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Work after handover: dates, complaints, money held back and contracts (BC64, 65, 68, 76). */
const HANDED_OVER_HANDLERS = {
  'project.acceptance.get': siteRead(
    (c) => projectAcceptances.getAcceptance(acceptanceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.acceptance.save': siteMutation((c, b) =>
    projectAcceptances.saveAcceptance(acceptanceDeps(c), c.actor, id(c), b),
  ),
  'project.acceptance.remove': siteRead(
    (c) => projectAcceptances.removeAcceptance(acceptanceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.energyDeclaration.get': siteRead(
    (c) => energyDeclarations.getEnergyDeclaration(energyDeclarationDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.energyDeclaration.save': siteMutation((c, b) =>
    energyDeclarations.saveEnergyDeclaration(energyDeclarationDeps(c), c.actor, id(c), b),
  ),
  'project.energyDeclaration.remove': siteRead(
    (c) => energyDeclarations.removeEnergyDeclaration(energyDeclarationDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.roofPremium.get': siteRead(
    (c) => roofPremiums.getRoofPremium(roofPremiumDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.roofPremium.save': siteMutation((c, b) =>
    roofPremiums.saveRoofPremium(roofPremiumDeps(c), c.actor, id(c), b),
  ),
  'project.roofPremium.remove': siteRead(
    (c) => roofPremiums.removeRoofPremium(roofPremiumDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.acceptanceRecords.list': siteRead(
    async (c) =>
      acceptanceRecords.listAcceptanceRecords(await acceptanceRecordDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.acceptanceRecords.add': (c) =>
    withJson(c, async (body) => {
      const result = await acceptanceRecords.addAcceptanceRecord(
        await acceptanceRecordDeps(c),
        c.actor,
        id(c),
        body,
      );
      return respond(
        c,
        result,
        (value) => ({ record: value.record }),
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'acceptanceRecord.remove': siteRead(
    async (c) =>
      acceptanceRecords.removeAcceptanceRecord(await acceptanceRecordDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.stop.get': siteRead(
    (c) => projectStops.getProjectStop(stopDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.stopHours.get': siteRead(
    (c) =>
      projectStops.projectStopHours(stopDeps(c), c.actor, id(c), c.url.searchParams.get('until')),
    (value) => value,
  ),
  'project.costs.get': siteRead(
    (c) => getProjectCosts({ ...c.sites, costs: new D1ProjectCostStore(c.env.DB) }, c.actor, id(c)),
    (value) => value,
  ),
  'project.costs.list': siteRead(
    (c) => listProjectCosts({ ...c.sites, costs: new D1ProjectCostStore(c.env.DB) }, c.actor),
    (value) => value,
  ),
  'project.stop.save': siteMutation((c, b) =>
    projectStops.saveProjectStop(stopDeps(c), c.actor, id(c), b),
  ),
  'project.stop.remove': siteRead(
    (c) => projectStops.removeProjectStop(stopDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'shortcomings.list': siteRead(
    (c) => shortcomings.listShortcomings(shortcomingDeps(c), c.actor),
    (value) => value,
  ),
  'shortcomings.add': added((c, b) => shortcomings.addShortcoming(shortcomingDeps(c), c.actor, b)),
  'shortcoming.update': siteMutation((c, b) =>
    shortcomings.updateShortcoming(shortcomingDeps(c), c.actor, id(c), b),
  ),
  'shortcoming.remove': siteRead(
    (c) => shortcomings.removeShortcoming(shortcomingDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'shortcomingParties.list': siteRead(
    (c) => shortcomings.shortcomingParties(shortcomingDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'afterSales.list': siteRead(
    (c) => afterSales.listAfterSales(afterSalesDeps(c), c.actor),
    (value) => value,
  ),
  'afterSales.add': added((c, b) => afterSales.addAfterSales(afterSalesDeps(c), c.actor, b)),
  'afterSalesFile.update': siteMutation((c, b) =>
    afterSales.updateAfterSales(afterSalesDeps(c), c.actor, id(c), b),
  ),
  'afterSalesFile.remove': siteRead(
    (c) => afterSales.removeAfterSales(afterSalesDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'suppliedProduct.get': siteRead(
    async (c) => suppliedProducts.getSuppliedProduct(await suppliedProductDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'suppliedProduct.save': siteMutation(async (c, b) =>
    suppliedProducts.saveSuppliedProduct(await suppliedProductDeps(c), c.actor, id(c), b),
  ),
  'suppliedProduct.remove': siteRead(
    async (c) =>
      suppliedProducts.removeSuppliedProduct(await suppliedProductDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'afterSalesPhoto.get': async (c) => {
    const result = await afterSales.readAfterSalesPhoto(
      afterSalesDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    const { photo, object } = result.value;
    return photoResponse(c, photo.contentType, photo.sizeBytes, object.body);
  },
  'afterSalesPhoto.put': async (c) => {
    const upload = await photoUpload(c);
    if (upload instanceof Response) return upload;
    const result = await afterSales.uploadAfterSalesPhoto(afterSalesDeps(c), c.actor, {
      fileId: id(c),
      photoId: c.params['photoId'] ?? '',
      ...upload,
    });
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'afterSalesPhoto.remove': siteRead(
    (c) =>
      afterSales.removeAfterSalesPhoto(
        afterSalesDeps(c),
        c.actor,
        id(c),
        c.params['photoId'] ?? '',
      ),
    (value) => value,
  ),
  'heldAmounts.list': siteRead(
    (c) => heldAmounts.listHeld(heldDeps(c), c.actor),
    (value) => value,
  ),
  'heldAmounts.add': added((c, b) => heldAmounts.addHeld(heldDeps(c), c.actor, b)),
  'heldAmount.update': siteMutation((c, b) =>
    heldAmounts.updateHeld(heldDeps(c), c.actor, id(c), b),
  ),
  'heldAmount.remove': siteRead(
    (c) => heldAmounts.removeHeld(heldDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'heldAmount.releases.add': added((c, b) =>
    heldAmounts.addRelease(heldDeps(c), c.actor, id(c), b),
  ),
  'heldRelease.update': siteMutation((c, b) =>
    heldAmounts.updateRelease(heldDeps(c), c.actor, id(c), b),
  ),
  'heldRelease.remove': siteRead(
    (c) => heldAmounts.removeRelease(heldDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'maintenanceContracts.list': siteRead(
    (c) => maintenanceContracts.listContracts(contractDeps(c), c.actor),
    (value) => value,
  ),
  'maintenanceContracts.add': added((c, b) =>
    maintenanceContracts.addContract(contractDeps(c), c.actor, b),
  ),
  'maintenanceContract.update': siteMutation((c, b) =>
    maintenanceContracts.updateContract(contractDeps(c), c.actor, id(c), b),
  ),
  'maintenanceContract.visits.add': added((c, b) =>
    maintenanceContracts.planVisit(contractDeps(c), c.actor, id(c), b),
  ),
  'maintenanceContract.remove': siteRead(
    (c) => maintenanceContracts.removeContract(contractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'handoverReminders.get': siteRead(
    (c) =>
      handoverReminders(
        {
          ...afterSalesDeps(c),
          ...acceptanceDeps(c),
          ...heldDeps(c),
          ...contractDeps(c),
          declarations: new D1EnergyDeclarationStore(c.env.DB),
          premiums: new D1RoofPremiumStore(c.env.DB),
        },
        c.actor,
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Boilers and cooling in service, while the company keeps the register (BC57, ADR 0116). */
function applianceDeps(c: Context): maintainedAppliances.MaintainedApplianceDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    appliances: new D1MaintainedApplianceStore(c.env.DB),
  };
}

const jobDeps = (c: Context): serviceJobs.ServiceJobDeps => ({
  ...c.sites,
  ...afterSalesDeps(c),
  ...applianceDeps(c),
  jobs: new D1ServiceJobStore(c.env.DB),
});

/** What a technician reads and records on a work order (BC57, BC64, ADR 0176). */
const SERVICE_JOB_HANDLERS = {
  'workOrder.job.get': siteRead(
    (c) => serviceJobs.readServiceJob(jobDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'workOrder.job.visits.add': added((c, b) =>
    serviceJobs.addJobVisit(jobDeps(c), c.actor, id(c), b),
  ),
  'workOrder.job.repairs.add': added((c, b) =>
    serviceJobs.addRepair(jobDeps(c), c.actor, id(c), b),
  ),
  'workOrder.job.photo.get': async (c) => {
    const result = await serviceJobs.readJobPhoto(
      jobDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    const { photo, object } = result.value;
    return photoResponse(c, photo.contentType, photo.sizeBytes, object.body);
  },
  'workOrder.job.photo.put': async (c) => {
    const upload = await photoUpload(c);
    if (upload instanceof Response) return upload;
    const result = await serviceJobs.addJobPhoto(jobDeps(c), c.actor, id(c), {
      photoId: c.params['photoId'] ?? '',
      ...upload,
    });
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'afterSalesRepair.remove': siteRead(
    (c) => serviceJobs.removeRepair(jobDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'maintainedAppliance.order.link': siteRead(
    (c) => serviceJobs.linkApplianceOrder(jobDeps(c), c.actor, id(c), c.params['orderId'] ?? ''),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

const MAINTENANCE_HANDLERS = {
  'maintainedAppliances.list': siteRead(
    (c) => maintainedAppliances.listAppliances(applianceDeps(c), c.actor),
    (value) => value,
  ),
  'maintainedAppliances.add': (c) =>
    withJson(c, async (body) => {
      const result = await maintainedAppliances.addAppliance(applianceDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'maintainedAppliance.update': siteMutation((c, b) =>
    maintainedAppliances.updateAppliance(applianceDeps(c), c.actor, id(c), b),
  ),
  'maintainedAppliance.remove': siteRead(
    (c) => maintainedAppliances.removeAppliance(applianceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'maintainedAppliance.visits.add': (c) =>
    withJson(c, async (body) => {
      const result = await maintainedAppliances.addVisit(applianceDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'applianceVisit.report': siteMutation((c, b) =>
    maintainedAppliances.reportVisit(applianceDeps(c), c.actor, id(c), b),
  ),
  'applianceVisit.remove': siteRead(
    (c) => maintainedAppliances.removeVisit(applianceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** What a project used that counts for its energy performance declaration (BC62, ADR 0117). */
function energyDeps(c: Context): energyEvidence.EnergyEvidenceDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    energy: new D1EnergyEvidenceStore(c.env.DB),
  };
}

const ENERGY_EVIDENCE_HANDLERS = {
  'project.energyEvidence.read': siteRead(
    (c) => energyEvidence.readEnergyEvidence(energyDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.energyEvidence.save': siteMutation((c, b) =>
    energyEvidence.saveEnergyEvidence(energyDeps(c), c.actor, id(c), b),
  ),
  'project.energyEvidence.remove': siteRead(
    (c) => energyEvidence.removeEnergyEvidence(energyDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.energyEvidence': siteRead(
    (c) => energyEvidence.readSiteEnergyEvidence(energyDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

function productDeps(c: Context): hazardousProducts.HazardousProductDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    products: new D1HazardousProductStore(c.env.DB),
    vehicles: new D1VehicleStore(c.env.DB),
  };
}

/** The bytes of an uploaded file, or the answer to give when it is larger than allowed. */
async function uploadedBytes(c: Context, max: number): Promise<Uint8Array | Response> {
  const tooLarge = (): Response =>
    problemResponse(
      { status: 413, title: 'Content Too Large', extensions: { field: 'body', reason: 'size' } },
      c.requestId,
    );
  if (Number(c.request.headers.get('content-length') ?? '0') > max) return tooLarge();
  const bytes = new Uint8Array(await c.request.arrayBuffer());
  return bytes.byteLength > max ? tooLarge() : bytes;
}

/** Hazardous products with their safety data sheets, per site (BC49, ADR 0114). */
const HAZARDOUS_PRODUCT_HANDLERS = {
  'hazardousProducts.list': siteRead(
    (c) => hazardousProducts.listProducts(productDeps(c), c.actor),
    (value) => value,
  ),
  'hazardousProducts.add': (c) =>
    withJson(c, async (body) => {
      const result = await hazardousProducts.addProduct(productDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'hazardousProduct.update': siteMutation((c, b) =>
    hazardousProducts.updateProduct(productDeps(c), c.actor, id(c), b),
  ),
  'hazardousProduct.remove': siteRead(
    (c) => hazardousProducts.removeProduct(productDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'hazardousProduct.sheet.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const bytes = await uploadedBytes(c, SHEET_MAX_BYTES);
    if (bytes instanceof Response) return bytes;
    const result = await hazardousProducts.storeSheet(productDeps(c), c.actor, id(c), bytes);
    return respond(c, result, (value) => value);
  },
  // Downloaded, never shown in Flie's own origin: a PDF from outside may hold anything.
  'hazardousProduct.sheet.get': async (c) => {
    const result = await hazardousProducts.readSheet(productDeps(c), c.actor, id(c));
    if (!result.ok) return respond(c, result, () => null);
    const { sizeBytes, object } = result.value;
    const response = photoResponse(c, 'application/pdf', sizeBytes, object.body);
    response.headers.set('content-disposition', 'attachment; filename="safety-data-sheet.pdf"');
    response.headers.set('content-security-policy', "default-src 'none'; sandbox");
    return response;
  },
  'worksite.products.list': siteRead(
    (c) => hazardousProducts.readSiteProducts(productDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.product.link': siteMutation((c, b) =>
    hazardousProducts.linkProduct(productDeps(c), c.actor, id(c), c.params['productId'] ?? '', b),
  ),
  'worksite.product.unlink': siteRead(
    (c) =>
      hazardousProducts.unlinkProduct(productDeps(c), c.actor, id(c), c.params['productId'] ?? ''),
    (value) => value,
  ),
  'me.productSheets.list': siteRead(
    (c) => hazardousProducts.readMyProductSheets(productDeps(c), c.actor),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

function wasteDeps(c: Context): wasteRemovals.WasteRemovalDeps {
  return {
    ...c.sites,
    choices: new D1CompanyChoicesStore(c.env.DB),
    waste: new D1WasteRemovalStore(c.env.DB),
  };
}

/** Waste removals per site, while the company keeps them in Flie (BC52, ADR 0115). */
const WASTE_REMOVAL_HANDLERS = {
  'worksite.wasteRemovals.list': siteRead(
    (c) => wasteRemovals.readSiteWaste(wasteDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.wasteRemovals.add': (c) =>
    withJson(c, async (body) => {
      const result = await wasteRemovals.addWasteRemoval(wasteDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'wasteRemoval.update': siteMutation((c, b) =>
    wasteRemovals.updateWasteRemoval(wasteDeps(c), c.actor, id(c), b),
  ),
  'wasteRemoval.remove': siteRead(
    (c) => wasteRemovals.removeWasteRemoval(wasteDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'wasteRemoval.photo.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const bytes = await uploadedBytes(c, PHOTO_MAX_BYTES);
    if (bytes instanceof Response) return bytes;
    const contentType = (c.request.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? null;
    const result = await wasteRemovals.storeReceiptPhoto(
      wasteDeps(c),
      c.actor,
      id(c),
      contentType,
      bytes,
    );
    return respond(c, result, (value) => value);
  },
  'wasteRemoval.photo.get': async (c) => {
    const result = await wasteRemovals.readReceiptPhoto(wasteDeps(c), c.actor, id(c));
    if (!result.ok) return respond(c, result, () => null);
    const { contentType, sizeBytes, object } = result.value;
    return photoResponse(c, contentType, sizeBytes, object.body);
  },
  'worksite.wasteInvoice.link': siteRead(
    (c) =>
      wasteRemovals.setWasteInvoice(
        wasteDeps(c),
        c.actor,
        id(c),
        c.params['invoiceId'] ?? '',
        true,
      ),
    (value) => value,
  ),
  'worksite.wasteInvoice.unlink': siteRead(
    (c) =>
      wasteRemovals.setWasteInvoice(
        wasteDeps(c),
        c.actor,
        id(c),
        c.params['invoiceId'] ?? '',
        false,
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Counterparty withholding checks (BC3, ADR 0041). */
function withholdingCheckDeps(c: Context): withholdingChecks.WithholdingCheckDeps {
  return {
    checks: new D1WithholdingCheckStore(c.env.DB),
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
    years: new D1RetentionStore(c.env.DB),
  };
}

const WITHHOLDING_CHECK_HANDLERS = {
  'withholdingChecks.list': async (c) =>
    respond(
      c,
      await withholdingChecks.listWithholdingChecks(
        withholdingCheckDeps(c),
        c.actor,
        c.url.searchParams.get('companyNumber'),
      ),
      (value) => ({
        ...value,
        service: billRetainmentReader(c.env, c.url.hostname)?.mode ?? null,
      }),
    ),
  'withholdingChecks.consult': siteMutation((c, b) =>
    consultRetainment(
      { service: billRetainmentReader(c.env, c.url.hostname), clock: c.sites.clock },
      c.actor,
      b,
    ),
  ),
  'withholdingChecks.record': (c) =>
    withJson(c, async (body) => {
      const result = await withholdingChecks.recordWithholdingCheck(
        withholdingCheckDeps(c),
        c.actor,
        body,
      );
      // A replay answers 200 with the stored check, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'withholdingCheckRetention.preview': siteRead(
    (c) => withholdingChecks.previewWithholdingRetention(withholdingCheckDeps(c), c.actor),
    (value) => value,
  ),
  'withholdingCheckSettings.get': siteRead(
    (c) => withholdingChecks.getWithholdingCheckSettings(withholdingCheckDeps(c), c.actor),
    (value) => value,
  ),
  'withholdingCheckSettings.update': siteMutation((c, b) =>
    withholdingChecks.updateWithholdingCheckSettings(withholdingCheckDeps(c), c.actor, b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Payments to counterparties recorded by hand (BC3, ADR 0053 amendment). */
function counterpartyPaymentDeps(c: Context): counterpartyPayments.CounterpartyPaymentDeps {
  return {
    payments: new D1CounterpartyPaymentStore(c.env.DB),
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
    years: new D1RetentionStore(c.env.DB),
  };
}

const COUNTERPARTY_PAYMENT_HANDLERS = {
  'counterpartyPayments.list': siteRead(
    (c) =>
      counterpartyPayments.listCounterpartyPayments(
        counterpartyPaymentDeps(c),
        c.actor,
        c.url.searchParams.get('companyNumber'),
      ),
    (value) => value,
  ),
  'counterpartyPayments.record': (c) =>
    withJson(c, async (body) => {
      const result = await counterpartyPayments.recordCounterpartyPayment(
        counterpartyPaymentDeps(c),
        c.actor,
        body,
      );
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'counterpartyPayments.deleteCompany': siteMutation((c, b) =>
    counterpartyPayments.deleteCompanyPayments(counterpartyPaymentDeps(c), c.actor, b),
  ),
  'counterpartyPaymentRetention.preview': siteRead(
    (c) => counterpartyPayments.previewPaymentRetention(counterpartyPaymentDeps(c), c.actor),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** The company's own Peppol provider, or null (ADR 0205). */
const peppolProvider = (c: Context): Promise<EInvoiceProvider | null> =>
  eInvoiceProvider(c.env, new URL(c.request.url).hostname, mailSender(c.env));

const connectionDeps = async (c: Context): Promise<eInvoiceConnection.ConnectionDeps> => ({
  clock: c.sites.clock,
  connections: new D1EInvoiceConnectionStore(c.env.DB),
  catalog: providerCatalog,
  sealer: await recordSealer(c.env),
  mail: mailSender(c.env) !== null,
  demo: isDemo(c.env),
  provider: () => peppolProvider(c),
});

/** Invoices received from suppliers (BC38, ADR 0080). */
async function supplierInvoiceDeps(c: Context): Promise<supplierInvoices.SupplierInvoiceDeps> {
  const provider = await peppolProvider(c);
  return {
    supplierInvoices: new D1SupplierInvoiceStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
    years: new D1RetentionStore(c.env.DB),
    provider: provider?.receives === true ? provider.name : null,
    providerLabel: provider?.label ?? null,
    providerTest: provider?.test ?? false,
  };
}

/** Matching a received invoice to its purchase order (BC13, ADR 0086 amendment). */
const uninvoicedDeps = (c: Context): uninvoicedWork.UninvoicedDeps => ({
  ...c.sites,
  uninvoiced: new D1UninvoicedStore(c.env.DB),
});

/** What the company answers to a supplier's invoice (BC124, ADR 0226). */
function invoiceAnswerDeps(c: Context): invoiceAnswers.InvoiceAnswerDeps {
  return {
    ...c.sites,
    invoiceAnswers: new D1InvoiceAnswerStore(c.env.DB),
    supplierInvoices: new D1SupplierInvoiceStore(c.env.DB),
    choices: new D1CompanyChoicesStore(c.env.DB),
  };
}

function purchaseInvoiceDeps(c: Context): purchaseInvoices.PurchaseInvoiceDeps {
  return {
    purchaseInvoices: new D1PurchaseInvoiceStore(c.env.DB),
    supplierInvoices: new D1SupplierInvoiceStore(c.env.DB),
    purchases: c.sites.purchases,
    clock: c.sites.clock,
  };
}

const SUPPLIER_INVOICE_HANDLERS = {
  /** Finished work without an invoice (BC96, ADR 0227). */
  'uninvoicedWork.list': siteRead(
    (c) => uninvoicedWork.listUninvoiced(uninvoicedDeps(c), c.actor),
    (value) => value,
  ),
  'uninvoicedWork.dismiss': siteMutation((c, b) =>
    uninvoicedWork.dismissWork(uninvoicedDeps(c), c.actor, id(c), b),
  ),
  'uninvoicedWork.restore': siteRead(
    (c) =>
      uninvoicedWork.restoreWork(uninvoicedDeps(c), c.actor, id(c), c.url.searchParams.get('kind')),
    (value) => value,
  ),
  'supplierInvoiceAnswers.list': siteRead(
    (c) => invoiceAnswers.listInvoiceAnswers(invoiceAnswerDeps(c), c.actor),
    (value) => value,
  ),
  'supplierInvoice.answer.read': siteRead(
    (c) => invoiceAnswers.readInvoiceAnswer(invoiceAnswerDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'supplierInvoice.answer': siteMutation((c, b) =>
    invoiceAnswers.answerInvoice(invoiceAnswerDeps(c), c.actor, id(c), b),
  ),
  'supplierInvoice.answer.remove': siteRead(
    (c) =>
      invoiceAnswers.removeInvoiceAnswer(
        invoiceAnswerDeps(c),
        c.actor,
        id(c),
        Number(c.url.searchParams.get('version')),
      ),
    (value) => value,
  ),
  'supplierInvoice.order': siteRead(
    (c) => purchaseInvoices.readInvoiceOrder(purchaseInvoiceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'supplierInvoice.match': siteMutation((c, b) =>
    purchaseInvoices.matchInvoice(purchaseInvoiceDeps(c), c.actor, id(c), b),
  ),
  'supplierInvoice.unmatch': siteRead(
    (c) =>
      purchaseInvoices.clearInvoiceOrder(
        purchaseInvoiceDeps(c),
        c.actor,
        id(c),
        Number(c.url.searchParams.get('version')),
      ),
    (value) => value,
  ),
  'supplierInvoice.decide': siteMutation((c, b) =>
    purchaseInvoices.decideInvoice(purchaseInvoiceDeps(c), c.actor, id(c), b),
  ),
  'supplierInvoices.list': siteRead(
    async (c) => supplierInvoices.listSupplierInvoices(await supplierInvoiceDeps(c), c.actor),
    (value) => value,
  ),
  'supplierInvoices.record': (c) =>
    withJson(c, async (body) => {
      const result = await supplierInvoices.recordSupplierInvoice(
        await supplierInvoiceDeps(c),
        c.actor,
        body,
      );
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'supplierInvoice.link': siteMutation(async (c, b) =>
    supplierInvoices.linkSupplierInvoice(await supplierInvoiceDeps(c), c.actor, id(c), b),
  ),
  'supplierInvoice.remove': siteRead(
    async (c) =>
      supplierInvoices.removeSupplierInvoice(await supplierInvoiceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** What settled a supplier's invoice (BC70, ADR 0135). */
function settlementDeps(c: Context): supplierSettlements.SettlementDeps {
  return {
    settlements: new D1SettlementStore(c.env.DB),
    supplierInvoices: new D1SupplierInvoiceStore(c.env.DB),
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
  };
}

function customerPaymentDeps(c: Context): customerPayments.CustomerPaymentDeps {
  return { ...c.sites, customerPayments: new D1CustomerPaymentStore(c.env.DB) };
}

const invoiceSendDeps = async (c: Context): Promise<invoiceSends.EInvoiceSendDeps> => ({
  clock: c.sites.clock,
  sends: new D1InvoiceSendStore(c.env.DB),
  provider: await peppolProvider(c),
});

const inboxDeps = async (c: Context): Promise<eInvoiceInbox.InboxDeps> => ({
  clock: c.sites.clock,
  receipts: new D1ReceiptStore(c.env.DB),
  provider: await peppolProvider(c),
});

const letterMailDeps = (c: Context): letterMails.LetterMailDeps => ({
  ...c.sites,
  letters: new D1LetterMailStore(c.env.DB),
  mail: mailSender(c.env),
});

const interestRateDeps = (c: Context): interestRates.InterestRateDeps => ({
  interestRates: new D1InterestRateStore(c.env.DB),
  clock: c.sites.clock,
});

function followUpDeps(c: Context): quotationFollowUps.FollowUpDeps {
  return {
    followUps: new D1FollowUpStore(c.env.DB),
    quotations: new D1QuotationStore(c.env.DB),
    clock: c.sites.clock,
  };
}

async function recallNoticeDeps(c: Context): Promise<productRecalls.RecallNoticeDeps> {
  const recallNotices = new D1RecallNoticeStore(c.env.DB, await recordSealer(c.env));
  return { ...c.sites, recallNotices };
}

async function paymentHoldDeps(c: Context): Promise<paymentHolds.PaymentHoldDeps> {
  const paymentHoldStore = new D1PaymentHoldStore(c.env.DB, await recordSealer(c.env));
  return { ...c.sites, paymentHolds: paymentHoldStore };
}

async function inspectionVisitDeps(c: Context): Promise<inspectionVisits.InspectionVisitDeps> {
  const visitStore = new D1InspectionVisitStore(c.env.DB, await recordSealer(c.env));
  return { ...c.sites, inspectionVisits: visitStore, photoSealer: await photoSealer(c.env) };
}

/** Visits by an inspectorate (BC92, ADR 0159): administrators, and repairs for a supervisor. */
const INSPECTION_VISIT_HANDLERS = {
  'inspectionVisits.list': siteRead(
    async (c) => inspectionVisits.listInspectionVisits(await inspectionVisitDeps(c), c.actor),
    (value) => value,
  ),
  'inspectionVisits.add': added(async (c, b) =>
    inspectionVisits.addInspectionVisit(await inspectionVisitDeps(c), c.actor, b),
  ),
  'inspectionVisit.update': siteMutation(async (c, b) =>
    inspectionVisits.updateInspectionVisit(await inspectionVisitDeps(c), c.actor, id(c), b),
  ),
  'inspectionVisit.remove': siteRead(
    async (c) =>
      inspectionVisits.removeInspectionVisit(await inspectionVisitDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'inspectionVisit.shifts': siteRead(
    async (c) => inspectionVisits.shiftsAfterStop(await inspectionVisitDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.inspectionRepairs': siteRead(
    async (c) => inspectionVisits.listSiteRepairs(await inspectionVisitDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.quotedWork': siteRead(
    (c) =>
      quotedWork.siteQuotedWork(
        { ...c.sites, quotedWork: new D1QuotedWorkStore(c.env.DB) },
        c.actor,
        id(c),
      ),
    (value) => value,
  ),
  'inspectionVisitRepair.finish': siteRead(
    async (c) =>
      inspectionVisits.finishRepair(
        await inspectionVisitDeps(c),
        c.actor,
        id(c),
        c.params['lineId'] ?? '',
      ),
    (value) => value,
  ),
  'inspectionVisitPhoto.get': async (c) => {
    const result = await inspectionVisits.readVisitPhoto(
      await inspectionVisitDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    const { photo, bytes } = result.value;
    return photoResponse(c, photo.contentType, bytes.byteLength, bytes);
  },
  'inspectionVisitPhoto.put': async (c) => {
    const upload = await photoUpload(c);
    if (upload instanceof Response) return upload;
    const result = await inspectionVisits.uploadVisitPhoto(await inspectionVisitDeps(c), c.actor, {
      visitId: id(c),
      photoId: c.params['photoId'] ?? '',
      lineId: c.url.searchParams.get('line'),
      ...upload,
    });
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'inspectionVisitPhoto.remove': siteRead(
    async (c) =>
      inspectionVisits.removeVisitPhoto(
        await inspectionVisitDeps(c),
        c.actor,
        id(c),
        c.params['photoId'] ?? '',
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

function bankruptcyDeps(c: Context): bankruptcyFiles.BankruptcyDeps {
  return { ...c.sites, bankruptcies: new D1BankruptcyStore(c.env.DB) };
}

/** Money in and out: BC66, BC69, BC70 and BC77 (ADRs 0133 to 0136); administrators only. */
const OFFICE_MONEY_HANDLERS = {
  'customerPayments.list': siteRead(
    (c) => customerPayments.listCustomerPayments(customerPaymentDeps(c), c.actor),
    (value) => value,
  ),
  'customerPayments.addEntry': (c) =>
    withJson(c, async (body) => {
      const deps = customerPaymentDeps(c);
      const result = await customerPayments.addPaymentEntry(deps, c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    }),
  'eInvoiceInbox.list': siteRead(
    async (c) => eInvoiceInbox.listInbox(await inboxDeps(c), c.actor),
    (value) => value,
  ),
  'eInvoiceInbox.read': siteRead(
    async (c) =>
      eInvoiceInbox.readInboxDocument(
        await inboxDeps(c),
        c.actor,
        new URL(c.request.url).searchParams.get('reference'),
      ),
    (value) => value,
  ),
  'eInvoiceInbox.setAside': siteMutation(async (c, b) =>
    eInvoiceInbox.setInboxDocumentAside(await inboxDeps(c), c.actor, b),
  ),
  'invoiceSends.list': siteRead(
    async (c) => invoiceSends.listInvoiceSends(await invoiceSendDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'invoiceSends.send': (c) =>
    withJson(
      c,
      async (body) => {
        const result = await invoiceSends.sendInvoice(
          await invoiceSendDeps(c),
          c.actor,
          id(c),
          body,
        );
        return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
      },
      // The file, with room for the characters JSON escapes.
      1_100_000,
    ),
  'invoiceSends.followUp': siteMutation(async (c) =>
    invoiceSends.followUpSend(await invoiceSendDeps(c), c.actor, id(c)),
  ),
  'invoiceSends.settle': siteMutation(async (c, b) =>
    invoiceSends.settleSend(await invoiceSendDeps(c), c.actor, id(c), b),
  ),
  'eInvoiceConnection.get': siteRead(
    async (c) => eInvoiceConnection.getConnection(await connectionDeps(c), c.actor),
    (value) => value,
  ),
  'eInvoiceConnection.save': siteMutation(async (c, b) =>
    eInvoiceConnection.saveConnection(await connectionDeps(c), c.actor, b),
  ),
  'eInvoiceConnection.remove': siteMutation(async (c, b) =>
    eInvoiceConnection.removeConnection(await connectionDeps(c), c.actor, b),
  ),
  'eInvoiceConnection.check': siteMutation(async (c) =>
    eInvoiceConnection.checkConnection(await connectionDeps(c), c.actor),
  ),
  'invoiceSends.file': siteRead(
    async (c) => invoiceSends.readSentFile(await invoiceSendDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'letterMails.list': siteRead(
    (c) =>
      letterMails.listLetterMails(
        letterMailDeps(c),
        c.actor,
        c.url.searchParams.get('kind'),
        c.url.searchParams.get('subjectId'),
        c.url.searchParams.get('companyId'),
      ),
    (value) => value,
  ),
  'letterMails.send': (c) =>
    withJson(
      c,
      async (body) => {
        // The demo never e-mails anyone, whatever its configuration says.
        if (demoRestricted(c.demo)) return demoDisabled(c);
        const result = await letterMails.sendLetterMail(letterMailDeps(c), c.actor, body);
        return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
      },
      // The longest letter, with room for accents and the characters JSON escapes.
      64_000,
    ),
  'letterMails.retry': (c) =>
    demoRestricted(c.demo)
      ? Promise.resolve(demoDisabled(c))
      : siteMutation((m) => letterMails.retryLetterMail(letterMailDeps(m), m.actor, id(m)))(c),
  'letterMails.remove': siteRead(
    (c) => letterMails.removeLetterMail(letterMailDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'customerPayments.saveCollection': siteMutation((c, b) =>
    customerPayments.saveCollection(customerPaymentDeps(c), c.actor, id(c), b),
  ),
  'customerPaymentEntry.remove': siteRead(
    (c) => customerPayments.removePaymentEntry(customerPaymentDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'interestRates.list': siteRead(
    (c) => interestRates.listInterestRates(interestRateDeps(c), c.actor),
    (value) => value,
  ),
  'interestRates.save': siteMutation((c, b) =>
    interestRates.saveInterestRate(interestRateDeps(c), c.actor, b),
  ),
  'quotationFollowUps.list': siteRead(
    (c) => quotationFollowUps.listFollowUps(followUpDeps(c), c.actor),
    (value) => value,
  ),
  'quotationRevision.followUp.get': siteRead(
    (c) => quotationFollowUps.getFollowUp(followUpDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'quotationRevision.followUp': siteMutation((c, b) =>
    quotationFollowUps.saveFollowUp(followUpDeps(c), c.actor, id(c), b),
  ),
  'supplierInvoices.toPay': siteRead(
    (c) => supplierSettlements.listToPay(settlementDeps(c), c.actor),
    (value) => value,
  ),
  'supplierInvoice.settle': (c) =>
    withJson(c, async (body) => {
      const deps = settlementDeps(c);
      const result = await supplierSettlements.addSettlement(deps, c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    }),
  'supplierInvoiceSettlement.remove': siteRead(
    (c) => supplierSettlements.removeSettlement(settlementDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'supplierPaymentFiles.add': added((c, b) =>
    supplierSettlements.addPaymentFile(settlementDeps(c), c.actor, b),
  ),
  'supplierPaymentFile.remove': siteRead(
    (c) => supplierSettlements.removePaymentFile(settlementDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  productSearch: siteRead(
    (c) =>
      productRecalls.searchProduct(
        { ...c.sites, productSearch: new D1ProductSearchStore(c.env.DB) },
        c.actor,
        c.url.searchParams.get('q'),
      ),
    (value) => value,
  ),
  'recallNotices.list': siteRead(
    async (c) => productRecalls.listRecallNotices(await recallNoticeDeps(c), c.actor),
    (value) => value,
  ),
  'recallNotices.add': added(async (c, b) =>
    productRecalls.addRecallNotice(await recallNoticeDeps(c), c.actor, b),
  ),
  'recallNotice.update': siteMutation(async (c, b) =>
    productRecalls.updateRecallNotice(await recallNoticeDeps(c), c.actor, id(c), b),
  ),
  'recallNotice.remove': siteRead(
    async (c) => productRecalls.removeRecallNotice(await recallNoticeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'paymentHolds.list': siteRead(
    async (c) => paymentHolds.listPaymentHolds(await paymentHoldDeps(c), c.actor),
    (value) => value,
  ),
  'paymentHolds.companies': siteRead(
    async (c) => paymentHolds.claimedCompanies(await paymentHoldDeps(c), c.actor),
    (value) => value,
  ),
  'paymentHolds.add': added(async (c, b) =>
    paymentHolds.addPaymentHold(await paymentHoldDeps(c), c.actor, b),
  ),
  'paymentHold.update': siteMutation(async (c, b) =>
    paymentHolds.updatePaymentHold(await paymentHoldDeps(c), c.actor, id(c), b),
  ),
  'paymentHold.remove': siteRead(
    async (c) => paymentHolds.removePaymentHold(await paymentHoldDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'bankruptcyFiles.list': siteRead(
    (c) => bankruptcyFiles.listBankruptcyFiles(bankruptcyDeps(c), c.actor),
    (value) => value,
  ),
  'bankruptcyFiles.parties': siteRead(
    (c) => bankruptcyFiles.bankruptParties(bankruptcyDeps(c), c.actor),
    (value) => value,
  ),
  'bankruptcyFiles.add': (c) =>
    withJson(c, async (body) => {
      const result = await bankruptcyFiles.addBankruptcyFile(bankruptcyDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    }),
  'bankruptcyFile.update': siteMutation((c, b) =>
    bankruptcyFiles.updateBankruptcyFile(bankruptcyDeps(c), c.actor, id(c), b),
  ),
  'bankruptcyFile.remove': siteRead(
    (c) => bankruptcyFiles.removeBankruptcyFile(bankruptcyDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'officeReminders.read': siteRead(
    async (c) =>
      readOfficeReminders(
        {
          ...(await inspectionVisitDeps(c)),
          ...(await paymentHoldDeps(c)),
          wageClaims: wageClaimStore(c.env.DB, () => recordSealer(c.env)),
          officeReminders: new D1OfficeReminderStore(c.env.DB),
          paperworkSources: {
            retention: c.sites.retention,
            photos: c.sites.photos,
            services: connectedServices(c.env, providersOffered(c).length > 0),
          },
        },
        c.actor,
      ),
    (value) => value,
  ),
  'siteReminders.read': siteRead(
    (c) =>
      readSiteReminders(
        {
          ...c.sites,
          choices: new D1CompanyChoicesStore(c.env.DB),
          sitePaperwork: (day, sites) => readSitePaperwork(c.env.DB, day, sites),
        },
        c.actor,
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Working-time arrangements (BC22, ADR 0044 amendment of 6 December 2026). */
function arrangementDeps(c: Context): workingTimeArrangements.ArrangementDeps {
  return {
    arrangements: new D1WorkingTimeArrangementStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
  };
}

const WORKING_TIME_ARRANGEMENT_HANDLERS = {
  'workingTimeArrangements.list': siteRead(
    (c) => workingTimeArrangements.listArrangements(arrangementDeps(c), c.actor),
    (value) => value,
  ),
  'workingTimeArrangements.add': (c) =>
    withJson(c, async (body) => {
      const result = await workingTimeArrangements.addArrangement(
        arrangementDeps(c),
        c.actor,
        body,
      );
      // A replay answers 200 with the stored arrangement, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'workingTimeArrangement.remove': siteRead(
    (c) => workingTimeArrangements.removeArrangement(arrangementDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  // Letters on weekend and public-holiday work (amendment of 23 December 2026).
  'weekendNotices.list': siteRead(
    (c) =>
      weekendWork.listNotices(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (value) => value,
  ),
  'weekendNotices.add': (c) =>
    withJson(c, async (body) => {
      const result = await weekendWork.addNotice(c.sites, c.actor, body);
      return respond(
        c,
        result,
        (value) => value.notice,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'weekendNotice.remove': siteRead(
    (c) => weekendWork.removeNotice(c.sites, c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Wage categories per worker, from a date (BC35, ADR 0077). */
function wageCategoryDeps(c: Context): wageCategories.WageCategoryDeps {
  return {
    categories: new D1WageCategoryStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
  };
}

const WAGE_CATEGORY_HANDLERS = {
  'wageCategories.list': siteRead(
    (c) => wageCategories.listWageCategories(wageCategoryDeps(c), c.actor),
    (value) => value,
  ),
  'wageCategories.add': (c) =>
    withJson(c, async (body) => {
      const result = await wageCategories.addWageCategory(wageCategoryDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'wageCategory.remove': siteRead(
    (c) => wageCategories.removeWageCategory(wageCategoryDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** A project's public works contract and its claims (BC25, ADR 0082). */
function publicContractDeps(c: Context): publicContracts.PublicContractDeps {
  return {
    contracts: new D1PublicContractStore(c.env.DB),
    terms: new D1PublicTermStore(c.env.DB),
    privateTerms: new D1ProjectTermStore(c.env.DB),
    chain: new D1ChainStore(c.env.DB),
    recognitions: new D1RecognitionStore(c.env.DB),
    choices: c.sites.choices,
    store: c.sites.store,
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
  };
}

/** With what attached files need: the store, and the key they are sealed with (ADR 0189). */
const attachedDeps = async (
  c: Context,
): Promise<Context['sites'] & attachedFiles.AttachedFileDeps> => ({
  ...c.sites,
  attached: new D1AttachedFileStore(c.env.DB),
  sealer: await recordSealer(c.env),
});
const publicEventDeps = async (c: Context): Promise<publicContracts.PublicEventDeps> => ({
  ...(await attachedDeps(c)),
  ...publicContractDeps(c),
});

/** Opening, storing and removing a photo of one record, sealed as every attached file is. */
const attachedPhotoHandlers = <D>(of: {
  readonly deps: (c: Context) => Promise<D>;
  readonly open: AttachedPhotoCall<D, attachedFiles.OpenedFile>;
  readonly add: (
    deps: D,
    actor: Actor | null,
    ownerId: string,
    upload: {
      readonly photoId: string;
      readonly bytes: Uint8Array;
      readonly declaredType: string | null;
    },
  ) => Promise<Result<{ readonly id: string; readonly replayed: boolean }>>;
  readonly remove: AttachedPhotoCall<D, { readonly removed: true }>;
}): Record<'get' | 'put' | 'remove', Handler> => ({
  get: async (c) => {
    const photoId = c.params['photoId'] ?? '';
    const result = await of.open(await of.deps(c), c.actor, id(c), photoId);
    if (!result.ok) return respond(c, result, () => null);
    const { file, bytes } = result.value;
    return photoResponse(c, file.content.contentType, bytes.byteLength, bytes);
  },
  put: async (c) => {
    const upload = await photoUpload(c);
    if (upload instanceof Response) return upload;
    const photoId = c.params['photoId'] ?? '';
    const result = await of.add(await of.deps(c), c.actor, id(c), { photoId, ...upload });
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  remove: siteRead(
    async (c) => of.remove(await of.deps(c), c.actor, id(c), c.params['photoId'] ?? ''),
    (value) => value,
  ),
});
type AttachedPhotoCall<D, T> = (
  deps: D,
  actor: Actor | null,
  ownerId: string,
  photoId: string,
) => Promise<Result<T>>;

/** Downloaded, never shown in Flie's own origin: a file from outside may hold anything. */
function documentResponse(
  c: Context,
  { file, bytes }: attachedFiles.OpenedFile,
  title = file.document?.title ?? '',
): Response {
  const { contentType } = file.content;
  const name = downloadName(title, contentType);
  const response = photoResponse(c, contentType, bytes.byteLength, bytes);
  response.headers.set('content-disposition', `attachment; filename="${name}"`);
  response.headers.set('content-security-policy', "default-src 'none'; sandbox");
  return response;
}

const eventPhotos = attachedPhotoHandlers({
  deps: publicEventDeps,
  open: publicContracts.openEventPhoto,
  add: publicContracts.addEventPhoto,
  remove: publicContracts.removeEventPhoto,
});
const signedCopies = attachedPhotoHandlers({
  deps: attachedDeps,
  open: firePermissions.openSignedCopy,
  add: firePermissions.addSignedCopy,
  remove: firePermissions.removeSignedCopy,
});

const paperFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'company-paper'),
  kind: 'company-paper',
  nameOf: async (paperId) => {
    const paper = await new D1OfficeRegisterStore(c.env.DB).get(REGISTERS.companyPapers, paperId);
    const name = paper?.['name'] ?? '';
    return paper === null ? null : typeof name === 'string' ? name : '';
  },
  enabled: () => Promise.resolve(true),
});
const visitFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'appliance-visit'),
  kind: 'appliance-visit',
  nameOf: async (visitId) => {
    const { appliances } = applianceDeps(c);
    const visit = await appliances.getVisit(visitId);
    const appliance = visit === null ? null : await appliances.get(visit.applianceId);
    return visit === null || appliance === null ? null : `${appliance.label} ${visit.doneOn}`;
  },
  enabled: async () => (await currentChoices(applianceDeps(c).choices)).maintenanceRegister,
});
const inspectionFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'equipment-inspection'),
  kind: 'equipment-inspection',
  nameOf: async (inspectionId) => {
    const one = await equipmentDeps(c).equipment.get(inspectionId);
    return one === null ? null : `${one.equipment} ${one.inspectedOn}`;
  },
  enabled: async () => (await currentChoices(equipmentDeps(c).choices)).equipmentRegister,
});
const vehiclePaperFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'vehicle-paper'),
  kind: 'vehicle-paper',
  nameOf: async (paperId) => {
    const { papers, vehicles } = vehiclePaperDeps(c);
    const paper = await papers.get(paperId);
    const vehicle = paper === null ? null : await vehicles.getVehicle(paper.vehicleId);
    return paper === null ? null : `${vehicle?.label ?? ''} ${paper.validUntil}`.trim();
  },
  enabled: () => Promise.resolve(true),
});

const wasteFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'waste-removal'),
  kind: 'waste-removal',
  nameOf: async (removalId) => {
    const removal = await wasteDeps(c).waste.get(removalId);
    return removal === null ? null : `waste ${removal.stream} ${removal.removedOn}`;
  },
  enabled: async () => (await currentChoices(wasteDeps(c).choices)).wasteRegister,
});

const supplierInvoiceFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'supplier-invoice'),
  kind: 'supplier-invoice',
  nameOf: async (invoiceId) => {
    const invoice = await new D1SupplierInvoiceStore(c.env.DB).get(invoiceId);
    return invoice === null ? null : `${invoice.supplierName} ${invoice.number}`;
  },
  enabled: () => Promise.resolve(true),
});

const damagePaperDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'damage-file'),
  kind: 'damage-file',
  nameOf: async (fileId) => {
    const file = await new D1OfficeRegisterStore(c.env.DB).get(REGISTERS.damageFiles, fileId);
    if (file === null) return null;
    const day = file['happenedOn'];
    return typeof day === 'string' ? `damage ${day}` : 'damage';
  },
  enabled: () => Promise.resolve(true),
});

/** The signed copy goes with a version the customer was sent, never with a draft. */
const signedQuotationDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'signed-quotation'),
  kind: 'signed-quotation',
  nameOf: async (revisionId) => {
    const revision = await new D1QuotationStore(c.env.DB).getRevision(revisionId);
    return revision === null || revision.state === 'draft'
      ? null
      : `signed ${revision.title} ${String(revision.number)}`;
  },
  enabled: () => Promise.resolve(true),
});

/** The paper goes with a delivery marked as recycled material. */
const recycledFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'recycled-load'),
  kind: 'recycled-load',
  nameOf: async (deliveryId) => {
    const load = await new D1RecycledLoadStore(c.env.DB).find(deliveryId);
    return load === null || load.facts === null ? null : `recycled ${load.deliveredOn}`;
  },
  enabled: () => Promise.resolve(true),
});

/** The paper of a part that the company keeps; one that is "not for us" takes no paper. */
const firePartFileDeps = async (c: Context): Promise<recordFiles.RecordFileDeps> => ({
  ...(await attachedDeps(c)),
  attached: new D1RecordFileStore(c.env.DB, 'fire-part'),
  kind: 'fire-part',
  nameOf: async (partId) => {
    const one = await new D1OfficeRegisterStore(c.env.DB).get(REGISTERS.fireParts, partId);
    const part = one === null || one['notForUs'] !== null ? null : one['part'];
    return typeof part === 'string' ? `fire ${part}` : null;
  },
  enabled: () => Promise.resolve(true),
});

/** The files of one kind of record; `owner` is what the answer calls the record's id. */
function recordFileHandlers(
  deps: (c: Context) => Promise<recordFiles.RecordFileDeps>,
  owner:
    | 'paperId'
    | 'visitId'
    | 'inspectionId'
    | 'removalId'
    | 'invoiceId'
    | 'damageId'
    | 'revisionId'
    | 'deliveryId'
    | 'partId',
): Record<'list' | 'of' | 'get' | 'put' | 'remove', Handler> {
  const shown = ({ id, recordId, ...rest }: recordFiles.RecordFile): Record<string, unknown> => ({
    id,
    [owner]: recordId,
    ...rest,
  });
  const fileId = (c: Context): string => c.params['fileId'] ?? '';
  return {
    list: siteRead(
      async (c) => recordFiles.listRecordFiles(await deps(c), c.actor),
      ({ files, ready }) => ({ files: files.map(shown), ready }),
    ),
    of: siteRead(
      async (c) => recordFiles.listRecordFiles(await deps(c), c.actor, id(c)),
      ({ files, ready }) => ({ files: files.map(shown), ready }),
    ),
    get: async (c) => {
      const result = await recordFiles.openRecordFile(await deps(c), c.actor, id(c), fileId(c));
      return result.ok
        ? documentResponse(c, result.value, result.value.name)
        : respond(c, result, () => null);
    },
    put: async (c) => {
      if (demoRestricted(c.demo)) return demoDisabled(c);
      if (c.env.FILES === undefined) return noPhotoStorage(c);
      const bytes = await uploadedBytes(c, DOCUMENT_MAX_BYTES);
      if (bytes instanceof Response) return bytes;
      const upload = { id: fileId(c), bytes };
      const result = await recordFiles.addRecordFile(await deps(c), c.actor, id(c), upload);
      return respond(
        c,
        result,
        ({ file, replayed }) => ({ file: shown(file), replayed }),
        result.ok && !result.value.replayed ? 201 : 200,
      );
    },
    remove: siteRead(
      async (c) => recordFiles.removeRecordFile(await deps(c), c.actor, id(c), fileId(c)),
      (value) => value,
    ),
  };
}
const paperFiles = recordFileHandlers(paperFileDeps, 'paperId');
const visitFiles = recordFileHandlers(visitFileDeps, 'visitId');
const inspectionFiles = recordFileHandlers(inspectionFileDeps, 'inspectionId');
const vehiclePaperFiles = recordFileHandlers(vehiclePaperFileDeps, 'paperId');
const wasteRemovalFiles = recordFileHandlers(wasteFileDeps, 'removalId');
const supplierInvoiceFiles = recordFileHandlers(supplierInvoiceFileDeps, 'invoiceId');
const damagePapers = recordFileHandlers(damagePaperDeps, 'damageId');
const recycledFiles = recordFileHandlers(recycledFileDeps, 'deliveryId');
const firePartFiles = recordFileHandlers(firePartFileDeps, 'partId');
const signedQuotations = recordFileHandlers(signedQuotationDeps, 'revisionId');

/** Files attached to a record (BC37, BC40, BC43, BC45, BC52, BC57, BC61, BC62 and BC67; ADRs 0049, 0111, 0115, 0116, 0137, 0188 and 0189). */
const ATTACHED_FILE_HANDLERS = {
  'companyPaperFiles.list': paperFiles.list,
  'companyPaperFile.get': paperFiles.get,
  'companyPaperFile.put': paperFiles.put,
  'companyPaperFile.remove': paperFiles.remove,
  'applianceVisitFiles.list': visitFiles.list,
  'applianceVisitFile.get': visitFiles.get,
  'applianceVisitFile.put': visitFiles.put,
  'applianceVisitFile.remove': visitFiles.remove,
  'equipmentInspectionFiles.list': inspectionFiles.list,
  'equipmentInspectionFile.get': inspectionFiles.get,
  'equipmentInspectionFile.put': inspectionFiles.put,
  'equipmentInspectionFile.remove': inspectionFiles.remove,
  'vehiclePaperFiles.list': vehiclePaperFiles.list,
  'vehiclePaperFile.get': vehiclePaperFiles.get,
  'vehiclePaperFile.put': vehiclePaperFiles.put,
  'vehiclePaperFile.remove': vehiclePaperFiles.remove,
  'wasteRemovalFiles.list': wasteRemovalFiles.list,
  'wasteRemovalFile.get': wasteRemovalFiles.get,
  'wasteRemovalFile.put': wasteRemovalFiles.put,
  'wasteRemovalFile.remove': wasteRemovalFiles.remove,
  'supplierInvoiceFiles.list': supplierInvoiceFiles.list,
  'supplierInvoiceFile.get': supplierInvoiceFiles.get,
  'supplierInvoiceFile.put': supplierInvoiceFiles.put,
  'supplierInvoiceFile.remove': supplierInvoiceFiles.remove,
  'damagePapers.list': damagePapers.list,
  'damagePaper.get': damagePapers.get,
  'damagePaper.put': damagePapers.put,
  'damagePaper.remove': damagePapers.remove,
  'recycledFiles.list': recycledFiles.list,
  'recycledFile.get': recycledFiles.get,
  'recycledFile.put': recycledFiles.put,
  'recycledFile.remove': recycledFiles.remove,
  'firePartFiles.list': firePartFiles.list,
  'firePartFile.get': firePartFiles.get,
  'firePartFile.put': firePartFiles.put,
  'firePartFile.remove': firePartFiles.remove,
  'signedQuotations.of': signedQuotations.of,
  'signedQuotation.get': signedQuotations.get,
  'signedQuotation.put': signedQuotations.put,
  'signedQuotation.remove': signedQuotations.remove,
  'publicEventPhoto.get': eventPhotos.get,
  'publicEventPhoto.put': eventPhotos.put,
  'publicEventPhoto.remove': eventPhotos.remove,
  'signedCopyPhoto.get': signedCopies.get,
  'signedCopyPhoto.put': signedCopies.put,
  'signedCopyPhoto.remove': signedCopies.remove,
  'project.documents.list': siteRead(
    async (c) => projectDocuments.listProjectDocuments(await attachedDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.documents.announce': added(async (c, b) =>
    projectDocuments.announceDocument(await attachedDeps(c), c.actor, id(c), b),
  ),
  'projectDocument.remove': siteRead(
    async (c) => projectDocuments.removeDocument(await attachedDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'projectDocument.access': (c) =>
    withJson(c, async (body) =>
      respond(
        c,
        await projectDocuments.setDocumentAccess(await attachedDeps(c), c.actor, id(c), body),
        (value) => value,
      ),
    ),
  'worksite.documents.list': siteRead(
    async (c) => projectDocuments.listSiteDocuments(await attachedDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'me.siteDocuments.list': siteRead(
    async (c) => projectDocuments.listMySiteDocuments(await attachedDeps(c), c.actor),
    (value) => value,
  ),
  'worksite.document.get': async (c) => {
    const result = await projectDocuments.openSiteDocument(
      await attachedDeps(c),
      c.actor,
      id(c),
      c.params['documentId'] ?? '',
    );
    return result.ok ? documentResponse(c, result.value) : respond(c, result, () => null);
  },
  'projectDocument.file.put': async (c) => {
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const bytes = await uploadedBytes(c, DOCUMENT_MAX_BYTES);
    if (bytes instanceof Response) return bytes;
    const deps = await attachedDeps(c);
    const result = await projectDocuments.storeDocument(deps, c.actor, id(c), bytes);
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'projectDocument.file.get': async (c) => {
    const result = await projectDocuments.openDocument(await attachedDeps(c), c.actor, id(c));
    return result.ok ? documentResponse(c, result.value) : respond(c, result, () => null);
  },
  'customer.project.document': async (c) => {
    if (c.customer === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const result = await projectDocuments.openSharedDocument(
      { ...handoverDeps(c), ...(await attachedDeps(c)) },
      c.customer,
      id(c),
      c.params['documentId'] ?? '',
    );
    return result.ok ? documentResponse(c, result.value) : respond(c, result, () => null);
  },
} satisfies Partial<Record<RouteId, Handler>>;

const publicAdvanceDeps = (c: Context): publicAdvances.PublicAdvanceDeps => ({
  ...c.sites,
  advances: new D1PublicAdvanceStore(c.env.DB),
  companySize: async () => (await new D1CompanyChoicesStore(c.env.DB).get())?.companySize ?? null,
});

const publicTermDeps = (c: Context): publicTerms.PublicTermDeps => ({
  ...c.sites,
  terms: new D1PublicTermStore(c.env.DB),
});

const projectTermDeps = (c: Context): projectTerms.ProjectTermDeps => ({
  ...c.sites,
  terms: new D1ProjectTermStore(c.env.DB),
});

const PUBLIC_CONTRACT_HANDLERS = {
  'project.term.get': siteRead(
    (c) => projectTerms.getProjectTerm(projectTermDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.term.save': siteMutation((c, b) =>
    projectTerms.saveProjectTerm(projectTermDeps(c), c.actor, id(c), b),
  ),
  'project.term.remove': siteRead(
    (c) => projectTerms.removeProjectTerm(projectTermDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.publicTerm.get': siteRead(
    (c) => publicTerms.getPublicTerm(publicTermDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'publicTerms.list': siteRead(
    (c) => publicTerms.listRunningTerms(publicTermDeps(c), c.actor),
    (value) => value,
  ),
  'project.publicTerm.save': siteMutation((c, b) =>
    publicTerms.savePublicTerm(publicTermDeps(c), c.actor, id(c), b),
  ),
  'project.publicTerm.remove': siteRead(
    (c) => publicTerms.removePublicTerm(publicTermDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.publicAdvance.get': siteRead(
    (c) => publicAdvances.getPublicAdvance(publicAdvanceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.publicAdvance.save': siteMutation((c, b) =>
    publicAdvances.savePublicAdvance(publicAdvanceDeps(c), c.actor, id(c), b),
  ),
  'project.publicAdvance.remove': siteRead(
    (c) => publicAdvances.removePublicAdvance(publicAdvanceDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.publicContract.get': siteRead(
    (c) => publicContracts.getPublicContract(publicContractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.publicContract.save': siteMutation((c, b) =>
    publicContracts.savePublicContract(publicContractDeps(c), c.actor, id(c), b),
  ),
  'project.publicContract.remove': siteRead(
    (c) => publicContracts.removePublicContract(publicContractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.worksDeclarations.get': siteRead(
    (c) => getSiteWorksDeclarations(c.sites, c.actor, id(c)),
    (value) => value,
  ),
  'worksite.publicContract.get': siteRead(
    (c) => publicContracts.getSitePublicContract(publicContractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.publicEvents.get': siteRead(
    async (c) => publicContracts.getSitePublicEvents(await publicEventDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'worksite.publicEvents.add': added((c, b) =>
    publicContracts.recordSiteEvent(publicContractDeps(c), c.actor, id(c), b),
  ),
  'publicClaim.save': siteMutation((c, b) =>
    publicContracts.savePublicClaim(publicContractDeps(c), c.actor, id(c), b),
  ),
  'project.claimStatements.get': siteRead(
    (c) => publicContracts.getClaimStatements(publicContractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'publicClaim.statement.save': siteMutation(
    (c, b) => publicContracts.saveClaimStatement(publicContractDeps(c), c.actor, id(c), b),
    200,
    MAX_LINES_JSON_BYTES,
  ),
  'project.publicEvents.list': siteRead(
    async (c) => publicContracts.getPublicEvents(await publicEventDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'publicEvent.save': siteMutation((c, b) =>
    publicContracts.savePublicEvent(publicContractDeps(c), c.actor, id(c), b),
  ),
  'publicEvent.remove': siteRead(
    async (c) => publicContracts.removePublicEvent(await publicEventDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'publicClaim.remove': siteRead(
    (c) => publicContracts.removePublicClaim(publicContractDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** References to the company's prevention documents (BC37, ADR 0084). */
function preventionDeps(c: Context): prevention.PreventionDocumentDeps {
  return { documents: new D1PreventionDocumentStore(c.env.DB), clock: c.sites.clock };
}

const PREVENTION_HANDLERS = {
  'preventionDocuments.list': siteRead(
    (c) => prevention.listPreventionDocuments(preventionDeps(c), c.actor),
    (value) => value,
  ),
  'preventionDocuments.add': (c) =>
    withJson(c, async (body) => {
      const result = await prevention.addPreventionDocument(preventionDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'preventionDocument.remove': siteRead(
    (c) => prevention.removePreventionDocument(preventionDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Collective agreements the company adds beside the shipped list (BC30, ADR 0074). */
function companyAgreementDeps(c: Context): companyAgreements.CompanyAgreementDeps {
  return { agreements: new D1CompanyAgreementStore(c.env.DB), clock: c.sites.clock };
}

const COMPANY_AGREEMENT_HANDLERS = {
  'companyAgreements.list': siteRead(
    (c) => companyAgreements.listCompanyAgreements(companyAgreementDeps(c), c.actor),
    (value) => value,
  ),
  'companyAgreements.add': (c) =>
    withJson(c, async (body) => {
      const result = await companyAgreements.addCompanyAgreement(
        companyAgreementDeps(c),
        c.actor,
        body,
      );
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'companyAgreement.remove': siteRead(
    (c) => companyAgreements.removeCompanyAgreement(companyAgreementDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Contractor recognitions, the company's own and its chain's (BC31, ADR 0083). */
function recognitionDeps(c: Context): recognitions.RecognitionDeps {
  return {
    recognitions: new D1RecognitionStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
  };
}

const RECOGNITION_HANDLERS = {
  'project.recognitions.list': siteRead(
    (c) => recognitions.listChainRecognitions(recognitionDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'companyRecognitions.list': siteRead(
    (c) => recognitions.listRecognitions(recognitionDeps(c), c.actor),
    (value) => value,
  ),
  'companyRecognitions.add': (c) =>
    withJson(c, async (body) => {
      const result = await recognitions.addRecognition(recognitionDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'companyRecognition.remove': siteRead(
    (c) => recognitions.removeRecognition(recognitionDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** A project's certificate checklist (BC40, ADR 0079). */
function projectCertificateDeps(c: Context): projectCertificates.ProjectCertificateDeps {
  return {
    certificates: new D1ProjectCertificateStore(c.env.DB),
    store: c.sites.store,
    choices: new D1CompanyChoicesStore(c.env.DB),
    clock: c.sites.clock,
  };
}

const PROJECT_CERTIFICATE_HANDLERS = {
  'project.certificates.list': siteRead(
    (c) => projectCertificates.listCertificates(projectCertificateDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'project.certificates.add': (c) =>
    withJson(c, async (body) => {
      const result = await projectCertificates.addCertificate(
        projectCertificateDeps(c),
        c.actor,
        id(c),
        body,
      );
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'projectCertificate.remove': siteRead(
    (c) => projectCertificates.removeCertificate(projectCertificateDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Daily travel per worker (BC35, ADR 0077 amendment). */
function travelDayDeps(c: Context): travelDays.TravelDayDeps {
  return {
    travel: new D1TravelDayStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
    choices: new D1CompanyChoicesStore(c.env.DB),
  };
}

const siteTravelDeps = (c: Context): siteTravel.SiteTravelDeps => ({
  ...c.sites,
  travel: new D1TravelDayStore(c.env.DB),
  choices: new D1CompanyChoicesStore(c.env.DB),
  crewMessages: new D1CrewMessageStore(c.env.DB),
});

const TRAVEL_DAY_HANDLERS = {
  'worksite.travel.form': siteRead(
    (c) =>
      siteTravel.siteTravelForm(siteTravelDeps(c), c.actor, id(c), c.url.searchParams.get('day')),
    (value) => value,
  ),
  'worksite.travel.add': (c) =>
    withJson(c, async (body) => {
      const result = await siteTravel.addSiteTravelDay(siteTravelDeps(c), c.actor, id(c), body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'travelDays.list': siteRead(
    (c) => travelDays.listTravelDays(travelDayDeps(c), c.actor, c.url.searchParams.get('month')),
    (value) => value,
  ),
  'me.travel': siteRead(
    (c) => travelDays.myTravel(travelDayDeps(c), c.actor),
    (value) => value,
  ),
  'travelYear.read': siteRead(
    (c) => travelDays.travelYear(travelDayDeps(c), c.actor, c.url.searchParams.get('year')),
    (value) => value,
  ),
  'travelDays.add': (c) =>
    withJson(c, async (body) => {
      const result = await travelDays.addTravelDay(travelDayDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'travelDay.remove': siteRead(
    (c) => travelDays.removeTravelDay(travelDayDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Hours with a supplement and own tools per worker, as company choices (BC35, ADR 0118). */
function payRecordDeps(c: Context): payRecords.PayRecordDeps {
  return {
    ...c.sites,
    records: new D1PayRecordStore(c.env.DB),
    choices: new D1CompanyChoicesStore(c.env.DB),
  };
}

const siteSupplementDeps = (c: Context): siteSupplements.SiteSupplementDeps => ({
  ...payRecordDeps(c),
  ...c.sites,
  crewMessages: new D1CrewMessageStore(c.env.DB),
});

const PAY_RECORD_HANDLERS = {
  'worksite.supplements.form': siteRead(
    (c) =>
      siteSupplements.siteSupplementForm(
        siteSupplementDeps(c),
        c.actor,
        id(c),
        c.url.searchParams.get('day'),
      ),
    (value) => value,
  ),
  'worksite.supplements.add': (c) =>
    withJson(c, async (body) => {
      const result = await siteSupplements.addSiteSupplementHours(
        siteSupplementDeps(c),
        c.actor,
        id(c),
        body,
      );
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'me.supplementHours': siteRead(
    (c) => payRecords.mySupplementHours(payRecordDeps(c), c.actor),
    (value) => value,
  ),
  'supplementHours.list': siteRead(
    (c) =>
      payRecords.listSupplementHours(payRecordDeps(c), c.actor, c.url.searchParams.get('month')),
    (value) => value,
  ),
  'supplementHours.add': (c) =>
    withJson(c, async (body) => {
      const result = await payRecords.addSupplementHours(payRecordDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'supplementHours.remove': siteRead(
    (c) => payRecords.removeSupplementHours(payRecordDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'ownTools.list': siteRead(
    (c) => payRecords.listOwnTools(payRecordDeps(c), c.actor),
    (value) => value,
  ),
  'ownTools.add': (c) =>
    withJson(c, async (body) => {
      const result = await payRecords.addOwnTools(payRecordDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'ownTools.remove': siteRead(
    (c) => payRecords.removeOwnTools(payRecordDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** What the installation is connected to, as the privacy papers list it: never a name or a secret. */
function connectedServices(env: Env, signIn: boolean): Readonly<Record<string, boolean>> {
  return {
    photos: env.FILES !== undefined || env.FILES_KV !== undefined,
    mail: mailSender(env) !== null,
    signIn,
    attendance: env.CIAO_ADAPTER === 'enabled',
    catena: env.CATENA_ADAPTER === 'enabled',
    billRetainment: env.BILLRETAINMENT_ADAPTER === 'enabled',
  };
}

/** The drafts of the company's privacy papers and its log of requests and incidents (ADR 0119). */
function privacyPapersDeps(c: Context): privacyPapers.PrivacyPapersDeps {
  return {
    papers: new D1PrivacyPapersStore(c.env.DB),
    choices: new D1CompanyChoicesStore(c.env.DB),
    retention: c.sites.retention,
    photos: c.sites.photos,
    services: connectedServices(c.env, providersOffered(c).length > 0),
    clock: c.sites.clock,
  };
}

function privacyLogDeps(c: Context): privacyLog.PrivacyLogDeps {
  return {
    log: new D1PrivacyLogStore(c.env.DB),
    choices: new D1CompanyChoicesStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
  };
}

const PRIVACY_PAPER_HANDLERS = {
  'privacyPapers.get': siteRead(
    (c) => privacyPapers.readPrivacyPapers(privacyPapersDeps(c), c.actor),
    (value) => value,
  ),
  'privacyPapers.save': siteMutation((c, b) =>
    privacyPapers.savePrivacyPapers(privacyPapersDeps(c), c.actor, b),
  ),
  'privacyLog.list': siteRead(
    (c) => privacyLog.listPrivacyLog(privacyLogDeps(c), c.actor),
    (value) => value,
  ),
  'privacyLog.add': (c) =>
    withJson(c, async (body) => {
      const result = await privacyLog.addPrivacyLogEntry(privacyLogDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'privacyLog.update': siteMutation((c, b) =>
    privacyLog.updatePrivacyLogEntry(privacyLogDeps(c), c.actor, id(c), b),
  ),
  'privacyLog.remove': siteRead(
    (c) => privacyLog.removePrivacyLogEntry(privacyLogDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** The social inspection's notices about unpaid wages (BC46, ADR 0098). */
function wageNoticeDeps(c: Context): wageNotices.WageNoticeDeps {
  return { ...c.sites, notices: new D1WageNoticeStore(c.env.DB) };
}

const WAGE_NOTICE_HANDLERS = {
  'wageNotices.list': siteRead(
    (c) => wageNotices.listWageNotices(wageNoticeDeps(c), c.actor),
    (value) => value,
  ),
  'wageNotices.hours': siteRead(
    (c) =>
      wageNotices.readEmployerHours(
        wageNoticeDeps(c),
        c.actor,
        c.url.searchParams.get('employerId') ?? '',
        c.url.searchParams.get('month'),
      ),
    (value) => value,
  ),
  'wageNotice.save': siteMutation((c, b) =>
    wageNotices.saveWageNotice(wageNoticeDeps(c), c.actor, id(c), b),
  ),
  'wageNotice.remove': siteRead(
    (c) => wageNotices.removeWageNotice(wageNoticeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Team work on site, confirmed by the office (BC51, ADR 0125). */
function teamWorkDeps(c: Context): teamWork.TeamWorkDeps {
  return {
    ...c.sites,
    teamWork: new D1TeamWorkStore(c.env.DB),
    choices: new D1CompanyChoicesStore(c.env.DB),
  };
}

function hoursStatementDeps(c: Context): hoursStatement.HoursStatementDeps {
  return {
    ...c.sites,
    statements: new D1HoursStatementStore(c.env.DB),
    choices: new D1CompanyChoicesStore(c.env.DB),
    arrangements: new D1WorkingTimeArrangementStore(c.env.DB),
    workRules: new D1WorkRulesHoursStore(c.env.DB),
  };
}

const statementPeriod = (c: Context): hoursStatement.PeriodQuery => ({
  from: c.url.searchParams.get('from'),
  to: c.url.searchParams.get('to'),
});

const TEAM_WORK_HANDLERS = {
  // A statement of hours with each pay slip (BC125, ADR 0244).
  'hoursStatement.read': siteRead(
    (c) =>
      hoursStatement.readHoursStatement(hoursStatementDeps(c), c.actor, {
        workerId: c.url.searchParams.get('workerId'),
        ...statementPeriod(c),
      }),
    (value) => value,
  ),
  'me.hoursStatement': siteRead(
    (c) => hoursStatement.myHoursStatement(hoursStatementDeps(c), c.actor, statementPeriod(c)),
    (value) => value,
  ),
  // Days worked, for counting meal vouchers (BC35, ADR 0118 amendment).
  'workedDays.read': siteRead(
    (c) => readWorkedDays(teamWorkDeps(c), c.actor, c.url.searchParams.get('month')),
    (value) => value,
  ),
  'teamWork.read': siteRead(
    (c) => teamWork.readTeamWork(teamWorkDeps(c), c.actor, c.url.searchParams.get('month')),
    (value) => value,
  ),
  'teamWork.add': (c) =>
    withJson(c, async (body) => {
      const result = await teamWork.addTeamWork(teamWorkDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'teamWork.remove': siteRead(
    (c) => teamWork.removeTeamWork(teamWorkDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** The mark that a week was given to payroll (BC53, ADR 0199). */
function payrollGivenDeps(c: Context): PayrollGivenDeps {
  return { given: new D1PayrollGivenStore(c.env.DB), clock: c.sites.clock };
}

/** Part-time contracts, their published plans and recorded time (BC55, ADR 0124). */
function partTimeDeps(c: Context): partTime.PartTimeDeps {
  return {
    partTime: new D1PartTimeStore(c.env.DB),
    planning: c.sites.planning,
    time: c.sites.time,
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
    choices: new D1CompanyChoicesStore(c.env.DB),
  };
}

const PART_TIME_HANDLERS = {
  'partTime.read': siteRead(
    (c) =>
      partTime.readPartTime(partTimeDeps(c), c.actor, {
        from: c.url.searchParams.get('from'),
        to: c.url.searchParams.get('to'),
      }),
    (value) => value,
  ),
  'partTime.records': siteRead(
    (c) =>
      partTime.readPartTimeRecords(partTimeDeps(c), c.actor, {
        workerId: c.url.searchParams.get('workerId'),
        from: c.url.searchParams.get('from'),
        to: c.url.searchParams.get('to'),
      }),
    (value) => value,
  ),
  'engagement.partTime.set': siteMutation((c, b) =>
    partTime.setPartTimeTerms(partTimeDeps(c), c.actor, id(c), b),
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** The hours the company's work rules state, from a date (BC41, ADR 0063). */
function workRulesDeps(c: Context): workRulesHours.WorkRulesHoursDeps {
  return { workRules: new D1WorkRulesHoursStore(c.env.DB), clock: c.sites.clock };
}

const WORK_RULES_HOURS_HANDLERS = {
  'workRulesHours.list': siteRead(
    (c) => workRulesHours.listWorkRulesHours(workRulesDeps(c), c.actor),
    (value) => value,
  ),
  'workRulesHours.add': (c) =>
    withJson(c, async (body) => {
      const result = await workRulesHours.addWorkRulesHours(workRulesDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'workRulesHours.remove': siteRead(
    (c) => workRulesHours.removeWorkRulesHours(workRulesDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Economic unemployment on the plan, per worker (BC42 Part B, ADR 0064). */
function economicDeps(c: Context): economicUnemployment.EconomicUnemploymentDeps {
  return { ...c.sites, notices: new D1EconomicNoticeStore(c.env.DB) };
}

const ECONOMIC_UNEMPLOYMENT_HANDLERS = {
  'economicUnemployment.get': siteRead(
    (c) =>
      economicUnemployment.readEconomicUnemployment(
        economicDeps(c),
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (value) => value,
  ),
  'economicUnemployment.days.create': (c) =>
    withJson(c, async (body) => {
      const result = await economicUnemployment.addEconomicDay(economicDeps(c), c.actor, body);
      // A replay answers 200 with the stored day, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'economicUnemployment.crewDays.create': (c) =>
    withJson(c, async (body) => {
      const result = await economicUnemployment.addCrewEconomicDays(economicDeps(c), c.actor, body);
      // 200 when nothing was written: a repeat, or nobody could be planned.
      const wrote = result.ok && result.value.planned.length > 0;
      return respond(c, result, (value) => value, wrote ? 201 : 200);
    }),
  'economicUnemployment.day.delete': siteRead(
    (c) => economicUnemployment.removeEconomicDay(economicDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'economicUnemployment.notices.create': (c) =>
    withJson(c, async (body) => {
      const result = await economicUnemployment.createNotice(economicDeps(c), c.actor, body);
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'economicUnemployment.notice.update': siteMutation((c, b) =>
    economicUnemployment.correctNotice(economicDeps(c), c.actor, id(c), b),
  ),
  'economicUnemployment.notice.delete': siteRead(
    (c) => economicUnemployment.removeNotice(economicDeps(c), c.actor, id(c)),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** The joint committee per staff group, from a date (BC29, ADR 0050). */
function jointCommitteeDeps(c: Context): jointCommittees.JointCommitteeDeps {
  return { committees: new D1JointCommitteeStore(c.env.DB), clock: c.sites.clock };
}

const JOINT_COMMITTEE_HANDLERS = {
  'jointCommittees.list': siteRead(
    (c) => jointCommittees.listJointCommittees(jointCommitteeDeps(c), c.actor),
    (value) => value,
  ),
  'jointCommittees.add': (c) =>
    withJson(c, async (body) => {
      const result = await jointCommittees.addJointCommittee(jointCommitteeDeps(c), c.actor, body);
      // A replay answers 200 with the stored value, so a retried request is safe.
      return respond(c, result, (value) => value, result.ok && result.value.replayed ? 200 : 201);
    }),
  'jointCommittee.remove': siteRead(
    (c) => jointCommittees.removeJointCommittee(jointCommitteeDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  // Manual or not, per engagement (BC29, ADR 0050 amendment of 16 December 2026).
  'engagement.workerCategory.set': siteMutation((c, b) =>
    sites.setWorkerCategory(c.sites, c.actor, id(c), b),
  ),
  ...ECONOMIC_UNEMPLOYMENT_HANDLERS,
  'workerCategories.list': siteRead(
    (c) =>
      workerCategories.listWorkerCategories(
        { ...c.sites, committees: new D1JointCommitteeStore(c.env.DB) },
        c.actor,
      ),
    (value) => value,
  ),
} satisfies Partial<Record<RouteId, Handler>>;

/** Vehicles and trips (E3, ADR 0021). */
function vehicleDeps(c: Context): vehicles.VehicleDeps {
  return {
    vehicles: new D1VehicleStore(c.env.DB),
    store: c.sites.store,
    choices: new D1CompanyChoicesStore(c.env.DB),
    clock: c.sites.clock,
    random: c.sites.random,
    companyTimeZone: c.sites.companyTimeZone,
  };
}

/** Restricted identifiers (ADR 0019): national numbers are sealed only when OFFICIAL_ID_KEY is set. */
async function idDeps(c: Context): Promise<officialIds.OfficialIdentifierDeps> {
  return {
    ids: new D1OfficialIdStore(c.env.DB),
    sealer: await OfficialIdCipher.fromSecret(c.env.OFFICIAL_ID_KEY),
    store: c.sites.store,
    clock: c.sites.clock,
  };
}

/** The adapter's read of the restricted identifiers, or null without OFFICIAL_ID_KEY. */
function officialContexts(env: Env): OfficialContextSource | null {
  if (env.OFFICIAL_ID_KEY === undefined) return null;
  const cipher = OfficialIdCipher.fromSecret(env.OFFICIAL_ID_KEY);
  return {
    forSubmission: async (submission) => {
      const ready = await cipher;
      return ready === null
        ? null
        : new D1OfficialContexts(env.DB, ready).forSubmission(submission);
    },
  };
}

/** The company's choices (ADR 0045). */
function choicesDeps(c: Context): CompanyChoicesDeps {
  return { choices: new D1CompanyChoicesStore(c.env.DB), clock: c.sites.clock };
}

/** Declarations and official attendance (BE2): no provider unless the mock is enabled locally. */
function complianceDeps(c: Context): ComplianceDeps {
  return {
    choices: new D1CompanyChoicesStore(c.env.DB),
    declarations: new D1DeclarationStore(c.env.DB),
    chain: new D1ChainStore(c.env.DB),
    evidence: new D1EvidenceStore(c.env.DB),
    policy: new D1CompliancePolicyStore(c.env.DB),
    store: c.sites.store,
    clock: c.sites.clock,
    companyTimeZone: c.sites.companyTimeZone,
    ciaoStartDate: ciaoStartDate(c.env),
  };
}

function officialDeps(c: Context): declarations.DeclarationDeps & OfficialAttendanceDeps {
  const declarationStore = new D1DeclarationStore(c.env.DB);
  return {
    declarations: declarationStore,
    submissions: new D1SubmissionStore(c.env.DB),
    // The adapter's own settings (ADR 0018) keep it off; the mapping alone does not enable it.
    providers: officialProviders(c.env, c.url.hostname, {
      contexts: officialContexts(c.env),
      fetch: (input, init) => fetch(input, init),
    }),
    store: c.sites.store,
    clock: c.sites.clock,
    random: c.sites.random,
    companyTimeZone: c.sites.companyTimeZone,
    ciaoStartDate: ciaoStartDate(c.env),
  };
}

/** A receipt's form: its photo, at most as large as a work-order photo, and a little JSON. */
const RECEIPT_FORM_MAX_BYTES = PHOTO_MAX_BYTES + 32 * 1024;

/**
 * Expense receipts by photo (BC14, ADR 0037). A submission is one multipart request, so the
 * receipt and its photo arrive together and a resend is a replay: a part named `receipt` holds the
 * JSON details with the client's id, a part named `image` the photo resized on the device.
 */
/**
 * Reads a receipt's form: the JSON details in a part named `receipt` and the photo, if any, in a
 * part named `image`. A resubmission without a new photo may also come as plain JSON, as the
 * outbox sends an action without a file. A Response is a refusal to send back as it is.
 */
async function readReceiptForm(
  c: Context,
  allowJson: boolean,
): Promise<
  { fields: Record<string, unknown>; image: expenseReceipts.ReceiptImage | null } | Response
> {
  const type = (c.request.headers.get('content-type') ?? '').toLowerCase();
  const invalid = (field: string): Response =>
    failureResponse({ kind: 'invalid', field, reason: 'format' }, c.requestId);
  const asFields = (body: unknown): Record<string, unknown> =>
    (typeof body === 'object' && body !== null && !Array.isArray(body) ? body : {}) as Record<
      string,
      unknown
    >;
  if (allowJson && type.startsWith('application/json')) {
    const body = await readJson(c.request);
    if (!body.ok) return problemResponse(body.response, c.requestId);
    return { fields: asFields(body.value), image: null };
  }
  if (!type.startsWith('multipart/form-data'))
    return problemResponse(
      {
        status: 415,
        title: 'Unsupported Media Type',
        detail: 'Send multipart/form-data.',
      },
      c.requestId,
    );
  const tooLarge = (): Response =>
    problemResponse(
      { status: 413, title: 'Content Too Large', extensions: { field: 'image', reason: 'size' } },
      c.requestId,
    );
  if (Number(c.request.headers.get('content-length') ?? '0') > RECEIPT_FORM_MAX_BYTES)
    return tooLarge();
  let form: FormData;
  try {
    form = await c.request.formData();
  } catch {
    return invalid('body');
  }
  const details = form.get('receipt');
  if (typeof details !== 'string' || details.length > 16 * 1024) return invalid('receipt');
  let body: unknown;
  try {
    body = JSON.parse(details) as unknown;
  } catch {
    return invalid('receipt');
  }
  const part = form.get('image');
  let image: expenseReceipts.ReceiptImage | null = null;
  if (part !== null && typeof part !== 'string') {
    if (part.size > PHOTO_MAX_BYTES) return tooLarge();
    image = { declaredType: part.type || null, bytes: new Uint8Array(await part.arrayBuffer()) };
  }
  return { fields: asFields(body), image };
}

const EXPENSE_RECEIPT_HANDLERS = {
  'expenseReceipts.sites': siteRead(
    (c) => expenseReceipts.receiptSites(c.sites, c.actor, new D1CompanyChoicesStore(c.env.DB)),
    (sites) => sites,
  ),
  'expenseReceipts.mine': siteRead(
    (c) => expenseReceipts.myReceipts(c.sites, c.actor),
    (list) => ({ receipts: list }),
  ),
  'expenseReceipts.review': siteRead(
    (c) =>
      expenseReceipts.reviewReceipts(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
      ),
    (list) => list,
  ),
  'expenseReceipts.toRepay': siteRead(
    (c) => expenseReceipts.receiptsToRepay(c.sites, c.actor),
    (list) => list,
  ),
  'expenseReceipts.invoices': siteRead(
    (c) =>
      expenseReceipts.invoicesForPeriod(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
        c.url.searchParams.get('afterDay'),
        c.url.searchParams.get('afterId'),
      ),
    (page) => page,
  ),
  'expenseReceipts.submit': async (c: Context): Promise<Response> => {
    if (c.actor === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    // Uploads are unavailable on a demo and without photo storage, as photos are (ADR 0016).
    if (demoRestricted(c.demo)) return demoDisabled(c);
    if (c.env.FILES === undefined) return noPhotoStorage(c);
    const read = await readReceiptForm(c, false);
    if (read instanceof Response) return read;
    const result = await expenseReceipts.submitReceipt(
      c.sites,
      c.actor,
      read.fields['id'],
      read.fields,
      read.image,
    );
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  /**
   * Resubmitting a rejected receipt (ADR 0037 amendment). With a new photo it is a multipart form
   * like a submission, refused on a demo and without photo storage; without one it may be JSON,
   * which uploads nothing and so is allowed on a demo too.
   */
  'expenseReceipt.resubmit': async (c: Context): Promise<Response> => {
    if (c.actor === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const read = await readReceiptForm(c, true);
    if (read instanceof Response) return read;
    if (read.image !== null) {
      if (demoRestricted(c.demo)) return demoDisabled(c);
      if (c.env.FILES === undefined) return noPhotoStorage(c);
    }
    const result = await expenseReceipts.resubmitReceipt(
      c.sites,
      c.actor,
      id(c),
      read.fields,
      read.image,
    );
    return respond(c, result, (value) => value);
  },
  'expenseReceipt.image': async (c: Context): Promise<Response> => {
    const result = await expenseReceipts.readReceiptImage(c.sites, c.actor, id(c));
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.contentType,
      result.value.sizeBytes,
      result.value.object.body,
    );
  },
  'expenseReceipts.repay': siteMutation((c, b) =>
    expenseReceipts.recordRepayment(c.sites, c.actor, b),
  ),
  'expenseReceipt.withdraw': siteMutation((c, b) =>
    expenseReceipts.withdrawReceipt(c.sites, c.actor, id(c), b),
  ),
  'expenseReceipt.decide': siteMutation((c, b) =>
    expenseReceipts.decideReceipt(c.sites, c.actor, id(c), b),
  ),
};

const recycledDeps = (c: Context): recycledLoads.RecycledLoadDeps => ({
  ...c.sites,
  recycledLoads: new D1RecycledLoadStore(c.env.DB),
});

const deliveryDamageDeps = (c: Context): deliveryDamages.DeliveryDamageDeps => ({
  ...c.sites,
  damages: new D1DeliveryDamageStore(c.env.DB),
  logPhotos: new D1LogPhotoStore(c.env.DB),
});

/** Purchase requests, orders and deliveries (BC13, ADR 0086). */
const PURCHASE_HANDLERS = {
  'purchases.list': siteRead(
    (c) =>
      purchases.listPurchases(
        c.sites,
        c.actor,
        c.url.searchParams.get('from'),
        c.url.searchParams.get('to'),
        c.url.searchParams.get('worksiteId'),
      ),
    (list) => list,
  ),
  'purchaseRequests.create': async (c: Context): Promise<Response> =>
    withJson(c, async (body) => {
      const result = await purchases.createPurchaseRequest(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    }),
  'purchaseRequest.decide': siteMutation((c, b) =>
    purchases.decidePurchaseRequest(c.sites, c.actor, id(c), b),
  ),
  'purchaseOrders.create': async (c: Context): Promise<Response> =>
    withJson(c, async (body) => {
      const result = await purchases.createPurchaseOrder(c.sites, c.actor, body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    }),
  'purchaseOrders.expected': siteRead(
    (c) => purchases.expectedOrders(c.sites, c.actor),
    (orders) => ({ orders }),
  ),
  'purchaseOrder.change': siteMutation((c, b) =>
    purchases.changePurchaseOrder(c.sites, c.actor, id(c), b),
  ),
  /**
   * With the photo of the delivery note it is a multipart form like an expense receipt, refused on
   * a demo and without photo storage; without one it is JSON and allowed there too.
   */
  'purchaseOrder.deliver': async (c: Context): Promise<Response> => {
    if (c.actor === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const read = await readReceiptForm(c, true);
    if (read instanceof Response) return read;
    if (read.image !== null) {
      if (demoRestricted(c.demo)) return demoDisabled(c);
      if (c.env.FILES === undefined) return noPhotoStorage(c);
    }
    const result = await purchases.recordDelivery(c.sites, c.actor, id(c), read.fields, read.image);
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'purchaseDelivery.withdraw': siteMutation((c, b) =>
    purchases.withdrawDelivery(c.sites, c.actor, id(c), b),
  ),
  /** Damage on a delivery (BC116, ADR 0225), with a photo or without, like the delivery itself. */
  'recycledLoads.list': siteRead(
    (c) =>
      recycledLoads.listRecycledLoads(recycledDeps(c), c.actor, c.url.searchParams.get('delivery')),
    (value) => value,
  ),
  'recycledLoad.save': siteMutation((c, b) =>
    recycledLoads.saveRecycledLoad(recycledDeps(c), c.actor, id(c), b),
  ),
  'recycledLoad.remove': siteRead(
    (c) => recycledLoads.removeRecycledLoad(recycledDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'purchaseDelivery.damage.report': async (c: Context): Promise<Response> => {
    if (c.actor === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const read = await readReceiptForm(c, true);
    if (read instanceof Response) return read;
    if (read.image !== null) {
      if (demoRestricted(c.demo)) return demoDisabled(c);
      if (c.env.FILES === undefined) return noPhotoStorage(c);
    }
    const result = await deliveryDamages.reportDamage(
      deliveryDamageDeps(c),
      c.actor,
      id(c),
      read.fields,
      read.image,
    );
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'purchaseDelivery.damage.remove': siteRead(
    (c) => deliveryDamages.removeDamage(deliveryDamageDeps(c), c.actor, id(c)),
    (value) => value,
  ),
  'purchaseDelivery.damageImage': async (c: Context): Promise<Response> => {
    const result = await deliveryDamages.readDamageImage(deliveryDamageDeps(c), c.actor, id(c));
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.contentType,
      result.value.sizeBytes,
      result.value.object.body,
    );
  },
  'damagePhoto.get': async (c: Context): Promise<Response> => {
    const result = await deliveryDamages.readDamagePhoto(
      deliveryDamageDeps(c),
      c.actor,
      id(c),
      c.params['photoId'] ?? '',
    );
    if (!result.ok) return respond(c, result, () => null);
    const { contentType, sizeBytes, object } = result.value;
    return photoResponse(c, contentType, sizeBytes, object.body);
  },
  'damagePhoto.put': ownedPhotoUpload((c, upload) =>
    deliveryDamages.addDamagePhoto(deliveryDamageDeps(c), c.actor, upload),
  ),
  'damagePhoto.remove': siteRead(
    (c) =>
      deliveryDamages.removeDamagePhoto(
        deliveryDamageDeps(c),
        c.actor,
        id(c),
        c.params['photoId'] ?? '',
      ),
    (value) => value,
  ),
  'deliveryDamages.list': siteRead(
    (c) => deliveryDamages.listDamages(deliveryDamageDeps(c), c.actor),
    (records) => ({ enabled: true, records }),
  ),
  'deliveryDamage.update': siteMutation((c, b) =>
    deliveryDamages.decideDamage(deliveryDamageDeps(c), c.actor, id(c), b),
  ),
  'purchaseDelivery.image': async (c: Context): Promise<Response> => {
    const result = await purchases.readDeliveryImage(c.sites, c.actor, id(c));
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.contentType,
      result.value.sizeBytes,
      result.value.object.body,
    );
  },
};

const HANDLERS: Readonly<Record<RouteId, Handler>> = {
  health: async (context) => {
    const report = await checkHealth({
      database: new D1DatabaseProbe(context.env.DB),
      onProbeFailure: (component, error) => {
        logError(context.requestId, `health probe failed: ${component}`, error);
      },
    });
    return jsonResponse(
      { status: report.status, checks: report.checks, apiVersion: API_VERSION },
      report.status === 'ok' ? 200 : 503,
      context.requestId,
      context.demo !== 'none' && /^[0-9a-f]{40}$/.test(context.env.DEMO_RELEASE_SHA ?? '')
        ? { 'x-flie-release': context.env.DEMO_RELEASE_SHA ?? '' }
        : {},
    );
  },

  // Public: the sign-in screen shows the company name and language before sign-in.
  'company.get': async (context) =>
    respond(context, await getCompany(context.deps), (company) => ({
      displayName: company.displayName,
      locale: company.locale,
      timezone: company.timezone,
      version: company.version,
    })),

  'company.update': (context) =>
    withJson(context, async (body) =>
      respond(
        context,
        await updateCompany(context.deps, context.actor, body),
        (company) => company,
      ),
    ),

  // "Who am I" answers 200 with user null when signed out, so a signed-out page load is not an error.
  'session.get': (context) => {
    const actor = context.actor;
    const user =
      actor === null
        ? null
        : { id: actor.userId, displayName: actor.displayName, role: actor.role };
    // On an authenticated demo, the reviewer's session can exist before a persona is chosen.
    // Nothing about the reviewer is returned: only that there is one, and the persona version.
    const reviewer = context.reviewer;
    return Promise.resolve(
      jsonResponse(
        reviewer === null
          ? { user }
          : { user, demo: { reviewer: true, personaVersion: reviewer.personaVersion } },
        200,
        context.requestId,
      ),
    );
  },

  'session.delete': async (context) => {
    const headers = { 'set-cookie': clearedSessionCookie(), 'cache-control': 'no-store' };
    try {
      if (context.reviewer !== null) await signOutReviewer(context.reviewerDeps, context.reviewer);
      else await signOut(context.deps, context.actor);
    } catch (error: unknown) {
      // The session could not be ended (for example, D1 refuses writes over its daily limit).
      // This browser still forgets the cookie, and the answer says the session was not ended.
      logError(context.requestId, 'could not end a session', error);
      return problemResponse(
        {
          status: 503,
          title: 'Service Unavailable',
          detail: 'Signed out on this device, but the session could not be ended on the server.',
          extensions: { reason: 'session-not-ended' },
        },
        context.requestId,
        headers,
      );
    }
    return new Response(null, {
      status: 204,
      headers: { ...headers, 'x-request-id': context.requestId },
    });
  },

  'auth.methods': (context) =>
    Promise.resolve(
      jsonResponse(
        {
          oidc: providersOffered(context).length > 0,
          providers: providersOffered(context),
          development: developmentSignInEnabled(context) && context.demo === 'none',
          demo: demoRestricted(context.demo),
          // 'one-click' (public demo), 'reviewer' (authenticated demo) or null.
          demoSignIn:
            context.demo === 'public'
              ? 'one-click'
              : context.demo === 'authenticated'
                ? 'reviewer'
                : null,
          // Loopback development of the authenticated demo: a reviewer without a provider.
          developmentReviewer:
            developmentSignInEnabled(context) && context.demo === 'authenticated',
        },
        200,
        context.requestId,
      ),
    ),

  'auth.login': (context) =>
    withJson(context, async (body) => {
      const { find } = context.signIn;
      const offered = providersOffered(context);
      if (offered.length === 0)
        return failureResponse(
          { kind: 'unavailable', reason: 'sign-in-not-configured' },
          context.requestId,
        );
      const input = body as {
        invitationToken?: unknown;
        customerInvitationToken?: unknown;
        provider?: unknown;
      } | null;
      const invitationToken =
        typeof input?.invitationToken === 'string' ? input.invitationToken : null;
      const customerInvitationToken =
        typeof input?.customerInvitationToken === 'string' ? input.customerInvitationToken : null;
      // A demo has no invitations; reviewers sign in without one.
      if (
        (invitationToken !== null || customerInvitationToken !== null) &&
        demoRestricted(context.demo)
      )
        return demoDisabled(context);
      if (invitationToken !== null && customerInvitationToken !== null)
        return failureResponse(
          { kind: 'invalid', field: 'customerInvitationToken', reason: 'one-invitation' },
          context.requestId,
        );
      let customerInvitationId: string | null = null;
      if (customerInvitationToken !== null) {
        const usable = await customers.customerInvitationForSignIn(
          context.customers,
          customerInvitationToken,
        );
        if (!usable.ok) return failureResponse(usable.failure, context.requestId);
        customerInvitationId = usable.value;
      }
      // With one provider the choice is implied; with several the person must choose.
      const providerId =
        typeof input?.provider === 'string'
          ? input.provider
          : offered.length === 1
            ? (offered[0]?.id ?? '')
            : '';
      const result = await beginOidcSignIn(
        context.deps,
        find,
        providerId,
        callbackUrl(context),
        invitationToken,
        customerInvitationId,
      );
      return respond(context, result, (url) => ({ authorizationUrl: url.toString() }));
    }),

  'auth.callback': async (context) => {
    if (providersOffered(context).length === 0) {
      logCallbackRefused(context, 'not-configured');
      return redirect('/sign-in?error=not-configured', context.requestId);
    }
    if (context.demo === 'authenticated') {
      // A reviewer, never a company member: they choose a synthetic person next.
      const reviewer = await completeReviewerSignIn(
        context.reviewerDeps,
        context.signIn.find,
        context.url,
        callbackUrl(context),
      );
      if (!reviewer.ok) {
        const reason =
          reviewer.failure.kind === 'conflict' ? reviewer.failure.reason : reviewer.failure.kind;
        logCallbackRefused(context, reason);
        return redirect(`/sign-in?error=${encodeURIComponent(reason)}`, context.requestId);
      }
      return redirect(
        '/persona',
        context.requestId,
        sessionCookie(reviewer.value.token, reviewer.value.expiresAt),
      );
    }
    // Members and customers (BC18) sign in through the same flow; each gets its own session.
    const result = await customers.completeSignIn(
      context.customers,
      context.signIn.find,
      context.url,
      callbackUrl(context),
    );
    if (!result.ok) {
      const reason =
        result.failure.kind === 'conflict' ? result.failure.reason : result.failure.kind;
      logCallbackRefused(context, reason);
      return redirect(`/sign-in?error=${encodeURIComponent(reason)}`, context.requestId);
    }
    const { principal, session } = result.value;
    return redirect(
      principal === 'customer'
        ? '/customer'
        : readConnectCookie(context.request) !== null
          ? CONNECT_PAGE
          : '/',
      context.requestId,
      sessionCookie(session.token, session.expiresAt),
    );
  },

  'dev.members': async (context) => {
    if (!memberSignInEnabled(context))
      return failureResponse({ kind: 'not-found' }, context.requestId);
    // In the order people were added: a demo company lists the people its guide follows first.
    const members = (await context.deps.store.listMembers('joined')).filter(
      (member) => member.status === 'active',
    );
    return jsonResponse(
      {
        members: members.map((member) => ({
          id: member.id,
          displayName: member.displayName,
          role: member.role,
        })),
      },
      200,
      context.requestId,
    );
  },

  'dev.signIn': (context) => {
    if (!memberSignInEnabled(context))
      return Promise.resolve(failureResponse({ kind: 'not-found' }, context.requestId));
    return withJson(context, async (body) => {
      const userId = (body as { userId?: unknown } | null)?.userId;
      if (typeof userId !== 'string')
        return failureResponse(
          { kind: 'invalid', field: 'userId', reason: 'required' },
          context.requestId,
        );
      const result = await developmentSignIn(context.deps, userId);
      return result.ok
        ? sessionResponse(context, result.value)
        : failureResponse(result.failure, context.requestId);
    });
  },

  'dev.customerSignIn': (context) => {
    // The same gate as a member's one-click sign-in: local development or a public demo.
    if (!memberSignInEnabled(context))
      return Promise.resolve(failureResponse({ kind: 'not-found' }, context.requestId));
    return withJson(context, async (body) => {
      const customerId = (body as { customerId?: unknown } | null)?.customerId;
      if (typeof customerId !== 'string')
        return failureResponse(
          { kind: 'invalid', field: 'customerId', reason: 'required' },
          context.requestId,
        );
      const result = await customers.developmentCustomerSignIn(context.customers, customerId);
      return result.ok
        ? sessionResponse(context, result.value)
        : failureResponse(result.failure, context.requestId);
    });
  },

  // ---- Customers (BC18): the office's records, administrators only ----
  'customers.list': async (c) =>
    respond(c, await customers.listCustomers(c.customers, c.actor), (list) => ({
      customers: list.map(customerJson),
    })),
  'customers.create': (c) =>
    withJson(c, async (body) =>
      respond(c, await customers.createCustomer(c.customers, c.actor, body), customerJson, 201),
    ),
  'customers.update': (c) =>
    withJson(c, async (body) =>
      respond(c, await customers.updateCustomer(c.customers, c.actor, id(c), body), customerJson),
    ),
  'customers.deactivate': (c) =>
    withJson(c, async (body) =>
      respond(
        c,
        await customers.deactivateCustomer(c.customers, c.actor, id(c), body),
        customerJson,
      ),
    ),
  'customers.export': async (c) => {
    const result = await exportCustomerData(
      {
        customerPrivacy: new D1CustomerPrivacyStore(c.env.DB, await recordSealer(c.env)),
        clock: c.deps.clock,
      },
      c.actor,
      id(c),
    );
    if (!result.ok) return respond(c, result, () => null);
    return jsonResponse(result.value, 200, c.requestId, {
      'content-disposition': `attachment; filename="flie-customer-data-${result.value.subject.customerId}.json"`,
    });
  },
  'customers.erase': (c) =>
    withJson(c, async (body) =>
      respond(
        c,
        await eraseCustomer(
          {
            customerPrivacy: new D1CustomerPrivacyStore(c.env.DB, await recordSealer(c.env)),
            clock: c.deps.clock,
          },
          c.actor,
          id(c),
          body,
        ),
        (outcome) => outcome,
      ),
    ),
  'customers.invitations.create': async (c) =>
    demoRestricted(c.demo)
      ? demoDisabled(c)
      : respond(
          c,
          await customers.inviteCustomer(c.customers, c.actor, id(c)),
          // The token is returned once; the office sends the link, Flie sends no email.
          (invitation) => invitation,
          201,
        ),
  'customerInvitation.revoke': async (c) => {
    const result = await customers.revokeCustomerInvitation(c.customers, c.actor, id(c));
    return result.ok ? noContent(c) : failureResponse(result.failure, c.requestId);
  },
  'customerInvitations.preview': (c) =>
    withJson(c, async (body) => {
      const token = (body as { token?: unknown } | null)?.token;
      if (typeof token !== 'string')
        return failureResponse(
          { kind: 'invalid', field: 'token', reason: 'required' },
          c.requestId,
        );
      return respond(
        c,
        await customers.previewCustomerInvitation(c.customers, token),
        (preview) => preview,
      );
    }),
  'customers.projects.create': (c) =>
    withJson(c, async (body) =>
      respond(
        c,
        await customers.grantProjectAccess(c.customers, c.actor, id(c), body),
        customerAccessJson,
        201,
      ),
    ),
  'customerProjectAccess.update': (c) =>
    withJson(c, async (body) =>
      respond(
        c,
        await customers.changeAccessEnd(c.customers, c.actor, id(c), body),
        customerAccessJson,
      ),
    ),

  // ---- The company's agents (ADR 0071): administrators manage, an agent reads and proposes ----
  'agents.list': async (c) =>
    respond(c, await agents.listAgents(c.agents, c.actor), (list) => ({
      agents: list,
      address: c.url.origin + MCP_PATH,
      signIn: c.oauth !== null,
    })),
  'agents.create': (c) =>
    demoRestricted(c.demo)
      ? Promise.resolve(demoDisabled(c))
      : withJson(c, async (body) => {
          const result = await agents.createAgent(c.agents, c.actor, body);
          const replayed = result.ok && result.value.key === null;
          return respond(c, result, (created) => created, replayed ? 200 : 201);
        }),
  'agents.key.replace': (c) =>
    demoRestricted(c.demo)
      ? Promise.resolve(demoDisabled(c))
      : withJson(c, async (body) =>
          respond(
            c,
            await agents.replaceAgentKey(c.agents, c.actor, id(c), body),
            (replaced) => replaced,
          ),
        ),
  'agents.revoke': async (c) =>
    respond(c, await agents.revokeAgent(c.agents, c.actor, id(c)), (agent) => agent),
  /** One MCP message, answered with the agent routes themselves (ADR 0076). */
  'agent.mcp': (c) => {
    if (c.url.search.includes('flie_agent_'))
      return Promise.resolve(
        problemResponse(
          { status: 400, title: 'Bad Request', detail: 'Never put a key in an address.' },
          c.requestId,
        ),
      );
    if (c.agent === null) {
      const response = failureResponse({ kind: 'unauthenticated' }, c.requestId);
      if (c.oauth !== null)
        response.headers.set(
          'www-authenticate',
          `Bearer realm="Flie", resource_metadata="${c.url.origin}${RESOURCE_METADATA_PATH}${MCP_PATH}"${
            c.request.headers.has('authorization') ? ', error="invalid_token"' : ''
          }`,
        );
      return Promise.resolve(response);
    }
    return withJson(c, async (message) => {
      if (!isRecord(message))
        return problemResponse(
          { status: 400, title: 'Bad Request', detail: 'Send one message at a time.' },
          c.requestId,
        );
      const { serveMcp } = await import('./agent-mcp');
      const answer = await serveMcp(c.request, message, agentApi(c));
      const response = new Response(answer.body, answer);
      response.headers.set('cache-control', 'no-store');
      response.headers.set('x-content-type-options', 'nosniff');
      response.headers.set('x-request-id', c.requestId);
      return response;
    });
  },

  // Connecting an assistant by signing in (ADR 0076). The assistant sends the browser here; its
  // request waits in a cookie while the administrator signs in, and is checked on the page.
  'oauth.authorize': (c) => {
    if (c.oauth === null)
      return Promise.resolve(failureResponse({ kind: 'not-found' }, c.requestId));
    const cookie = connectCookie(c.url.search);
    return Promise.resolve(
      cookie === null
        ? problemResponse({ status: 400, title: 'Bad Request' }, c.requestId)
        : redirect(CONNECT_PAGE, c.requestId, cookie),
    );
  },
  'oauth.token': async (c) =>
    c.oauth === null
      ? failureResponse({ kind: 'not-found' }, c.requestId)
      : (await c.oauth()).token(c.request),
  'agentConnection.get': (c) =>
    withConnection(c, async (oauth, search) =>
      jsonResponse(await shownRequest(oauth, search), 200, c.requestId),
    ),
  'agentConnection.decide': (c) =>
    withJson(c, (body) =>
      withConnection(c, async (oauth, search) => {
        const answer = isRecord(body) ? body : {};
        const shown = await shownRequest(oauth, search);
        // Another request may have come in since the page was shown.
        if (answer['id'] !== shown.id)
          return failureResponse({ kind: 'conflict', reason: 'stale-version' }, c.requestId);
        let redirectTo: string;
        if (answer['allow'] === false) redirectTo = await oauth.deny(search);
        else if (answer['allow'] === true) {
          const made = await agents.connectAgent(c.agents, c.actor, shown, answer);
          if (!made.ok) return failureResponse(made.failure, c.requestId);
          redirectTo = await oauth.allow(search, made.value.agentId, webRandom.token());
        } else
          return failureResponse(
            { kind: 'invalid', field: 'allow', reason: 'boolean' },
            c.requestId,
          );
        const response = jsonResponse({ redirectTo }, 200, c.requestId);
        response.headers.append('set-cookie', clearedConnectCookie());
        return response;
      }),
    ),
  'agent.self': (c) =>
    Promise.resolve(
      c.agent === null
        ? failureResponse({ kind: 'unauthenticated' }, c.requestId)
        : jsonResponse(
            {
              displayName: c.agent.displayName,
              companyPapers: c.agent.companyPapers,
              workerPapers: c.agent.workerPapers,
              keyExpiresAt: c.agent.keyExpiresAt,
            },
            200,
            c.requestId,
          ),
    ),
  'agent.papers': async (c) =>
    respond(c, await agents.readAgentPapers(c.sites, c.agent), (papers) => papers),
  'agent.proposals.list': async (c) =>
    respond(c, await proposals.listOwnProposals(proposalDeps(c), c.agent), (list) => ({
      proposals: list,
    })),
  'agent.proposals.create': (c) =>
    withJson(c, async (body) => {
      const result = await proposals.proposePaper(proposalDeps(c), c.agent, body);
      return respond(
        c,
        result,
        ({ proposal }) => proposal,
        result.ok && result.value.replayed ? 200 : 201,
      );
    }),
  'agent.proposal.withdraw': async (c) =>
    respond(
      c,
      await proposals.withdrawProposal(proposalDeps(c), c.agent, id(c)),
      (proposal) => proposal,
    ),
  'agentProposals.list': async (c) =>
    respond(c, await proposals.listProposals(proposalDeps(c), c.actor), (value) => value),
  'agentProposals.count': async (c) =>
    respond(c, await proposals.countProposals(proposalDeps(c), c.actor), (waiting) => ({
      waiting,
    })),
  'agentProposal.record': (c) =>
    withJson(c, async (body) =>
      respond(
        c,
        await proposals.recordProposal(proposalDeps(c), c.actor, id(c), body),
        (document) => ({ document }),
        201,
      ),
    ),
  'agentProposal.reject': async (c) =>
    respond(c, await proposals.rejectProposal(proposalDeps(c), c.actor, id(c)), () => ({
      state: 'rejected',
    })),

  // ---- Read-only project links (BC18 slice 2): administrators share, anyone with one reads ----
  'project.links.list': async (c) =>
    respond(
      c,
      await projectLinks.listProjectLinks(projectLinkDeps(c), c.actor, id(c)),
      (links) => ({
        links,
      }),
    ),
  'project.links.create': (c) =>
    demoRestricted(c.demo)
      ? Promise.resolve(demoDisabled(c))
      : withJson(c, async (body) =>
          respond(
            c,
            await projectLinks.createProjectLink(projectLinkDeps(c), c.actor, id(c), body),
            // The token is returned once; the app puts it in the link's fragment.
            (created) => created,
            201,
          ),
        ),
  'projectLink.revoke': (c) =>
    withJson(c, async () =>
      respond(
        c,
        await projectLinks.revokeProjectLink(projectLinkDeps(c), c.actor, id(c)),
        (link) => link,
      ),
    ),
  'projectLink.view': (c) =>
    withJson(c, async (body) => {
      const result = await projectLinks.viewProjectLink(projectLinkDeps(c), body);
      // One answer for unknown, revoked and expired links and archived projects alike.
      if (!result.ok && result.failure.kind === 'not-found')
        return problemResponse(
          {
            status: 404,
            title: 'Not Found',
            detail: 'This link no longer works.',
            extensions: { reason: 'link-unusable' },
          },
          c.requestId,
        );
      return respond(c, result, (view) => view);
    }),
  // One shared photo behind a link: the token comes in the body, never in the URL.
  'projectLink.photo': (c) =>
    withJson(c, async (body) => {
      const result = await projectLinks.readLinkPhoto(
        projectLinkDeps(c),
        body,
        c.params['photoId'] ?? '',
      );
      if (result.ok)
        return photoResponse(
          c,
          result.value.contentType,
          result.value.sizeBytes,
          result.value.object.body,
        );
      // One answer for an unusable link and a photo that is not shared, alike.
      if (result.failure.kind === 'not-found')
        return problemResponse(
          { status: 404, title: 'Not Found', extensions: { reason: 'link-unusable' } },
          c.requestId,
        );
      return respond(c, result, () => null);
    }),

  // ---- Read-only snag links per subcontractor (BC19 second slice): administrators only ----
  'worksite.snagLinks.list': async (c) =>
    respond(c, await snagLinks.listSnagLinks(snagLinkDeps(c), c.actor, id(c)), (value) => value),
  'worksite.snagLinks.create': (c) =>
    demoRestricted(c.demo)
      ? Promise.resolve(demoDisabled(c))
      : withJson(c, async (body) =>
          respond(
            c,
            await snagLinks.createSnagLink(snagLinkDeps(c), c.actor, id(c), body),
            // The token is returned once; the app puts it in the link's fragment.
            (created) => created,
            201,
          ),
        ),
  'snagLink.revoke': (c) =>
    withJson(c, async () =>
      respond(c, await snagLinks.revokeSnagLink(snagLinkDeps(c), c.actor, id(c)), (link) => link),
    ),
  'snagLink.view': (c) =>
    withJson(c, async (body) => {
      const result = await snagLinks.viewSnagLink(snagLinkDeps(c), body);
      if (!result.ok && result.failure.kind === 'not-found')
        return linkUnusable(c, 'This link no longer works.');
      return respond(c, result, (view) => view);
    }),
  'snagLink.photo': (c) =>
    withJson(c, async (body) => {
      const result = await snagLinks.readSnagLinkPhoto(
        snagLinkDeps(c),
        body,
        c.params['photoId'] ?? '',
      );
      if (result.ok)
        return photoResponse(
          c,
          result.value.contentType,
          result.value.sizeBytes,
          result.value.object.body,
        );
      if (result.failure.kind === 'not-found') return linkUnusable(c);
      return respond(c, result, () => null);
    }),

  // ---- The customer's own routes: a customer session only, never a member's ----
  'customer.session.get': (c) =>
    Promise.resolve(
      c.customer === null
        ? failureResponse({ kind: 'unauthenticated' }, c.requestId)
        : jsonResponse(
            { customerId: c.customer.customerId, displayName: c.customer.displayName },
            200,
            c.requestId,
          ),
    ),
  'customer.session.delete': async (c) => {
    if (c.customer === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const headers = { 'set-cookie': clearedSessionCookie(), 'cache-control': 'no-store' };
    try {
      await customers.customerSignOut(c.customers, c.customer);
    } catch (error: unknown) {
      logError(c.requestId, 'could not end a customer session', error);
      return problemResponse(
        {
          status: 503,
          title: 'Service Unavailable',
          detail: 'Signed out on this device, but the session could not be ended on the server.',
          extensions: { reason: 'session-not-ended' },
        },
        c.requestId,
        headers,
      );
    }
    return new Response(null, {
      status: 204,
      headers: { ...headers, 'x-request-id': c.requestId },
    });
  },
  'customer.projects.list': async (c) =>
    respond(c, await customers.myProjects(c.customers, c.customer), (projects) => ({ projects })),
  'customer.project.visits': async (c) => {
    if (c.customer === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    return respond(
      c,
      await visits.listCustomerVisits(
        customerVisitDeps(c),
        c.customer,
        id(c),
        await c.customers.today(),
      ),
      (list) => ({ visits: list }),
    );
  },
  'customer.project.photos': async (c) => {
    if (c.customer === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    return respond(
      c,
      await sharedPhotos.listCustomerPhotos(
        customerVisitDeps(c),
        c.customer,
        id(c),
        await c.customers.today(),
      ),
      (list) => ({ photos: list }),
    );
  },
  'customer.project.photo': async (c) => {
    if (c.customer === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const result = await sharedPhotos.readCustomerPhoto(
      customerVisitDeps(c),
      c.customer,
      id(c),
      c.params['photoId'] ?? '',
      await c.customers.today(),
    );
    if (!result.ok) return respond(c, result, () => null);
    return photoResponse(
      c,
      result.value.contentType,
      result.value.sizeBytes,
      result.value.object.body,
    );
  },
  'customer.project.extras': customerRead((c, customer) =>
    quotationExtras.listCustomerExtras(extraDeps(c), customer, id(c)),
  ),
  'customer.extra.answer': (c) =>
    withJson(c, (body) =>
      customerRead((context, customer) =>
        quotationExtras.answerExtra(extraDeps(context), customer, id(context), body),
      )(c),
    ),
  'customer.project.defects': customerRead((c, customer) =>
    customerDefects.listDefects(defectDeps(c), customer, id(c)),
  ),
  'customer.project.defects.add': (c) => {
    const customer = c.customer;
    if (customer === null)
      return Promise.resolve(failureResponse({ kind: 'unauthenticated' }, c.requestId));
    return withJson(c, async (body) => {
      const result = await customerDefects.reportDefect(defectDeps(c), customer, id(c), body);
      return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
    });
  },
  'customer.project.defects.photo': async (c) => {
    if (c.customer === null) return failureResponse({ kind: 'unauthenticated' }, c.requestId);
    const upload = await photoUpload(c);
    if (upload instanceof Response) return upload;
    const result = await customerDefects.addDefectPhoto(
      { ...afterSalesDeps(c), ...defectDeps(c) },
      c.customer,
      id(c),
      { fileId: c.params['reportId'] ?? '', photoId: c.params['photoId'] ?? '', ...upload },
    );
    return respond(c, result, (value) => value, result.ok && !result.value.replayed ? 201 : 200);
  },
  'customer.project.handover': customerRead((c, customer) =>
    handoverShares.getCustomerHandover(handoverDeps(c), customer, id(c)),
  ),
  'customer.handover.receive': customerRead((c, customer) =>
    handoverShares.receiveHandover(handoverDeps(c), customer, id(c)),
  ),
  'customer.visit.flag': (c) => {
    const customer = c.customer;
    if (customer === null)
      return Promise.resolve(failureResponse({ kind: 'unauthenticated' }, c.requestId));
    return withJson(c, async (body) =>
      respond(
        c,
        await visits.flagVisit(
          customerVisitDeps(c),
          customer,
          id(c),
          body,
          c.customers.clock.now(),
        ),
        (flag) => flag,
        201,
      ),
    );
  },

  'dev.reviewer': async (context) => {
    if (!(developmentSignInEnabled(context) && context.demo === 'authenticated'))
      return failureResponse({ kind: 'not-found' }, context.requestId);
    return sessionResponse(context, await developmentReviewerSignIn(context.reviewerDeps));
  },

  'demo.ciSignIn': async (context) => {
    const exchange = context.demo === 'authenticated' ? demoCiSignIn(context.env) : null;
    if (exchange === null) return failureResponse({ kind: 'not-found' }, context.requestId);
    const session = await exchange(context.env, context.request, context.reviewerDeps);
    if (session === null) return failureResponse({ kind: 'unauthenticated' }, context.requestId);
    return sessionResponse(context, session);
  },

  'demo.personas': async (context) => {
    if (context.demo !== 'authenticated')
      return failureResponse({ kind: 'not-found' }, context.requestId);
    return respond(
      context,
      await listPersonas(context.reviewerDeps, context.reviewer),
      (personas) => ({
        personas,
        current: context.reviewer?.persona?.userId ?? null,
        personaVersion: context.reviewer?.personaVersion ?? 0,
      }),
    );
  },

  'demo.persona': (context) => {
    if (context.demo !== 'authenticated')
      return Promise.resolve(failureResponse({ kind: 'not-found' }, context.requestId));
    return withJson(context, async (body) => {
      const result = await selectPersona(context.reviewerDeps, context.reviewer, body);
      if (result.ok && context.reviewer !== null) {
        // Operator log only, never the company's audit log: a pseudonymous reviewer id and the
        // synthetic member, no provider claims.
        console.log(
          JSON.stringify({
            level: 'info',
            requestId: context.requestId,
            message: 'demo persona selected',
            reviewer: context.reviewer.reviewerId,
            persona: result.value.persona.id,
            role: result.value.persona.role,
          }),
        );
      }
      return respond(context, result, ({ persona, personaVersion }) => ({
        user: persona,
        personaVersion,
      }));
    });
  },

  'members.list': async (context) =>
    respond(context, await listMembers(context.deps, context.actor), (members) => ({
      members: members.map(memberJson),
    })),

  'member.role': (context) =>
    withJson(context, async (body) =>
      respond(
        context,
        await changeMemberRole(context.deps, context.actor, context.params['id'] ?? '', body),
        memberJson,
      ),
    ),

  'member.deactivate': (context) =>
    withJson(context, async (body) =>
      respond(
        context,
        await setMemberActive(context.deps, context.actor, context.params['id'] ?? '', false, body),
        memberJson,
      ),
    ),

  'member.reactivate': (context) =>
    withJson(context, async (body) =>
      respond(
        context,
        await setMemberActive(context.deps, context.actor, context.params['id'] ?? '', true, body),
        memberJson,
      ),
    ),

  'invitations.list': async (context) =>
    respond(context, await listInvitations(context.deps, context.actor), (invitations) => ({
      invitations,
    })),

  'invitations.create': (context) =>
    demoRestricted(context.demo)
      ? Promise.resolve(demoDisabled(context))
      : withJson(context, async (body) =>
          respond(
            context,
            await createInvitation(context.deps, context.actor, body),
            // The token is returned once, inside a fragment the server never receives again.
            ({ invitation, token }) => ({
              invitation,
              invitationUrl: `${context.url.origin}/invite#token=${token}`,
            }),
            201,
          ),
        ),

  'invitations.preview': (context) =>
    withJson(context, async (body) => {
      const token = (body as { token?: unknown } | null)?.token;
      if (typeof token !== 'string')
        return failureResponse(
          { kind: 'invalid', field: 'token', reason: 'required' },
          context.requestId,
        );
      return respond(context, await previewInvitation(context.deps, token), (preview) => preview);
    }),

  'invitation.revoke': async (context) => {
    const result = await revokeInvitation(context.deps, context.actor, context.params['id'] ?? '');
    return result.ok
      ? new Response(null, {
          status: 204,
          headers: { 'cache-control': 'no-store', 'x-request-id': context.requestId },
        })
      : failureResponse(result.failure, context.requestId);
  },

  ...SITE_HANDLERS,
  ...SITE_PERMIT_HANDLERS,
  ...VEHICLE_PAPER_HANDLERS,
  ...LENDING_NOTE_HANDLERS,
  ...WELCOME_HANDLERS,
  ...QUOTATION_HANDLERS,
  ...SITE_COORDINATION_HANDLERS,
  ...SITE_SAFETY_RECORD_HANDLERS,
  ...HAZARDOUS_PRODUCT_HANDLERS,
  ...WASTE_REMOVAL_HANDLERS,
  ...ACCIDENT_HANDLERS,
  ...SITE_REPORT_HANDLERS,
  ...MAINTENANCE_HANDLERS,
  ...SERVICE_JOB_HANDLERS,
  ...ENERGY_EVIDENCE_HANDLERS,
  ...ATTACHED_FILE_HANDLERS,
  ...INSTALLED_DEVICE_HANDLERS,
  ...VEHICLE_LETTER_HANDLERS,
  ...OFFICE_MONEY_HANDLERS,
  ...INSPECTION_VISIT_HANDLERS,
  ...OFFICE_HANDLERS,
  ...OFFICE_RECORD_HANDLERS,
  ...PEOPLE_PAPER_HANDLERS,
  ...SEALED_RECORD_HANDLERS,
  ...CONDITION_HANDLERS,
  ...SITE_LOG_HANDLERS,
  ...HANDED_OVER_HANDLERS,
  ...WITHHOLDING_CHECK_HANDLERS,
  ...COUNTERPARTY_PAYMENT_HANDLERS,
  ...SUPPLIER_INVOICE_HANDLERS,
  ...WORKING_TIME_ARRANGEMENT_HANDLERS,
  ...WAGE_CATEGORY_HANDLERS,
  ...TRAVEL_DAY_HANDLERS,
  ...PAY_RECORD_HANDLERS,
  ...PRIVACY_PAPER_HANDLERS,
  ...WAGE_NOTICE_HANDLERS,
  ...TEAM_WORK_HANDLERS,
  ...PART_TIME_HANDLERS,
  ...PROJECT_CERTIFICATE_HANDLERS,
  ...PUBLIC_CONTRACT_HANDLERS,
  ...COMPANY_AGREEMENT_HANDLERS,
  ...RECOGNITION_HANDLERS,
  ...PREVENTION_HANDLERS,
  ...WORK_RULES_HOURS_HANDLERS,
  ...JOINT_COMMITTEE_HANDLERS,
  ...EXPENSE_RECEIPT_HANDLERS,
  ...PURCHASE_HANDLERS,
};

function logError(requestId: string, message: string, error: unknown): void {
  // Log the error class and message only: never request bodies, headers, tokens or personal data.
  const detail = error instanceof Error ? `${error.name}: ${error.message}` : 'non-error thrown';
  console.error(JSON.stringify({ level: 'error', requestId, message, detail }));
}

/** Routes a reviewer uses whatever persona a tab last saw: sign-in, session and persona choice. */
const PERSONA_FREE_ROUTES: ReadonlySet<RouteId> = new Set<RouteId>([
  'health',
  'company.get',
  'session.get',
  'session.delete',
  'auth.methods',
  'auth.login',
  'auth.callback',
  'demo.ciSignIn',
  'demo.personas',
  'demo.persona',
]);

/** Header in which the app names the persona version a request was made for. */
const PERSONA_VERSION_HEADER = 'x-flie-persona-version';

/**
 * On an authenticated demo, a request made for an earlier persona is refused, so a tab still
 * showing the previous person, or an offline queue captured as them, never acts as the new one.
 * A change must name the current version; a read may omit it (an image cannot send headers),
 * but one that names an earlier version is refused too.
 */
function staleForPersona(route: RouteId, request: Request, reviewer: ReviewerSession): boolean {
  if (PERSONA_FREE_ROUTES.has(route)) return false;
  const named = request.headers.get(PERSONA_VERSION_HEADER);
  const current = String(reviewer.personaVersion);
  if (request.method === 'GET' || request.method === 'HEAD')
    return named !== null && named !== current;
  return named !== current;
}

const PERSONA_STALE: ProblemDetails = {
  status: 409,
  title: 'Conflict',
  detail: 'This tab acts as a person the demo session no longer uses. Reload to continue.',
  extensions: { reason: PERSONA_CHANGED },
};

const CROSS_SITE: ProblemDetails = {
  status: 403,
  title: 'Forbidden',
  detail: 'State-changing requests must come from this application.',
  extensions: { reason: 'cross-site-request' },
};

/** R2 when bound; otherwise Workers KV (a free demo, ADR 0016); otherwise a store that holds nothing. */
function objectStore(env: Env): ObjectStore {
  if (env.FILES !== undefined) return new R2ObjectStore(env.FILES);
  if (env.FILES_KV !== undefined) return new KvObjectStore(env.FILES_KV);
  return new NoObjectStore();
}

/** Everything the site, time, work-order, photo and planning use cases need, for one request or run. */
/**
 * Notes that a limit was hit, for the administrator's alert and the log: once per limit and
 * member a minute, never with the client address. A failure to note never changes the answer.
 */
async function noteRefusal(
  env: Env,
  requestId: string,
  kind: 'auth' | 'mutation',
  userId: string | null,
): Promise<void> {
  const subject = kind === 'mutation' ? (userId ?? '') : '';
  const minute = minuteOf(Date.now());
  if (!refusalNotes.take(minute, kind, subject)) return;
  console.warn(JSON.stringify({ level: 'warn', requestId, message: 'rate limit hit', kind }));
  try {
    await new D1RefusalStore(env.DB).record(minute, kind, subject);
  } catch (error: unknown) {
    logError(requestId, 'could not note a rate-limit refusal', error);
  }
}

function siteDeps(env: Env, deps: IdentityDeps): Context['sites'] {
  return {
    store: new D1SiteStore(env.DB),
    clock: deps.clock,
    random: webRandom,
    time: new D1TimeStore(env.DB),
    timesheets: new D1TimesheetStore(env.DB),
    workOrders: new D1WorkOrderStore(env.DB),
    visits: new D1VisitStore(env.DB),
    crewMessages: new D1CrewMessageStore(env.DB),
    siteDiary: new D1SiteDiaryStore(env.DB),
    choices: new D1CompanyChoicesStore(env.DB),
    weatherStops: new D1WeatherStopStore(env.DB),
    weekendNotices: new D1WeekendNoticeStore(env.DB),
    snags: new D1SnagStore(env.DB),
    groundWorks: new D1GroundWorksStore(env.DB),
    asbestos: new D1AsbestosCheckStore(env.DB),
    firePermissions: new D1FirePermissionStore(env.DB),
    photos: new D1PhotoStore(env.DB),
    materials: new D1MaterialStore(env.DB),
    expenseReceipts: new D1ExpenseReceiptStore(env.DB),
    purchases: new D1PurchaseStore(env.DB),
    purchaseInvoices: new D1PurchaseInvoiceStore(env.DB),
    chain: new D1ChainStore(env.DB),
    dossier: new D1DossierStore(env.DB, () => recordSealer(env)),
    agencyInvoices: new D1AgencyInvoiceStore(env.DB),
    invoices: new D1InvoiceStore(env.DB),
    taxCodes: new D1TaxCodeStore(env.DB),
    safety: new D1SafetyStore(env.DB),
    signatures: new D1SignatureStore(env.DB),
    mail: mailSender(env),
    companyName: async () => (await deps.store.getCompany())?.displayName ?? 'Flie',
    materialRowsPerOrder: countSetting(env.MATERIAL_ROWS_PER_ORDER, MATERIAL_ROWS_PER_ORDER),
    materialRowsPerNight: countSetting(
      env.MATERIAL_ROWS_PER_NIGHT,
      retention.MATERIAL_ROWS_PER_SWEEP,
    ),
    planning: new D1PlanningStore(env.DB),
    absenceRequests: new D1AbsenceRequestStore(env.DB),
    payroll: new D1PayrollStore(env.DB),
    wageCategories: new D1WageCategoryStore(env.DB),
    payRecords: new D1PayRecordStore(env.DB),
    travel: new D1TravelDayStore(env.DB),
    retention: new D1RetentionStore(env.DB),
    objects: objectStore(env),
    sha256Hex: sha256OfBytes,
    companyTimeZone: async () => (await deps.store.getCompany())?.timezone ?? 'Europe/Brussels',
  };
}

/** How an assistant finds out how to sign in (RFC 9728 and RFC 8414, ADR 0076). */
async function discovery(request: Request, env: Env): Promise<Response> {
  const requestId = crypto.randomUUID();
  const { origin, pathname } = new URL(request.url);
  const deps: IdentityDeps = {
    store: new D1IdentityStore(env.DB),
    clock: { now: () => new Date().toISOString() },
    random: webRandom,
    hash: sha256Hex,
  };
  const demo = demoMode(env, signInProviders(env).offered.length > 0);
  const oauth = oauthLoader(env, origin, agentDeps(env.DB, deps), demo);
  try {
    if (oauth !== null && request.method === 'GET') {
      if ([RESOURCE_METADATA_PATH, RESOURCE_METADATA_PATH + MCP_PATH].includes(pathname))
        return jsonResponse(
          {
            resource: origin + MCP_PATH,
            authorization_servers: [origin],
            bearer_methods_supported: ['header'],
            resource_name: 'Flie',
          },
          200,
          requestId,
        );
      if (pathname === SERVER_METADATA_PATH) return await (await oauth()).metadata(request);
    }
  } catch (error: unknown) {
    logError(requestId, 'unhandled discovery error', error);
    return problemResponse({ status: 500, title: 'Internal Server Error' }, requestId);
  }
  return problemResponse({ status: 404, title: 'Not Found' }, requestId);
}

// The entry module may export only handlers: workerd rejects any other named export.
export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const match = classifyRoute(request.method, url.pathname);
    if (match.kind === 'not-api') {
      if (url.pathname.startsWith('/.well-known/oauth-')) return discovery(request, env);
      // Static assets normally answer before the Worker runs; this is a safety net.
      return env.ASSETS.fetch(request);
    }

    const requestId = crypto.randomUUID();
    try {
      switch (match.kind) {
        case 'method-not-allowed':
          return problemResponse({ status: 405, title: 'Method Not Allowed' }, requestId, {
            allow: match.allow.join(', '),
          });
        case 'api-not-found':
          return problemResponse(
            { status: 404, title: 'Not Found', detail: 'No API resource exists at this path.' },
            requestId,
          );
        case 'api': {
          if (isCrossSiteMutation(request)) return problemResponse(CROSS_SITE, requestId);
          const deps: IdentityDeps = {
            store: new D1IdentityStore(env.DB),
            clock: { now: () => new Date().toISOString() },
            random: webRandom,
            hash: sha256Hex,
          };
          const signIn = signInProviders(env);
          const demo = demoMode(env, signIn.offered.length > 0);
          const reviewerDeps: ReviewerDeps = { ...deps, reviewers: new D1ReviewerStore(env.DB) };
          const token = match.route === 'health' ? null : readCookie(request, SESSION_COOKIE);
          // An authenticated demo honours only reviewer sessions; its business actor is the
          // persona the reviewer chose. A misconfigured demo honours no session at all.
          const reviewer =
            demo === 'authenticated' ? await authenticateReviewer(reviewerDeps, token) : null;
          // A customer route never resolves a member, and a staff route never a customer
          // (BC18, ADR 0029): each kind of session is anonymous on the other's routes.
          const customerRoute = isCustomerRoute(match.route);
          const actor =
            customerRoute || isAgentRoute(match.route) || demo === 'misconfigured'
              ? null
              : demo === 'authenticated'
                ? (reviewer?.persona ?? null)
                : await authenticate(deps, token);
          const customersDeps = customerDeps(env.DB, deps);
          // Customers exist only where members sign in with their own sessions too.
          const customer =
            demo === 'none' || demo === 'public'
              ? await resolveCustomerActor(match.route, request, customersDeps)
              : null;
          // Agents exist only on a company's own installation, never on a demo.
          const agentsDeps = agentDeps(env.DB, deps);
          const oauth = oauthLoader(env, url.origin, agentsDeps, demo);
          const resolved =
            demo === 'none' ? await resolveAgent(match.route, request, agentsDeps, oauth) : null;
          const agent = resolved?.actor ?? null;
          const limit = limitFor(
            match.route,
            request.method,
            actor?.userId ?? null,
            request.headers.get('cf-connecting-ip'),
            reviewer?.reviewerId ?? null,
            customer?.customerId ?? null,
            agent?.agentId ?? null,
          );
          // Counted before the handler runs, so a refused request changes nothing.
          if (limit !== null && !(await rateLimiter(env).allow(limit.kind, limit.key))) {
            if (customer !== null || limit.kind === 'agent')
              // Logged only: the administrator's alert lists members' limits, not customers' or
              // agents'.
              console.warn(
                JSON.stringify({
                  level: 'warn',
                  requestId,
                  message: 'rate limit hit',
                  kind: customer !== null ? 'customer' : 'agent',
                }),
              );
            else await noteRefusal(env, requestId, limit.kind, actor?.userId ?? null);
            return problemResponse(
              {
                status: 429,
                title: 'Too Many Requests',
                detail: 'Too many requests in a short time. Wait a minute and try again.',
                extensions: { reason: 'rate-limited' },
              },
              requestId,
              { 'retry-after': String(LIMITS[limit.kind].periodSeconds) },
            );
          }
          if (reviewer !== null && staleForPersona(match.route, request, reviewer))
            return problemResponse(PERSONA_STALE, requestId);
          const context: Context = {
            request,
            url,
            env,
            requestId,
            params: match.params,
            deps,
            sites: siteDeps(env, deps),
            actor,
            signIn,
            demo,
            reviewer,
            reviewerDeps,
            customer,
            customers: customersDeps,
            agent,
            agents: agentsDeps,
            agentIdSecret: resolved?.idSecret ?? '',
            oauth,
          };
          return await HANDLERS[match.route](context);
        }
      }
    } catch (error: unknown) {
      logError(requestId, 'unhandled API error', error);
      // Sealed records without a key, with another one, or altered (ADR 0153).
      if (error instanceof UnreadableRecord || error instanceof MissingRecordKey)
        return problemResponse(
          {
            status: 503,
            title: 'Service Unavailable',
            extensions: { reason: error.message },
          },
          requestId,
        );
      return problemResponse({ status: 500, title: 'Internal Server Error' }, requestId);
    }
  },

  /** Daily maintenance (see the cron trigger in wrangler.jsonc): photo retention and abandoned uploads. */
  async scheduled(_controller, env): Promise<void> {
    const demo = demoMode(env, signInProviders(env).offered.length > 0);
    if (demo === 'misconfigured')
      console.warn(
        JSON.stringify({
          level: 'warn',
          message: 'DEMO_MODE authenticated-demo outside the demo entry: sign-in is off',
        }),
      );
    if (demoResets(demo)) {
      // A demo starts every day from the demo company, moved to this week, when its entry
      // registered one (demo-entry.ts); otherwise from the small seed (ADR 0016). The reset
      // empties every table, so it also ends every session, reviewers' included.
      const statements = demoResetStatements(Date.now(), demoSeedSql);
      const reset = await resetDemoData(env.DB, env.FILES, statements);
      console.log(JSON.stringify({ level: 'info', message: 'demo reset', ...reset }));
      return;
    }
    // The run makes a limited number of database calls, so the company, the retention periods and
    // the choices are read once for all steps.
    const company = await new D1IdentityStore(env.DB).getCompany();
    const deps: IdentityDeps = {
      store: Object.assign(new D1IdentityStore(env.DB), {
        getCompany: () => Promise.resolve(company),
      }),
      clock: { now: () => new Date().toISOString() },
      random: webRandom,
      hash: sha256Hex,
    };
    const now = deps.clock.now();
    const sites = siteDeps(env, deps);
    const periods = await sites.retention.getPolicy();
    const choices = await sites.choices.get();
    const photoPolicy = await sites.photos.getPolicy();
    const nightlySites = {
      ...sites,
      retention: Object.assign(new D1RetentionStore(env.DB), {
        getPolicy: () => Promise.resolve(periods),
      }),
      choices: { get: () => Promise.resolve(choices) },
      photos: Object.assign(new D1PhotoStore(env.DB), {
        getPolicy: () => Promise.resolve(photoPolicy),
      }),
    };
    const result = await photos.photoMaintenance(nightlySites, now);
    // Snag photos (BC19) follow the same retention, on accepted snags.
    const snagPhotos = await snags.snagPhotoMaintenance(nightlySites, now);
    // Photos of ground findings (BC27) follow the photo retention of their accepted work order.
    const findingPhotos = await groundWorks.findingPhotoMaintenance(nightlySites, now);
    // Counts only: never photo ids, keys or personal data.
    console.log(
      JSON.stringify({
        level: 'info',
        message: 'photo maintenance',
        ...result,
        snagPhotos,
        findingPhotos,
      }),
    );
    // The street and the neighbours (BC54, ADR 0127): the years on Company choices. Counts only.
    const condition = await siteCondition.siteConditionMaintenance(
      { ...nightlySites, condition: new D1SiteConditionStore(env.DB) },
      now,
    );
    console.log(
      JSON.stringify({ level: 'info', message: 'site condition maintenance', ...condition }),
    );
    // Complaints after handover (BC64, ADR 0130): the years on Company choices. Counts only.
    const complaints = await afterSales.afterSalesMaintenance(
      { ...nightlySites, afterSales: new D1AfterSalesStore(env.DB) },
      now,
    );
    console.log(
      JSON.stringify({ level: 'info', message: 'after-sales maintenance', ...complaints }),
    );
    // Letters about a vehicle's fines (BC60, ADR 0128): the periods on Company choices. Counts only.
    const letters = await vehicleLetters.vehicleLetterMaintenance(
      { ...nightlySites, letters: new D1VehicleLetterStore(env.DB) },
      now,
    );
    console.log(
      JSON.stringify({ level: 'info', message: 'vehicle letter maintenance', ...letters }),
    );
    // Expense receipts (BC14, ADR 0037): their own period in whole years under Record retention.
    const period = await expenseReceipts.receiptPeriod(nightlySites, now);
    const receipts = await expenseReceipts.receiptMaintenance(nightlySites, now, period);
    console.log(JSON.stringify({ level: 'info', message: 'receipt maintenance', ...receipts }));
    // Purchases (BC13, ADR 0086): the same period, from the year they were closed. Counts only.
    const purchased = await purchases.purchaseMaintenance(nightlySites, now, period.before);
    console.log(JSON.stringify({ level: 'info', message: 'purchase maintenance', ...purchased }));
    // Waste removals (BC52, ADR 0115): the period of ended records, never under five years.
    const wasteLines = await wasteRemovals.wasteMaintenance(
      { ...nightlySites, waste: new D1WasteRemovalStore(env.DB) },
      now,
    );
    console.log(JSON.stringify({ level: 'info', message: 'waste maintenance', wasteLines }));
    // Damage and theft files (BC73, ADR 0139): the period of ended records, with their photos.
    const damageFiles = await damagePhotos.damageMaintenance(
      { ...nightlySites, damage: new D1DamagePhotoStore(env.DB) },
      now,
    );
    console.log(JSON.stringify({ level: 'info', message: 'damage maintenance', damageFiles }));
    const oauthRecords = await deleteExpiredOAuthRecords(
      env.DB,
      Math.floor(Date.parse(now) / 1000),
    );
    console.log(JSON.stringify({ level: 'info', message: 'oauth maintenance', oauthRecords }));
    const refusals = await deleteOldRefusals({
      refusals: new D1RefusalStore(env.DB),
      clock: deps.clock,
    });
    // Customers whose access has ended are deactivated before retention looks at them (BC18).
    const customersDeactivated = await customers.deactivateCustomersWithoutAccess(
      customerDeps(env.DB, deps),
    );
    // Permit expiry reminders by e-mail (BC16, ADR 0052), before retention, so a permit about to
    // end is reminded of first. Counts only in the log.
    // Read once for both kinds of reminder: a run may make fewer than 50 calls to D1.
    const permitStore = new D1SitePermitStore(env.DB);
    const reminderSettings = await permitStore.settings();
    const permitReminders = await sendPermitReminders({
      permits: permitStore,
      settings: () => Promise.resolve(reminderSettings),
      store: nightlySites.store,
      clock: deps.clock,
      random: webRandom,
      mail: nightlySites.mail,
      company: () => deps.store.getCompany(),
    });
    console.log(JSON.stringify({ level: 'info', message: 'permit reminders', ...permitReminders }));
    // Vehicle paper reminders by e-mail (BC45, ADR 0049 amendment of 7 December 2026), through
    // the same mailer, with what the permits left of the nightly number. Counts only.
    const permitMails =
      permitReminders.run === 'done' ? permitReminders.sent + permitReminders.failed : 0;
    const paperReminders = await sendVehiclePaperReminders({
      papers: new D1VehiclePaperStore(env.DB),
      reminders: new D1VehiclePaperReminderStore(env.DB),
      vehicles: new D1VehicleStore(env.DB),
      settings: () => Promise.resolve(reminderSettings),
      clock: deps.clock,
      random: webRandom,
      mail: nightlySites.mail,
      company: () => deps.store.getCompany(),
      limit: Math.max(0, REMINDERS_PER_NIGHT - permitMails),
    });
    console.log(
      JSON.stringify({ level: 'info', message: 'vehicle paper reminders', ...paperReminders }),
    );
    // The weekly e-mail about the office's own dates (BC67, ADR 0137), after the other reminders.
    const paperMails =
      paperReminders.run === 'done' ? paperReminders.sent + paperReminders.failed : 0;
    const nightlySealer = await recordSealer(env);
    const officeMail = await sendOfficeMail({
      choices: nightlySites.choices,
      paperworkSources: {
        retention: nightlySites.retention,
        photos: nightlySites.photos,
        services: connectedServices(
          env,
          demo !== 'misconfigured' && signInProviders(env).offered.length > 0,
        ),
      },
      log: new D1OfficeMailLog(
        env.DB,
        new D1InspectionVisitStore(env.DB, nightlySealer),
        new D1PaymentHoldStore(env.DB, nightlySealer),
        workerRequestStore(env.DB, () => Promise.resolve(nightlySealer)),
        nightlySealer,
      ),
      mail: nightlySites.mail,
      company: () => deps.store.getCompany(),
      clock: deps.clock,
      random: webRandom,
      limit: Math.max(0, REMINDERS_PER_NIGHT - permitMails - paperMails),
    });
    console.log(JSON.stringify({ level: 'info', message: 'office mail', ...officeMail }));
    const kept = await retention.retentionMaintenance(nightlySites, now);
    console.log(
      JSON.stringify({
        level: 'info',
        message: 'retention maintenance',
        sessions: kept.sessions,
        customersDeactivated,
        rateLimitRefusals: refusals,
        invitations: kept.invitations,
        projectLinks: kept.projectLinks,
        snagLinks: kept.snagLinks,
        coordinatorLinks: kept.coordinatorLinks,
        agentProposals: kept.agentProposals,
        timeEvents: kept.time?.events ?? null,
        timesheets: kept.time?.timesheets ?? null,
        blockedWorkers: kept.time?.blockedWorkers ?? null,
        shifts: kept.records?.plans?.shifts ?? null,
        absenceRequests: kept.records?.plans?.absenceRequests ?? null,
        workOrders: kept.records?.workOrders?.workOrders ?? null,
        auditEvents: kept.records?.audit?.deleted ?? null,
      }),
    );
    // Records from before they were encrypted, after retention deleted what may go. A night that
    // sent the weekly e-mail has no calls to D1 left for it; the next one does it. Lines of the
    // accident log (ADR 0201) go first, and the work permits (ADR 0209) wait for a night that moved
    // none, because one night has no calls for both. Counts only.
    if (officeMail.run === 'done') return;
    const accidents = await new D1AccidentStore(env.DB, () =>
      Promise.resolve(nightlySealer),
    ).sealOldLines();
    if (accidents > 0) {
      console.log(JSON.stringify({ level: 'info', message: 'accident lines sealed', accidents }));
      return;
    }
    const sealed = await sealOlderPermits(env.DB, nightlySealer);
    console.log(JSON.stringify({ level: 'info', message: 'work permits sealed', ...sealed }));
  },
} satisfies ExportedHandler<Env>;
