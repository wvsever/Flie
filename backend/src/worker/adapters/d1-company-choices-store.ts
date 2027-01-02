import type {
  ChoiceChangeView,
  CompanyChoicesStore,
  CompanyChoicesView,
} from '../../application/company-choices';
import {
  DEFAULT_CHOICES,
  INVOICE_ARCHIVE_YEARS,
  invoiceArchiveUntilSql,
  issuedInvoiceArchiveUntilSql,
  CHOICE_ADVICES,
  ECONOMIC_NOTICE_COUNTS,
  WEATHER_LIST_ACTIVITIES,
  type AgencyAttendance,
  type ChoiceAdvice,
  type ChoiceCard,
  type EconomicNoticeCount,
  type CompanyChoiceValues,
  type SubcontractorCounting,
  type WeatherListActivity,
  type WithholdingEvidence,
} from '../../domain/company-choices';

interface Row {
  subcontractor_counting: string;
  subcontractor_counting_changed_at: string | null;
  subcontractor_counting_by: string | null;
  agency_attendance: string;
  agency_attendance_changed_at: string | null;
  agency_attendance_by: string | null;
  withholding_years: number;
  withholding_evidence: string;
  withholding_changed_at: string | null;
  withholding_by: string | null;
  payment_years: number;
  payments_changed_at: string | null;
  payments_by: string | null;
  invoice_archive: number;
  invoice_archive_changed_at: string | null;
  invoice_archive_by: string | null;
  worker_invoice_fields: number;
  worker_invoice_fields_changed_at: string | null;
  worker_invoice_fields_by: string | null;
  worker_expense_receipts: number;
  worker_time_off: number;
  worker_snags: number;
  worker_trips: number;
  worker_materials: number;
  worker_signature: number;
  worker_first_aid: number;
  worker_deliveries: number;
  worker_vehicle_papers: number;
  worker_screens_changed_at: string | null;
  worker_screens_by: string | null;
  economic_notice_count: string | null;
  economic_notice_advice: string | null;
  economic_notice_changed_at: string | null;
  economic_notice_by: string | null;
  diary_temperature: number;
  diary_temperature_changed_at: string | null;
  diary_temperature_by: string | null;
  mobility_count: number;
  mobility_count_changed_at: string | null;
  mobility_count_by: string | null;
  regional_dust: number;
  regional_dewatering: number;
  regional_walloon_soil: number;
  regional_brussels_soil: number;
  regional_flemish_soil: number;
  regional_flemish_crusher: number;
  regional_gas_proof: number;
  federal_asbestos: number;
  federal_electrical_check: number;
  regional_brussels_waste: number;
  regional_flemish_waste: number;
  regional_walloon_waste: number;
  regional_finds: number;
  regional_energy_papers: number;
  regional_rules_changed_at: string | null;
  regional_rules_by: string | null;
  ground_plans_note: number;
  ground_plans_note_changed_at: string | null;
  ground_plans_note_by: string | null;
  equipment_register: number;
  equipment_register_changed_at: string | null;
  equipment_register_by: string | null;
  accident_log: number;
  accident_years: number;
  accident_log_changed_at: string | null;
  accident_log_by: string | null;
  weather_list_activity: string | null;
  weather_list_changed_at: string | null;
  weather_list_by: string | null;
  limosa_seen: number;
  limosa_seen_changed_at: string | null;
  limosa_seen_by: string | null;
  chain_check: number;
  chain_check_changed_at: string | null;
  chain_check_by: string | null;
  weather_absences: number;
  weather_absences_changed_at: string | null;
  weather_absences_by: string | null;
  stored_values: string;
  stored_cards: string;
  version: number;
}

/**
 * The choices kept as rows of company_choice_values, since migration 0155: D1 allows 100 columns a
 * table and company_choices is near that. A new choice goes here, by its API name: a yes or no in
 * the first list, a number in the second; and its card in the third.
 */
