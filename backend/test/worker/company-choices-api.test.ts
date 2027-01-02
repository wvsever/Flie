import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';
import { D1ExpenseReceiptStore } from '../../src/worker/adapters/d1-expense-receipt-store';
import sentInYearMigration from '../../../database/migrations/0089_invoice_archive_sent_in_year.sql?raw';

// ADR 0045: company choices. Administrators change them, supervisors read them without who
// chose, workers are refused. Synthetic data only.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEFAULTS = {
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
  regionalDust: true,
  regionalDewatering: false,
  groundPlansNote: true,
  equipmentRegister: false,
  accidentLog: false,
  accidentYears: 10,
  installerNotices: false,
  installerNoticeYears: 5,
  neighbourPhotos: false,
  neighbourPhotoYears: 5,
  neighbourInteriors: false,
  vehicleLetters: false,
  vehicleLetterDays: 90,
  vehicleLetterYears: 3,
  weatherListActivity: null,
  limosaSeen: false,
  weatherAbsences: false,
  asbestosCheck: false,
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

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const choices = (cookie: string | null, body?: Record<string, unknown>) =>
  call(
    '/api/v1/company-choices',
    body === undefined ? { cookie } : { method: 'PUT', cookie, body },
  );

async function problem(response: Response): Promise<Record<string, unknown>> {
  return { status: response.status, ...(await json(response)) };
}

