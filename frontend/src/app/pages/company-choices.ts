import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import type { AgencyPayrollChoice } from '../shared/payroll';
import type { WeatherListActivity } from '../shared/weather-stops';
import {
  CompanyChoicesPayroll,
  type PayrollChoiceCard,
  type PayrollChoices,
} from './company-choices-payroll';
import {
  CompanyChoicesLetters,
  type LetterChoiceCard,
  type LetterChoices,
} from './company-choices-letters';
import {
  CompanyChoicesPeople,
  type PeopleChoiceCard,
  type PeopleChoices,
} from './company-choices-people';
import { CompanyChoicesSite, type SiteChoiceCard, type SiteChoices } from './company-choices-site';

export type SubcontractorCounting = 'every-level' | 'direct-only';
export type AgencyAttendance = 'rsz-service' | 'flie';
export type WithholdingEvidence = 'optional' | 'every-check';
/** What the next nightly run would delete: `deletable[n - 1]` records go with n years kept. */
export interface WithholdingRetentionPreview {
  readonly today: string;
  readonly years: number;
  readonly deletable: readonly number[];
}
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
  | 'installerNotices'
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
  | 'energyEvidence'
  | 'customerPayments'
  | 'bankruptcyFiles'
  | 'renovationLoans'
  | 'afterSales'
  | 'workerItems'
  | 'officeMail'
  | 'headcountNotice'
  | 'letterMails'
  | 'customerDefects'
  | 'customerDefectPhotos'
  | PayrollChoiceCard
  | PeopleChoiceCard
  | LetterChoiceCard
  | SiteChoiceCard
  | 'wasteRegister';
/**
 * Which count of "vier werkdagen" the company applies to the notice of a full economic-unemployment
 * suspension (ADR 0064 amendment): unknown (null) by default, as no legal instrument defines it.
 */
export type EconomicNoticeCount = 'rva-e21' | 'weekdays';
/** On whose advice, as a kind of adviser; never a person's name. */
export type ChoiceAdvice = 'social-secretariat' | 'accountant' | 'lawyer' | 'other';
const ADVICES: readonly ChoiceAdvice[] = ['social-secretariat', 'accountant', 'lawyer', 'other'];

/** The choices of what a worker's phone shows, in page order; each off by default. */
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
] as const;
export type WorkerScreenField = (typeof WORKER_SCREEN_FIELDS)[number];
type WorkerScreenValues = Readonly<Record<WorkerScreenField, boolean>>;
const SCREEN_LABELS: Readonly<Record<WorkerScreenField, MessageKey>> = {
  workerExpenseReceipts: 'choices.workerScreens.expenseReceipts',
  workerTimeOff: 'choices.workerScreens.timeOff',
  workerSnags: 'choices.workerScreens.snags',
  workerTrips: 'choices.workerScreens.trips',
  workerMaterials: 'choices.workerScreens.materials',
  workerSignature: 'choices.workerScreens.signature',
  workerFirstAid: 'choices.workerScreens.firstAid',
  workerDeliveries: 'choices.workerScreens.deliveries',
  workerVehiclePapers: 'choices.workerScreens.vehiclePapers',
  workerEnergyPhoto: 'choices.workerScreens.energyPhoto',
  workerProductSheets: 'choices.workerScreens.productSheets',
  workerServiceJobs: 'choices.workerScreens.serviceJobs',
  workerOwnItems: 'choices.workerScreens.ownItems',
  workerOwnTravel: 'choices.workerScreens.ownTravel',
  workerSignRounds: 'choices.workerScreens.signRounds',
  workerOwnSupplements: 'choices.workerScreens.ownSupplements',
  workerTripCorrections: 'choices.workerScreens.tripCorrections',
};
const NO_SCREENS: WorkerScreenValues = {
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
};

export interface ChoiceChange {
  readonly at: string;
  readonly byName: string | null;
}

/** The company's choices as the server stores them (ADR 0045). */
export interface CompanyChoices
  extends
    Partial<PayrollChoices>,
    Partial<PeopleChoices>,
    Partial<LetterChoices>,
    Partial<SiteChoices> {
  readonly subcontractorCounting: SubcontractorCounting;
  readonly agencyAttendance: AgencyAttendance;
  readonly withholdingYears: number;
  readonly withholdingEvidence: WithholdingEvidence;
  /** Years a payment recorded by hand is kept (ADR 0053 amendment); absent from an older server. */
  readonly paymentYears?: number;
  readonly invoiceArchive: boolean;
  /** Whether the worker's receipt form asks for the supplier and invoice number; off by default. */
  readonly workerInvoiceFields: boolean;
  /** What a worker's phone shows (decision of 6 December 2026); absent from an older server. */
  readonly workerExpenseReceipts?: boolean;
  readonly workerTimeOff?: boolean;
  readonly workerSnags?: boolean;
  readonly workerTrips?: boolean;
  readonly workerMaterials?: boolean;
  readonly workerSignature?: boolean;
  readonly workerFirstAid?: boolean;
  readonly workerDeliveries?: boolean;
  readonly workerVehiclePapers?: boolean;
  readonly workerEnergyPhoto?: boolean;
  readonly workerProductSheets?: boolean;
  readonly workerServiceJobs?: boolean;
  readonly workerOwnItems?: boolean;
  readonly workerOwnTravel?: boolean;
  readonly workerSignRounds?: boolean;
  readonly workerOwnSupplements?: boolean;
  readonly workerTripCorrections?: boolean;
  /** The company's own notice count, or null (unknown); absent from an older server. */
  readonly economicNoticeCount?: EconomicNoticeCount | null;
  readonly economicNoticeAdvice?: ChoiceAdvice | null;
  /** The site diary's cold and heat tick list (BC37); absent from an older server. */
  readonly diaryTemperature?: boolean;
  /** The yearly kilometres towards the mobility day (BC35); absent from an older server. */
  readonly mobilityCount?: boolean;
  /** Regional rules on a site's page (BC39); absent from an older server. */
  readonly regionalDust?: boolean;
  readonly regionalDewatering?: boolean;
  /** Whether the ready-to-start check notes plans not recorded as received; on by default. */
  readonly groundPlansNote?: boolean;
  /** Whether Flie keeps the register of equipment inspections; absent from an older server. */
  readonly equipmentRegister?: boolean;
  /** Whether Flie keeps the accident and first-aid log, and for how many years. */
  readonly accidentLog?: boolean;
  readonly accidentYears?: number;
  /** Whether installed devices and their notices are kept (ADR 0122), and for how many years. */
  readonly installerNotices?: boolean;
  readonly installerNoticeYears?: number;
  /** Whether the state of the street and the neighbours is recorded with photos (BC54); off by default. */
  readonly neighbourPhotos?: boolean;
  readonly neighbourPhotoYears?: number;
  readonly neighbourInteriors?: boolean;
  /** Whether administrators record letters about traffic fines (BC60); off by default. */
  readonly vehicleLetters?: boolean;
  readonly vehicleLetterDays?: number;
  readonly vehicleLetterYears?: number;
  /** Is the work on the 1981 weather decree's list (BC6, ADR 0091)? Null while not known. */
  readonly weatherListActivity?: WeatherListActivity | null;
  /** Whether the day a Limosa receipt was seen is recorded; off by default. */
  readonly limosaSeen?: boolean;
  /** Whether whole days not worked because of the weather are recorded (BC6); off by default. */
  readonly weatherAbsences?: boolean;
  readonly asbestosCheck?: boolean;
  readonly paySpecialWork?: boolean;
  readonly payShiftHours?: boolean;
  readonly payOwnTools?: boolean;
  readonly privacyLog?: boolean;
  readonly privacyLogYears?: number;
  /** Whether Flie keeps the waste removals per site (BC52); off by default. */
  readonly wasteRegister?: boolean;
  readonly regionalWalloonSoil?: boolean;
  readonly regionalBrusselsSoil?: boolean;
  readonly regionalFlemishSoil?: boolean;
  readonly regionalFlemishCrusher?: boolean;
  readonly regionalGasProof?: boolean;
  readonly federalAsbestos?: boolean;
  readonly federalElectricalCheck?: boolean;
  readonly regionalBrusselsWaste?: boolean;
  readonly regionalFlemishWaste?: boolean;
  readonly regionalWalloonWaste?: boolean;
  readonly regionalFinds?: boolean;
  readonly regionalFlemishAsbestos?: boolean;
  readonly regionalFlemishDischarge?: boolean;
  readonly regionalBrusselsHours?: boolean;
  readonly regionalBrusselsDewatering?: boolean;
  readonly regionalEnergyPapers?: boolean;
  /** Whether the ready-to-start check names the Flemish chain check; off by default. */
  readonly chainCheck?: boolean;
  /** Boilers and cooling in service (BC57), and energy evidence per project (BC62); both off by default. */
  readonly maintenanceRegister?: boolean;
  readonly energyEvidence?: boolean;
  /** Customers' payments and reminders (BC66), and bankruptcy files (BC77); both off by default. */
  readonly customerPayments?: boolean;
  readonly bankruptcyFiles?: boolean;
  readonly renovationLoans?: boolean;
  /** Complaints and repairs after handover (BC64), and the years a closed file is kept. */
  readonly afterSales?: boolean;
  readonly afterSalesYears?: number;
  readonly workerItems?: boolean;
  readonly officeMail?: boolean;
  readonly headcountNotice?: boolean;
  readonly letterMails?: boolean;
  readonly customerDefects?: boolean;
  readonly customerDefectPhotos?: boolean;
  readonly changes: Readonly<Partial<Record<ChoiceCard, ChoiceChange | null>>>;
  readonly version: number;
}

