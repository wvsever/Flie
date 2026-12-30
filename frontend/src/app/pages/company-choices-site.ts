import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { TextField } from '../shared/text-field';
import type { CompanyChoices } from './company-choices';

/** The logs of a site (ADRs 0150 to 0152) and three small choices, as the page saves them. */
export interface SiteChoices {
  readonly pollutionLog: boolean;
  readonly signRounds: boolean;
  readonly signRoundYears: number;
  readonly pumpingLog: boolean;
  /** Letters to the neighbours and signs for parking places (BC103, BC123; ADRs 0245, 0246). */
  readonly neighbourLetters: boolean;
  readonly parkingSigns: boolean;
  /** Days both are kept after the permit's last day. */
  readonly streetRecordDays: number;
  /** The temporary electricity connection of a site (BC112, ADR 0247). */
  readonly sitePower: boolean;
  /** The signal person's checklist beside a street permit (ADR 0167). */
  readonly signalChecklist: boolean;
  /** Photos of a signed fire permission (BC61, ADR 0189). */
  readonly signedPaperPhotos: boolean;
  /** Asbestos the company removes itself; needs the asbestos questions too (BC48, ADR 0198). */
  readonly asbestosRemoval: boolean;
  /** What may cost time or money on public works, recorded on site (BC43, ADR 0097). */
  readonly publicSiteEvents: boolean;
  /** The recovery year from 1 July instead of 1 April (ADR 0168). */
  readonly recoveryYearJuly: boolean;
}
type SiteChoiceField = Exclude<keyof SiteChoices, 'signRoundYears' | 'streetRecordDays'>;
export type SiteChoiceCard = Exclude<SiteChoiceField, 'recoveryYearJuly'> | 'recoveryYear';

const CARDS: readonly {
  readonly card: SiteChoiceCard;
  readonly field: SiteChoiceField;
  readonly off: MessageKey;
}[] = [
  { card: 'pollutionLog', field: 'pollutionLog', off: 'choices.people.off' },
  { card: 'signRounds', field: 'signRounds', off: 'choices.people.off' },
  { card: 'pumpingLog', field: 'pumpingLog', off: 'choices.people.off' },
  { card: 'neighbourLetters', field: 'neighbourLetters', off: 'choices.people.off' },
  { card: 'parkingSigns', field: 'parkingSigns', off: 'choices.people.off' },
  { card: 'sitePower', field: 'sitePower', off: 'choices.people.off' },
  { card: 'signalChecklist', field: 'signalChecklist', off: 'choices.people.off' },
  { card: 'signedPaperPhotos', field: 'signedPaperPhotos', off: 'choices.people.off' },
  { card: 'asbestosRemoval', field: 'asbestosRemoval', off: 'choices.people.off' },
  { card: 'publicSiteEvents', field: 'publicSiteEvents', off: 'choices.publicSiteEvents.off' },
  { card: 'recoveryYear', field: 'recoveryYearJuly', off: 'choices.recoveryYear.off' },
];

/**
 * Eleven cards of Company choices (ADR 0045), each on its default until an administrator changes it:
 * pollution, the signs around the work, pumping, letters to the neighbours, kept parking places,
 * site power, the signal person's checklist, photos of
 * signed papers, own asbestos removal, events on public works and the recovery year. The page reads `values()` when it saves.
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
    @for (one of cards; track one.card) {
      <section class="card" [attr.aria-labelledby]="'choice-' + one.card">
        <h2 [id]="'choice-' + one.card">{{ i18n.t(key(one.card, 'title')) }}</h2>
        <fieldset>
          <legend class="field-label">{{ i18n.t(key(one.card, 'question')) }}</legend>
          @for (on of [false, true]; track on) {
            <label class="choice">
              <input
                type="radio"
                [name]="one.field"
                [value]="on"
                [checked]="draft()[one.field] === on"
                (change)="set(one.field, on)"
              />
              <span
                >{{ i18n.t(on ? key(one.card, 'on') : one.off) }}
                @if (!on) {
                  <span class="badge">{{ i18n.t('choices.default') }}</span>
                }
              </span>
            </label>
          }
        </fieldset>
        @if (one.card === 'signRounds' && (draft().signRounds || stored().signRounds)) {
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
        @if (one.card === 'parkingSigns' && street()) {
          <flie-text-field
            fieldId="street-record-days"
            type="number"
            min="7"
            max="730"
            [label]="i18n.t('choices.parkingSigns.days')"
            [hint]="i18n.t('choices.parkingSigns.daysHint')"
            [required]="true"
            [value]="streetDays()"
            (valueChange)="streetDays.set($event)"
          />
        }
        <dl>
          <dt>{{ i18n.t('choices.limosaSeen.recorded') }}</dt>
          <dd>{{ i18n.t(key(one.card, 'what')) }}</dd>
          <dt>{{ i18n.t('choices.law') }}</dt>
          <dd>{{ i18n.t(key(one.card, 'law')) }}</dd>
        </dl>
        <p class="muted small" data-changed>{{ changed()(one.card) }}</p>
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
      neighbourLetters: stored.neighbourLetters ?? false,
      parkingSigns: stored.parkingSigns ?? false,
      sitePower: stored.sitePower ?? false,
      signalChecklist: stored.signalChecklist ?? false,
      signedPaperPhotos: stored.signedPaperPhotos ?? false,
      asbestosRemoval: stored.asbestosRemoval ?? false,
      publicSiteEvents: stored.publicSiteEvents ?? false,
      recoveryYearJuly: stored.recoveryYearJuly ?? false,
    };
  });
  protected readonly years = linkedSignal(() => String(this.stored().signRoundYears ?? 5));
  protected readonly streetDays = linkedSignal(() => String(this.stored().streetRecordDays ?? 90));
  /** The days matter while either is on, or was on until now. */
  protected readonly street = computed(() =>
    [this.draft(), this.stored()].some(
      (one) => one.neighbourLetters === true || one.parkingSigns === true,
    ),
  );
  readonly values = computed((): SiteChoices => ({
    ...this.draft(),
    signRoundYears: Number(this.years()),
    streetRecordDays: Number(this.streetDays()),
  }));
  readonly valid = computed(() => {
    const years = Number(this.years());
    const days = Number(this.streetDays());
    return (
      Number.isInteger(years) &&
      years >= 1 &&
      years <= 10 &&
      Number.isInteger(days) &&
      days >= 7 &&
      days <= 730
    );
  });

  protected key<P extends 'title' | 'question' | 'on' | 'what' | 'law'>(
    card: SiteChoiceCard,
    part: P,
  ): `choices.${SiteChoiceCard}.${P}` {
    return `choices.${card}.${part}`;
  }

  protected set(field: SiteChoiceField, on: boolean): void {
    this.draft.update((draft) => ({ ...draft, [field]: on }));
  }
}
