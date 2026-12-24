import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { TextField } from '../shared/text-field';
import type { CompanyChoices } from './company-choices';

/** The logs of a site (ADRs 0150 to 0152), as the page saves them. */
export interface SiteChoices {
  readonly pollutionLog: boolean;
  readonly signRounds: boolean;
  readonly signRoundYears: number;
  readonly pumpingLog: boolean;
}
export type SiteChoiceCard = Exclude<keyof SiteChoices, 'signRoundYears'>;

const CARDS: readonly SiteChoiceCard[] = ['pollutionLog', 'signRounds', 'pumpingLog'];

/**
 * Three cards of Company choices (ADR 0045), each off until an administrator turns it on:
 * pollution, the signs around the work, and pumping. The page reads `values()` when it saves.
 */
@Component({
  selector: 'flie-company-choices-site',
  imports: [TextField],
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
    @for (one of cards; track one) {
      <section class="card" [attr.aria-labelledby]="'choice-' + one">
        <h2 [id]="'choice-' + one">{{ i18n.t(key(one, 'title')) }}</h2>
        <fieldset>
          <legend class="field-label">{{ i18n.t(key(one, 'question')) }}</legend>
          @for (on of [false, true]; track on) {
            <label class="choice">
              <input
                type="radio"
                [name]="one"
                [value]="on"
                [checked]="draft()[one] === on"
                (change)="set(one, on)"
              />
              <span
                >{{ i18n.t(on ? key(one, 'on') : 'choices.people.off') }}
                @if (!on) {
                  <span class="badge">{{ i18n.t('choices.default') }}</span>
                }
              </span>
            </label>
          }
        </fieldset>
        @if (one === 'signRounds' && (draft().signRounds || stored().signRounds)) {
          <flie-text-field
            fieldId="sign-round-years"
            type="number"
            min="1"
            max="10"
            [label]="i18n.t('choices.signRounds.years')"
            [hint]="i18n.t('choices.signRounds.yearsHint')"
            [required]="true"
            [value]="years()"
            (valueChange)="years.set($event)"
          />
        }
        <dl>
          <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
          <dd>{{ i18n.t(key(one, 'what')) }}</dd>
          <dt>{{ i18n.t('choices.law') }}</dt>
          <dd>{{ i18n.t(key(one, 'law')) }}</dd>
        </dl>
        <p class="muted small" data-changed>{{ changed()(one) }}</p>
      </section>
    }
  `,
})
export class CompanyChoicesSite {
  protected readonly i18n = inject(I18n);
  readonly stored = input.required<CompanyChoices>();
  /** The page's own line on when a card last changed. */
  readonly changed = input.required<(card: SiteChoiceCard) => string>();
  protected readonly cards = CARDS;
  /** What the form shows; it starts again from what is stored whenever that changes. */
  protected readonly draft = linkedSignal(() => {
    const stored = this.stored();
    return {
      pollutionLog: stored.pollutionLog ?? false,
      signRounds: stored.signRounds ?? false,
      pumpingLog: stored.pumpingLog ?? false,
    };
  });
  protected readonly years = linkedSignal(() => String(this.stored().signRoundYears ?? 5));
  readonly values = computed((): SiteChoices => ({
    ...this.draft(),
    signRoundYears: Number(this.years()),
  }));
  readonly valid = computed(() => {
    const years = Number(this.years());
    return Number.isInteger(years) && years >= 1 && years <= 10;
  });

  protected key<P extends 'title' | 'question' | 'on' | 'what' | 'law'>(
    card: SiteChoiceCard,
    part: P,
  ): `choices.${SiteChoiceCard}.${P}` {
    return `choices.${card}.${part}`;
  }

  protected set(card: SiteChoiceCard, on: boolean): void {
    this.draft.update((draft) => ({ ...draft, [card]: on }));
  }
}
