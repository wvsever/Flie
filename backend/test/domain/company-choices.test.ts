import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CHOICES,
  changedCards,
  invoiceArchiveUntil,
  issuedInvoiceArchiveUntil,
  readChoiceValues,
  workerScreens,
} from '../../src/domain/company-choices';

// ADR 0045: company choices, each with the careful reading as its default. Synthetic values only.
describe('company choices', () => {
  const body = { ...DEFAULT_CHOICES } as Record<string, unknown>;

  it('defaults to the careful reading', () => {
    expect(DEFAULT_CHOICES).toEqual({
      subcontractorCounting: 'every-level',
      agencyAttendance: 'rsz-service',
      withholdingYears: 7,
      withholdingEvidence: 'optional',
      paymentYears: 7,
      invoiceArchive: false,
      workerInvoiceFields: false,
      // A worker's phone shows no extra card until the company switches it on.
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
      // No legal instrument defines the notice's working days: unknown until the company chooses.
      economicNoticeCount: null,
      economicNoticeAdvice: null,
      diaryTemperature: false,
      mobilityCount: false,
      regionalDust: true,
      regionalDewatering: false,
      // Accepted by the owner on 16 December 2026; a company may switch it off.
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
    });
  });

  it('keeps the logs of a site off, and the years of the sign rounds with their switch', () => {
    const added = ['pollutionLog', 'signRounds', 'signRoundYears', 'pumpingLog'];
    const older = Object.fromEntries(
      Object.entries(DEFAULT_CHOICES).filter(([field]) => !added.includes(field)),
    );
    const on = { ...DEFAULT_CHOICES, signRounds: true, signRoundYears: 3, pumpingLog: true };
    expect(readChoiceValues(older, on)).toEqual({ ok: true, values: on });
    for (const signRoundYears of [0, 11, 2.5, null, '5'])
      expect(readChoiceValues({ ...DEFAULT_CHOICES, signRoundYears })).toEqual({
        ok: false,
        field: 'signRoundYears',
      });
    expect(changedCards(DEFAULT_CHOICES, on)).toEqual(['signRounds', 'pumpingLog']);
    expect(changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, pollutionLog: true })).toEqual([
      'pollutionLog',
    ]);
  });

  it('fills in no last day of a price until chosen, and at most a year (ADR 0134)', () => {
    const { quotationValidDays, ...older } = DEFAULT_CHOICES;
    expect(quotationValidDays).toBe(0);
    const on = { ...DEFAULT_CHOICES, quotationValidDays: 30 };
    expect(readChoiceValues(older, on)).toEqual({ ok: true, values: on });
    for (const days of [-1, 366, 1.5, null, '30'])
      expect(readChoiceValues({ ...DEFAULT_CHOICES, quotationValidDays: days })).toEqual({
        ok: false,
        field: 'quotationValidDays',
      });
    expect(changedCards(DEFAULT_CHOICES, on)).toEqual(['quotationValidDays']);
  });

  it('keeps the checklist, events on site and the April recovery year until chosen (ADRs 0167 and 0168)', () => {
    const added = [
      'signalChecklist',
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
      'recoveryYearJuly',
    ];
    const older = Object.fromEntries(
      Object.entries(DEFAULT_CHOICES).filter(([field]) => !added.includes(field)),
    );
    const on = {
      ...DEFAULT_CHOICES,
      signalChecklist: true,
      publicSiteEvents: true,
      workerCatchUp: true,
      weatherReturn: true,
      apprenticeSiteNotes: true,
      siteAccidentEntry: true,
      siteDamageEntry: true,
      siteQuotedWork: true,
      keepSiteDocuments: true,
      siteSupplementEntry: true,
      siteTravelEntry: true,
      hoursStatement: true,
      customerDefectPhotos: true,
      recoveryYearJuly: true,
    };
    expect(readChoiceValues(older, on)).toEqual({ ok: true, values: on });
    for (const field of added)
      expect(readChoiceValues({ ...DEFAULT_CHOICES, [field]: 'yes' })).toEqual({
        ok: false,
        field,
      });
    expect(changedCards(DEFAULT_CHOICES, on)).toEqual([
      'signalChecklist',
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
    ]);
  });

  it('keeps the current diary tick list when a body leaves the choice out', () => {
    const on = { ...DEFAULT_CHOICES, diaryTemperature: true };
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['diaryTemperature'];
    expect(readChoiceValues(older, on)).toEqual({ ok: true, values: on });
    expect(readChoiceValues({ ...older, diaryTemperature: 1 })).toEqual({
      ok: false,
      field: 'diaryTemperature',
    });
    expect(changedCards(DEFAULT_CHOICES, on)).toEqual(['diaryTemperature']);
  });

  it('keeps the choice about the note on plans when a body leaves it out', () => {
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['groundPlansNote'];
    const off = { ...DEFAULT_CHOICES, groundPlansNote: false };
    expect(readChoiceValues(older, off)).toEqual({ ok: true, values: off });
    expect(readChoiceValues({ ...older, groundPlansNote: 0 })).toEqual({
      ok: false,
      field: 'groundPlansNote',
    });
    expect(changedCards(DEFAULT_CHOICES, off)).toEqual(['groundPlansNote']);
  });

  it('keeps the accident log and its years when a body leaves them out, as one card', () => {
    const on = { ...DEFAULT_CHOICES, accidentLog: true, accidentYears: 12 };
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['accidentLog'];
    delete older['accidentYears'];
    expect(readChoiceValues(older, on)).toEqual({ ok: true, values: on });
    for (const [field, value] of [
      ['accidentLog', 'yes'],
      ['accidentYears', 0],
      ['accidentYears', 31],
    ] as const)
      expect(readChoiceValues({ ...older, [field]: value })).toEqual({ ok: false, field });
    expect(changedCards(DEFAULT_CHOICES, on)).toEqual(['accidentLog']);
  });

  it('reads the choices of BC50, BC55 and BC51, each kept when a body leaves it out', () => {
    const set = {
      ...DEFAULT_CHOICES,
      sickPaySize: 'below-20',
      sickPaySizeOn: '2027-01-01',
      sickPayOffice: 'Example PVD',
      sickPayOfficeUrl: 'https://office.example.invalid/certificates',
      sickPaySender: 'company',
      partTime: true,
      partTimeNoticeDays: 5,
      partTimeAgreement: '999999/CO/124',
      partTimeAppNotice: 'yes',
      teamWork: true,
    } as const;
    const fields = [
      'sickPaySize',
      'sickPaySizeOn',
      'sickPayOffice',
      'sickPayOfficeUrl',
      'sickPaySender',
      'partTime',
      'partTimeNoticeDays',
      'partTimeAgreement',
      'partTimeAppNotice',
      'teamWork',
    ];
    const older = Object.fromEntries(
      Object.entries(DEFAULT_CHOICES).filter(([field]) => !fields.includes(field)),
    );
    expect(readChoiceValues(older, set)).toEqual({ ok: true, values: set });
    expect(changedCards(DEFAULT_CHOICES, set)).toEqual(['sickPay', 'partTime', 'teamWork']);
    for (const [field, value] of [
      ['sickPaySize', 'small'],
      ['sickPaySizeOn', '2027-02-30'],
      ['sickPayOffice', 'x'.repeat(121)],
      ['sickPayOfficeUrl', 'http://office.example.invalid'],
      ['sickPayOfficeUrl', 'javascript:alert(1)'],
      ['sickPayOfficeUrl', 'https://user@office.example.invalid'],
      ['sickPaySender', 'agency'],
      ['partTime', 1],
      ['partTimeNoticeDays', 2],
      ['partTimeNoticeDays', 31],
      ['partTimeAgreement', 5],
      ['partTimeAppNotice', 'maybe'],
      ['teamWork', null],
    ] as const)
      expect(readChoiceValues({ ...set, [field]: value })).toEqual({ ok: false, field });
    // A day without a class says nothing, and an empty text is none.
    expect(readChoiceValues({ ...set, sickPaySize: null, sickPayOffice: ' ' })).toMatchObject({
      ok: true,
      values: { sickPaySize: null, sickPaySizeOn: null, sickPayOffice: null },
    });
  });

  it('keeps the equipment register as it is when a body leaves the choice out', () => {
    const on = { ...DEFAULT_CHOICES, equipmentRegister: true };
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['equipmentRegister'];
    expect(readChoiceValues(older, on)).toEqual({ ok: true, values: on });
    expect(readChoiceValues({ ...older, equipmentRegister: 1 })).toEqual({
      ok: false,
      field: 'equipmentRegister',
    });
    expect(changedCards(DEFAULT_CHOICES, on)).toEqual(['equipmentRegister']);
  });

  it('keeps the current worker-screen choices when a body leaves them out, as one card', () => {
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['workerTrips'];
    delete older['workerSnags'];
    const current = { ...DEFAULT_CHOICES, workerTrips: true };
    expect(readChoiceValues(older, current)).toEqual({ ok: true, values: current });
    expect(readChoiceValues({ ...older, workerSnags: 1 })).toEqual({
      ok: false,
      field: 'workerSnags',
    });
    expect(
      changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, workerTrips: true, workerSnags: true }),
    ).toEqual(['workerScreens']);
    expect(workerScreens({ ...DEFAULT_CHOICES, workerSignature: true })).toEqual({
      expenseReceipts: false,
      timeOff: false,
      snags: false,
      trips: false,
      materials: false,
      signature: true,
      deliveries: false,
    });
  });

  it('keeps the current worker invoice fields when a body leaves the choice out', () => {
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['workerInvoiceFields'];
    expect(readChoiceValues(older, { ...DEFAULT_CHOICES, workerInvoiceFields: true })).toEqual({
      ok: true,
      values: { ...DEFAULT_CHOICES, workerInvoiceFields: true },
    });
    expect(readChoiceValues({ ...older, workerInvoiceFields: 'on' })).toEqual({
      ok: false,
      field: 'workerInvoiceFields',
    });
    expect(
      changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, workerInvoiceFields: true }),
    ).toEqual(['workerInvoiceFields']);
  });

  it('reads valid values and names the first field that is not', () => {
    expect(readChoiceValues(body)).toEqual({ ok: true, values: DEFAULT_CHOICES });
    for (const [field, value] of [
      ['subcontractorCounting', 'some'],
      ['agencyAttendance', 'agency'],
      ['withholdingYears', 0],
      ['withholdingYears', 31],
      ['withholdingYears', 7.5],
      ['withholdingYears', '7'],
      ['withholdingEvidence', 'always'],
      ['invoiceArchive', 'yes'],
    ] as const)
      expect(readChoiceValues({ ...body, [field]: value })).toEqual({ ok: false, field });
    expect(readChoiceValues({ ...body, withholdingYears: 1 }).ok).toBe(true);
    expect(readChoiceValues({ ...body, withholdingYears: 30 }).ok).toBe(true);
  });

  it('names the cards that changed, the withholding card for either of its values', () => {
    expect(changedCards(DEFAULT_CHOICES, DEFAULT_CHOICES)).toEqual([]);
    expect(
      changedCards(DEFAULT_CHOICES, {
        ...DEFAULT_CHOICES,
        subcontractorCounting: 'direct-only',
        withholdingEvidence: 'every-check',
        invoiceArchive: true,
      }),
    ).toEqual(['subcontractorCounting', 'withholding', 'invoiceArchive']);
    expect(changedCards(DEFAULT_CHOICES, { ...DEFAULT_CHOICES, withholdingYears: 10 })).toEqual([
      'withholding',
    ]);
  });

  // ADR 0064 amendment, Q-815241d0-7ca9-43fa-af7e-952bc450058d: the company's own count of the
  // economic-unemployment notice days, unknown by default, with the kind of adviser where given.
  it('reads the economic-unemployment notice count, unknown by default, as one card', () => {
    expect(
      readChoiceValues({
        ...body,
        economicNoticeCount: 'rva-e21',
        economicNoticeAdvice: 'social-secretariat',
      }),
    ).toEqual({
      ok: true,
      values: {
        ...DEFAULT_CHOICES,
        economicNoticeCount: 'rva-e21',
        economicNoticeAdvice: 'social-secretariat',
      },
    });
    for (const [field, value] of [
      ['economicNoticeCount', 'saturdays'],
      ['economicNoticeCount', 1],
      ['economicNoticeAdvice', 'Jan Peeters'],
      ['weatherListActivity', 'maybe'],
    ] as const)
      expect(
        readChoiceValues({ ...body, economicNoticeCount: 'weekdays', [field]: value }),
      ).toEqual({ ok: false, field });
    // An adviser without a count says nothing: unknown stays without one.
    expect(
      readChoiceValues({ ...body, economicNoticeCount: null, economicNoticeAdvice: 'lawyer' }),
    ).toEqual({ ok: true, values: DEFAULT_CHOICES });
    // A page saved before the choice existed keeps the stored count and adviser.
    const older: Record<string, unknown> = { ...DEFAULT_CHOICES };
    delete older['economicNoticeCount'];
    delete older['economicNoticeAdvice'];
    const current = {
      ...DEFAULT_CHOICES,
      economicNoticeCount: 'weekdays' as const,
      economicNoticeAdvice: 'accountant' as const,
    };
    expect(readChoiceValues(older, current)).toEqual({ ok: true, values: current });
    expect(changedCards(DEFAULT_CHOICES, current)).toEqual(['economicNotice']);
    expect(changedCards(current, { ...current, economicNoticeAdvice: 'lawyer' })).toEqual([
      'economicNotice',
    ]);
  });

  // D-470ba215-7ab8-42d4-859a-212bd28412c4: VAT Code art. 60 § 3 counts from the invoice's date,
  // which Flie does not record, so the later of the year paid and the year sent in counts.
  it('keeps an invoice seven years from 1 January after the later of paid and sent in', () => {
    expect(invoiceArchiveUntil('2026-01-01', '2026-01-02T08:00:00.000Z')).toBe('2033-12-31');
    expect(invoiceArchiveUntil('2026-12-31', '2026-12-31T09:00:00.000Z')).toBe('2033-12-31');
    expect(invoiceArchiveUntil('2026-12-30', '2027-01-04T09:00:00.000Z')).toBe('2034-12-31');
    // Sent in on 1 January in a time zone ahead of UTC counts as that year.
    expect(invoiceArchiveUntil('2026-12-30', '2026-12-31T23:30:00.000Z')).toBe('2034-12-31');
    // A payment date in a later year than the upload (a typing error) still counts.
    expect(invoiceArchiveUntil('2028-03-01', '2027-02-01T09:00:00.000Z')).toBe('2035-12-31');
  });

  it('keeps an issued invoice or credit note until 31 December, seven years after its year of issue', () => {
    // VAT Code art. 60: seven years from 1 January of the year after the date of issue.
    expect(issuedInvoiceArchiveUntil('2026-01-01')).toBe('2033-12-31');
    expect(issuedInvoiceArchiveUntil('2026-12-31')).toBe('2033-12-31');
    expect(issuedInvoiceArchiveUntil('2027-01-01')).toBe('2034-12-31');
  });
});
