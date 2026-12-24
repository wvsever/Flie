import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles of Brudalex the line was read in. */
  readonly articles: string;
}

/** What a crew meets when it sorts waste or drives it away. */
const CREW: readonly Rule[] = [
  { text: 'siteWaste.hazardous', articles: '3.7.1, §§ 1, 3' },
  { text: 'siteWaste.sort', articles: '3.7.1, § 2' },
  { text: 'siteWaste.document', articles: '1.5, §§ 1, 3, 5' },
  { text: 'siteWaste.own', articles: '1.5, § 2, 4; 3.1.1, § 1, 1°' },
  { text: 'siteWaste.depot', articles: '1.5, § 2, 4; 1.6, § 2; 3.5.15, 1°' },
];

/** What the office arranges and keeps. */
const OFFICE: readonly Rule[] = [
  { text: 'siteWaste.fields', articles: '1.4, §§ 1-3' },
  { text: 'siteWaste.handover', articles: '1.6, §§ 1, 3' },
  { text: 'siteWaste.customer', articles: '1.6, § 4' },
  { text: 'siteWaste.register', articles: '1.7' },
];

/**
 * Construction waste on a Brussels site (BC39, ADR 0093): sorting, carrying and tracing it, under
 * Brudalex and the waste ordinance. Advice only: Flie weighs, records and reports nothing.
 */
@Component({
  selector: 'flie-site-waste',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-waste-heading">
      <h2 id="site-waste-heading">{{ i18n.t('siteWaste.title') }}</h2>
      <ul>
        @for (rule of crew; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteWaste.office') }}</summary>
        <ul>
          @for (rule of office; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
      </details>
      <p class="muted small">{{ i18n.t('siteWaste.source') }}</p>
    </section>
  `,
})
export class SiteWasteCard {
  protected readonly i18n = inject(I18n);
  protected readonly crew = CREW;
  protected readonly office = OFFICE;

  protected article(rule: Rule): string {
    return this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