describe('company choices (ADR 0045)', () => {
  it('starts on the careful reading, version 0, with no change recorded', async () => {
    expect(await json(await choices(admin))).toEqual({
      ...DEFAULTS,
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
        installerNotices: null,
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
        wasteRegister: null,
      },
      version: 0,
    });
  });

  it('refuses a worker, lets a supervisor read without names, and only an administrator save', async () => {
    const supervisor = await signIn(DEMO.supervisor);
    const employee = await signIn(DEMO.employee);
    expect((await choices(null)).status).toBe(401);
    expect((await choices(null, { ...DEFAULTS, version: 0 })).status).toBe(401);
    expect((await choices(employee)).status).toBe(403);
    for (const cookie of [supervisor, employee])
      expect(
        (await choices(cookie, { ...DEFAULTS, withholdingYears: 10, version: 0 })).status,
      ).toBe(403);

    expect(
      (await choices(admin, { ...DEFAULTS, subcontractorCounting: 'direct-only', version: 0 }))
        .status,
    ).toBe(200);
    const read = await json<{ changes: Record<string, { at: string; byName: string | null }> }>(
      await choices(supervisor),
    );
    expect(read.changes['subcontractorCounting']?.byName).toBeNull();
    expect(read.changes['subcontractorCounting']?.at).toMatch(/Z$/);
  });

  it('validates every value and the version', async () => {
    for (const [field, value] of [
      ['subcontractorCounting', 'some'],
      ['agencyAttendance', 'agency'],
      ['withholdingYears', 0],
      ['withholdingYears', 31],
      ['withholdingEvidence', 'always'],
      ['invoiceArchive', 1],
      ['workerInvoiceFields', 'yes'],
    ] as const)
      expect(
        await problem(await choices(admin, { ...DEFAULTS, [field]: value, version: 0 })),
      ).toMatchObject({ status: 422, field });
    expect(await problem(await choices(admin, { ...DEFAULTS }))).toMatchObject({
      status: 422,
      field: 'version',
    });
  });

  it('stores the choices of BC50, BC55 and BC51 and stamps their cards', async () => {
    const values = {
      sickPaySize: 'below-20',
      sickPaySizeOn: '2027-01-01',
      sickPayOffice: 'Example PVD',
      sickPayOfficeUrl: 'https://office.example.invalid/',
      sickPaySender: 'social-secretariat',
      partTime: true,
      partTimeNoticeDays: 4,
      partTimeAgreement: '999999/CO/124',
      partTimeAppNotice: 'no',
      teamWork: true,
    };
    const first = await choices(admin, { ...DEFAULTS, ...values, version: 0 });
    expect(first.status).toBe(200);
    // Saved again over the first row, so both the insert and the update carry every value.
    const second = await choices(admin, {
      ...DEFAULTS,
      ...values,
      partTimeNoticeDays: 5,
      version: 1,
    });
    expect(await json(second)).toMatchObject({
      ...values,
      partTimeNoticeDays: 5,
      changes: {
        sickPay: { byName: expect.any(String) as unknown },
        partTime: { byName: expect.any(String) as unknown },
        teamWork: { byName: expect.any(String) as unknown },
        weatherAbsences: null,
      },
      version: 2,
    });
  });

  it('saves against the version read, stamps the changed card and audits each save', async () => {
    const saved = await choices(admin, {
      ...DEFAULTS,
      withholdingYears: 10,
      withholdingEvidence: 'every-check',
      version: 0,
    });
    expect(saved.status).toBe(200);
    const body = await json<Record<string, unknown> & { changes: Record<string, unknown> }>(saved);
    expect(body).toMatchObject({
      withholdingYears: 10,
      withholdingEvidence: 'every-check',
      version: 1,
    });
    expect(body.changes['withholding']).toMatchObject({ byName: expect.any(String) as unknown });
    expect(body.changes['subcontractorCounting']).toBeNull();

    // The same values again change nothing: a retried save answers the stored choices.
    const replay = await choices(admin, {
      ...DEFAULTS,
      withholdingYears: 10,
      withholdingEvidence: 'every-check',
      version: 0,
    });
    expect(replay.status).toBe(200);
    expect(await json(replay)).toMatchObject({ version: 1 });
    // Other values on the version first read are refused; the stored choice stays.
    expect(
      await problem(await choices(admin, { ...DEFAULTS, agencyAttendance: 'flie', version: 0 })),
    ).toMatchObject({ status: 409, reason: 'stale-version' });
    expect(
      (
        await choices(admin, {
          ...DEFAULTS,
          withholdingYears: 10,
          withholdingEvidence: 'every-check',
          agencyAttendance: 'flie',
          version: 1,
        })
      ).status,
    ).toBe(200);

    const audits = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'company-choices.update' ORDER BY occurred_at, metadata",
    ).all<{ metadata: string }>();
    expect(audits.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      {
        changed: ['withholding'],
        subcontractorCounting: 'every-level',
        agencyAttendance: 'rsz-service',
        withholdingYears: 10,
        withholdingEvidence: 'every-check',
        paymentYears: 7,
        invoiceArchive: 0,
        workerInvoiceFields: 0,
        workerExpenseReceipts: 0,
        workerTimeOff: 0,
        workerSnags: 0,
        workerTrips: 0,
        workerMaterials: 0,
        workerSignature: 0,
        workerFirstAid: 0,
        workerDeliveries: 0,
        workerVehiclePapers: 0,
        workerEnergyPhoto: 0,
        workerProductSheets: 0,
        workerServiceJobs: 0,
        workerOwnItems: 0,
        workerOwnTravel: 0,
        workerSignRounds: 0,
        workerOwnSupplements: 0,
        workerTripCorrections: 0,
        economicNoticeCount: null,
        economicNoticeAdvice: null,
        diaryTemperature: 0,
        mobilityCount: 0,
        regionalDust: 1,
        regionalDewatering: 0,
        groundPlansNote: 1,
        equipmentRegister: 0,
        accidentLog: 0,
        accidentYears: 10,
        installerNotices: 0,
        installerNoticeYears: 5,
        neighbourPhotos: 0,
        neighbourPhotoYears: 5,
        neighbourInteriors: 0,
        vehicleLetters: 0,
        vehicleLetterDays: 90,
        vehicleLetterYears: 3,
        weatherListActivity: null,
        limosaSeen: 0,
        weatherAbsences: 0,
        asbestosCheck: 0,
        paySpecialWork: 0,
        payShiftHours: 0,
        payOwnTools: 0,
        privacyLog: 0,
        privacyLogYears: 5,
        wasteRegister: 0,
        regionalWalloonSoil: 0,
        regionalBrusselsSoil: 0,
        regionalFlemishSoil: 0,
        regionalFlemishCrusher: 0,
        regionalGasProof: 0,
        federalAsbestos: 0,
        federalElectricalCheck: 0,
        regionalBrusselsWaste: 0,
        regionalFlemishWaste: 0,
        regionalWalloonWaste: 0,
        regionalFinds: 0,
        regionalFlemishAsbestos: 0,
        regionalFlemishDischarge: 0,
        regionalBrusselsHours: 0,
        regionalBrusselsDewatering: 0,
        regionalEnergyPapers: 0,
        chainCheck: 0,
        maintenanceRegister: 0,
        afterSales: 0,
        afterSalesYears: 10,
        energyEvidence: 0,
        customerPayments: 0,
        bankruptcyFiles: 0,
        renovationLoans: 0,
        workerItems: 0,
        officeMail: 0,
        letterMails: 0,
        customerDefects: 0,
        sickPaySize: null,
        sickPaySizeOn: null,
        sickPayOffice: null,
        sickPayOfficeUrl: null,
        sickPaySender: null,
        partTime: 0,
        partTimeNoticeDays: 7,
        partTimeAgreement: null,
        partTimeAppNotice: null,
        teamWork: 0,
        sickPayList: 0,
        sickPayListYears: 2,
        leaveBalance: 0,
        trainingRecords: 0,
        apprentices: 0,
        flexiJobs: 0,
        studentContracts: 0,
        workerRequests: 0,
        dimonaReferences: 0,
        permitRenewals: 0,
        ninePointsAnswers: 0,
        fitnessDecisions: 0,
        awayStays: 0,
        wageClaims: 0,
        headcountNotice: 0,
        competentPersons: 0,
        preventionContacts: 0,
        temporaryContracts: 0,
        longService: 0,
        driverCards: 0,
        premiumCertificates: 0,
        workingPartners: 0,
        companyContacts: 0,
        companySize: null,
        paymentHolds: 0,
        paymentHoldYears: 5,
        inspectionVisits: 0,
        inspectionVisitYears: 5,
        pollutionLog: 0,
        signRounds: 0,
        signRoundYears: 5,
        pumpingLog: 0,
        neighbourLetters: 0,
        parkingSigns: 0,
        streetRecordDays: 90,
        sitePower: 0,
        signalChecklist: 0,
        signedPaperPhotos: 0,
        asbestosRemoval: 0,
        publicSiteEvents: 0,
        workerCatchUp: 0,
        weatherReturn: 0,
        apprenticeSiteNotes: 0,
        siteAccidentEntry: 0,
        siteDamageEntry: 0,
        siteQuotedWork: 0,
        keepSiteDocuments: 0,
        siteSupplementEntry: 0,
        siteTravelEntry: 0,
        hoursStatement: 0,
        customerDefectPhotos: 0,
        recoveryYearJuly: 0,
        quotationValidDays: 0,
        invoiceAnswerDays: 0,
        productRecalls: 0,
        productRecallYears: 10,
      },
      {
        changed: ['agencyAttendance'],
        subcontractorCounting: 'every-level',
        agencyAttendance: 'flie',
        withholdingYears: 10,
        withholdingEvidence: 'every-check',
        paymentYears: 7,
        invoiceArchive: 0,
        workerInvoiceFields: 0,
        workerExpenseReceipts: 0,
        workerTimeOff: 0,
        workerSnags: 0,
        workerTrips: 0,
        workerMaterials: 0,
        workerSignature: 0,
        workerFirstAid: 0,
        workerDeliveries: 0,
        workerVehiclePapers: 0,
        workerEnergyPhoto: 0,
        workerProductSheets: 0,
        workerServiceJobs: 0,
        workerOwnItems: 0,
        workerOwnTravel: 0,
        workerSignRounds: 0,
        workerOwnSupplements: 0,
        workerTripCorrections: 0,
        economicNoticeCount: null,
        economicNoticeAdvice: null,
        diaryTemperature: 0,
        mobilityCount: 0,
        regionalDust: 1,
        regionalDewatering: 0,
        groundPlansNote: 1,
        equipmentRegister: 0,
        accidentLog: 0,
        accidentYears: 10,
        installerNotices: 0,
        installerNoticeYears: 5,
        neighbourPhotos: 0,
        neighbourPhotoYears: 5,
        neighbourInteriors: 0,
        vehicleLetters: 0,
        vehicleLetterDays: 90,
        vehicleLetterYears: 3,
        weatherListActivity: null,
        limosaSeen: 0,
        weatherAbsences: 0,
        asbestosCheck: 0,
        paySpecialWork: 0,
        payShiftHours: 0,
        payOwnTools: 0,
        privacyLog: 0,
        privacyLogYears: 5,
        wasteRegister: 0,
        regionalWalloonSoil: 0,
        regionalBrusselsSoil: 0,
        regionalFlemishSoil: 0,
        regionalFlemishCrusher: 0,
        regionalGasProof: 0,
        federalAsbestos: 0,
        federalElectricalCheck: 0,
        regionalBrusselsWaste: 0,
        regionalFlemishWaste: 0,
        regionalWalloonWaste: 0,
        regionalFinds: 0,
        regionalFlemishAsbestos: 0,
        regionalFlemishDischarge: 0,
        regionalBrusselsHours: 0,
        regionalBrusselsDewatering: 0,
        regionalEnergyPapers: 0,
        chainCheck: 0,
        maintenanceRegister: 0,
        afterSales: 0,
        afterSalesYears: 10,
        energyEvidence: 0,
        customerPayments: 0,
        bankruptcyFiles: 0,
        renovationLoans: 0,
        workerItems: 0,
        officeMail: 0,
        letterMails: 0,
        customerDefects: 0,
        sickPaySize: null,
        sickPaySizeOn: null,
        sickPayOffice: null,
        sickPayOfficeUrl: null,
        sickPaySender: null,
        partTime: 0,
        partTimeNoticeDays: 7,
        partTimeAgreement: null,
        partTimeAppNotice: null,
        teamWork: 0,
        sickPayList: 0,
        sickPayListYears: 2,
        leaveBalance: 0,
        trainingRecords: 0,
        apprentices: 0,
        flexiJobs: 0,
        studentContracts: 0,
        workerRequests: 0,
        dimonaReferences: 0,
        permitRenewals: 0,
        ninePointsAnswers: 0,
        fitnessDecisions: 0,
        awayStays: 0,
        wageClaims: 0,
        headcountNotice: 0,
        competentPersons: 0,
        preventionContacts: 0,
        temporaryContracts: 0,
        longService: 0,
        driverCards: 0,
        premiumCertificates: 0,
        workingPartners: 0,
        companyContacts: 0,
        companySize: null,
        paymentHolds: 0,
        paymentHoldYears: 5,
        inspectionVisits: 0,
        inspectionVisitYears: 5,
        pollutionLog: 0,
        signRounds: 0,
        signRoundYears: 5,
        pumpingLog: 0,
        neighbourLetters: 0,
        parkingSigns: 0,
        streetRecordDays: 90,
        sitePower: 0,
        signalChecklist: 0,
        signedPaperPhotos: 0,
        asbestosRemoval: 0,
        publicSiteEvents: 0,
        workerCatchUp: 0,
        weatherReturn: 0,
        apprenticeSiteNotes: 0,
        siteAccidentEntry: 0,
        siteDamageEntry: 0,
        siteQuotedWork: 0,
        keepSiteDocuments: 0,
        siteSupplementEntry: 0,
        siteTravelEntry: 0,
        hoursStatement: 0,
        customerDefectPhotos: 0,
        recoveryYearJuly: 0,
        quotationValidDays: 0,
        invoiceAnswerDays: 0,
        productRecalls: 0,
        productRecallYears: 10,
      },
    ]);
  });

  it('asks workers for the invoice fields only once switched on, and keeps it from an older page', async () => {
    const employee = await signIn(DEMO.employee);
    const sites = async () =>
      (
        await json<{ askInvoiceFields: boolean }>(
          await call('/api/v1/expense-receipts/sites', { cookie: employee }),
        )
      ).askInvoiceFields;
    // Off by default: a worker's form stays as it was (decision of 6 December 2026).
    expect(await sites()).toBe(false);
    const on = await choices(admin, { ...DEFAULTS, workerInvoiceFields: true, version: 0 });
    expect(on.status).toBe(200);
    expect(await json(on)).toMatchObject({
      workerInvoiceFields: true,
      changes: { workerInvoiceFields: { byName: expect.any(String) as unknown } },
    });
    expect(await sites()).toBe(true);
    // A page saved before the choice existed sends no value for it: the stored one stays.
    const older: Record<string, unknown> = { ...DEFAULTS };
    delete older['workerInvoiceFields'];
    const saved = await choices(admin, { ...older, withholdingYears: 9, version: 1 });
    expect(await json(saved)).toMatchObject({ workerInvoiceFields: true, version: 2 });
    expect(await sites()).toBe(true);
  });
});

