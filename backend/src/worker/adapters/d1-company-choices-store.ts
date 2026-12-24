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
  PART_TIME_APP_NOTICES,
  SICK_PAY_SENDERS,
  SICK_PAY_SIZES,
  ECONOMIC_NOTICE_COUNTS,
  WEATHER_LIST_ACTIVITIES,
  type AgencyAttendance,
  type ChoiceAdvice,
  type ChoiceCard,
  type EconomicNoticeCount,
  type CompanyChoiceValues,
  type PartTimeAppNotice,
  type SickPaySender,
  type SickPaySize,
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
  sick_pay_size: string | null;
  sick_pay_size_on: string | null;
  sick_pay_office: string | null;
  sick_pay_office_url: string | null;
  sick_pay_sender: string | null;
  sick_pay_changed_at: string | null;
  sick_pay_by: string | null;
  part_time: number;
  part_time_notice_days: number;
  part_time_agreement: string | null;
  part_time_app_notice: string | null;
  part_time_changed_at: string | null;
  part_time_by: string | null;
  team_work: number;
  team_work_changed_at: string | null;
  team_work_by: string | null;
  version: number;
}

/** The column prefix of each card's change stamp. */
const STAMP: Readonly<Record<ChoiceCard, string>> = {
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
  sickPay: 'sick_pay',
  partTime: 'part_time',
  teamWork: 'team_work',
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
           u1.display_name AS subcontractor_counting_by,
           c.agency_attendance, c.agency_attendance_changed_at, u2.display_name AS agency_attendance_by,
           c.withholding_years, c.withholding_evidence, c.withholding_changed_at,
           u3.display_name AS withholding_by,
           c.invoice_archive, c.invoice_archive_changed_at, u4.display_name AS invoice_archive_by,
           c.worker_invoice_fields, c.worker_invoice_fields_changed_at,
           u5.display_name AS worker_invoice_fields_by,
           c.worker_expense_receipts, c.worker_time_off, c.worker_snags, c.worker_trips,
           c.worker_materials, c.worker_signature, c.worker_first_aid, c.worker_deliveries, c.worker_vehicle_papers, c.worker_screens_changed_at,
           u6.display_name AS worker_screens_by,
           c.economic_notice_count, c.economic_notice_advice, c.economic_notice_changed_at,
           u7.display_name AS economic_notice_by,
           c.payment_years, c.payments_changed_at, u8.display_name AS payments_by,
           c.diary_temperature, c.diary_temperature_changed_at,
           u9.display_name AS diary_temperature_by,
           c.mobility_count, c.mobility_count_changed_at, u10.display_name AS mobility_count_by,
           c.regional_dust, c.regional_dewatering, c.regional_walloon_soil,
           c.regional_brussels_soil, c.regional_flemish_soil, c.regional_flemish_crusher,
           c.regional_gas_proof, c.federal_asbestos, c.federal_electrical_check, c.regional_brussels_waste, c.regional_flemish_waste, c.regional_walloon_waste, c.regional_finds,
           c.regional_energy_papers,
           c.regional_rules_changed_at,
           u11.display_name AS regional_rules_by,
           c.ground_plans_note, c.ground_plans_note_changed_at,
           u12.display_name AS ground_plans_note_by,
           c.equipment_register, c.equipment_register_changed_at,
           u13.display_name AS equipment_register_by,
           c.accident_log, c.accident_years, c.accident_log_changed_at,
           u14.display_name AS accident_log_by,
           c.weather_list_activity, c.weather_list_changed_at, u15.display_name AS weather_list_by,
           c.limosa_seen, c.limosa_seen_changed_at, u16.display_name AS limosa_seen_by,
           c.chain_check, c.chain_check_changed_at, u17.display_name AS chain_check_by,
           c.weather_absences, c.weather_absences_changed_at,
           u18.display_name AS weather_absences_by,
           c.sick_pay_size, c.sick_pay_size_on, c.sick_pay_office, c.sick_pay_office_url,
           c.sick_pay_sender, c.sick_pay_changed_at, us.display_name AS sick_pay_by,
           c.part_time, c.part_time_notice_days, c.part_time_agreement, c.part_time_app_notice,
           c.part_time_changed_at, up.display_name AS part_time_by,
           c.team_work, c.team_work_changed_at, ut.display_name AS team_work_by,
           c.version
         FROM company_choices c
         LEFT JOIN users u1 ON u1.id = c.subcontractor_counting_changed_by
         LEFT JOIN users u2 ON u2.id = c.agency_attendance_changed_by
         LEFT JOIN users u3 ON u3.id = c.withholding_changed_by
         LEFT JOIN users u4 ON u4.id = c.invoice_archive_changed_by
         LEFT JOIN users u5 ON u5.id = c.worker_invoice_fields_changed_by
         LEFT JOIN users u6 ON u6.id = c.worker_screens_changed_by
         LEFT JOIN users u7 ON u7.id = c.economic_notice_changed_by
         LEFT JOIN users u8 ON u8.id = c.payments_changed_by
         LEFT JOIN users u9 ON u9.id = c.diary_temperature_changed_by
         LEFT JOIN users u10 ON u10.id = c.mobility_count_changed_by
         LEFT JOIN users u11 ON u11.id = c.regional_rules_changed_by
         LEFT JOIN users u12 ON u12.id = c.ground_plans_note_changed_by
         LEFT JOIN users u13 ON u13.id = c.equipment_register_changed_by
         LEFT JOIN users u14 ON u14.id = c.accident_log_changed_by
         LEFT JOIN users u15 ON u15.id = c.weather_list_changed_by
         LEFT JOIN users u16 ON u16.id = c.limosa_seen_changed_by
         LEFT JOIN users u17 ON u17.id = c.chain_check_changed_by
         LEFT JOIN users u18 ON u18.id = c.weather_absences_changed_by
         LEFT JOIN users us ON us.id = c.sick_pay_changed_by
         LEFT JOIN users up ON up.id = c.part_time_changed_by
         LEFT JOIN users ut ON ut.id = c.team_work_changed_by
         WHERE c.id = 1`,
      )
      .first<Row>();
    if (row === null) return null;
    // The table's checks allow only known values; anything else reads as the default.
    return {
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
      sickPaySize: known<SickPaySize>(SICK_PAY_SIZES, row.sick_pay_size),
      sickPaySizeOn: row.sick_pay_size_on,
      sickPayOffice: row.sick_pay_office,
      sickPayOfficeUrl: row.sick_pay_office_url,
      sickPaySender: known<SickPaySender>(SICK_PAY_SENDERS, row.sick_pay_sender),
      partTime: row.part_time === 1,
      partTimeNoticeDays: row.part_time_notice_days,
      partTimeAgreement: row.part_time_agreement,
      partTimeAppNotice: known<PartTimeAppNotice>(PART_TIME_APP_NOTICES, row.part_time_app_notice),
      teamWork: row.team_work === 1,
      changes: {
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
        sickPay: change(row.sick_pay_changed_at, row.sick_pay_by),
        partTime: change(row.part_time_changed_at, row.part_time_by),
        teamWork: change(row.team_work_changed_at, row.team_work_by),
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
    const binds: (string | number | null)[] = [
      values.subcontractorCounting satisfies SubcontractorCounting,
      values.agencyAttendance satisfies AgencyAttendance,
      values.withholdingYears,
      values.withholdingEvidence satisfies WithholdingEvidence,
      values.invoiceArchive ? 1 : 0,
      values.workerInvoiceFields ? 1 : 0,
      values.workerExpenseReceipts ? 1 : 0,
      values.workerTimeOff ? 1 : 0,
      values.workerSnags ? 1 : 0,
      values.workerTrips ? 1 : 0,
      values.workerMaterials ? 1 : 0,
      values.workerSignature ? 1 : 0,
      values.workerFirstAid ? 1 : 0,
      values.economicNoticeCount,
      values.economicNoticeAdvice,
      values.paymentYears,
      values.diaryTemperature ? 1 : 0,
      values.mobilityCount ? 1 : 0,
      values.regionalDust ? 1 : 0,
      values.regionalDewatering ? 1 : 0,
      values.groundPlansNote ? 1 : 0,
      values.equipmentRegister ? 1 : 0,
      values.accidentLog ? 1 : 0,
      values.accidentYears,
      values.weatherListActivity,
      values.workerDeliveries ? 1 : 0,
      values.limosaSeen ? 1 : 0,
      values.workerVehiclePapers ? 1 : 0,
      values.regionalWalloonSoil ? 1 : 0,
      values.regionalBrusselsSoil ? 1 : 0,
      values.regionalFlemishSoil ? 1 : 0,
      values.regionalFlemishCrusher ? 1 : 0,
      values.regionalGasProof ? 1 : 0,
      values.federalAsbestos ? 1 : 0,
      values.federalElectricalCheck ? 1 : 0,
      values.regionalBrusselsWaste ? 1 : 0,
      values.regionalFlemishWaste ? 1 : 0,
      values.regionalWalloonWaste ? 1 : 0,
      values.regionalFinds ? 1 : 0,
      values.regionalEnergyPapers ? 1 : 0,
      values.chainCheck ? 1 : 0,
      values.weatherAbsences ? 1 : 0,
      values.sickPaySize,
      values.sickPaySizeOn,
      values.sickPayOffice,
      values.sickPayOfficeUrl,
      values.sickPaySender,
      values.partTime ? 1 : 0,
      values.partTimeNoticeDays,
      values.partTimeAgreement,
      values.partTimeAppNotice,
      values.teamWork ? 1 : 0,
    ];
    // Column names come from the fixed table above, never from the request.
    const stamps = changed.map(
      (card) => `${STAMP[card]}_changed_at = ?, ${STAMP[card]}_changed_by = ?`,
    );
    const stampBinds = changed.flatMap(() => [now, actorId]);
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO company_choices (id, subcontractor_counting, agency_attendance,
                 withholding_years, withholding_evidence, invoice_archive, worker_invoice_fields,
                 worker_expense_receipts, worker_time_off, worker_snags, worker_trips,
                 worker_materials, worker_signature, worker_first_aid, economic_notice_count,
                 economic_notice_advice, payment_years, diary_temperature,
                 mobility_count, regional_dust, regional_dewatering, ground_plans_note,
                 equipment_register, accident_log, accident_years, weather_list_activity,
                 worker_deliveries, limosa_seen, worker_vehicle_papers, regional_walloon_soil,
                 regional_brussels_soil, regional_flemish_soil, regional_flemish_crusher,
                 regional_gas_proof, federal_asbestos, federal_electrical_check, regional_brussels_waste, regional_flemish_waste, regional_walloon_waste, regional_finds, regional_energy_papers, chain_check, weather_absences,
                 sick_pay_size, sick_pay_size_on, sick_pay_office, sick_pay_office_url, sick_pay_sender,
                 part_time, part_time_notice_days, part_time_agreement, part_time_app_notice, team_work,
                 version,
                 updated_at)
               VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(...binds, now)
        : this.db
            .prepare(
              `UPDATE company_choices SET subcontractor_counting = ?, agency_attendance = ?,
                 withholding_years = ?, withholding_evidence = ?, invoice_archive = ?,
                 worker_invoice_fields = ?, worker_expense_receipts = ?, worker_time_off = ?,
                 worker_snags = ?, worker_trips = ?, worker_materials = ?, worker_signature = ?,
                 worker_first_aid = ?,
                 economic_notice_count = ?, economic_notice_advice = ?, payment_years = ?,
                 diary_temperature = ?, mobility_count = ?,
                 regional_dust = ?, regional_dewatering = ?,
                 ground_plans_note = ?,
                 equipment_register = ?, accident_log = ?, accident_years = ?,
                 weather_list_activity = ?,
                 worker_deliveries = ?, limosa_seen = ?, worker_vehicle_papers = ?,
                 regional_walloon_soil = ?, regional_brussels_soil = ?,
                 regional_flemish_soil = ?, regional_flemish_crusher = ?,
                 regional_gas_proof = ?, federal_asbestos = ?, federal_electrical_check = ?, regional_brussels_waste = ?, regional_flemish_waste = ?, regional_walloon_waste = ?, regional_finds = ?, regional_energy_papers = ?,
                 chain_check = ?,
                 weather_absences = ?,
                 sick_pay_size = ?, sick_pay_size_on = ?, sick_pay_office = ?,
                 sick_pay_office_url = ?, sick_pay_sender = ?,
                 part_time = ?, part_time_notice_days = ?, part_time_agreement = ?,
                 part_time_app_notice = ?, team_work = ?,
                 version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(...binds, now, expectedVersion);
    // Every value by its name, a yes or no as 1 or 0. Built here and not with json_object(): SQLite
    // limits a function's arguments, and the list of choices keeps growing.
    const metadata = JSON.stringify({
      changed,
      ...Object.fromEntries(
        Object.entries(values).map(([field, value]: [string, string | number | boolean | null]) => [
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
           SELECT ?, ?, 'company-choices.update', 'company-choices', '1', ?, ?
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, now, metadata),
    ];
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