const ROW_FLAGS = [
  'asbestosCheck',
  'paySpecialWork',
  'payShiftHours',
  'payOwnTools',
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
  'workerEnergyPhoto',
  'partTime',
  'teamWork',
  'workerProductSheets',
  'workerServiceJobs',
  'workerOwnItems',
  'workerOwnTravel',
  'workerSignRounds',
  'workerOwnSupplements',
  'workerTripCorrections',
  'wasteRegister',
  'regionalFlemishAsbestos',
  'regionalFlemishDischarge',
  'regionalBrusselsHours',
  'regionalBrusselsDewatering',
  'installerNotices',
  'neighbourPhotos',
  'neighbourInteriors',
  'vehicleLetters',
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
  'paymentHolds',
  'inspectionVisits',
  'productRecalls',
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
  'recoveryYearJuly',
] as const satisfies readonly (keyof CompanyChoiceValues)[];
const ROW_NUMBERS = [
  'privacyLogYears',
  'partTimeNoticeDays',
  'installerNoticeYears',
  'neighbourPhotoYears',
  'vehicleLetterDays',
  'vehicleLetterYears',
  'afterSalesYears',
  'sickPayListYears',
  'paymentHoldYears',
  'productRecallYears',
  'inspectionVisitYears',
  'signRoundYears',
  'streetRecordDays',
  'quotationValidDays',
  'invoiceAnswerDays',
] as const satisfies readonly (keyof CompanyChoiceValues)[];
/** Texts and answers from a list; the server checks each before it is stored. */
const ROW_TEXTS = [
  'sickPaySize',
  'sickPaySizeOn',
  'sickPayOffice',
  'sickPayOfficeUrl',
  'sickPaySender',
  'partTimeAgreement',
  'partTimeAppNotice',
  'companySize',
] as const satisfies readonly (keyof CompanyChoiceValues)[];
type RowTexts = Pick<CompanyChoiceValues, (typeof ROW_TEXTS)[number]>;
const ROW_CARDS = [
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
  'neighbourPhotos',
  'vehicleLetters',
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
] as const satisfies readonly ChoiceCard[];
type RowCard = (typeof ROW_CARDS)[number];
const isRowCard = (card: ChoiceCard): card is RowCard =>
  (ROW_CARDS as readonly ChoiceCard[]).includes(card);

/** An object with one entry per name. */
const record = <K extends string, V>(names: readonly K[], value: (name: K) => V): Record<K, V> =>
  Object.fromEntries(names.map((name) => [name, value(name)])) as Record<K, V>;

/** The column prefix of the change stamp of each card kept in company_choices. */
const STAMP: Readonly<Record<Exclude<ChoiceCard, RowCard>, string>> = {
  subcontractorCounting: 'subcontractor_counting',
  agencyAttendance: 'agency_attendance',
  withholding: 'withholding',
  payments: 'payments',
  invoiceArchive: 'invoice_archive',
  workerInvoiceFields: 'worker_invoice_fields',
  workerScreens: 'worker_screens',
  economicNotice: 'economic_notice',
  diaryTemperature: 'diary_temperature',
  mobilityCount: 'mobility_count',
  regionalRules: 'regional_rules',
  groundPlansNote: 'ground_plans_note',
  equipmentRegister: 'equipment_register',
  accidentLog: 'accident_log',
  weatherList: 'weather_list',
  limosaSeen: 'limosa_seen',
  chainCheck: 'chain_check',
  weatherAbsences: 'weather_absences',
};

const known = <T extends string>(values: readonly T[], value: string | null): T | null =>
  (values as readonly (string | null)[]).includes(value) ? (value as T) : null;

const change = (at: string | null, by: string | null): ChoiceChangeView | null =>
  at === null ? null : { at, byName: by };

