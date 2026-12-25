import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles of the region's heritage text the line was read in. */
  readonly articles: string;
}
interface Card {
  readonly title: MessageKey;
  /** What whoever makes the find has to do, on site. */
  readonly crew: readonly Rule[];
  /** What it can mean for the works and the permit. */
  readonly office: readonly Rule[];
  readonly source: MessageKey;
}

const CARDS = {
  /** Immovable Heritage Decree of 12 July 2013 and its implementing decree of 16 May 2014. */
  flanders: {
    title: 'siteFinds.flanders.title',
    crew: [
      { text: 'siteFinds.flanders.leave', articles: '5.1.4' },
      { text: 'siteFinds.flanders.report', articles: '5.1.4' },
    ],
    office: [
      { text: 'siteFinds.flanders.period', articles: '5.1.4' },
      { text: 'siteFinds.flanders.compensation', articles: '5.1.1' },
    ],
    source: 'siteFinds.flanders.source',
  },
  /** Brussels Planning Code (CoBAT). */
  brussels: {
    title: 'siteFinds.brussels.title',
    crew: [
      { text: 'siteFinds.brussels.leave', articles: '246, § 1' },
      { text: 'siteFinds.brussels.report', articles: '246, § 1' },
    ],
    office: [
      { text: 'siteFinds.brussels.period', articles: '246, §§ 1, 2' },
      { text: 'siteFinds.brussels.permit', articles: '246, § 3' },
    ],
    source: 'siteFinds.brussels.source',
  },
  /** Walloon Heritage Code of 28 September 2023. */
  wallonia: {
    title: 'siteFinds.wallonia.title',
    crew: [
      { text: 'siteFinds.wallonia.leave', articles: 'D.73' },
      { text: 'siteFinds.wallonia.report', articles: 'D.73' },
    ],
    office: [
      { text: 'siteFinds.wallonia.period', articles: 'D.73' },
      { text: 'siteFinds.wallonia.permit', articles: 'D.74' },
      { text: 'siteFinds.wallonia.compensation', articles: 'D.101, § 1' },
    ],
    source: 'siteFinds.wallonia.source',
  },
} as const satisfies Readonly<Record<string, Card>>;

export type FindsRegion = keyof typeof CARDS;

/**
 * An archaeological find during the works, per region (BC39, ADR 0093). Advice only: Flie does not
 * judge whether something is a find, reports nothing, counts no days and records nothing.
 */
@Component({
  selector: 'flie-site-finds',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-finds-heading">
      <h2 id="site-finds-heading">{{ i18n.t(card().title) }}</h2>
      <p>{{ i18n.t('siteFinds.stop') }}</p>
      <ul>
        @for (rule of card().crew; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteFinds.office') }}</summary>
        <ul>
          @for (rule of card().office; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
      </details>
      <p class="muted small">{{ i18n.t(card().source) }}</p>
    </section>
  `,
})
export class SiteFindsCard {
  protected readonly i18n = inject(I18n);
  readonly region = input.required<FindsRegion>();
  protected readonly card = computed((): Card => CARDS[this.region()]);

  protected article(rule: Rule): string {
    return this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