interface Option<T> {
  readonly value: T;
  readonly label: MessageKey;
  readonly isDefault: boolean;
}

const COUNTING: readonly Option<SubcontractorCounting>[] = [
  { value: 'every-level', label: 'choices.counting.every-level', isDefault: true },
  { value: 'direct-only', label: 'choices.counting.direct-only', isDefault: false },
];
const AGENCY: readonly Option<AgencyAttendance>[] = [
  { value: 'rsz-service', label: 'choices.agency.rsz-service', isDefault: true },
  { value: 'flie', label: 'choices.agency.flie', isDefault: false },
];
const EVIDENCE: readonly Option<WithholdingEvidence>[] = [
  { value: 'optional', label: 'choices.withholding.optional', isDefault: true },
  { value: 'every-check', label: 'choices.withholding.every-check', isDefault: false },
];
const ARCHIVE: readonly Option<boolean>[] = [
  { value: false, label: 'choices.archive.off', isDefault: true },
  { value: true, label: 'choices.archive.on', isDefault: false },
];
/** A worker's screens stay simple unless the company asks for more (decision of 6 December 2026). */
/** No legal instrument says which days count: unknown until the company records its own count. */
const NOTICE_COUNT: readonly Option<EconomicNoticeCount | null>[] = [
  { value: null, label: 'choices.economic.unknown', isDefault: true },
  { value: 'rva-e21', label: 'choices.economic.rva-e21', isDefault: false },
  { value: 'weekdays', label: 'choices.economic.weekdays', isDefault: false },
];
const PLANS_NOTE: readonly Option<boolean>[] = [
  { value: true, label: 'choices.groundPlans.on', isDefault: true },
  { value: false, label: 'choices.groundPlans.off', isDefault: false },
];
const EQUIPMENT: readonly Option<boolean>[] = [
  { value: false, label: 'choices.equipment.off', isDefault: true },
  { value: true, label: 'choices.equipment.on', isDefault: false },
];
const INSTALLER_NOTICES: readonly Option<boolean>[] = [
  { value: false, label: 'choices.installed.off', isDefault: true },
  { value: true, label: 'choices.installed.on', isDefault: false },
];
const NEIGHBOURS: readonly Option<boolean>[] = [
  { value: false, label: 'choices.neighbours.off', isDefault: true },
  { value: true, label: 'choices.neighbours.on', isDefault: false },
];
const LETTERS: readonly Option<boolean>[] = [
  { value: false, label: 'choices.letters.off', isDefault: true },
  { value: true, label: 'choices.letters.on', isDefault: false },
];
const ACCIDENTS: readonly Option<boolean>[] = [
  { value: false, label: 'choices.accidents.off', isDefault: true },
  { value: true, label: 'choices.accidents.on', isDefault: false },
];
const WEATHER_LIST: readonly Option<WeatherListActivity | null>[] = [
  { value: null, label: 'choices.weather.unknown', isDefault: true },
  { value: 'yes', label: 'choices.weather.yes', isDefault: false },
  { value: 'no', label: 'choices.weather.no', isDefault: false },
];
const LIMOSA_SEEN: readonly Option<boolean>[] = [
  { value: false, label: 'choices.limosaSeen.off', isDefault: true },
  { value: true, label: 'choices.limosaSeen.on', isDefault: false },
];
const CHAIN_CHECK: readonly Option<boolean>[] = [
  { value: false, label: 'choices.chainCheck.off', isDefault: true },
  { value: true, label: 'choices.chainCheck.on', isDefault: false },
];
const WEATHER_ABSENCES: readonly Option<boolean>[] = [
  { value: false, label: 'choices.weatherAbsences.off', isDefault: true },
  { value: true, label: 'choices.weatherAbsences.on', isDefault: false },
];
const ASBESTOS_CHECK: readonly Option<boolean>[] = [
  { value: false, label: 'choices.asbestosCheck.off', isDefault: true },
  { value: true, label: 'choices.asbestosCheck.on', isDefault: false },
];
/** Registers the company switches on whole, one card each. */
const REGISTERS = [
  { field: 'maintenanceRegister', key: 'maintenance', link: '/maintenance' },
  { field: 'energyEvidence', key: 'energy', link: '/sites' },
  { field: 'customerPayments', key: 'customerPayments', link: '/invoices/payments' },
  { field: 'bankruptcyFiles', key: 'bankruptcy', link: '/invoices/bankruptcies' },
  { field: 'renovationLoans', key: 'renovationLoans', link: '/quotations' },
  { field: 'afterSales', key: 'afterSales', link: '/after-sales' },
  { field: 'workerItems', key: 'workerItems', link: '/worker-items' },
  { field: 'officeMail', key: 'officeMail', link: '/company-papers' },
  { field: 'headcountNotice', key: 'headcount', link: '/headcount' },
  { field: 'letterMails', key: 'letterMails', link: '/quotations/follow-up' },
  { field: 'customerDefects', key: 'customerDefects', link: '/after-sales' },
  { field: 'customerDefectPhotos', key: 'customerDefectPhotos', link: '/after-sales' },
] as const;
type RegisterField = (typeof REGISTERS)[number]['field'];
const WASTE_REGISTER: readonly Option<boolean>[] = [
  { value: false, label: 'choices.wasteRegister.off', isDefault: true },
  { value: true, label: 'choices.wasteRegister.on', isDefault: false },
];
const WORKER_FIELDS: readonly Option<boolean>[] = [
  { value: false, label: 'choices.workerFields.off', isDefault: true },
  { value: true, label: 'choices.workerFields.on', isDefault: false },
];

/**
 * Company choices (ADR 0045): questions the saved law leaves open, which the company answers
 * with its accountant, social secretariat, RSZ or lawyer. Each card says the question, what the
 * law says, the default (the careful reading), who can answer it and when it last changed. Two
 * choices already live elsewhere in Settings and are shown here with a link. A choice changes
 * Flie's advice, wording and defaults; nothing here stops anyone from doing their work.
 */
