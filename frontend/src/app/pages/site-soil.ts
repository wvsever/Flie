import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles of the region's decree the line was read in. */
  readonly articles: string;
}
interface Card {
  readonly title: MessageKey;
  readonly scope: MessageKey;
  readonly freeTitle: MessageKey;
  /** When the rules do not apply, or no report is needed. */
  readonly free: readonly Rule[];
  readonly rules: readonly Rule[];
  /** Said below the exceptions. */
  readonly others: MessageKey;
  readonly source: MessageKey;
}

/** Government of Wallonia, decree of 5 July 2018, in the order a site meets the rules. */
const WALLONIA: Card = {
  title: 'siteSoil.wallonia.title',
  scope: 'siteSoil.wallonia.scope',
  freeTitle: 'siteSoil.wallonia.free',
  free: [
    { text: 'siteSoil.wallonia.small', articles: '2, 2°' },
    { text: 'siteSoil.wallonia.stays', articles: '2, 1°' },
  ],
  rules: [
    { text: 'siteSoil.wallonia.check', articles: '6, §§ 1, 2; 25' },
    { text: 'siteSoil.wallonia.noCheck', articles: '6, § 3, 1°' },
    { text: 'siteSoil.wallonia.notify', articles: '17, § 1; 26' },
    { text: 'siteSoil.wallonia.answer', articles: '17, § 2' },
    { text: 'siteSoil.wallonia.transport', articles: '23' },
    { text: 'siteSoil.wallonia.end', articles: '20' },
    { text: 'siteSoil.wallonia.pollution', articles: '28' },
    { text: 'siteSoil.wallonia.cost', articles: '27, § 2' },
  ],
  others: 'siteSoil.others',
  source: 'siteSoil.wallonia.source',
};

/** Brudalex (decree of 1 December 2016), title IV, chapter 9, in force since 1 August 2025. */
const BRUSSELS: Card = {
  title: 'siteSoil.brussels.title',
  scope: 'siteSoil.brussels.scope',
  freeTitle: 'siteSoil.brussels.free',
  free: [
    { text: 'siteSoil.brussels.small', articles: '4.9.11, § 1, 1' },
    { text: 'siteSoil.brussels.outside', articles: '4.9.11, § 1, 4' },
  ],
  rules: [
    { text: 'siteSoil.brussels.report', articles: '4.9.10; 4.9.11, §§ 1, 3, 4' },
    { text: 'siteSoil.brussels.who', articles: '4.9.1, § 2; 4.9.11, § 2' },
    { text: 'siteSoil.brussels.registered', articles: '4.9.12, § 1' },
    { text: 'siteSoil.brussels.declare', articles: '4.9.12, §§ 2, 3, 4' },
    { text: 'siteSoil.brussels.mix', articles: '4.9.2; 4.9.12, § 7' },
    { text: 'siteSoil.brussels.documents', articles: '4.9.12, § 6' },
    { text: 'siteSoil.brussels.receipt', articles: '4.9.13' },
    { text: 'siteSoil.brussels.contract', articles: '4.9.9' },
  ],
  others: 'siteSoil.others',
  source: 'siteSoil.brussels.source',
};

/** VLAREBO (Flemish government decree of 14 December 2007), title III, chapter XIII. */
const FLANDERS: Card = {
  title: 'siteSoil.flanders.title',
  scope: 'siteSoil.flanders.scope',
  freeTitle: 'siteSoil.flanders.free',
  free: [
    { text: 'siteSoil.flanders.small', articles: '173, 1°' },
    { text: 'siteSoil.flanders.zone', articles: '173, 2°' },
    { text: 'siteSoil.flanders.back', articles: '166; 173, 3°' },
    { text: 'siteSoil.flanders.cleanup', articles: '173, 4°' },
  ],
  rules: [
    { text: 'siteSoil.flanders.report', articles: '173; 175; 176; 180; 186' },
    { text: 'siteSoil.flanders.contract', articles: '174' },
    { text: 'siteSoil.flanders.registered', articles: '174/1' },
    { text: 'siteSoil.flanders.start', articles: '189' },
    { text: 'siteSoil.flanders.permit', articles: '190, § 1' },
    { text: 'siteSoil.flanders.transport', articles: '183; 191' },
    { text: 'siteSoil.flanders.receipt', articles: '192' },
    { text: 'siteSoil.flanders.noReport', articles: '173/1; 200' },
    { text: 'siteSoil.flanders.mix', articles: '160' },
  ],
  others: 'siteSoil.flanders.others',
  source: 'siteSoil.flanders.source',
};

const CARDS = { wallonia: WALLONIA, brussels: BRUSSELS, flanders: FLANDERS } as const;

/**
 * The rules for excavated soil per region (BC39, ADR 0093). Advice only: Flie asks
 * for no volume, does not know whether a site is suspect, notifies nobody and records nothing.
 */
@Component({
  selector: 'flie-site-soil',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-soil-heading">
      <h2 id="site-soil-heading">{{ i18n.t(card().title) }}</h2>
      <p class="muted small">{{ i18n.t(card().scope) }}</p>
      <ul>
        @for (rule of card().rules; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t(card().freeTitle) }}</summary>
        <ul>
          @for (rule of card().free; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
        <p>{{ i18n.t(card().others) }}</p>
      </details>
      <p class="muted small">{{ i18n.t(card().source) }}</p>
    </section>
  `,
})
export class SiteSoilCard {
  protected readonly i18n = inject(I18n);
  readonly region = input.required<keyof typeof CARDS>();
  protected readonly card = computed(() => CARDS[this.region()]);

  protected article(rule: Rule): string {
    return this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