/** The company's choices in D1 (ADR 0045): one row, each card's last change, every save audited. */
export class D1CompanyChoicesStore implements CompanyChoicesStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(): Promise<CompanyChoicesView | null> {
    const row = await this.db
      .prepare(
        `SELECT c.subcontractor_counting, c.subcontractor_counting_changed_at,
           by_subcontractor_counting.display_name AS subcontractor_counting_by,
           c.agency_attendance, c.agency_attendance_changed_at, by_agency_attendance.display_name AS agency_attendance_by,
           c.withholding_years, c.withholding_evidence, c.withholding_changed_at,
           by_withholding.display_name AS withholding_by,
           c.invoice_archive, c.invoice_archive_changed_at, by_invoice_archive.display_name AS invoice_archive_by,
           c.worker_invoice_fields, c.worker_invoice_fields_changed_at,
           by_worker_invoice_fields.display_name AS worker_invoice_fields_by,
           c.worker_expense_receipts, c.worker_time_off, c.worker_snags, c.worker_trips,
           c.worker_materials, c.worker_signature, c.worker_first_aid, c.worker_deliveries, c.worker_vehicle_papers, c.worker_screens_changed_at,
           by_worker_screens.display_name AS worker_screens_by,
           c.economic_notice_count, c.economic_notice_advice, c.economic_notice_changed_at,
           by_economic_notice.display_name AS economic_notice_by,
           c.payment_years, c.payments_changed_at, by_payments.display_name AS payments_by,
           c.diary_temperature, c.diary_temperature_changed_at,
           by_diary_temperature.display_name AS diary_temperature_by,
           c.mobility_count, c.mobility_count_changed_at, by_mobility_count.display_name AS mobility_count_by,
           c.regional_dust, c.regional_dewatering, c.regional_walloon_soil,
           c.regional_brussels_soil, c.regional_flemish_soil, c.regional_flemish_crusher,
           c.regional_gas_proof, c.federal_asbestos, c.federal_electrical_check, c.regional_brussels_waste, c.regional_flemish_waste, c.regional_walloon_waste, c.regional_finds,
           c.regional_energy_papers,
           c.regional_rules_changed_at,
           by_regional_rules.display_name AS regional_rules_by,
           c.ground_plans_note, c.ground_plans_note_changed_at,
           by_ground_plans_note.display_name AS ground_plans_note_by,
           c.equipment_register, c.equipment_register_changed_at,
           by_equipment_register.display_name AS equipment_register_by,
           c.accident_log, c.accident_years, c.accident_log_changed_at,
           by_accident_log.display_name AS accident_log_by,
           c.weather_list_activity, c.weather_list_changed_at, by_weather_list.display_name AS weather_list_by,
           c.limosa_seen, c.limosa_seen_changed_at, by_limosa_seen.display_name AS limosa_seen_by,
           c.chain_check, c.chain_check_changed_at, by_chain_check.display_name AS chain_check_by,
           c.weather_absences, c.weather_absences_changed_at,
           by_weather_absences.display_name AS weather_absences_by,
           (SELECT json_group_object(v.name, v.value) FROM company_choice_values v) AS stored_values,
           (SELECT json_group_array(json_object('card', k.card, 'at', k.changed_at, 'byName', u.display_name))
              FROM company_choice_cards k LEFT JOIN users u ON u.id = k.changed_by) AS stored_cards,
           c.version
         FROM company_choices c
         LEFT JOIN users by_subcontractor_counting ON by_subcontractor_counting.id = c.subcontractor_counting_changed_by
         LEFT JOIN users by_agency_attendance ON by_agency_attendance.id = c.agency_attendance_changed_by
         LEFT JOIN users by_withholding ON by_withholding.id = c.withholding_changed_by
         LEFT JOIN users by_invoice_archive ON by_invoice_archive.id = c.invoice_archive_changed_by
         LEFT JOIN users by_worker_invoice_fields ON by_worker_invoice_fields.id = c.worker_invoice_fields_changed_by
         LEFT JOIN users by_worker_screens ON by_worker_screens.id = c.worker_screens_changed_by
         LEFT JOIN users by_economic_notice ON by_economic_notice.id = c.economic_notice_changed_by
         LEFT JOIN users by_payments ON by_payments.id = c.payments_changed_by
         LEFT JOIN users by_diary_temperature ON by_diary_temperature.id = c.diary_temperature_changed_by
         LEFT JOIN users by_mobility_count ON by_mobility_count.id = c.mobility_count_changed_by
         LEFT JOIN users by_regional_rules ON by_regional_rules.id = c.regional_rules_changed_by
         LEFT JOIN users by_ground_plans_note ON by_ground_plans_note.id = c.ground_plans_note_changed_by
         LEFT JOIN users by_equipment_register ON by_equipment_register.id = c.equipment_register_changed_by
         LEFT JOIN users by_accident_log ON by_accident_log.id = c.accident_log_changed_by
         LEFT JOIN users by_weather_list ON by_weather_list.id = c.weather_list_changed_by
         LEFT JOIN users by_limosa_seen ON by_limosa_seen.id = c.limosa_seen_changed_by
         LEFT JOIN users by_chain_check ON by_chain_check.id = c.chain_check_changed_by
         LEFT JOIN users by_weather_absences ON by_weather_absences.id = c.weather_absences_changed_by
         WHERE c.id = 1`,
      )
      .first<Row>();
    if (row === null) return null;
    // The choices kept as rows, read in the same query: the nightly run counts its calls.
    const value = new Map(
      Object.entries(JSON.parse(row.stored_values) as Record<string, number | string | null>),
    );
    const cards = JSON.parse(row.stored_cards) as {
      card: string;
      at: string;
      byName: string | null;
    }[];
    const changes = new Map(cards.map((one) => [one.card, change(one.at, one.byName)]));
    // The table's checks allow only known values; anything else reads as the default.
    return {
      ...record(ROW_FLAGS, (name) => (value.get(name) ?? Number(DEFAULT_CHOICES[name])) === 1),
      ...record(ROW_NUMBERS, (name) => Number(value.get(name) ?? DEFAULT_CHOICES[name])),
      ...(record(ROW_TEXTS, (name) => value.get(name) ?? null) as RowTexts),
      subcontractorCounting:
        row.subcontractor_counting === 'direct-only'
          ? 'direct-only'
          : DEFAULT_CHOICES.subcontractorCounting,
      agencyAttendance:
        row.agency_attendance === 'flie' ? 'flie' : DEFAULT_CHOICES.agencyAttendance,
      withholdingYears: row.withholding_years,
      withholdingEvidence:
        row.withholding_evidence === 'every-check'
          ? 'every-check'
          : DEFAULT_CHOICES.withholdingEvidence,
      paymentYears: row.payment_years,
      invoiceArchive: row.invoice_archive === 1,
      workerInvoiceFields: row.worker_invoice_fields === 1,
      workerExpenseReceipts: row.worker_expense_receipts === 1,
      workerTimeOff: row.worker_time_off === 1,
      workerSnags: row.worker_snags === 1,
      workerTrips: row.worker_trips === 1,
      workerMaterials: row.worker_materials === 1,
      workerSignature: row.worker_signature === 1,
      workerFirstAid: row.worker_first_aid === 1,
      workerDeliveries: row.worker_deliveries === 1,
      workerVehiclePapers: row.worker_vehicle_papers === 1,
      economicNoticeCount: known<EconomicNoticeCount>(
        ECONOMIC_NOTICE_COUNTS,
        row.economic_notice_count,
      ),
      economicNoticeAdvice: known<ChoiceAdvice>(CHOICE_ADVICES, row.economic_notice_advice),
      diaryTemperature: row.diary_temperature === 1,
      mobilityCount: row.mobility_count === 1,
      regionalDust: row.regional_dust === 1,
      regionalDewatering: row.regional_dewatering === 1,
      groundPlansNote: row.ground_plans_note === 1,
      equipmentRegister: row.equipment_register === 1,
      accidentLog: row.accident_log === 1,
      accidentYears: row.accident_years,
      weatherListActivity: known<WeatherListActivity>(
        WEATHER_LIST_ACTIVITIES,
        row.weather_list_activity,
      ),
      limosaSeen: row.limosa_seen === 1,
      weatherAbsences: row.weather_absences === 1,
      regionalWalloonSoil: row.regional_walloon_soil === 1,
      regionalBrusselsSoil: row.regional_brussels_soil === 1,
      regionalFlemishSoil: row.regional_flemish_soil === 1,
      regionalFlemishCrusher: row.regional_flemish_crusher === 1,
      regionalGasProof: row.regional_gas_proof === 1,
      federalAsbestos: row.federal_asbestos === 1,
      federalElectricalCheck: row.federal_electrical_check === 1,
      regionalBrusselsWaste: row.regional_brussels_waste === 1,
      regionalFlemishWaste: row.regional_flemish_waste === 1,
      regionalWalloonWaste: row.regional_walloon_waste === 1,
      regionalFinds: row.regional_finds === 1,
      regionalEnergyPapers: row.regional_energy_papers === 1,
      chainCheck: row.chain_check === 1,
      changes: {
        ...record(ROW_CARDS, (card) => changes.get(card) ?? null),
        subcontractorCounting: change(
          row.subcontractor_counting_changed_at,
          row.subcontractor_counting_by,
        ),
        agencyAttendance: change(row.agency_attendance_changed_at, row.agency_attendance_by),
        withholding: change(row.withholding_changed_at, row.withholding_by),
        payments: change(row.payments_changed_at, row.payments_by),
        invoiceArchive: change(row.invoice_archive_changed_at, row.invoice_archive_by),
        workerInvoiceFields: change(
          row.worker_invoice_fields_changed_at,
          row.worker_invoice_fields_by,
        ),
        workerScreens: change(row.worker_screens_changed_at, row.worker_screens_by),
        economicNotice: change(row.economic_notice_changed_at, row.economic_notice_by),
        diaryTemperature: change(row.diary_temperature_changed_at, row.diary_temperature_by),
        mobilityCount: change(row.mobility_count_changed_at, row.mobility_count_by),
        regionalRules: change(row.regional_rules_changed_at, row.regional_rules_by),
        groundPlansNote: change(row.ground_plans_note_changed_at, row.ground_plans_note_by),
        equipmentRegister: change(row.equipment_register_changed_at, row.equipment_register_by),
        accidentLog: change(row.accident_log_changed_at, row.accident_log_by),
        weatherList: change(row.weather_list_changed_at, row.weather_list_by),
        limosaSeen: change(row.limosa_seen_changed_at, row.limosa_seen_by),
        chainCheck: change(row.chain_check_changed_at, row.chain_check_by),
        weatherAbsences: change(row.weather_absences_changed_at, row.weather_absences_by),
      },
      version: row.version,
    };
  }

  async save(
    values: CompanyChoiceValues,
    changed: readonly ChoiceCard[],
    expectedVersion: number,
    actorId: string,
    now: string,
  ): Promise<boolean> {
    // One line per value: its column and what is stored. The names come from here, never from the
    // request.
    const columns: readonly (readonly [string, string | number | null])[] = [
      ['subcontractor_counting', values.subcontractorCounting satisfies SubcontractorCounting],
      ['agency_attendance', values.agencyAttendance satisfies AgencyAttendance],
      ['withholding_years', values.withholdingYears],
      ['withholding_evidence', values.withholdingEvidence satisfies WithholdingEvidence],
      ['invoice_archive', values.invoiceArchive ? 1 : 0],
      ['worker_invoice_fields', values.workerInvoiceFields ? 1 : 0],
      ['worker_expense_receipts', values.workerExpenseReceipts ? 1 : 0],
      ['worker_time_off', values.workerTimeOff ? 1 : 0],
      ['worker_snags', values.workerSnags ? 1 : 0],
      ['worker_trips', values.workerTrips ? 1 : 0],
      ['worker_materials', values.workerMaterials ? 1 : 0],
      ['worker_signature', values.workerSignature ? 1 : 0],
      ['worker_first_aid', values.workerFirstAid ? 1 : 0],
      ['economic_notice_count', values.economicNoticeCount],
      ['economic_notice_advice', values.economicNoticeAdvice],
      ['payment_years', values.paymentYears],
      ['diary_temperature', values.diaryTemperature ? 1 : 0],
      ['mobility_count', values.mobilityCount ? 1 : 0],
      ['regional_dust', values.regionalDust ? 1 : 0],
      ['regional_dewatering', values.regionalDewatering ? 1 : 0],
      ['ground_plans_note', values.groundPlansNote ? 1 : 0],
      ['equipment_register', values.equipmentRegister ? 1 : 0],
      ['accident_log', values.accidentLog ? 1 : 0],
      ['accident_years', values.accidentYears],
      ['weather_list_activity', values.weatherListActivity],
      ['worker_deliveries', values.workerDeliveries ? 1 : 0],
      ['limosa_seen', values.limosaSeen ? 1 : 0],
      ['worker_vehicle_papers', values.workerVehiclePapers ? 1 : 0],
      ['regional_walloon_soil', values.regionalWalloonSoil ? 1 : 0],
      ['regional_brussels_soil', values.regionalBrusselsSoil ? 1 : 0],
      ['regional_flemish_soil', values.regionalFlemishSoil ? 1 : 0],
      ['regional_flemish_crusher', values.regionalFlemishCrusher ? 1 : 0],
      ['regional_gas_proof', values.regionalGasProof ? 1 : 0],
      ['federal_asbestos', values.federalAsbestos ? 1 : 0],
      ['federal_electrical_check', values.federalElectricalCheck ? 1 : 0],
      ['regional_brussels_waste', values.regionalBrusselsWaste ? 1 : 0],
      ['regional_flemish_waste', values.regionalFlemishWaste ? 1 : 0],
      ['regional_walloon_waste', values.regionalWalloonWaste ? 1 : 0],
      ['regional_finds', values.regionalFinds ? 1 : 0],
      ['regional_energy_papers', values.regionalEnergyPapers ? 1 : 0],
      ['chain_check', values.chainCheck ? 1 : 0],
      ['weather_absences', values.weatherAbsences ? 1 : 0],
    ];
    const binds = columns.map(([, value]) => value);
    // Column names come from the fixed table above, never from the request.
    const columnCards = changed.filter((card) => !isRowCard(card));
    const stamps = columnCards.map(
      (card) => `${STAMP[card]}_changed_at = ?, ${STAMP[card]}_changed_by = ?`,
    );
    const stampBinds = columnCards.flatMap(() => [now, actorId]);
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO company_choices (id, ${columns.map(([name]) => name).join(', ')},
                 version, updated_at)
               VALUES (1, ${columns.map(() => '?').join(', ')}, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(...binds, now)
        : this.db
            .prepare(
              `UPDATE company_choices SET ${columns.map(([name]) => `${name} = ?`).join(', ')},
                 version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(...binds, now, expectedVersion);
    // Every value, a yes as 1: written as one parameter, because a function in D1's SQL takes only
    // so many arguments.
    const metadata = JSON.stringify({
      changed,
      ...Object.fromEntries(
        Object.entries(values).map(([field, value]) => [
          field,
          typeof value === 'boolean' ? Number(value) : value,
        ]),
      ),
    });
    const statements = [
      write,
      // Runs only after a write that matched; changes() of the stamp below is not read.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'company-choices.update', 'company-choices', '1', ?,
             ?
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, now, metadata),
      // Like the stamps below, only after this save took the version.
      this.db
        .prepare(
          `INSERT INTO company_choice_values (name, value)
           SELECT j.key, j.value FROM json_each(?) j
           WHERE EXISTS (SELECT 1 FROM company_choices
             WHERE id = 1 AND updated_at = ? AND version = ?)
           ON CONFLICT (name) DO UPDATE SET value = excluded.value`,
        )
        .bind(
          JSON.stringify({
            ...record([...ROW_FLAGS, ...ROW_NUMBERS], (name) => Number(values[name])),
            ...record(ROW_TEXTS, (name) => values[name]),
          }),
          now,
          expectedVersion + 1,
        ),
    ];
    const rowCards = changed.filter(isRowCard);
    if (rowCards.length > 0)
      statements.push(
        this.db
          .prepare(
            `INSERT INTO company_choice_cards (card, changed_at, changed_by)
             SELECT j.value, ?1, ?2 FROM json_each(?3) j
             WHERE EXISTS (SELECT 1 FROM company_choices
               WHERE id = 1 AND updated_at = ?1 AND version = ?4)
             ON CONFLICT (card) DO UPDATE
             SET changed_at = excluded.changed_at, changed_by = excluded.changed_by`,
          )
          .bind(now, actorId, JSON.stringify(rowCards), expectedVersion + 1),
      );
    if (stamps.length > 0)
      statements.push(
        this.db
          .prepare(
            `UPDATE company_choices SET ${stamps.join(', ')}
             WHERE id = 1 AND updated_at = ? AND version = ?`,
          )
          .bind(...stampBinds, now, expectedVersion + 1),
      );
    // Turning the archive on keeps the invoice files already stored: each approved receipt with
    // its image until 31 December of the seventh year after the later of the year it was paid
    // and the year it was sent in (ADR 0037, D-470ba215-7ab8-42d4-859a-212bd28412c4).
    if (values.invoiceArchive && changed.includes('invoiceArchive'))
      statements.push(
        this.db
          .prepare(
            `UPDATE expense_receipts
             SET archive_until = ${invoiceArchiveUntilSql('?')}
             WHERE state = 'approved' AND object_key IS NOT NULL AND archive_until IS NULL
               AND EXISTS (SELECT 1 FROM company_choices
                 WHERE id = 1 AND updated_at = ? AND version = ? AND invoice_archive = 1)`,
          )
          .bind(INVOICE_ARCHIVE_YEARS, now, expectedVersion + 1),
        // And every invoice and credit note Flie issued: until 31 December of the seventh year
        // after the year of issue (ADR 0068, amendment of 15 December 2026). Drafts get their
        // date when they are issued.
        this.db
          .prepare(
            `UPDATE invoices
             SET archive_until = ${issuedInvoiceArchiveUntilSql(undefined, '?1')}
             WHERE state = 'issued' AND archive_until IS NULL
               AND EXISTS (SELECT 1 FROM company_choices
                 WHERE id = 1 AND updated_at = ?2 AND version = ?3 AND invoice_archive = 1)`,
          )
          .bind(INVOICE_ARCHIVE_YEARS, now, expectedVersion + 1),
      );
    const [result] = await this.db.batch(statements);
    return (result?.meta.changes ?? 0) === 1;
  }
}
