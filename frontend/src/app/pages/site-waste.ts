import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles the line was read in; of Brudalex in Brussels, of VLAREMA in Flanders. */
  readonly articles: string;
}

interface Rules {
  readonly title: MessageKey;
  /** What a crew meets when it sorts waste or drives it away. */
  readonly crew: readonly Rule[];
  /** What the office arranges and keeps. */
  readonly office: readonly Rule[];
  readonly source: MessageKey;
}

const BRUSSELS_CREW: readonly Rule[] = [
  { text: 'siteWaste.hazardous', articles: '3.7.1, §§ 1, 3' },
  { text: 'siteWaste.sort', articles: '3.7.1, § 2' },
  { text: 'siteWaste.document', articles: '1.5, §§ 1, 3, 5' },
  { text: 'siteWaste.own', articles: '1.5, § 2, 4; 3.1.1, § 1, 1°' },
  { text: 'siteWaste.depot', articles: '1.5, § 2, 4; 1.6, § 2; 3.5.15, 1°' },
];

const BRUSSELS_OFFICE: readonly Rule[] = [
  { text: 'siteWaste.fields', articles: '1.4, §§ 1-3' },
  { text: 'siteWaste.handover', articles: '1.6, §§ 1, 3' },
  { text: 'siteWaste.customer', articles: '1.6, § 4' },
  { text: 'siteWaste.register', articles: '1.7' },
];

const RULES: Readonly<Record<'flanders' | 'brussels' | 'wallonia', Rules>> = {
  brussels: {
    title: 'siteWaste.title',
    crew: BRUSSELS_CREW,
    office: BRUSSELS_OFFICE,
    source: 'siteWaste.source',
  },
  flanders: {
    title: 'siteWaste.flanders.title',
    crew: [
      { text: 'siteWaste.flanders.sort', articles: '4.3.2, § 1' },
      { text: 'siteWaste.flanders.mixed', articles: '4.3.2, § 5' },
      { text: 'siteWaste.flanders.refused', articles: '5.2.16.3, §§ 1-2' },
      { text: 'siteWaste.flanders.form', articles: '6.1.1.1, 7°; 6.1.1.2, § 1' },
      { text: 'siteWaste.flanders.own', articles: '6.1.1.2, § 1, 3°, 4°' },
    ],
    office: [
      { text: 'siteWaste.flanders.responsible', articles: '4.3.3/1, § 1' },
      { text: 'siteWaste.flanders.plan', articles: '4.3.3/1, § 2; 4.3.3, § 1' },
      { text: 'siteWaste.flanders.demolition', articles: '4.3.3, § 4' },
      { text: 'siteWaste.flanders.receipt', articles: '25, § 2 Materialendecreet' },
      { text: 'siteWaste.flanders.register', articles: '7.2.1.1' },
    ],
    source: 'siteWaste.flanders.source',
  },
  wallonia: {
    title: 'siteWaste.wallonia.title',
    crew: [
      { text: 'siteWaste.wallonia.sort', articles: '35' },
      { text: 'siteWaste.wallonia.hazardous', articles: '51, § 1; 75, § 2' },
      { text: 'siteWaste.wallonia.abandon', articles: '33' },
      { text: 'siteWaste.wallonia.storage', articles: '4, 9-11 A.G.W. 27.05.2004' },
    ],
    office: [
      { text: 'siteWaste.wallonia.handover', articles: '47, § 1' },
      { text: 'siteWaste.wallonia.own', articles: '100, § 2' },
      { text: 'siteWaste.wallonia.register', articles: '72, § 1, 2°' },
      { text: 'siteWaste.wallonia.classified', articles: '3, 12, 16, 19, 22 A.G.W. 27.05.2004' },
    ],
    source: 'siteWaste.wallonia.source',
  },
};

/**
 * Construction waste on a site (BC39, ADR 0093): sorting, carrying and tracing it, under the text
 * of its own region. Advice only: Flie weighs, records and reports nothing.
 */
@Component({
  selector: 'flie-site-waste',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-waste-heading">
      <h2 id="site-waste-heading">{{ i18n.t(rules().title) }}</h2>
      <ul>
        @for (rule of rules().crew; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteWaste.office') }}</summary>
        <ul>
          @for (rule of rules().office; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
      </details>
      <p class="muted small">{{ i18n.t(rules().source) }}</p>
    </section>
  `,
})
export class SiteWasteCard {
  protected readonly i18n = inject(I18n);
  readonly region = input.required<keyof typeof RULES>();
  protected readonly rules = computed(() => RULES[this.region()]);

  protected article(rule: Rule): string {
    return this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
