import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { CompanyChoicesPage, type CompanyChoices } from './company-choices';

const DEFAULTS: CompanyChoices = {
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
  groundPlansNote: true,
  weatherListActivity: null,
  limosaSeen: false,
  chainCheck: false,
  maintenanceRegister: false,
  energyEvidence: false,
  customerPayments: false,
  bankruptcyFiles: false,
  renovationLoans: false,
  afterSales: false,
  afterSalesYears: 10,
  workerItems: false,
  officeMail: false,
  headcountNotice: false,
  letterMails: false,
  customerDefects: false,
  customerDefectPhotos: false,
  weatherAbsences: false,
  asbestosCheck: false,
  paySpecialWork: false,
  payShiftHours: false,
  payOwnTools: false,
  privacyLog: false,
  privacyLogYears: 5,
  wasteRegister: false,
  changes: {
    subcontractorCounting: null,
    agencyAttendance: null,
    withholding: null,
    payments: null,
    invoiceArchive: null,
    workerInvoiceFields: null,
    workerScreens: null,
    economicNotice: null,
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
    energyEvidence: null,
    customerPayments: null,
    bankruptcyFiles: null,
    renovationLoans: null,
    afterSales: null,
    workerItems: null,
    officeMail: null,
    headcountNotice: null,
    letterMails: null,
    customerDefects: null,
    customerDefectPhotos: null,
    wasteRegister: null,
  },
  version: 0,
};

