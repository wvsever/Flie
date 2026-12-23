import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles of VLAREM II the line was read in. */
  readonly articles: string;
}

/** Rubric 2.2.2, h) of annex 1: all of them together. */
const LIMITS: readonly MessageKey[] = [
  'siteCrusher.own',
  'siteCrusher.half',
  'siteCrusher.near',
  'siteCrusher.year',
];

/** What a crew and its supervisor meet each day. */
const RULES: readonly Rule[] = [
  { text: 'siteCrusher.hours', articles: '5.2.2.4bis.6' },
  { text: 'siteCrusher.days', articles: '5.2.2.4bis.5' },
  { text: 'siteCrusher.material', articles: '5.2.2.4bis.2; 5.2.2.4bis.3' },
  { text: 'siteCrusher.fence', articles: '5.2.2.4bis.7' },
  { text: 'siteCrusher.person', articles: '5.2.2.4bis.10, § 6' },
  { text: 'siteCrusher.dust', articles: '5.2.2.4bis.10, § 7' },
];

/** What is arranged before the start, around the work and at the end. */
const MORE: readonly Rule[] = [
  { text: 'siteCrusher.before', articles: '5.2.2.4bis.10, § 1' },
  { text: 'siteCrusher.board', articles: '5.2.2.4bis.8' },
  { text: 'siteCrusher.register', articles: '5.2.2.4bis.10, § 2' },
  { text: 'siteCrusher.equipment', articles: '5.2.2.4bis.10, §§ 3, 5, 8, 9' },
  { text: 'siteCrusher.noise', articles: '5.2.2.4bis.9' },
  { text: 'siteCrusher.end', articles: '5.2.2.4bis.10, §§ 4, 10' },
];

/**
 * The Flemish rules for crushing a site's own rubble there (BC39, ADR 0093): VLAREM II, annex 1,
 * rubric 2.2.2, h), and arts. 5.2.2.4bis.1 to 5.2.2.4bis.10. Advice only: Flie counts no working
 * days, classifies nothing and files nothing.
 */
@Component({
  selector: 'flie-site-crusher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-crusher-heading">
      <h2 id="site-crusher-heading">{{ i18n.t('siteCrusher.title') }}</h2>
      <p>{{ i18n.t('siteCrusher.scope') }}</p>
      <ul>
        @for (limit of limits; track limit) {
          <li>{{ i18n.t(limit) }}</li>
        }
      </ul>
      <p>{{ i18n.t('siteCrusher.other') }}</p>
      <p>{{ i18n.t('siteCrusher.then') }}</p>
      <ul>
        @for (rule of rules; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteCrusher.more') }}</summary>
        <ul>
          @for (rule of more; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
      </details>
      <p class="muted small">{{ i18n.t('siteCrusher.source') }}</p>
    </section>
  `,
})
export class SiteCrusherCard {
  protected readonly i18n = inject(I18n);
  protected readonly limits = LIMITS;
  protected readonly rules = RULES;
  protected readonly more = MORE;

  protected article(rule: Rule): string {
    return this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