@Component({
  selector: 'flie-company-choices',
  imports: [
    RouterLink,
    CompanyChoicesLetters,
    CompanyChoicesPayroll,
    CompanyChoicesPeople,
    CompanyChoicesSite,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .cards {
      display: grid;
      gap: 1rem;
    }
    @media (min-width: 64rem) {
      .cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .choice {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      min-height: 2.75rem;
    }
    .choice input {
      margin-top: 0.25rem;
      width: 1.25rem;
      height: 1.25rem;
      flex: none;
    }
    .badge {
      display: inline-block;
      margin-inline-start: 0.375rem;
      padding: 0 0.375rem;
      border: 1px solid currentColor;
      border-radius: 0.25rem;
      font-size: 0.8125rem;
    }
    dt {
      font-weight: 600;
      margin-top: 0.5rem;
    }
    dd {
      margin: 0;
    }
    .actions {
      display: grid;
      gap: 0.5rem;
      justify-items: start;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('choices.title') }}</h1>
        <p class="muted">{{ i18n.t('choices.intro') }}</p>
        <p>
          <a routerLink="/settings">{{ i18n.t('choices.back') }}</a>
        </p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (stored(); as stored) {
        <form class="cards" (submit)="$event.preventDefault(); save()">
          <section class="card" aria-labelledby="choice-counting">
            <h2 id="choice-counting">{{ i18n.t('choices.counting.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.counting.question') }}</legend>
              @for (option of counting; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="subcontractorCounting"
                    [value]="option.value"
                    [checked]="draftCounting() === option.value"
                    (change)="draftCounting.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.counting.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.counting.who') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('subcontractorCounting') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-agency">
            <h2 id="choice-agency">{{ i18n.t('choices.agency.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.agency.question') }}</legend>
              @for (option of agency; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="agencyAttendance"
                    [value]="option.value"
                    [checked]="draftAgency() === option.value"
                    (change)="draftAgency.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.agency.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.agency.who') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('agencyAttendance') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-withholding">
            <h2 id="choice-withholding">{{ i18n.t('choices.withholding.title') }}</h2>
            <p>{{ i18n.t('choices.withholding.question') }}</p>
            <div class="field">
              <label class="field-label" for="withholding-years">{{
                i18n.t('choices.withholding.years')
              }}</label>
              <input
                id="withholding-years"
                type="number"
                min="1"
                max="30"
                required
                aria-describedby="withholding-years-hint withholding-years-effect"
                [value]="draftYears()"
                (input)="draftYears.set(+$any($event.target).value)"
              />
              <span id="withholding-years-hint" class="muted small">{{
                i18n.t('choices.withholding.yearsHint')
              }}</span>
            </div>
            <p id="withholding-years-effect" class="muted small" data-withholding-rule>
              @if (validYears(draftYears())) {
                {{ i18n.t('choices.withholding.rule', { years: draftYears() }) }}
              }
              @if (retentionEffect(); as effect) {
                <strong data-withholding-effect>{{ effect }}</strong>
              }
            </p>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.withholding.evidence') }}</legend>
              @for (option of evidence; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="withholdingEvidence"
                    [value]="option.value"
                    [checked]="draftEvidence() === option.value"
                    (change)="draftEvidence.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.withholding.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.withholding.who') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('withholding') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-payments">
            <h2 id="choice-payments">{{ i18n.t('choices.payments.title') }}</h2>
            <p>{{ i18n.t('choices.payments.question') }}</p>
            <div class="field">
              <label class="field-label" for="payment-years">{{
                i18n.t('choices.payments.years')
              }}</label>
              <input
                id="payment-years"
                type="number"
                min="1"
                max="30"
                required
                aria-describedby="payment-years-hint payment-years-effect"
                [value]="draftPaymentYears()"
                (input)="draftPaymentYears.set(+$any($event.target).value)"
              />
              <span id="payment-years-hint" class="muted small">{{
                i18n.t('choices.withholding.yearsHint')
              }}</span>
            </div>
            <p id="payment-years-effect" class="muted small">
              @if (validYears(draftPaymentYears())) {
                {{ i18n.t('choices.payments.rule', { years: draftPaymentYears() }) }}
              }
              @if (paymentEffect(); as effect) {
                <strong data-payment-effect>{{ effect }}</strong>
              }
            </p>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.payments.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.withholding.who') }}</dd>
            </dl>
            <p>
              <a routerLink="/withholding-checks/payments">{{ i18n.t('choices.payments.link') }}</a>
            </p>
            <p class="muted small" data-changed>{{ changed('payments') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-archive">
            <h2 id="choice-archive">{{ i18n.t('choices.archive.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.archive.question') }}</legend>
              @for (option of archive; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="invoiceArchive"
                    [value]="option.value"
                    [checked]="draftArchive() === option.value"
                    (change)="draftArchive.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            @if (draftArchive()) {
              <p class="notice small" role="note" data-archive-note>
                {{ i18n.t('choices.archive.onNote') }}
              </p>
            }
            @if (stored.invoiceArchive) {
              <p class="muted small">{{ i18n.t('choices.archive.offNote') }}</p>
            }
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.archive.law') }}</dd>
              <dd>{{ i18n.t('choices.archive.where') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.archive.who') }}</dd>
            </dl>
            <p class="small">{{ i18n.t('choices.archive.export') }}</p>
            <p>
              <a routerLink="/settings/invoices" data-invoice-export>{{
                i18n.t('choices.archive.exportLink')
              }}</a>
            </p>
            <p class="muted small" data-changed>{{ changed('invoiceArchive') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-worker-fields">
            <h2 id="choice-worker-fields">{{ i18n.t('choices.workerFields.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.workerFields.question') }}</legend>
              @for (option of workerFields; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="workerInvoiceFields"
                    [value]="option.value"
                    [checked]="draftWorkerFields() === option.value"
                    (change)="draftWorkerFields.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <p class="muted small">{{ i18n.t('choices.workerFields.note') }}</p>
            <p class="muted small" data-changed>{{ changed('workerInvoiceFields') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-worker-screens">
            <h2 id="choice-worker-screens">{{ i18n.t('choices.workerScreens.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.workerScreens.question') }}</legend>
              @for (field of screenFields; track field) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [name]="field"
                    [checked]="draftScreens()[field]"
                    (change)="setScreen(field, $any($event.target).checked)"
                  />
                  <span>{{ i18n.t(screenLabel(field)) }}</span>
                </label>
              }
            </fieldset>
            <p class="muted small">{{ i18n.t('choices.workerScreens.note') }}</p>
            <p>
              <a routerLink="/settings/first-aid-card">{{
                i18n.t('choices.workerScreens.firstAidLink')
              }}</a>
            </p>
            <p class="muted small" data-changed>{{ changed('workerScreens') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-diary">
            <h2 id="choice-diary">{{ i18n.t('choices.diary.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.diary.question') }}</legend>
              <label class="choice">
                <input
                  type="checkbox"
                  name="diaryTemperature"
                  [checked]="draftTemperature()"
                  (change)="draftTemperature.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.diary.temperature') }}</span>
              </label>
            </fieldset>
            <p class="muted small">{{ i18n.t('choices.diary.note') }}</p>
            <p class="muted small" data-changed>{{ changed('diaryTemperature') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-mobility">
            <h2 id="choice-mobility">{{ i18n.t('choices.mobility.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.mobility.question') }}</legend>
              <label class="choice">
                <input
                  type="checkbox"
                  name="mobilityCount"
                  [checked]="draftMobility()"
                  (change)="draftMobility.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.mobility.count') }}</span>
              </label>
            </fieldset>
            <p class="muted small">{{ i18n.t('choices.mobility.note') }}</p>
            <p class="muted small" data-changed>{{ changed('mobilityCount') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-regional">
            <h2 id="choice-regional">{{ i18n.t('choices.regional.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.regional.question') }}</legend>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalDust"
                  [checked]="draftDust()"
                  (change)="draftDust.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.dust') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalDewatering"
                  [checked]="draftDewatering()"
                  (change)="draftDewatering.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.dewatering') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalWalloonSoil"
                  [checked]="draftWalloonSoil()"
                  (change)="draftWalloonSoil.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.walloonSoil') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalBrusselsSoil"
                  [checked]="draftBrusselsSoil()"
                  (change)="draftBrusselsSoil.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.brusselsSoil') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalFlemishSoil"
                  [checked]="draftFlemishSoil()"
                  (change)="draftFlemishSoil.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.flemishSoil') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalFlemishCrusher"
                  [checked]="draftFlemishCrusher()"
                  (change)="draftFlemishCrusher.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.flemishCrusher') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalBrusselsWaste"
                  [checked]="draftBrusselsWaste()"
                  (change)="draftBrusselsWaste.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.brusselsWaste') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalFlemishWaste"
                  [checked]="draftFlemishWaste()"
                  (change)="draftFlemishWaste.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.flemishWaste') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalWalloonWaste"
                  [checked]="draftWalloonWaste()"
                  (change)="draftWalloonWaste.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.walloonWaste') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalFinds"
                  [checked]="draftFinds()"
                  (change)="draftFinds.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.finds') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalFlemishAsbestos"
                  [checked]="draftFlemishAsbestos()"
                  (change)="draftFlemishAsbestos.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.flemishAsbestos') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalFlemishDischarge"
                  [checked]="draftFlemishDischarge()"
                  (change)="draftFlemishDischarge.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.flemishDischarge') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalBrusselsHours"
                  [checked]="draftBrusselsHours()"
                  (change)="draftBrusselsHours.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.brusselsHours') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalBrusselsDewatering"
                  [checked]="draftBrusselsDewatering()"
                  (change)="draftBrusselsDewatering.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.brusselsDewatering') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalGasProof"
                  [checked]="draftGasProof()"
                  (change)="draftGasProof.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.gasProof') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="regionalEnergyPapers"
                  [checked]="draftEnergyPapers()"
                  (change)="draftEnergyPapers.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.energyPapers') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="federalAsbestos"
                  [checked]="draftAsbestos()"
                  (change)="draftAsbestos.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.asbestos') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="federalElectricalCheck"
                  [checked]="draftElectrical()"
                  (change)="draftElectrical.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.regional.electrical') }}</span>
              </label>
            </fieldset>
            <p class="muted small">{{ i18n.t('choices.regional.note') }}</p>
            <p class="muted small" data-changed>{{ changed('regionalRules') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-economic">
            <h2 id="choice-economic">{{ i18n.t('choices.economic.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.economic.question') }}</legend>
              @for (option of noticeCount; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="economicNoticeCount"
                    [value]="option.value ?? 'unknown'"
                    [checked]="draftNoticeCount() === option.value"
                    (change)="draftNoticeCount.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            @if (draftNoticeCount() !== null) {
              <div class="field">
                <label class="field-label" for="economic-advice">{{
                  i18n.t('choices.economic.advice')
                }}</label>
                <select id="economic-advice" (change)="setAdvice($any($event.target).value)">
                  <option value="" [selected]="draftNoticeAdvice() === null">
                    {{ i18n.t('choices.economic.advice.none') }}
                  </option>
                  @for (advice of advices; track advice) {
                    <option [value]="advice" [selected]="draftNoticeAdvice() === advice">
                      {{ i18n.t(adviceLabel(advice)) }}
                    </option>
                  }
                </select>
              </div>
              <p class="notice small" role="note">{{ i18n.t('choices.economic.own') }}</p>
            }
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.economic.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.economic.who') }}</dd>
            </dl>
            <p>
              <a routerLink="/plan/economic-unemployment">{{ i18n.t('choices.economic.link') }}</a>
            </p>
            <p class="muted small" data-changed>{{ changed('economicNotice') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-ground-plans">
            <h2 id="choice-ground-plans">{{ i18n.t('choices.groundPlans.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.groundPlans.question') }}</legend>
              @for (option of plansNote; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="groundPlansNote"
                    [value]="option.value"
                    [checked]="draftPlansNote() === option.value"
                    (change)="draftPlansNote.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.groundPlans.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('groundPlansNote') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-equipment">
            <h2 id="choice-equipment">{{ i18n.t('equipment.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.equipment.question') }}</legend>
              @for (option of equipment; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="equipmentRegister"
                    [value]="option.value"
                    [checked]="draftEquipment() === option.value"
                    (change)="draftEquipment.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <p class="muted small">{{ i18n.t('choices.equipment.note') }}</p>
            @if (stored.equipmentRegister) {
              <p>
                <a routerLink="/equipment-inspections">{{ i18n.t('choices.equipment.link') }}</a>
              </p>
            }
            <p class="muted small" data-changed>{{ changed('equipmentRegister') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-accidents">
            <h2 id="choice-accidents">{{ i18n.t('accidents.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.accidents.question') }}</legend>
              @for (option of accidents; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="accidentLog"
                    [value]="option.value"
                    [checked]="draftAccidents() === option.value"
                    (change)="draftAccidents.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <p class="notice small" role="note">{{ i18n.t('choices.accidents.note') }}</p>
            <div class="field">
              <label class="field-label" for="accident-years">{{
                i18n.t('choices.accidents.years')
              }}</label>
              <input
                id="accident-years"
                type="number"
                min="1"
                max="30"
                required
                aria-describedby="accident-years-hint"
                [value]="draftAccidentYears()"
                (input)="draftAccidentYears.set(+$any($event.target).value)"
              />
              <span id="accident-years-hint" class="muted small">{{
                i18n.t('choices.accidents.yearsHint')
              }}</span>
            </div>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.accidents.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.accidents.who') }}</dd>
            </dl>
            @if (stored.accidentLog) {
              <p>
                <a routerLink="/accidents">{{ i18n.t('choices.accidents.link') }}</a>
              </p>
            }
            <p class="muted small" data-changed>{{ changed('accidentLog') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-installed">
            <h2 id="choice-installed">{{ i18n.t('choices.installed.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.installed.question') }}</legend>
              @for (option of installerNotices; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="installerNotices"
                    [value]="option.value"
                    [checked]="draftInstaller() === option.value"
                    (change)="draftInstaller.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <p class="notice small" role="note">{{ i18n.t('choices.installed.note') }}</p>
            <div class="field">
              <label class="field-label" for="installer-years">{{
                i18n.t('choices.installed.years')
              }}</label>
              <input
                id="installer-years"
                type="number"
                min="1"
                max="30"
                required
                aria-describedby="installer-years-hint"
                [value]="draftInstallerYears()"
                (input)="draftInstallerYears.set(+$any($event.target).value)"
              />
              <span id="installer-years-hint" class="muted small">{{
                i18n.t('choices.installed.yearsHint')
              }}</span>
            </div>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.installed.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.installed.who') }}</dd>
            </dl>
            @if (stored.installerNotices) {
              <p>
                <a routerLink="/installer-notices">{{ i18n.t('choices.installed.link') }}</a>
              </p>
            }
            <p class="muted small" data-changed>{{ changed('installerNotices') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-neighbours">
            <h2 id="choice-neighbours">{{ i18n.t('choices.neighbours.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.neighbours.question') }}</legend>
              @for (option of neighbours; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="neighbourPhotos"
                    [value]="option.value"
                    [checked]="draftNeighbourPhotos() === option.value"
                    (change)="draftNeighbourPhotos.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <p class="notice small" role="note">{{ i18n.t('choices.neighbours.note') }}</p>
            <div class="field">
              <label class="field-label" for="neighbour-photo-years">{{
                i18n.t('choices.neighbours.neighbourPhotoYears')
              }}</label>
              <input
                id="neighbour-photo-years"
                type="number"
                min="1"
                max="30"
                required
                aria-describedby="neighbour-photo-years-hint"
                [value]="draftNeighbourPhotoYears()"
                (input)="draftNeighbourPhotoYears.set(+$any($event.target).value)"
              />
              <span id="neighbour-photo-years-hint" class="muted small">{{
                i18n.t('choices.neighbours.neighbourPhotoYearsHint')
              }}</span>
            </div>
            <label class="choice">
              <input
                type="checkbox"
                name="neighbourInteriors"
                [checked]="draftNeighbourInteriors()"
                (change)="draftNeighbourInteriors.set($any($event.target).checked)"
              />
              <span>{{ i18n.t('choices.neighbours.neighbourInteriors') }}</span>
            </label>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.neighbours.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.neighbours.who') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('neighbourPhotos') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-letters">
            <h2 id="choice-letters">{{ i18n.t('choices.letters.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.letters.question') }}</legend>
              @for (option of letters; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="vehicleLetters"
                    [value]="option.value"
                    [checked]="draftVehicleLetters() === option.value"
                    (change)="draftVehicleLetters.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <p class="notice small" role="note">{{ i18n.t('choices.letters.note') }}</p>
            <div class="field">
              <label class="field-label" for="vehicle-letter-days">{{
                i18n.t('choices.letters.vehicleLetterDays')
              }}</label>
              <input
                id="vehicle-letter-days"
                type="number"
                min="30"
                max="365"
                required
                aria-describedby="vehicle-letter-days-hint"
                [value]="draftVehicleLetterDays()"
                (input)="draftVehicleLetterDays.set(+$any($event.target).value)"
              />
              <span id="vehicle-letter-days-hint" class="muted small">{{
                i18n.t('choices.letters.vehicleLetterDaysHint')
              }}</span>
            </div>
            <div class="field">
              <label class="field-label" for="vehicle-letter-years">{{
                i18n.t('choices.letters.vehicleLetterYears')
              }}</label>
              <input
                id="vehicle-letter-years"
                type="number"
                min="1"
                max="3"
                required
                aria-describedby="vehicle-letter-years-hint"
                [value]="draftVehicleLetterYears()"
                (input)="draftVehicleLetterYears.set(+$any($event.target).value)"
              />
              <span id="vehicle-letter-years-hint" class="muted small">{{
                i18n.t('choices.letters.vehicleLetterYearsHint')
              }}</span>
            </div>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.letters.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.letters.who') }}</dd>
            </dl>
            @if (stored.vehicleLetters) {
              <p>
                <a routerLink="/vehicle-letters">{{ i18n.t('choices.letters.link') }}</a>
              </p>
            }
            <p class="muted small" data-changed>{{ changed('vehicleLetters') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-weather">
            <h2 id="choice-weather">{{ i18n.t('choices.weather.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.weather.question') }}</legend>
              @for (option of weatherList; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="weatherListActivity"
                    [value]="option.value ?? 'unknown'"
                    [checked]="draftWeatherList() === option.value"
                    (change)="draftWeatherList.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.weather.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.weather.who') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('weatherList') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-limosa-seen">
            <h2 id="choice-limosa-seen">{{ i18n.t('choices.limosaSeen.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.limosaSeen.question') }}</legend>
              @for (option of limosaSeen; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="limosaSeen"
                    [value]="option.value"
                    [checked]="draftLimosaSeen() === option.value"
                    (change)="draftLimosaSeen.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
              <dd>{{ i18n.t('choices.limosaSeen.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.limosaSeen.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('limosaSeen') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-chain-check">
            <h2 id="choice-chain-check">{{ i18n.t('choices.chainCheck.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.chainCheck.question') }}</legend>
              @for (option of chainCheck; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="chainCheck"
                    [value]="option.value"
                    [checked]="draftChainCheck() === option.value"
                    (change)="draftChainCheck.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.chainCheck.shown') }}</dt>
              <dd>{{ i18n.t('choices.chainCheck.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.chainCheck.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('chainCheck') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-weather-absences">
            <h2 id="choice-weather-absences">{{ i18n.t('choices.weatherAbsences.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.weatherAbsences.question') }}</legend>
              @for (option of weatherAbsences; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="weatherAbsences"
                    [value]="option.value"
                    [checked]="draftWeatherAbsences() === option.value"
                    (change)="draftWeatherAbsences.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
              <dd>{{ i18n.t('choices.weatherAbsences.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.weatherAbsences.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('weatherAbsences') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-asbestos-check">
            <h2 id="choice-asbestos-check">{{ i18n.t('choices.asbestosCheck.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.asbestosCheck.question') }}</legend>
              @for (option of asbestosCheck; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="asbestosCheck"
                    [value]="option.value"
                    [checked]="draftAsbestosCheck() === option.value"
                    (change)="draftAsbestosCheck.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.chainCheck.shown') }}</dt>
              <dd>{{ i18n.t('choices.asbestosCheck.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.asbestosCheck.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('asbestosCheck') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-pay-records">
            <h2 id="choice-pay-records">{{ i18n.t('choices.payRecords.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.payRecords.question') }}</legend>
              <label class="choice">
                <input
                  type="checkbox"
                  name="paySpecialWork"
                  [checked]="draftSpecialWork()"
                  (change)="draftSpecialWork.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.payRecords.special') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="payShiftHours"
                  [checked]="draftShiftHours()"
                  (change)="draftShiftHours.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.payRecords.shifts') }}</span>
              </label>
              <label class="choice">
                <input
                  type="checkbox"
                  name="payOwnTools"
                  [checked]="draftOwnTools()"
                  (change)="draftOwnTools.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.payRecords.tools') }}</span>
              </label>
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
              <dd>{{ i18n.t('choices.payRecords.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.payRecords.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('payRecords') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-privacy-log">
            <h2 id="choice-privacy-log">{{ i18n.t('choices.privacyLog.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.privacyLog.question') }}</legend>
              <label class="choice">
                <input
                  type="checkbox"
                  name="privacyLog"
                  [checked]="draftPrivacyLog()"
                  (change)="draftPrivacyLog.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('choices.privacyLog.on') }}</span>
              </label>
            </fieldset>
            <div class="field">
              <label class="field-label" for="privacy-log-years">{{
                i18n.t('choices.privacyLog.years')
              }}</label>
              <input
                id="privacy-log-years"
                type="number"
                min="1"
                max="30"
                required
                aria-describedby="privacy-log-years-hint"
                [value]="draftPrivacyLogYears()"
                (input)="draftPrivacyLogYears.set(+$any($event.target).value)"
              />
              <span id="privacy-log-years-hint" class="muted small">{{
                i18n.t('choices.privacyLog.yearsHint')
              }}</span>
            </div>
            <dl>
              <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
              <dd>{{ i18n.t('choices.privacyLog.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.privacyLog.law') }}</dd>
            </dl>
            @if (stored.privacyLog) {
              <p>
                <a routerLink="/settings/privacy-log">{{ i18n.t('privacyLog.title') }}</a>
              </p>
            }
            <p class="muted small" data-changed>{{ changed('privacyLog') }}</p>
          </section>

          @for (register of registers; track register.field) {
            <section class="card" [attr.aria-labelledby]="'choice-' + register.key">
              <h2 [id]="'choice-' + register.key">
                {{ i18n.t(registerKey(register.key, 'title')) }}
              </h2>
              <fieldset>
                <legend class="field-label">
                  {{ i18n.t(registerKey(register.key, 'question')) }}
                </legend>
                @for (on of [false, true]; track on) {
                  <label class="choice">
                    <input
                      type="radio"
                      [name]="register.field"
                      [value]="on"
                      [checked]="draftRegisters()[register.field] === on"
                      (change)="setRegister(register.field, on)"
                    />
                    <span
                      >{{ i18n.t(registerKey(register.key, on ? 'on' : 'off')) }}
                      @if (!on) {
                        <span class="badge">{{ i18n.t('choices.default') }}</span>
                      }
                    </span>
                  </label>
                }
              </fieldset>
              @if (register.field === 'afterSales') {
                <div class="field">
                  <label class="field-label" for="after-sales-years">{{
                    i18n.t('choices.afterSales.years')
                  }}</label>
                  <input
                    id="after-sales-years"
                    type="number"
                    min="1"
                    max="11"
                    required
                    aria-describedby="after-sales-years-hint"
                    [value]="draftAfterSalesYears()"
                    (input)="draftAfterSalesYears.set(+$any($event.target).value)"
                  />
                  <span id="after-sales-years-hint" class="muted small">{{
                    i18n.t('choices.afterSales.yearsHint')
                  }}</span>
                </div>
              }
              <dl>
                <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
                <dd>{{ i18n.t(registerKey(register.key, 'what')) }}</dd>
                <dt>{{ i18n.t('choices.law') }}</dt>
                <dd>{{ i18n.t(registerKey(register.key, 'law')) }}</dd>
              </dl>
              @if (stored[register.field]) {
                <p>
                  <a [routerLink]="register.link">{{
                    i18n.t(registerKey(register.key, 'link'))
                  }}</a>
                </p>
              }
              <p class="muted small" data-changed>{{ changed(register.field) }}</p>
            </section>
          }

          <flie-company-choices-payroll [stored]="stored" [changed]="changedOf" />
          <flie-company-choices-people [stored]="stored" [changed]="changedOf" />
          <flie-company-choices-letters [stored]="stored" [changed]="changedOf" />
          <flie-company-choices-site [stored]="stored" [changed]="changedOf" />

          <section class="card" aria-labelledby="choice-waste-register">
            <h2 id="choice-waste-register">{{ i18n.t('choices.wasteRegister.title') }}</h2>
            <fieldset>
              <legend class="field-label">{{ i18n.t('choices.wasteRegister.question') }}</legend>
              @for (option of wasteRegister; track option.value) {
                <label class="choice">
                  <input
                    type="radio"
                    name="wasteRegister"
                    [value]="option.value"
                    [checked]="draftWasteRegister() === option.value"
                    (change)="draftWasteRegister.set(option.value)"
                  />
                  <span
                    >{{ i18n.t(option.label) }}
                    @if (option.isDefault) {
                      <span class="badge">{{ i18n.t('choices.default') }}</span>
                    }
                  </span>
                </label>
              }
            </fieldset>
            <dl>
              <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
              <dd>{{ i18n.t('choices.wasteRegister.what') }}</dd>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.wasteRegister.law') }}</dd>
            </dl>
            <p class="muted small" data-changed>{{ changed('wasteRegister') }}</p>
          </section>

          <section class="card" aria-labelledby="choice-receipts">
            <h2 id="choice-receipts">{{ i18n.t('choices.receipts.title') }}</h2>
            <p>{{ i18n.t('choices.receipts.question') }}</p>
            @if (receiptYears(); as years) {
              <p data-current>{{ i18n.t('choices.receipts.current', { years }) }}</p>
            }
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.receipts.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.receipts.who') }}</dd>
            </dl>
            <p>
              <a routerLink="/settings">{{ i18n.t('choices.receipts.link') }}</a>
            </p>
          </section>

          <section class="card" aria-labelledby="choice-payroll">
            <h2 id="choice-payroll">{{ i18n.t('choices.payroll.title') }}</h2>
            <p>{{ i18n.t('choices.payroll.question') }}</p>
            @if (payrollChoice(); as choice) {
              <p data-current>
                {{ i18n.t('choices.payroll.current', { choice: i18n.t(payrollKey(choice)) }) }}
              </p>
            }
            <dl>
              <dt>{{ i18n.t('choices.law') }}</dt>
              <dd>{{ i18n.t('choices.payroll.law') }}</dd>
              <dt>{{ i18n.t('choices.who') }}</dt>
              <dd>{{ i18n.t('choices.payroll.who') }}</dd>
            </dl>
            <p>
              <a routerLink="/settings">{{ i18n.t('choices.payroll.link') }}</a>
            </p>
          </section>

          <div class="actions">
            @if (message(); as message) {
              <p
                class="notice"
                [class.notice-error]="message.error"
                [attr.role]="message.error ? 'alert' : 'status'"
              >
                {{ message.text }}
              </p>
            }
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !valid()">
              {{ busy() ? i18n.t('common.saving') : i18n.t('choices.save') }}
            </button>
          </div>
        </form>
      }
    </div>
  `,
})
export class CompanyChoicesPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly counting = COUNTING;
  protected readonly agency = AGENCY;
  protected readonly evidence = EVIDENCE;
  protected readonly archive = ARCHIVE;
  protected readonly workerFields = WORKER_FIELDS;
  protected readonly screenFields = WORKER_SCREEN_FIELDS;
  protected readonly noticeCount = NOTICE_COUNT;
  protected readonly equipment = EQUIPMENT;
  protected readonly accidents = ACCIDENTS;
  protected readonly installerNotices = INSTALLER_NOTICES;
  protected readonly letters = LETTERS;
  protected readonly neighbours = NEIGHBOURS;
  protected readonly advices = ADVICES;
  protected readonly plansNote = PLANS_NOTE;
  protected readonly weatherList = WEATHER_LIST;
  protected readonly limosaSeen = LIMOSA_SEEN;
  protected readonly chainCheck = CHAIN_CHECK;
  protected readonly weatherAbsences = WEATHER_ABSENCES;
  protected readonly asbestosCheck = ASBESTOS_CHECK;
  protected readonly registers = REGISTERS;
  protected readonly wasteRegister = WASTE_REGISTER;

  protected readonly stored = signal<CompanyChoices | null>(null);
  protected readonly draftCounting = signal<SubcontractorCounting>('every-level');
  protected readonly draftAgency = signal<AgencyAttendance>('rsz-service');
  protected readonly draftYears = signal(7);
  protected readonly draftEvidence = signal<WithholdingEvidence>('optional');
  protected readonly draftPaymentYears = signal(7);
  protected readonly draftArchive = signal(false);
  protected readonly draftWorkerFields = signal(false);
  protected readonly draftScreens = signal<WorkerScreenValues>(NO_SCREENS);
  protected readonly draftTemperature = signal(false);
  protected readonly draftMobility = signal(false);
  protected readonly draftDust = signal(true);
  protected readonly draftDewatering = signal(false);
  protected readonly draftWalloonSoil = signal(false);
  protected readonly draftBrusselsSoil = signal(false);
  protected readonly draftFlemishSoil = signal(false);
  protected readonly draftFlemishCrusher = signal(false);
  protected readonly draftGasProof = signal(false);
  protected readonly draftAsbestos = signal(false);
  protected readonly draftElectrical = signal(false);
  protected readonly draftBrusselsWaste = signal(false);
  protected readonly draftFlemishWaste = signal(false);
  protected readonly draftWalloonWaste = signal(false);
  protected readonly draftFinds = signal(false);
  protected readonly draftFlemishAsbestos = signal(false);
  protected readonly draftFlemishDischarge = signal(false);
  protected readonly draftBrusselsHours = signal(false);
  protected readonly draftBrusselsDewatering = signal(false);
  protected readonly draftEnergyPapers = signal(false);
  protected readonly draftNoticeCount = signal<EconomicNoticeCount | null>(null);
  protected readonly draftNoticeAdvice = signal<ChoiceAdvice | null>(null);
  protected readonly draftPlansNote = signal(true);
  protected readonly draftEquipment = signal(false);
  protected readonly draftAccidents = signal(false);
  protected readonly draftAccidentYears = signal(10);
  protected readonly draftInstaller = signal(false);
  protected readonly draftInstallerYears = signal(5);
  protected readonly draftNeighbourPhotos = signal(false);
  protected readonly draftNeighbourPhotoYears = signal(5);
  protected readonly draftNeighbourInteriors = signal(false);
  protected readonly draftVehicleLetters = signal(false);
  protected readonly draftVehicleLetterDays = signal(90);
  protected readonly draftVehicleLetterYears = signal(3);
  protected readonly draftWeatherList = signal<WeatherListActivity | null>(null);
  protected readonly draftLimosaSeen = signal(false);
  protected readonly draftChainCheck = signal(false);
  protected readonly draftWeatherAbsences = signal(false);
  protected readonly draftAsbestosCheck = signal(false);
  protected readonly draftSpecialWork = signal(false);
  protected readonly draftShiftHours = signal(false);
  protected readonly draftOwnTools = signal(false);
  protected readonly draftPrivacyLog = signal(false);
  protected readonly draftPrivacyLogYears = signal(5);
  protected readonly draftAfterSalesYears = signal(10);
  protected readonly draftRegisters = signal<Readonly<Record<RegisterField, boolean>>>({
    maintenanceRegister: false,
    energyEvidence: false,
    customerPayments: false,
    bankruptcyFiles: false,
    renovationLoans: false,
    afterSales: false,
    workerItems: false,
    officeMail: false,
    headcountNotice: false,
    letterMails: false,
    customerDefects: false,
    customerDefectPhotos: false,
  });
  protected readonly draftWasteRegister = signal(false);
  protected readonly receiptYears = signal<number | null>(null);
  protected readonly payrollChoice = signal<AgencyPayrollChoice | null>(null);
  /** What the next nightly run would delete with each number of years (administrators only). */
  protected readonly retention = signal<WithholdingRetentionPreview | null>(null);
  /** Advice under the years: how many checks the next run would delete with the years typed. */
  protected readonly retentionEffect = computed<string | null>(() => {
    const preview = this.retention();
    const years = this.draftYears();
    if (preview === null || !this.validYears(years)) return null;
    const count = preview.deletable[years - 1];
    if (count === undefined) return null;
    const year = Number(preview.today.slice(0, 4)) - years;
    if (count === 0) return this.i18n.t('choices.withholding.deletesNone', { years });
    return count === 1
      ? this.i18n.t('choices.withholding.deletesOne', { years, year })
      : this.i18n.t('choices.withholding.deletesMany', { years, year, count });
  });
  /** The same for payments recorded by hand. */
  protected readonly paymentRetention = signal<WithholdingRetentionPreview | null>(null);
  protected readonly paymentEffect = computed<string | null>(() => {
    const preview = this.paymentRetention();
    const years = this.draftPaymentYears();
    const count = preview?.deletable[years - 1];
    if (preview === null || count === undefined) return null;
    const year = Number(preview.today.slice(0, 4)) - years;
    return count === 0
      ? this.i18n.t('choices.payments.deletesNone', { years })
      : this.i18n.t('choices.payments.deletes', { years, year, count });
  });
  private readonly payrollCards = viewChild(CompanyChoicesPayroll);
  private readonly peopleCards = viewChild(CompanyChoicesPeople);
  private readonly letterCards = viewChild(CompanyChoicesLetters);
  private readonly siteCards = viewChild(CompanyChoicesSite);
  protected readonly changedOf = (card: ChoiceCard): string => this.changed(card);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly valid = computed(
    () =>
      this.validYears(this.draftYears()) &&
      this.validYears(this.draftPaymentYears()) &&
      this.validYears(this.draftAccidentYears()) &&
      this.validYears(this.draftPrivacyLogYears()) &&
      this.within(this.draftAfterSalesYears(), 1, 11) &&
      (this.payrollCards()?.valid() ?? true) &&
      (this.peopleCards()?.valid() ?? true) &&
      (this.letterCards()?.valid() ?? true) &&
      (this.siteCards()?.valid() ?? true) &&
      this.validYears(this.draftInstallerYears()) &&
      this.within(this.draftVehicleLetterDays(), 30, 365) &&
      this.within(this.draftVehicleLetterYears(), 1, 3) &&
      this.within(this.draftNeighbourPhotoYears(), 1, 30),
  );

  ngOnInit(): void {
    void this.load();
    // The two choices that live elsewhere in Settings, shown here; each fails on its own.
    void this.api
      .get<{ receiptYears: number }>('/retention-policy')
      .then((policy) => {
        this.receiptYears.set(policy.receiptYears);
      })
      .catch(() => undefined);
    // Administrators only: a supervisor is refused and sees the card without the count.
    void this.api
      .get<WithholdingRetentionPreview>('/withholding-check-retention')
      .then((preview) => {
        this.retention.set(preview);
      })
      .catch(() => undefined);
    void this.api
      .get<WithholdingRetentionPreview>('/counterparty-payment-retention')
      .then((preview) => {
        this.paymentRetention.set(preview);
      })
      .catch(() => undefined);
    void this.api
      .get<{ agencyWorkers: AgencyPayrollChoice }>('/payroll-policy')
      .then((policy) => {
        this.payrollChoice.set(policy.agencyWorkers);
      })
      .catch(() => undefined);
  }

  protected validYears(years: number): boolean {
    return this.within(years, 1, 30);
  }

  protected within(value: number, min: number, max: number): boolean {
    return Number.isInteger(value) && value >= min && value <= max;
  }

  protected payrollKey(choice: AgencyPayrollChoice): MessageKey {
    return `payrollSettings.choice.${choice}`;
  }

  protected adviceLabel(advice: ChoiceAdvice): MessageKey {
    return `choices.economic.advice.${advice}`;
  }

  protected setAdvice(value: string): void {
    this.draftNoticeAdvice.set(ADVICES.find((advice) => advice === value) ?? null);
  }

  protected screenLabel(field: WorkerScreenField): MessageKey {
    return SCREEN_LABELS[field];
  }

  protected registerKey(
    key: (typeof REGISTERS)[number]['key'],
    part: 'title' | 'question' | 'on' | 'off' | 'what' | 'law' | 'link',
  ): MessageKey {
    return `choices.${key}.${part}`;
  }

  protected setRegister(field: RegisterField, on: boolean): void {
    this.draftRegisters.update((registers) => ({ ...registers, [field]: on }));
  }

  protected setScreen(field: WorkerScreenField, on: boolean): void {
    this.draftScreens.update((screens) => ({ ...screens, [field]: on }));
  }

  /** When a card last changed and by whom, or that it still has its default. */
  protected changed(card: ChoiceCard): string {
    // `?? null` also covers a card an older server does not send yet.
    const change = this.stored()?.changes[card] ?? null;
    if (change === null) return this.i18n.t('choices.neverChanged');
    const when = new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(change.at));
    return change.byName === null
      ? this.i18n.t('choices.changedNoName', { when })
      : this.i18n.t('choices.changed', { when, name: change.byName });
  }

  private show(choices: CompanyChoices): void {
    this.stored.set(choices);
    this.draftCounting.set(choices.subcontractorCounting);
    this.draftAgency.set(choices.agencyAttendance);
    this.draftYears.set(choices.withholdingYears);
    this.draftEvidence.set(choices.withholdingEvidence);
    this.draftPaymentYears.set(choices.paymentYears ?? 7);
    this.draftArchive.set(choices.invoiceArchive);
    this.draftWorkerFields.set(choices.workerInvoiceFields);
    this.draftScreens.set(
      Object.fromEntries(
        WORKER_SCREEN_FIELDS.map((field) => [field, choices[field] === true]),
      ) as WorkerScreenValues,
    );
    this.draftTemperature.set(choices.diaryTemperature === true);
    this.draftMobility.set(choices.mobilityCount === true);
    this.draftDust.set(choices.regionalDust ?? true);
    this.draftDewatering.set(choices.regionalDewatering === true);
    this.draftWalloonSoil.set(choices.regionalWalloonSoil === true);
    this.draftBrusselsSoil.set(choices.regionalBrusselsSoil === true);
    this.draftFlemishSoil.set(choices.regionalFlemishSoil === true);
    this.draftFlemishCrusher.set(choices.regionalFlemishCrusher === true);
    this.draftGasProof.set(choices.regionalGasProof === true);
    this.draftAsbestos.set(choices.federalAsbestos === true);
    this.draftElectrical.set(choices.federalElectricalCheck === true);
    this.draftBrusselsWaste.set(choices.regionalBrusselsWaste === true);
    this.draftFlemishWaste.set(choices.regionalFlemishWaste === true);
    this.draftWalloonWaste.set(choices.regionalWalloonWaste === true);
    this.draftFinds.set(choices.regionalFinds === true);
    this.draftFlemishAsbestos.set(choices.regionalFlemishAsbestos === true);
    this.draftFlemishDischarge.set(choices.regionalFlemishDischarge === true);
    this.draftBrusselsHours.set(choices.regionalBrusselsHours === true);
    this.draftBrusselsDewatering.set(choices.regionalBrusselsDewatering === true);
    this.draftEnergyPapers.set(choices.regionalEnergyPapers === true);
    this.draftNoticeCount.set(choices.economicNoticeCount ?? null);
    this.draftNoticeAdvice.set(choices.economicNoticeAdvice ?? null);
    this.draftPlansNote.set(choices.groundPlansNote ?? true);
    this.draftEquipment.set(choices.equipmentRegister ?? false);
    this.draftAccidents.set(choices.accidentLog ?? false);
    this.draftAccidentYears.set(choices.accidentYears ?? 10);
    this.draftInstaller.set(choices.installerNotices ?? false);
    this.draftInstallerYears.set(choices.installerNoticeYears ?? 5);
    this.draftNeighbourPhotos.set(choices.neighbourPhotos ?? false);
    this.draftNeighbourPhotoYears.set(choices.neighbourPhotoYears ?? 5);
    this.draftNeighbourInteriors.set(choices.neighbourInteriors ?? false);
    this.draftVehicleLetters.set(choices.vehicleLetters ?? false);
    this.draftVehicleLetterDays.set(choices.vehicleLetterDays ?? 90);
    this.draftVehicleLetterYears.set(choices.vehicleLetterYears ?? 3);
    this.draftWeatherList.set(choices.weatherListActivity ?? null);
    this.draftLimosaSeen.set(choices.limosaSeen ?? false);
    this.draftChainCheck.set(choices.chainCheck ?? false);
    this.draftWeatherAbsences.set(choices.weatherAbsences ?? false);
    this.draftAsbestosCheck.set(choices.asbestosCheck ?? false);
    this.draftSpecialWork.set(choices.paySpecialWork ?? false);
    this.draftShiftHours.set(choices.payShiftHours ?? false);
    this.draftOwnTools.set(choices.payOwnTools ?? false);
    this.draftPrivacyLog.set(choices.privacyLog ?? false);
    this.draftPrivacyLogYears.set(choices.privacyLogYears ?? 5);
    this.draftRegisters.set({
      maintenanceRegister: choices.maintenanceRegister ?? false,
      energyEvidence: choices.energyEvidence ?? false,
      customerPayments: choices.customerPayments ?? false,
      bankruptcyFiles: choices.bankruptcyFiles ?? false,
      renovationLoans: choices.renovationLoans ?? false,
      afterSales: choices.afterSales ?? false,
      workerItems: choices.workerItems ?? false,
      officeMail: choices.officeMail ?? false,
      headcountNotice: choices.headcountNotice ?? false,
      letterMails: choices.letterMails ?? false,
      customerDefects: choices.customerDefects ?? false,
      customerDefectPhotos: choices.customerDefectPhotos ?? false,
    });
    this.draftAfterSalesYears.set(choices.afterSalesYears ?? 10);
    this.draftWasteRegister.set(choices.wasteRegister ?? false);
  }

  private text(error: unknown): string {
    return this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<CompanyChoices>('/company-choices'));
    } catch (error: unknown) {
      this.error.set(this.text(error));
    }
  }

  protected async save(): Promise<void> {
    const current = this.stored();
    if (current === null || !this.valid()) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      this.show(
        await this.api.send<CompanyChoices>('PUT', '/company-choices', {
          subcontractorCounting: this.draftCounting(),
          agencyAttendance: this.draftAgency(),
          withholdingYears: this.draftYears(),
          withholdingEvidence: this.draftEvidence(),
          paymentYears: this.draftPaymentYears(),
          invoiceArchive: this.draftArchive(),
          workerInvoiceFields: this.draftWorkerFields(),
          ...this.draftScreens(),
          economicNoticeCount: this.draftNoticeCount(),
          economicNoticeAdvice: this.draftNoticeCount() === null ? null : this.draftNoticeAdvice(),
          diaryTemperature: this.draftTemperature(),
          mobilityCount: this.draftMobility(),
          regionalDust: this.draftDust(),
          regionalDewatering: this.draftDewatering(),
          groundPlansNote: this.draftPlansNote(),
          equipmentRegister: this.draftEquipment(),
          accidentLog: this.draftAccidents(),
          accidentYears: this.draftAccidentYears(),
          installerNotices: this.draftInstaller(),
          installerNoticeYears: this.draftInstallerYears(),
          neighbourPhotos: this.draftNeighbourPhotos(),
          neighbourPhotoYears: this.draftNeighbourPhotoYears(),
          neighbourInteriors: this.draftNeighbourInteriors(),
          vehicleLetters: this.draftVehicleLetters(),
          vehicleLetterDays: this.draftVehicleLetterDays(),
          vehicleLetterYears: this.draftVehicleLetterYears(),
          weatherListActivity: this.draftWeatherList(),
          limosaSeen: this.draftLimosaSeen(),
          weatherAbsences: this.draftWeatherAbsences(),
          asbestosCheck: this.draftAsbestosCheck(),
          paySpecialWork: this.draftSpecialWork(),
          payShiftHours: this.draftShiftHours(),
          payOwnTools: this.draftOwnTools(),
          privacyLog: this.draftPrivacyLog(),
          privacyLogYears: this.draftPrivacyLogYears(),
          wasteRegister: this.draftWasteRegister(),
          regionalWalloonSoil: this.draftWalloonSoil(),
          regionalBrusselsSoil: this.draftBrusselsSoil(),
          regionalFlemishSoil: this.draftFlemishSoil(),
          regionalFlemishCrusher: this.draftFlemishCrusher(),
          regionalGasProof: this.draftGasProof(),
          federalAsbestos: this.draftAsbestos(),
          federalElectricalCheck: this.draftElectrical(),
          regionalBrusselsWaste: this.draftBrusselsWaste(),
          regionalFlemishWaste: this.draftFlemishWaste(),
          regionalWalloonWaste: this.draftWalloonWaste(),
          regionalFinds: this.draftFinds(),
          regionalFlemishAsbestos: this.draftFlemishAsbestos(),
          regionalFlemishDischarge: this.draftFlemishDischarge(),
          regionalBrusselsHours: this.draftBrusselsHours(),
          regionalBrusselsDewatering: this.draftBrusselsDewatering(),
          regionalEnergyPapers: this.draftEnergyPapers(),
          chainCheck: this.draftChainCheck(),
          ...this.draftRegisters(),
          afterSalesYears: this.draftAfterSalesYears(),
          ...this.payrollCards()?.values(),
          ...this.peopleCards()?.values(),
          ...this.letterCards()?.values(),
          ...this.siteCards()?.values(),
          version: current.version,
        }),
      );
      this.message.set({ text: this.i18n.t('choices.saved'), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.text(error), error: true });
      // Someone else saved in between: show what is stored now.
      if (error instanceof ApiError && error.status === 409) await this.load();
    } finally {
      this.busy.set(false);
    }
  }
}