describe('CompanyChoicesPage', () => {
  let fixture: ComponentFixture<CompanyChoicesPage>;
  let http: HttpTestingController;
  let root: HTMLElement;

  /** Checks the next run would delete: 5 with 1 to 3 years, 1 with 4 to 7, none with more. */
  const PREVIEW = {
    today: '2026-12-06',
    years: 7,
    deletable: Array.from({ length: 30 }, (_, index) => (index < 3 ? 5 : index < 7 ? 1 : 0)),
  };

  async function render(
    choices: CompanyChoices = DEFAULTS,
    preview: typeof PREVIEW | null = PREVIEW,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CompanyChoicesPage);
    fixture.detectChanges();
    http.expectOne('/api/v1/company-choices').flush(choices);
    http.expectOne('/api/v1/retention-policy').flush({ receiptYears: 7 });
    const retention = http.expectOne('/api/v1/withholding-check-retention');
    if (preview === null)
      retention.flush(
        { type: 'about:blank', status: 403 },
        { status: 403, statusText: 'Forbidden' },
      );
    else retention.flush(preview);
    http.expectOne('/api/v1/counterparty-payment-retention').flush({
      today: '2026-12-23',
      years: 7,
      deletable: Array.from({ length: 30 }, (_, index) => (index < 3 ? 2 : 0)),
    });
    http.expectOne('/api/v1/payroll-policy').flush({ agencyWorkers: 'leave-out', version: 0 });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const radio = (name: string, value: string): HTMLInputElement => {
    const input = root.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`);
    if (input === null) throw new Error(`no ${name}=${value}`);
    return input;
  };

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows each question with the law, the default marked and who can answer it', async () => {
    await render();
    const headings = [...root.querySelectorAll('h2')].map((h) => h.textContent.trim());
    expect(headings).toEqual([
      'Declaration of works: “one single subcontractor”',
      'Official attendance of agency and posted workers',
      'Withholding checks: how long, and evidence',
      'Payments to companies: how long they are kept',
      'Invoices: Flie as the company’s archive',
      'Receipts: supplier and invoice number from workers',
      'What a worker’s phone shows',
      'Site diary: cold and hot days',
      'Daily travel: the year’s kilometres',
      'Rules per region and for Belgium',
      'Economic unemployment: which days count for the notice',
      'Ground works without utility plans',
      'Equipment inspections',
      'Accidents and first aid',
      'Installer notices',
      'Street and neighbours before the work',
      'Traffic fines of company vehicles',
      'Weather stops: is your work on the 1981 list?',
      'Limosa receipt seen',
      'Flemish subcontractors: statement and documents',
      'Weather: told not to come or could not start',
      'Asbestos: ask before each job',
      'Payroll office: extra records per worker',
      'Log of privacy requests and incidents',
      'Boilers and cooling in service',
      'Evidence for the energy performance declaration',
      'Payments by customers',
      'Files for a bankruptcy',
      'Renovation loans of customers',
      'Complaints and repairs after handover',
      'Things handed to workers',
      'Weekly office e-mail',
      'Nearing 20 or 50 people',
      'Letters by e-mail',
      'Defects reported by customers',
      'Photos from customers with a defect',
      'Sick-pay refund (PC 124)',
      'Part-time workers: notice and deviations',
      'Team work on site (wage-tax exemption)',
      'Sick notes per worker',
      'Holiday days per worker',
      'Catch-up rest on the worker’s Today',
      'Control card on the worker’s Today',
      'Trainings',
      'Apprentices and young workers',
      'Notes about apprentices for supervisors',
      'Accidents entered on site',
      'Damage and theft entered on site',
      'Accepted work shown on site',
      'Site documents without a signal',
      'Hours with a supplement entered on site',
      'Daily travel entered on site',
      'Statement of hours with the pay slip',
      'Flexi-job workers',
      'Student contracts',
      'Written requests of workers',
      'Reference of the Dimona declaration',
      'Renewal of work permits',
      'Answers about a self-employed person in your crew',
      'Decision after a health assessment',
      'Work away from home',
      'Claims on a worker’s wage',
      'Competent person for risky work',
      'Yearly notice about the company doctor',
      'Temporary contracts',
      'Long service: extra leave and bonus',
      'Drivers’ tachograph cards',
      'Worker’s certificate number on the premium sheet',
      'Working partners and helpers',
      'Contact persons at other companies',
      'Size of your company',
      'How long a price in a quotation holds',
      'Supplier invoices nobody answered',
      'Letters that a creditor claims what you owe',
      'Visits by an inspector',
      'Whom you told about a faulty product',
      'Pollution on site',
      'Rounds along the road signs',
      'Pumping groundwater',
      'Letters to the neighbours',
      'Signs that keep parking places free',
      'Site power and water',
      'Checklist for guiding traffic',
      'Photos of a signed fire permission',
      'Asbestos you remove yourself',
      'Events on public works, recorded on site',
      'Year for catch-up rest',
      'Waste removals per site',
      'How long decided expense receipts are kept',
      'Agency workers in the payroll file',
    ]);
    expect(radio('subcontractorCounting', 'every-level').checked).toBe(true);
    expect(radio('subcontractorCounting', 'every-level').closest('label')?.textContent).toContain(
      'default',
    );
    expect(
      radio('subcontractorCounting', 'direct-only').closest('label')?.textContent,
    ).not.toContain('default');
    expect(root.textContent).toContain('Art. 30bis, § 1, 4°');
    expect(root.textContent).toContain('Who can answer this for your company');
    expect(root.textContent).toContain('Not changed yet: Flie uses the default.');
    expect(root.textContent).toContain('Now: 7 years after the year of the decision.');
    expect(root.textContent).toContain('Now: Leave them out and list them as paid by the agency');
    // A worker's form stays short by default (decision of 6 December 2026).
    expect(radio('workerInvoiceFields', 'false').checked).toBe(true);
    expect(radio('workerInvoiceFields', 'false').closest('label')?.textContent).toContain(
      'default',
    );
    // Every extra card on a worker's phone is off by default (decision of 6 December 2026).
    const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    expect(boxes.map((box) => box.name)).toEqual([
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
      'diaryTemperature',
      'mobilityCount',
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
      'regionalGasProof',
      'regionalEnergyPapers',
      'federalAsbestos',
      'federalElectricalCheck',
      'neighbourInteriors',
      'paySpecialWork',
      'payShiftHours',
      'payOwnTools',
      'privacyLog',
    ]);
    // The dust rules were shown before their choice existed (ADR 0093), so only they start on.
    expect(boxes.filter((box) => box.checked).map((box) => box.name)).toEqual(['regionalDust']);
    expect(boxes.map((box) => box.closest('label')?.textContent.trim())).toEqual([
      'Workers hand in expense receipts',
      'Workers ask for time off in Flie',
      'Workers see and record snags',
      'Drivers record trips on the phone',
      'Workers book material on work orders',
      'Customer signs on the worker’s phone',
      'Workers see a first-aid card',
      'Workers record deliveries of material',
      'Drivers see until when their vehicle’s inspection certificate is valid (on the mileage card)',
      'On sites with energy evidence, a work order asks to photograph insulation before it is covered',
      'Workers open the safety data sheets of their sites of today and of what is recorded in the van they drive',
      'Workers open the appliance or complaint of their work order, and record the visit or repair',
      'Workers see what the company handed to them, once the office records it',
      'Workers see the travel kilometres the office recorded for them',
      'Workers record the check of the road signs on their own site, once rounds are recorded',
      'Workers see the hours with a sector supplement the office recorded for them',
      'Drivers correct a mistyped trip of their own, up to 7 days back',
      'A tick list of measures for a day marked as cold or hot',
      'Each worker’s kilometres of the year, towards the mobility day',
      'Flanders: dust from works in the open air',
      'Flanders: lowering groundwater',
      'Wallonia: excavated soil',
      'Brussels: excavated soil',
      'Flanders: excavated soil',
      'Flanders: rubble crusher on site',
      'Brussels: construction waste',
      'Flanders: construction waste',
      'Wallonia: construction waste',
      'Each region: an archaeological find during the works',
      'Flanders: removing asbestos yourself',
      'Flanders: discharging pumped groundwater',
      'Brussels: working hours of a site',
      'Brussels: lowering groundwater',
      'New gas installation: what the network operator asks',
      'Energy performance: what the contractor hands over',
      'Belgium: asbestos before and during works',
      'Belgium: check of an electrical installation before use',
      'Also allow photos inside a neighbour’s home, when the neighbour agrees',
      'Hours of special, unhealthy or heavy work',
      'Hours in shifts, at night or with the tide',
      'Whether the worker uses their own tools',
      'Yes, keep the log',
    ]);
    // The invoices for a period, on or off (ADR 0045 amendment).
    expect(root.querySelector('[data-invoice-export]')?.getAttribute('href')).toBe(
      '/settings/invoices',
    );
  });

  it('keeps the lists about workers off, and asks how long before the sick-pay list saves', async () => {
    await render();
    for (const name of [
      'sickPayList',
      'leaveBalance',
      'trainingRecords',
      'apprentices',
      'apprenticeSiteNotes',
      'siteAccidentEntry',
      'siteDamageEntry',
      'siteQuotedWork',
      'keepSiteDocuments',
      'siteSupplementEntry',
      'siteTravelEntry',
      'hoursStatement',
      'customerDefectPhotos',
      'flexiJobs',
      'studentContracts',
      'workerRequests',
      'dimonaReferences',
      'permitRenewals',
      'ninePointsAnswers',
      'fitnessDecisions',
      'awayStays',
      'wageClaims',
      'competentPersons',
      'preventionContacts',
      'temporaryContracts',
      'longService',
      'driverCards',
      'premiumCertificates',
      'workingPartners',
      'companyContacts',
    ])
      expect(radio(name, 'false').checked).toBe(true);
    expect(root.querySelector('#sick-pay-list-years')).toBeNull();
    radio('sickPayList', 'true').click();
    fixture.detectChanges();
    const years = root.querySelector<HTMLInputElement>('#sick-pay-list-years');
    expect(years?.value).toBe('2');
    if (years === null) throw new Error('no years');
    const save = async (value: string): Promise<void> => {
      years.value = value;
      years.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
      await settle(fixture);
    };
    await save('11');
    http.expectNone({ method: 'PUT' });
    await save('3');
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({
      sickPayList: true,
      sickPayListYears: 3,
      leaveBalance: false,
    });
    request.error(new ProgressEvent('error'));
    await settle(fixture);
  });

  it('saves every choice against the version read and shows who changed it', async () => {
    await render();
    radio('subcontractorCounting', 'direct-only').click();
    radio('invoiceArchive', 'true').click();
    radio('workerInvoiceFields', 'true').click();
    radio('equipmentRegister', 'true').click();
    radio('accidentLog', 'true').click();
    radio('installerNotices', 'true').click();
    radio('neighbourPhotos', 'true').click();
    radio('vehicleLetters', 'true').click();
    for (const name of [
      'workerTimeOff',
      'workerSignature',
      'diaryTemperature',
      'mobilityCount',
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
      'regionalGasProof',
      'regionalEnergyPapers',
      'federalAsbestos',
      'federalElectricalCheck',
    ])
      root.querySelector<HTMLInputElement>(`input[type="checkbox"][name="${name}"]`)?.click();
    fixture.detectChanges();
    expect(root.querySelector('[data-archive-note]')?.textContent).toContain(
      'Keep paper originals',
    );
    expect(root.querySelector('[data-archive-note]')?.textContent).toContain(
      'after the later of the year they were paid and the year they were sent in',
    );
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toEqual({
      subcontractorCounting: 'direct-only',
      agencyAttendance: 'rsz-service',
      withholdingYears: 7,
      withholdingEvidence: 'optional',
      paymentYears: 7,
      invoiceArchive: true,
      workerInvoiceFields: true,
      workerExpenseReceipts: false,
      workerTimeOff: true,
      workerSnags: false,
      workerTrips: false,
      workerMaterials: false,
      workerSignature: true,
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
      diaryTemperature: true,
      mobilityCount: true,
      regionalDust: true,
      regionalDewatering: true,
      groundPlansNote: true,
      equipmentRegister: true,
      accidentLog: true,
      accidentYears: 10,
      installerNotices: true,
      installerNoticeYears: 5,
      neighbourPhotos: true,
      neighbourPhotoYears: 5,
      neighbourInteriors: false,
      vehicleLetters: true,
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
      regionalWalloonSoil: true,
      regionalBrusselsSoil: true,
      regionalFlemishSoil: true,
      regionalFlemishCrusher: true,
      regionalBrusselsWaste: true,
      regionalFlemishWaste: true,
      regionalWalloonWaste: true,
      regionalFinds: true,
      regionalFlemishAsbestos: true,
      regionalFlemishDischarge: true,
      regionalBrusselsHours: true,
      regionalBrusselsDewatering: true,
      regionalGasProof: true,
      regionalEnergyPapers: true,
      federalAsbestos: true,
      federalElectricalCheck: true,
      chainCheck: false,
      maintenanceRegister: false,
      energyEvidence: false,
      customerPayments: false,
      bankruptcyFiles: false,
      renovationLoans: false,
      afterSales: false,
      afterSalesYears: 10,
      workerItems: false,
      officeMail: false,
      headcountNotice: false,
      letterMails: false,
      customerDefects: false,
      customerDefectPhotos: false,
      sickPaySize: null,
      sickPaySizeOn: null,
      sickPayOffice: null,
      sickPayOfficeUrl: null,
      sickPaySender: null,
      partTime: false,
      partTimeNoticeDays: 7,
      partTimeAgreement: null,
      partTimeAppNotice: null,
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
      productRecalls: false,
      productRecallYears: 10,
      pollutionLog: false,
      signRounds: false,
      signRoundYears: 5,
      pumpingLog: false,
      neighbourLetters: false,
      parkingSigns: false,
      sitePower: false,
      streetRecordDays: 90,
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
      recoveryYearJuly: false,
      quotationValidDays: 0,
      invoiceAnswerDays: 0,
      teamWork: false,
      version: 0,
    });
    request.flush({
      ...DEFAULTS,
      subcontractorCounting: 'direct-only',
      invoiceArchive: true,
      changes: {
        ...DEFAULTS.changes,
        subcontractorCounting: { at: '2026-12-06T09:00:00Z', byName: 'Alex Admin' },
      },
      version: 1,
    });
    await settle(fixture);
    expect(root.textContent).toContain('Choices saved.');
    expect(root.textContent).toContain('by Alex Admin.');
    expect(root.textContent).toContain('Switching this off later deletes nothing');
  });

  // BC69, ADR 0134 amendment.
  it('saves how many days a price holds, and refuses an empty or too long period', async () => {
    await render();
    const days = root.querySelector<HTMLInputElement>('#quotation-valid-days');
    const save = root.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (days === null || save === null) throw new Error('no field');
    expect(days.value).toBe('0');
    const type = (value: string): void => {
      days.value = value;
      days.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };
    for (const wrong of ['', '366']) {
      type(wrong);
      expect(save.disabled).toBe(true);
    }
    type('30');
    expect(save.disabled).toBe(false);
    save.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({ quotationValidDays: 30, version: 0 });
    request.flush({ ...DEFAULTS, quotationValidDays: 30, version: 1 });
    await settle(fixture);
  });

  // ADR 0064 amendment, D-047877e9: no legal instrument says which days count, so the notice
  // count is unknown until the company records its own, with the kind of adviser where given.
  it('records the company’s own notice count for economic unemployment, unknown by default', async () => {
    await render();
    expect(radio('economicNoticeCount', 'unknown').checked).toBe(true);
    expect(radio('economicNoticeCount', 'unknown').closest('label')?.textContent).toContain(
      'default',
    );
    expect(root.querySelector('#economic-advice')).toBeNull();
    expect(root.textContent).toContain('ten laatste vier werkdagen op voorhand');
    radio('economicNoticeCount', 'weekdays').click();
    fixture.detectChanges();
    const advice = root.querySelector<HTMLSelectElement>('#economic-advice');
    if (advice === null) throw new Error('no adviser');
    advice.value = 'social-secretariat';
    advice.dispatchEvent(new Event('change'));
    expect(root.textContent).toContain('your company’s own value, not validated');
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({
      economicNoticeCount: 'weekdays',
      economicNoticeAdvice: 'social-secretariat',
      version: 0,
    });
    request.flush({
      ...DEFAULTS,
      economicNoticeCount: 'weekdays',
      economicNoticeAdvice: 'social-secretariat',
      changes: {
        ...DEFAULTS.changes,
        economicNotice: { at: '2026-12-16T09:00:00Z', byName: 'Alex Admin' },
      },
      version: 1,
    });
    await settle(fixture);
    expect(radio('economicNoticeCount', 'weekdays').checked).toBe(true);
    expect(root.querySelector<HTMLSelectElement>('#economic-advice')?.value).toBe(
      'social-secretariat',
    );
  });

  it('switches the note on ground works without plans off', async () => {
    await render();
    expect(radio('groundPlansNote', 'true').checked).toBe(true);
    radio('groundPlansNote', 'false').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({ groundPlansNote: false });
    request.flush({ ...DEFAULTS, groundPlansNote: false, version: 1 });
    await settle(fixture);
    expect(radio('groundPlansNote', 'false').checked).toBe(true);
  });

  // BC6, ADR 0091: unknown until the company answers; it changes wording and the payroll file only.
  it('records whether the company’s work is on the 1981 weather list, unknown by default', async () => {
    await render();
    expect(radio('weatherListActivity', 'unknown').checked).toBe(true);
    radio('weatherListActivity', 'no').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({ weatherListActivity: 'no', version: 0 });
    request.flush({ ...DEFAULTS, weatherListActivity: 'no', version: 1 });
    await settle(fixture);
    expect(radio('weatherListActivity', 'no').checked).toBe(true);
  });

  it('leaves the Limosa receipt off until switched on, and says what is recorded', async () => {
    await render();
    expect(radio('limosaSeen', 'false').checked).toBe(true);
    expect(root.querySelector('[aria-labelledby="choice-limosa-seen"]')?.textContent).toContain(
      'One day per posted worker, never the receipt or its number.',
    );
    radio('limosaSeen', 'true').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({ limosaSeen: true });
    request.flush({ ...DEFAULTS, limosaSeen: true, version: 1 });
    await settle(fixture);
    expect(radio('limosaSeen', 'true').checked).toBe(true);
  });

  it('leaves the Flemish chain check off until switched on, and says who sees it', async () => {
    await render();
    expect(radio('chainCheck', 'false').checked).toBe(true);
    const card = root.querySelector('[aria-labelledby="choice-chain-check"]')?.textContent;
    expect(card).toContain('Supervisors and workers do not see it');
    expect(card).toContain('Not validated by a specialist.');
    radio('chainCheck', 'true').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({ chainCheck: true, limosaSeen: false });
    request.flush({ ...DEFAULTS, chainCheck: true, version: 1 });
    await settle(fixture);
    expect(radio('chainCheck', 'true').checked).toBe(true);
  });

  it('leaves whole days not worked for the weather off until switched on', async () => {
    await render();
    expect(radio('weatherAbsences', 'false').checked).toBe(true);
    expect(
      root.querySelector('[aria-labelledby="choice-weather-absences"]')?.textContent,
    ).toContain('Never a reason about the person.');
    radio('weatherAbsences', 'true').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    expect(request.request.body).toMatchObject({ weatherAbsences: true });
    request.flush({ ...DEFAULTS, weatherAbsences: true, version: 1 });
    await settle(fixture);
    expect(radio('weatherAbsences', 'true').checked).toBe(true);
  });

  it('saves the choices of the sick-pay refund, part-time work and team work', async () => {
    await render();
    const input = (id: string, value: string): void => {
      const field = root.querySelector<HTMLInputElement>(`#${id}`);
      if (field === null) throw new Error(`no ${id}`);
      field.value = value;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };
    const submit = (): HTMLButtonElement | null =>
      root.querySelector<HTMLButtonElement>('button[type="submit"]');
    expect(radio('sickPaySize', 'unknown').checked).toBe(true);
    expect(radio('partTime', 'false').checked).toBe(true);
    expect(radio('teamWork', 'false').checked).toBe(true);
    radio('sickPaySize', 'below-20').click();
    fixture.detectChanges();
    input('sick-pay-size-on', '2027-01-01');
    input('sick-pay-url', 'http://office.example.invalid');
    expect(submit()?.disabled).toBe(true);
    input('sick-pay-url', 'https://office.example.invalid');
    radio('partTime', 'true').click();
    fixture.detectChanges();
    input('part-time-days', '2');
    expect(submit()?.disabled).toBe(true);
    input('part-time-days', '3');
    expect(root.querySelector('[data-short]')).not.toBeNull();
    input('part-time-agreement', '999999/CO/124');
    expect(root.querySelector('[data-short]')).toBeNull();
    radio('teamWork', 'true').click();
    submit()?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/company-choices' });
    const saved = {
      sickPaySize: 'below-20',
      sickPaySizeOn: '2027-01-01',
      sickPayOffice: null,
      sickPayOfficeUrl: 'https://office.example.invalid',
      sickPaySender: null,
      partTime: true,
      partTimeNoticeDays: 3,
      partTimeAgreement: '999999/CO/124',
      partTimeAppNotice: null,
      teamWork: true,
    };
    expect(request.request.body).toMatchObject(saved);
    request.flush({ ...DEFAULTS, ...saved, version: 1 });
    await settle(fixture);
    expect(root.querySelector('a[href="/part-time"]')).not.toBeNull();
    expect(root.querySelector('a[href="/payroll/team-work"]')).not.toBeNull();
  });

  it('does not save a period outside 1 to 30 years', async () => {
    await render();
    const years = root.querySelector<HTMLInputElement>('#withholding-years');
    if (years === null) throw new Error('no years');
    years.value = '31';
    years.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(root.querySelector<HTMLButtonElement>('button[type="submit"]')?.disabled).toBe(true);
  });

  it('shows the stored choices again after someone else saved in between', async () => {
    await render();
    radio('agencyAttendance', 'flie').click();
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    http
      .expectOne({ method: 'PUT', url: '/api/v1/company-choices' })
      .flush(
        { type: 'about:blank', status: 409, reason: 'stale-version' },
        { status: 409, statusText: 'Conflict' },
      );
    await settle(fixture);
    http.expectOne('/api/v1/company-choices').flush({ ...DEFAULTS, version: 2 });
    await settle(fixture);
    expect(radio('agencyAttendance', 'rsz-service').checked).toBe(true);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
  });

  describe('withholding check retention', () => {
    const typeYears = (value: string): void => {
      const years = root.querySelector<HTMLInputElement>('#withholding-years');
      if (years === null) throw new Error('no years');
      years.value = value;
      years.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };
    const effect = (): string | undefined =>
      root.querySelector('[data-withholding-effect]')?.textContent.trim();

    it('says how the years are counted and what the next run deletes with the years stored', async () => {
      await render();
      expect(root.querySelector('[data-withholding-rule]')?.textContent).toContain(
        'kept until 31 December, 7 years after the year it was consulted',
      );
      expect(effect()).toBe(
        'With 7 years, the next nightly cleanup deletes 1 check consulted before 1 January 2019. Saving deletes nothing by itself.',
      );
      expect(root.querySelector('#withholding-years')?.getAttribute('aria-describedby')).toContain(
        'withholding-years-effect',
      );
    });

    it('updates the count as the years are lowered or raised, before anything is saved', async () => {
      await render();
      typeYears('2');
      expect(effect()).toBe(
        'With 2 years, the nightly cleanup deletes 5 checks consulted before 1 January 2024, from the next night on and at most 100 a night. Saving deletes nothing by itself.',
      );
      typeYears('10');
      expect(effect()).toBe('With 10 years, the next nightly cleanup deletes no checks.');
      typeYears('31');
      expect(effect()).toBeUndefined();
      // Nothing was sent: the count is worked out in the browser from the one preview.
      http.expectNone({ method: 'PUT', url: '/api/v1/company-choices' });
    });

    it('shows the card without a count when the preview is refused', async () => {
      await render(DEFAULTS, null);
      expect(effect()).toBeUndefined();
      expect(root.querySelector('[data-withholding-rule]')?.textContent).toContain('31 December');
    });
  });
});
