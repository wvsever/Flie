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
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import type { CompanyChoices } from './company-choices';
import type { CompanySize } from './public-advance-rules';

/** The company's size, how long its prices hold and its registers of letters from outside (ADRs 0157 to 0159). */
export interface LetterChoices {
  readonly companySize: CompanySize | null;
  readonly paymentHolds: boolean;
  readonly paymentHoldYears: number;
  readonly inspectionVisits: boolean;
  readonly inspectionVisitYears: number;
  /** Whom the company told about a faulty product (BC106, ADR 0228). */
  readonly productRecalls: boolean;
  readonly productRecallYears: number;
  /** Days a price holds after sending, filled in then; 0 fills in nothing (BC69, ADR 0134). */
  readonly quotationValidDays: number;
  /** Days before a supplier's invoice asks for an answer; 0 names none (BC124, ADR 0226). */
  readonly invoiceAnswerDays: number;
}
export type LetterChoiceCard =
  | 'companySize'
  | 'paymentHolds'
  | 'inspectionVisits'
  | 'productRecalls'
  | 'quotationValidDays'
  | 'invoiceAnswerDays';

const CARDS = [
  { card: 'paymentHolds', years: 'paymentHoldYears', link: '/payment-holds' },
  { card: 'inspectionVisits', years: 'inspectionVisitYears', link: '/inspection-visits' },
  { card: 'productRecalls', years: 'productRecallYears', link: '/product-recalls' },
] as const;
type Register = (typeof CARDS)[number]['card'];
const SIZES: readonly CompanySize[] = ['micro', 'small', 'medium', 'large'];

const within = (text: string, low: number, high: number): boolean => {
  const value = Number(text);
  return text.trim() !== '' && Number.isInteger(value) && value >= low && value <= high;
};

/**
 * Six cards of Company choices (ADR 0045): the size for public contracts, not chosen by default,
 * how long a quotation's price holds, not filled in by default, when a supplier's invoice asks for
 * an answer, never by default,
 * and the registers of creditors' letters, of inspectors' visits and of customers told about a
 * faulty product, each off until an
 * administrator turns it on. The page reads `values()` when it saves.
 */
@Component({
  selector: 'flie-company-choices-letters',
  imports: [RouterLink, SelectField, TextField],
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
    <section class="card" aria-labelledby="choice-companySize">
      <h2 id="choice-companySize">{{ i18n.t('choices.companySize.title') }}</h2>
      <flie-select-field
        fieldId="company-size"
        [label]="i18n.t('choices.companySize.question')"
        [options]="sizes()"
        [value]="size()"
        (valueChange)="size.set($event)"
      />
      <dl>
        <dt>{{ i18n.t('choices.law') }}</dt>
        <dd>{{ i18n.t('choices.companySize.law') }}</dd>
      </dl>
      <p class="muted small" data-changed>{{ changed()('companySize') }}</p>
    </section>
    <section class="card" aria-labelledby="choice-quotationValidDays">
      <h2 id="choice-quotationValidDays">{{ i18n.t('choices.quotationValidDays.title') }}</h2>
      <flie-text-field
        fieldId="quotation-valid-days"
        type="number"
        min="0"
        max="365"
        [label]="i18n.t('choices.quotationValidDays.question')"
        [hint]="i18n.t('choices.quotationValidDays.hint')"
        [required]="true"
        [value]="validDays()"
        (valueChange)="validDays.set($event)"
      />
      <p class="muted small" data-changed>{{ changed()('quotationValidDays') }}</p>
    </section>
    <section class="card" aria-labelledby="choice-invoiceAnswerDays">
      <h2 id="choice-invoiceAnswerDays">{{ i18n.t('choices.invoiceAnswerDays.title') }}</h2>
      <flie-text-field
        fieldId="invoice-answer-days"
        type="number"
        min="0"
        max="90"
        [label]="i18n.t('choices.invoiceAnswerDays.question')"
        [hint]="i18n.t('choices.invoiceAnswerDays.hint')"
        [required]="true"
        [value]="answerDays()"
        (valueChange)="answerDays.set($event)"
      />
      <dl>
        <dt>{{ i18n.t('choices.law') }}</dt>
        <dd>{{ i18n.t('choices.invoiceAnswerDays.law') }}</dd>
      </dl>
      <p class="muted small" data-changed>{{ changed()('invoiceAnswerDays') }}</p>
    </section>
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
                >{{ i18n.t(on ? key(one.card, 'on') : 'choices.outside.off') }}
                @if (!on) {
                  <span class="badge">{{ i18n.t('choices.default') }}</span>
                }
              </span>
            </label>
          }
        </fieldset>
        @if (draft()[one.card] || stored()[one.card]) {
          <flie-text-field
            [fieldId]="one.card + '-years'"
            type="number"
            min="1"
            max="10"
            [label]="i18n.t('choices.outside.years')"
            [hint]="i18n.t('choices.outside.yearsHint')"
            [required]="true"
            [value]="years()[one.card]"
            (valueChange)="setYears(one.card, $event)"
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
export class CompanyChoicesLetters {
  protected readonly i18n = inject(I18n);
  readonly stored = input.required<CompanyChoices>();
  /** The page's own line on when a card last changed. */
  readonly changed = input.required<(card: LetterChoiceCard) => string>();
  protected readonly cards = CARDS;
  /** What the form shows; it starts again from what is stored whenever that changes. */
  protected readonly size = linkedSignal<string>(() => this.stored().companySize ?? '');
  protected readonly validDays = linkedSignal(() => String(this.stored().quotationValidDays ?? 0));
  protected readonly answerDays = linkedSignal(() => String(this.stored().invoiceAnswerDays ?? 0));
  protected readonly draft = linkedSignal(() => ({
    paymentHolds: this.stored().paymentHolds ?? false,
    inspectionVisits: this.stored().inspectionVisits ?? false,
    productRecalls: this.stored().productRecalls ?? false,
  }));
  protected readonly years = linkedSignal(() => ({
    paymentHolds: String(this.stored().paymentHoldYears ?? 5),
    inspectionVisits: String(this.stored().inspectionVisitYears ?? 5),
    productRecalls: String(this.stored().productRecallYears ?? 10),
  }));
  protected readonly sizes = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('choices.companySize.none') },
    ...SIZES.map((value) => ({ value, label: this.i18n.t(`choices.companySize.${value}`) })),
  ]);
  readonly values = computed((): LetterChoices => ({
    companySize: SIZES.find((size) => size === this.size()) ?? null,
    ...this.draft(),
    paymentHoldYears: Number(this.years().paymentHolds),
    inspectionVisitYears: Number(this.years().inspectionVisits),
    productRecallYears: Number(this.years().productRecalls),
    quotationValidDays: Number(this.validDays()),
    invoiceAnswerDays: Number(this.answerDays()),
  }));
  readonly valid = computed(
    () =>
      within(this.validDays(), 0, 365) &&
      within(this.answerDays(), 0, 90) &&
      Object.values(this.years()).every((text) => within(text, 1, 10)),
  );

  protected key<P extends 'title' | 'question' | 'on' | 'what' | 'law' | 'link'>(
    card: Register,
    part: P,
  ): `choices.${Register}.${P}` {
    return `choices.${card}.${part}`;
  }

  protected set(card: Register, on: boolean): void {
    this.draft.update((draft) => ({ ...draft, [card]: on }));
  }

  protected setYears(card: Register, value: string): void {
    this.years.update((years) => ({ ...years, [card]: value }));
  }
}