// ADR 0064 amendment of 16 December 2026: the count the company applies to the notice of a full
// economic-unemployment suspension. No legal instrument gives one, so it starts unknown; it is the
// company's own value, audited, with the kind of adviser where given (D-047877e9).
describe('the economic-unemployment notice count (ADR 0064)', () => {
  it('starts unknown, lets only an administrator set it, stamps and audits it', async () => {
    const supervisor = await signIn(DEMO.supervisor);
    const employee = await signIn(DEMO.employee);
    const chosen = {
      ...DEFAULTS,
      economicNoticeCount: 'weekdays',
      economicNoticeAdvice: 'social-secretariat',
    };
    expect(await json(await choices(admin))).toMatchObject({
      economicNoticeCount: null,
      economicNoticeAdvice: null,
      changes: { economicNotice: null },
    });
    for (const cookie of [supervisor, employee])
      expect((await choices(cookie, { ...chosen, version: 0 })).status).toBe(403);
    expect((await choices(null, { ...chosen, version: 0 })).status).toBe(401);
    expect(
      await problem(
        await choices(admin, { ...chosen, economicNoticeCount: 'saturdays', version: 0 }),
      ),
    ).toMatchObject({ status: 422, field: 'economicNoticeCount' });
    expect(
      await problem(
        await choices(admin, { ...chosen, economicNoticeAdvice: 'Jan Peeters', version: 0 }),
      ),
    ).toMatchObject({ status: 422, field: 'economicNoticeAdvice' });

    const saved = await choices(admin, { ...chosen, version: 0 });
    expect(saved.status).toBe(200);
    expect(await json(saved)).toMatchObject({
      economicNoticeCount: 'weekdays',
      economicNoticeAdvice: 'social-secretariat',
      changes: { economicNotice: { byName: expect.any(String) as unknown }, withholding: null },
      version: 1,
    });
    // A supervisor reads the value without who chose it.
    expect(await json(await choices(supervisor))).toMatchObject({
      economicNoticeCount: 'weekdays',
      changes: { economicNotice: { byName: null } },
    });
    // A retried save changes nothing; a stale version is refused and the value stays.
    expect(await json(await choices(admin, { ...chosen, version: 0 }))).toMatchObject({
      version: 1,
    });
    expect(
      await problem(
        await choices(admin, { ...chosen, economicNoticeCount: 'rva-e21', version: 0 }),
      ),
    ).toMatchObject({ status: 409, reason: 'stale-version' });
    // A page saved before the choice existed keeps it.
    const older: Record<string, unknown> = { ...DEFAULTS };
    delete older['economicNoticeCount'];
    delete older['economicNoticeAdvice'];
    expect(
      await json(await choices(admin, { ...older, withholdingYears: 8, version: 1 })),
    ).toMatchObject({ economicNoticeCount: 'weekdays', version: 2 });
    // Back to unknown: the adviser goes with the count.
    expect(
      await json(
        await choices(admin, {
          ...DEFAULTS,
          withholdingYears: 8,
          economicNoticeAdvice: 'lawyer',
          version: 2,
        }),
      ),
    ).toMatchObject({ economicNoticeCount: null, economicNoticeAdvice: null, version: 3 });

    const audits = await env.DB.prepare(
      "SELECT actor_user_id, metadata FROM audit_events WHERE action = 'company-choices.update' ORDER BY occurred_at, metadata",
    ).all<{ actor_user_id: string; metadata: string }>();
    const metadata = audits.results.map(
      (row) =>
        JSON.parse(row.metadata) as {
          changed: string[];
          economicNoticeCount: string | null;
          economicNoticeAdvice: string | null;
        },
    );
    expect(audits.results.every((row) => row.actor_user_id === DEMO.admin)).toBe(true);
    expect(
      metadata.map(({ changed, economicNoticeCount, economicNoticeAdvice }) => ({
        changed,
        economicNoticeCount,
        economicNoticeAdvice,
      })),
    ).toEqual([
      {
        changed: ['economicNotice'],
        economicNoticeCount: 'weekdays',
        economicNoticeAdvice: 'social-secretariat',
      },
      {
        changed: ['withholding'],
        economicNoticeCount: 'weekdays',
        economicNoticeAdvice: 'social-secretariat',
      },
      { changed: ['economicNotice'], economicNoticeCount: null, economicNoticeAdvice: null },
    ]);
  });
});

