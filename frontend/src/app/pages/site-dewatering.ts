import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface Rule {
  readonly text: MessageKey;
  /** The articles of VLAREM II the line was read in. */
  readonly articles: string;
}

/** The four limits of exception d in rubric 53; all of them together. */
const LIMITS: readonly MessageKey[] = [
  'siteWater.day',
  'siteWater.year',
  'siteWater.depth',
  'siteWater.duration',
];

/** Rubric 53.2, by the net volume pumped. */
const CLASSES: readonly MessageKey[] = [
  'siteWater.class.small',
  'siteWater.class.middle',
  'siteWater.class.large',
];

/** The conditions for a dewatering under rubric 53.2, in the order a site meets them. */
const RULES: readonly Rule[] = [
  { text: 'siteWater.pump', articles: '5.53.6.1.2, § 2' },
  { text: 'siteWater.meter', articles: '5.53.6.1.2, § 3' },
  { text: 'siteWater.well', articles: '5.53.6.1.2, § 4' },
  { text: 'siteWater.control', articles: '5.53.6.1.2, § 5' },
  { text: 'siteWater.cascade', articles: '5.53.6.1.3' },
  { text: 'siteWater.return', articles: '5.53.6.1.3' },
  { text: 'siteWater.sewer', articles: '5.53.6.1.3, § 5' },
  { text: 'siteWater.stop', articles: '5.53.6.1.5' },
  { text: 'siteWater.sample', articles: '5.53.6.1.6' },
];

/**
 * The Flemish rules for lowering groundwater for works (BC39, ADR 0093): VLAREM II, annex 1,
 * rubric 53, and arts. 5.53.6.1.1 to 5.53.6.1.6. Advice only: Flie asks for no volume, classifies
 * nothing and files nothing.
 */
@Component({
  selector: 'flie-site-dewatering',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="site-water-heading">
      <h2 id="site-water-heading">{{ i18n.t('siteWater.title') }}</h2>
      <p class="muted small">{{ i18n.t('siteWater.scope') }}</p>
      <p>{{ i18n.t('siteWater.free') }}</p>
      <ul>
        @for (limit of limits; track limit) {
          <li>{{ i18n.t(limit) }}</li>
        }
      </ul>
      <p>{{ i18n.t('siteWater.zone') }}</p>
      <p>{{ i18n.t('siteWater.classes') }}</p>
      <ul>
        @for (line of classes; track line) {
          <li>{{ i18n.t(line) }}</li>
        }
      </ul>
      <details>
        <summary>{{ i18n.t('siteWater.more') }}</summary>
        <ul>
          @for (rule of rules; track rule.text) {
            <li>
              {{ i18n.t(rule.text) }}
              <span class="muted small">{{
                i18n.t('siteDust.article', { articles: rule.articles })
              }}</span>
            </li>
          }
        </ul>
        <p>{{ i18n.t('siteWater.permit') }}</p>
      </details>
      <p class="muted small">{{ i18n.t('siteWater.source') }}</p>
    </section>
  `,
})
export class SiteDewateringCard {
  protected readonly i18n = inject(I18n);
  protected readonly limits = LIMITS;
  protected readonly classes = CLASSES;
  protected readonly rules = RULES;
}
