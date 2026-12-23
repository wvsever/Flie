import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles of the Code the line was read in. */
  readonly articles: string;
}

/** What holds for any firm that comes to maintain, repair, remove or demolish. */
const BEFORE: readonly Rule[] = [
  { text: 'siteAsbestos.identify', articles: 'VI.3-10, § 1' },
  { text: 'siteAsbestos.inventory', articles: 'VI.3-10, § 1; VI.3-4, § 2' },
  { text: 'siteAsbestos.doubt', articles: 'VI.3-10, § 1' },
];

/** What a crew does when it finds material nobody listed. */
const FOUND: readonly Rule[] = [
  { text: 'siteAsbestos.stop', articles: 'VI.3-10, § 2' },
  { text: 'siteAsbestos.close', articles: 'VI.3-10, § 2' },
  { text: 'siteAsbestos.resume', articles: 'VI.3-10, § 2' },
];

/** What comes with works that expose workers to asbestos. */
const WORKS: readonly Rule[] = [
  { text: 'siteAsbestos.who', articles: 'VI.3-50; VI.4-20' },
  { text: 'siteAsbestos.notify', articles: 'VI.3-27; VI.3-28' },
  { text: 'siteAsbestos.plan', articles: 'VI.3-51' },
  { text: 'siteAsbestos.training', articles: 'VI.3-37; VI.3-67' },
  { text: 'siteAsbestos.health', articles: 'VI.3-33' },
];

/**
 * Asbestos before and during works (BC39, ADR 0093): the Code of well-being at work, Book VI,
 * title 3, as amended from 22 December 2025. Advice only: Flie identifies no material, notifies
 * nobody and stops no work.
 */
@Component({
  selector: 'flie-site-asbestos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-asbestos-heading">
      <h2 id="site-asbestos-heading">{{ i18n.t('siteAsbestos.title') }}</h2>
      <p>{{ i18n.t('siteAsbestos.scope') }}</p>
      <ul>
        @for (rule of before; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <h3>{{ i18n.t('siteAsbestos.found') }}</h3>
      <ul>
        @for (rule of found; track rule.text) {
          <li>
            {{ i18n.t(rule.text) }}
            <span class="muted small">{{ article(rule) }}</span>
          </li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteAsbestos.works') }}</summary>
        <ul>
          @for (rule of works; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{ article(rule) }}</span>
            </li>
          }
        </ul>
      </details>
      <p class="muted small">{{ i18n.t('siteAsbestos.source') }}</p>
    </section>
  `,
})
export class SiteAsbestosCard {
  protected readonly i18n = inject(I18n);
  protected readonly before = BEFORE;
  protected readonly found = FOUND;
  protected readonly works = WORKS;

  protected article(rule: Rule): string {
    return this.i18n.t('siteDust.article', { articles: rule.articles });
  }
}