describe('the invoice archive (ADR 0045)', () => {
  const receipt = (
    id: string,
    state: 'submitted' | 'approved',
    spentOn: string,
    sentInAt = '2020-01-02T08:00:00Z',
    submittedBy: string = DEMO.employee,
  ) =>
    env.DB.prepare(
      `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category,
         object_key, content_type, size_bytes, sha256, state, decided_by, decided_at, version,
         created_at, submitted_at)
       VALUES (?, ?, ?, ?, 1250, 'parking', ?, 'image/webp', 100, ?, ?, ?, ?, 1, ?, ?)`,
    )
      .bind(
        id,
        submittedBy,
        HARBOUR,
        spentOn,
        `receipts/${id}`,
        'a'.repeat(64),
        state,
        state === 'approved' ? DEMO.admin : null,
        state === 'approved' ? sentInAt : null,
        sentInAt,
        sentInAt,
      )
      .run();
  const archiveUntil = async (id: string) =>
    (
      await env.DB.prepare('SELECT archive_until FROM expense_receipts WHERE id = ?')
        .bind(id)
        .first<{ archive_until: string | null }>()
    )?.archive_until;

  it('keeps approved receipts seven years after their year, through retention, once switched on', async () => {
    const before = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01';
    const after = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b02';
    await receipt(before, 'approved', '2020-01-02');
    await receipt(after, 'submitted', '2020-01-02');
    const store = new D1ExpenseReceiptStore(env.DB);
    // Decided long ago and past the receipt period: retention would take it today.
    expect(
      (await store.expired('2026-01-01T00:00:00Z', '2026-12-06', 10)).map((r) => r.id),
    ).toEqual([before]);

    expect((await choices(admin, { ...DEFAULTS, invoiceArchive: true, version: 0 })).status).toBe(
      200,
    );
    expect(await archiveUntil(before)).toBe('2027-12-31');
    expect(await archiveUntil(after)).toBeNull();
    expect(await store.expired('2026-01-01T00:00:00Z', '2026-12-06', 10)).toEqual([]);
    expect(
      (await store.expired('2026-01-01T00:00:00Z', '2028-01-01', 10)).map((r) => r.id),
    ).toEqual([before]);

    // Approved while the archive is on: kept too.
    const decided = await call(`/api/v1/expense-receipts/${after}/decision`, {
      method: 'POST',
      cookie: admin,
      body: { decision: 'approve', version: 1 },
    });
    expect(decided.status).toBe(200);
    expect(await archiveUntil(after)).toBe('2027-12-31');

    // Switching it off keeps every date already set.
    expect((await choices(admin, { ...DEFAULTS, version: 1 })).status).toBe(200);
    expect(await archiveUntil(before)).toBe('2027-12-31');
  });

  // D-470ba215-7ab8-42d4-859a-212bd28412c4: VAT Code art. 60 § 3 counts from the invoice's date,
  // which Flie does not record; the later of the year paid and the year sent in counts.
  it('keeps an invoice paid on 30 December 2026 and sent in on 4 January 2027 through 31 December 2034', async () => {
    const onSwitch = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b11';
    const onApproval = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b12';
    const sameYear = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b13';
    await receipt(onSwitch, 'approved', '2026-12-30', '2027-01-04T09:00:00Z');
    await receipt(onApproval, 'submitted', '2026-12-30', '2027-01-04T09:00:00Z');
    await receipt(sameYear, 'approved', '2026-12-30', '2026-12-30T09:00:00Z');
    expect((await choices(admin, { ...DEFAULTS, invoiceArchive: true, version: 0 })).status).toBe(
      200,
    );
    expect(await archiveUntil(onSwitch)).toBe('2034-12-31');
    expect(await archiveUntil(sameYear)).toBe('2033-12-31');
    const decided = await call(`/api/v1/expense-receipts/${onApproval}/decision`, {
      method: 'POST',
      cookie: admin,
      body: { decision: 'approve', version: 1 },
    });
    expect(decided.status).toBe(200);
    expect(await archiveUntil(onApproval)).toBe('2034-12-31');

    // Retention keeps both through their last day and may take them the day after.
    const store = new D1ExpenseReceiptStore(env.DB);
    const expired = async (day: string) =>
      (await store.expired('2099-01-01T00:00:00Z', day, 10)).map((r) => r.id).sort();
    expect(await expired('2034-01-01')).toEqual([sameYear]);
    expect(await expired('2034-12-31')).toEqual([sameYear]);
    expect(await expired('2035-01-01')).toEqual([onSwitch, onApproval, sameYear].sort());
  });

  it('grows a stored last day to the year sent in, and never shortens one (migration 0089)', async () => {
    const grows = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b21';
    const longer = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b22';
    const none = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b23';
    await receipt(grows, 'approved', '2026-12-30', '2027-01-04T09:00:00Z');
    await receipt(longer, 'approved', '2026-12-30', '2027-01-04T09:00:00Z');
    await receipt(none, 'approved', '2026-12-30', '2027-01-04T09:00:00Z');
    await env.DB.batch([
      env.DB.prepare("UPDATE expense_receipts SET archive_until = '2033-12-31' WHERE id = ?").bind(
        grows,
      ),
      env.DB.prepare("UPDATE expense_receipts SET archive_until = '2040-12-31' WHERE id = ?").bind(
        longer,
      ),
    ]);
    await env.DB.prepare(sentInYearMigration).run();
    expect(await archiveUntil(grows)).toBe('2034-12-31');
    expect(await archiveUntil(longer)).toBe('2040-12-31');
    // A receipt the archive never kept is not put in it.
    expect(await archiveUntil(none)).toBeNull();
  });

  it('erasing the person who sent it in keeps the file through the year sent in plus seven', async () => {
    const year = new Date().getUTCFullYear();
    const userId = crypto.randomUUID();
    const workerId = crypto.randomUUID();
    const name = 'Sam Archive (synthetic)';
    const at = `${String(year - 7)}-01-04T09:00:00.000Z`;
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES (?, ?, 'employee', 'deactivated', ?, ?, ?)",
      ).bind(userId, name, at, at, at),
      env.DB.prepare(
        'INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?)',
      ).bind(workerId, name, userId, at, at),
    ]);
    // Paid on 30 December eight years ago and sent in on 4 January seven years ago: counted from
    // the year paid it would have left the archive last year; counted from the year sent in it
    // stays until 31 December this year.
    const kept = crypto.randomUUID();
    const gone = crypto.randomUUID();
    await receipt(kept, 'approved', `${String(year - 8)}-12-30`, at, userId);
    await receipt(
      gone,
      'approved',
      `${String(year - 9)}-06-01`,
      `${String(year - 9)}-06-03T09:00:00.000Z`,
      userId,
    );
    for (const id of [kept, gone]) await env.FILES.put(`receipts/${id}`, new Uint8Array([1, 2, 3]));
    expect((await choices(admin, { ...DEFAULTS, invoiceArchive: true, version: 0 })).status).toBe(
      200,
    );
    expect(await archiveUntil(kept)).toBe(`${String(year)}-12-31`);
    expect(await archiveUntil(gone)).toBe(`${String(year - 2)}-12-31`);
    const erased = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: name },
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    const key = (id: string) =>
      env.DB.prepare('SELECT object_key FROM expense_receipts WHERE id = ?')
        .bind(id)
        .first('object_key');
    expect(await key(kept)).toBe(`receipts/${kept}`);
    expect(await env.FILES.get(`receipts/${kept}`)).not.toBeNull();
    expect(await key(gone)).toBeNull();
    expect(await env.FILES.get(`receipts/${gone}`)).toBeNull();
  });
});
