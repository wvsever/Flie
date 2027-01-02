import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { TextField } from '../shared/text-field';
import type { CompanyChoices } from './company-choices';

/** The office's registers about workers (ADRs 0141 to 0144 and 0154 to 0156) and what supervisors enter on site (ADR 0200), as the page saves them. */
export interface PeopleChoices {
  readonly sickPayList: boolean;
  readonly sickPayListYears: number;
  readonly leaveBalance: boolean;
  /** Workers see their own catch-up rest on Today (BC22, ADR 0044). */
  readonly workerCatchUp: boolean;
  /** Workers read once on Today to fill in the control card after bad weather (BC6, ADR 0091). */
  readonly weatherReturn: boolean;
  readonly trainingRecords: boolean;
  readonly apprentices: boolean;
  /** Supervisors see the day's notes at their own sites (ADR 0144 amendment). */
  readonly apprenticeSiteNotes: boolean;
  /** Supervisors enter accidents, or damage and theft, at their own sites (ADR 0200). */
  readonly siteAccidentEntry: boolean;
  readonly siteDamageEntry: boolean;
  /** Supervisors see the accepted work at their own sites, without prices (ADR 0067). */
  readonly siteQuotedWork: boolean;
  /** Phones keep the documents opened to today's sites (ADR 0188). */
  readonly keepSiteDocuments: boolean;
  /** Supervisors record hours with a supplement for their crew (ADR 0118). */
  readonly siteSupplementEntry: boolean;
  /** Supervisors record the daily travel of their crew (ADR 0077). */
  readonly siteTravelEntry: boolean;
  readonly hoursStatement: boolean;
  readonly flexiJobs: boolean;
  readonly studentContracts: boolean;
  readonly workerRequests: boolean;
  readonly dimonaReferences: boolean;
  readonly permitRenewals: boolean;
  readonly ninePointsAnswers: boolean;
  /** The outcome of a worker's health assessment, encrypted (ADR 0210). */
  readonly fitnessDecisions: boolean;
  /** Days on which a worker could not go home, encrypted (ADR 0214). */
  readonly awayStays: boolean;
  readonly wageClaims: boolean;
  /** Risky work on orders, competent people and scaffold inspections (ADR 0237). */
  readonly competentPersons: boolean;
  /** Names and contact details of the prevention advisers, encrypted (ADR 0235). */
  readonly preventionContacts: boolean;
  /** Kind, end and signing day of the company's own contracts, encrypted (ADR 0240). */
  readonly temporaryContracts: boolean;
  /** The day from which years of service count, encrypted (ADR 0241). */
  readonly longService: boolean;
  /** The days of drivers' tachograph cards (BC119, ADR 0248). */
  readonly driverCards: boolean;
  /** Workers' recorded certificate numbers on a customer's premium sheet (ADR 0211). */
  readonly premiumCertificates: boolean;
  readonly workingPartners: boolean;
  readonly companyContacts: boolean;
}
export type PeopleChoiceCard = Exclude<keyof PeopleChoices, 'sickPayListYears'>;

const CARDS: readonly { readonly card: PeopleChoiceCard; readonly link: string }[] = [
  { card: 'sickPayList', link: '/plan/sick-pay-list' },
  { card: 'leaveBalance', link: '/plan/leave-balances' },
  { card: 'workerCatchUp', link: '/plan/catch-up-rest' },
  { card: 'weatherReturn', link: '/payroll/weather-stops' },
  { card: 'trainingRecords', link: '/plan/trainings' },
  { card: 'apprentices', link: '/plan/apprentices' },
  { card: 'apprenticeSiteNotes', link: '/plan/apprentices' },
  { card: 'siteAccidentEntry', link: '/accidents' },
  { card: 'siteDamageEntry', link: '/damage-files' },
  { card: 'siteQuotedWork', link: '/quotations' },
  { card: 'keepSiteDocuments', link: '/sites' },
  { card: 'siteSupplementEntry', link: '/payroll/supplement-hours' },
  { card: 'siteTravelEntry', link: '/payroll/travel-days' },
  { card: 'hoursStatement', link: '/payroll/hours-statement' },
  { card: 'flexiJobs', link: '/plan/flexi-jobs' },
  { card: 'studentContracts', link: '/plan/student-contracts' },
  { card: 'workerRequests', link: '/plan/worker-requests' },
  { card: 'dimonaReferences', link: '/dossier' },
  { card: 'permitRenewals', link: '/dossier' },
  { card: 'ninePointsAnswers', link: '/workers' },
  { card: 'fitnessDecisions', link: '/dossier' },
  { card: 'awayStays', link: '/payroll/away-from-home' },
  { card: 'wageClaims', link: '/payroll/wage-claims' },
  { card: 'competentPersons', link: '/settings/competent-persons' },
  { card: 'preventionContacts', link: '/settings/prevention-notice' },
  { card: 'temporaryContracts', link: '/plan/temporary-contracts' },
  { card: 'longService', link: '/plan/long-service' },
  { card: 'driverCards', link: '/tachographs' },
  { card: 'premiumCertificates', link: '/invoices' },
  { card: 'workingPartners', link: '/dossier' },
  { card: 'companyContacts', link: '/dossier' },
];

