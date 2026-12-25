import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles the line was read in; left out where the source line at the end names the text. */
  readonly articles?: string;
}
interface Rules {
  /** The start of the card's message keys: its title and its source line. */
  readonly name: 'siteAsbestosFlanders' | 'siteDischarge' | 'siteHours' | 'siteWaterBrussels';
  /** What a crew meets on site. */
  readonly crew: readonly Rule[];
  /** What the office arranges. */
  readonly office: readonly Rule[];
}

/** The regional rules shown as two plain lists, by the name the server gives them. */
export const RULE_CARDS = {
  'flemish-asbestos': {
    name: 'siteAsbestosFlanders',
    crew: [
      { text: 'siteAsbestosFlanders.release', articles: '6.4.0.1, § 1' },
      { text: 'siteAsbestosFlanders.method', articles: '6.4.0.1, § 3' },
      { text: 'siteAsbestosFlanders.tools', articles: '6.4.0.1, § 5' },
      { text: 'siteAsbestosFlanders.apart', articles: '6.4.0.1, § 4' },
    ],
    office: [
      { text: 'siteAsbestosFlanders.who', articles: '6.4.0.1, § 2' },
      { text: 'siteAsbestosFlanders.federal' },
    ],
  },
  'flemish-discharge': {
    name: 'siteDischarge',
    crew: [
      { text: 'siteDischarge.order', articles: '4.2.9.1, § 1; 5.53.6.1.3, §§ 2-5; 6.2.2.1.2, § 5' },
      { text: 'siteDischarge.surface', articles: '4.2.9.1, § 3, 2°; 6.2.2.1.2, § 5' },
      { text: 'siteDischarge.sewer', articles: '4.2.9.1, § 3, 3°' },
      { text: 'siteDischarge.flow', articles: '4.2.9.1, § 3, 3°; 6.2.2.1.2, § 5' },
    ],
    office: [
      { text: 'siteDischarge.measure', articles: '4.2.9.1, § 2' },
      { text: 'siteDischarge.class' },
      { text: 'siteDischarge.hazardous', articles: '4.2.9.1, § 3, 4°' },
    ],
  },
  'brussels-hours': {
    name: 'siteHours',
    crew: [
      { text: 'siteHours.hours', articles: '4, § 1' },
      { text: 'siteHours.loud', articles: '4, § 1, 2°' },
      { text: 'siteHours.posted', articles: '4, § 3' },
      { text: 'siteHours.trees', articles: '6' },
    ],
    office: [
      { text: 'siteHours.scope', articles: '1; 4, § 1' },
      { text: 'siteHours.other', articles: '4, § 2' },
      { text: 'siteHours.request', articles: '4, § 3' },
      { text: 'siteHours.permit' },
    ],
  },
  'brussels-dewatering': {
    name: 'siteWaterBrussels',
    crew: [
      { text: 'siteWaterBrussels.before', articles: '3' },
      { text: 'siteWaterBrussels.follow', articles: '5, § 2' },
      { text: 'siteWaterBrussels.meter', articles: '5, § 2; 16' },
    ],
    office: [
      { text: 'siteWaterBrussels.which', articles: '3' },
      { text: 'siteWaterBrussels.outside', articles: '1, § 3' },
      { text: 'siteWaterBrussels.file', articles: '4' },
      { text: 'siteWaterBrussels.consent', articles: '4' },
      { text: 'siteWaterBrussels.polluted' },
      { text: 'siteWaterBrussels.driller', articles: '15, 24' },
    ],
  },
} as const satisfies Readonly<Record<string, Rules>>;
export type RuleCard = keyof typeof RULE_CARDS;
export const RULE_CARD_NAMES = Object.keys(RULE_CARDS) as readonly RuleCard[];

/**
 * One regional rule on a site's page (BC39, ADR 0197): what the crew meets, and what the office
 * arranges. Advice only: Flie measures, records and files nothing.
 */
@Component({
  selector: 'flie-site-rule-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" [attr.aria-labelledby]="heading()">
      <h2 [id]="heading()">{{ i18n.t(title()) }}</h2>
      <ul>
        @for (rule of rules().crew; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteRules.office') }}</summary>
        <ul>
          @for (rule of rules().office; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
      </details>
      <p class="muted small">{{ i18n.t(source()) }}</p>
    </section>
  `,
})
export class SiteRuleCard {
  protected readonly i18n = inject(I18n);
  readonly rule = input.required<RuleCard>();
  protected readonly rules = computed((): Rules => RULE_CARDS[this.rule()]);
  protected readonly heading = computed(() => `site-${this.rule()}-heading`);
  protected readonly title = computed(() => `${this.rules().name}.title` as const);
  protected readonly source = computed(() => `${this.rules().name}.source` as const);

  protected article(rule: Rule): string {
    return rule.articles === undefined
      ? ''
      : this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