/**
 * Cards of Company choices (ADR 0045), each off until an administrator turns it on: the sick-pay
 * list, yearly leave, catch-up rest and the control card on Today, trainings, apprentices, flexi-jobs, student contracts and
 * written requests, and what supervisors may enter or see on site. The page reads `values()` when it saves.
 */
@Component({
  selector: 'flie-company-choices-people',
  imports: [RouterLink, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: contents;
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
  `,
  template: `
    @for (one of cards; track one.card) {
      <section class="card" [attr.aria-labelledby]="'choice-' + one.card">
        <h2 [id]="'choice-' + one.card">{{ i18n.t(key(one.card, 'title')) }}</h2>
        <fieldset>
          <legend class="field-label">{{ i18n.t(key(one.card, 'question')) }}</legend>
          @for (on of [false, true]; track on) {
            <label class="choice">
              <input
                type="radio"
                [name]="one.card"
                [value]="on"
                [checked]="draft()[one.card] === on"
                (change)="set(one.card, on)"
              />
              <span
                >{{ i18n.t(on ? key(one.card, 'on') : 'choices.people.off') }}
                @if (!on) {
                  <span class="badge">{{ i18n.t('choices.default') }}</span>
                }
              </span>
            </label>
          }
        </fieldset>
        @if (one.card === 'sickPayList' && (draft().sickPayList || stored().sickPayList)) {
          <flie-text-field
            fieldId="sick-pay-list-years"
            type="number"
            min="1"
            max="10"
            [label]="i18n.t('choices.sickPayList.years')"
            [hint]="i18n.t('choices.sickPayList.yearsHint')"
            [required]="true"
            [value]="years()"
            (valueChange)="years.set($event)"
          />
        }
        <dl>
          <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
          <dd>{{ i18n.t(key(one.card, 'what')) }}</dd>
          <dt>{{ i18n.t('choices.law') }}</dt>
          <dd>{{ i18n.t(key(one.card, 'law')) }}</dd>
        </dl>
        @if (stored()[one.card]) {
          <p>
            <a [routerLink]="one.link">{{ i18n.t(key(one.card, 'link')) }}</a>
          </p>
        }
        <p class="muted small" data-changed>{{ changed()(one.card) }}</p>
      </section>
    }
  `,
})
export class CompanyChoicesPeople {
  protected readonly i18n = inject(I18n);
  readonly stored = input.required<CompanyChoices>();
  /** The page's own line on when a card last changed. */
  readonly changed = input.required<(card: PeopleChoiceCard) => string>();
  protected readonly cards = CARDS;
  /** What the form shows; it starts again from what is stored whenever that changes. */
  protected readonly draft = linkedSignal(() => {
    const stored = this.stored();
    return {
      sickPayList: stored.sickPayList ?? false,
      leaveBalance: stored.leaveBalance ?? false,
      workerCatchUp: stored.workerCatchUp ?? false,
      weatherReturn: stored.weatherReturn ?? false,
      trainingRecords: stored.trainingRecords ?? false,
      apprentices: stored.apprentices ?? false,
      apprenticeSiteNotes: stored.apprenticeSiteNotes ?? false,
      siteAccidentEntry: stored.siteAccidentEntry ?? false,
      siteDamageEntry: stored.siteDamageEntry ?? false,
      siteQuotedWork: stored.siteQuotedWork ?? false,
      keepSiteDocuments: stored.keepSiteDocuments ?? false,
      siteSupplementEntry: stored.siteSupplementEntry ?? false,
      siteTravelEntry: stored.siteTravelEntry ?? false,
      hoursStatement: stored.hoursStatement ?? false,
      flexiJobs: stored.flexiJobs ?? false,
      studentContracts: stored.studentContracts ?? false,
      workerRequests: stored.workerRequests ?? false,
      dimonaReferences: stored.dimonaReferences ?? false,
      permitRenewals: stored.permitRenewals ?? false,
      ninePointsAnswers: stored.ninePointsAnswers ?? false,
      fitnessDecisions: stored.fitnessDecisions ?? false,
      awayStays: stored.awayStays ?? false,
      wageClaims: stored.wageClaims ?? false,
      competentPersons: stored.competentPersons ?? false,
      preventionContacts: stored.preventionContacts ?? false,
      temporaryContracts: stored.temporaryContracts ?? false,
      longService: stored.longService ?? false,
      driverCards: stored.driverCards ?? false,
      premiumCertificates: stored.premiumCertificates ?? false,
      workingPartners: stored.workingPartners ?? false,
      companyContacts: stored.companyContacts ?? false,
    };
  });
  protected readonly years = linkedSignal(() => String(this.stored().sickPayListYears ?? 2));
  readonly values = computed((): PeopleChoices => ({
    ...this.draft(),
    sickPayListYears: Number(this.years()),
  }));
  readonly valid = computed(() => {
    const years = Number(this.years());
    return Number.isInteger(years) && years >= 1 && years <= 10;
  });

  protected key<P extends 'title' | 'question' | 'on' | 'what' | 'law' | 'link'>(
    card: PeopleChoiceCard,
    part: P,
  ): `choices.${PeopleChoiceCard}.${P}` {
    return `choices.${card}.${part}`;
  }

  protected set(card: PeopleChoiceCard, on: boolean): void {
    this.draft.update((draft) => ({ ...draft, [card]: on }));
  }
}
