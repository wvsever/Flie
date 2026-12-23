import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

interface DustRule {
  readonly text: MessageKey;
  /** The articles of VLAREM II the line was read in. */
  readonly articles: string;
}

/** In the order a site meets them: always, dusty work, demolition, driving, then the paperwork. */
const RULES: readonly DustRule[] = [
  { text: 'siteDust.low', articles: '6.12.2' },
  { text: 'siteDust.demolition', articles: '6.12.4' },
  { text: 'siteDust.speed', articles: '6.12.6' },
  { text: 'siteDust.equipment', articles: '6.12.5' },
  { text: 'siteDust.instructions', articles: '6.12.7' },
];

/** The four measures of art. 6.12.3, of which at least one is taken. */
const MEASURES: readonly MessageKey[] = [
  'siteDust.screen',
  'siteDust.mist',
  'siteDust.wet',
  'siteDust.extract',
];

/** Regional: a site with no recorded region, or another one, shows nothing. */
export const hasDustRules = (site: Pick<Worksite, 'region' | 'state'>): boolean =>
  site.region === 'flanders' && site.state === 'active';

/**
 * The Flemish rules against dust on building, demolition and infrastructure works in the open air
 * (BC39, ADR 0075): VLAREM II, chapter 6.12, which binds contractors since 1 January 2017. Advice
 * only. Flie asks for no answer, records nothing and does not know whether the works fall under it.
 */
@Component({
  selector: 'flie-site-dust',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown()) {
      <section class="card" aria-labelledby="site-dust-heading">
        <h2 id="site-dust-heading">{{ i18n.t('siteDust.title') }}</h2>
        <p class="muted small">{{ i18n.t('siteDust.scope') }}</p>
        <p>{{ i18n.t('siteDust.oneOf') }}</p>
        <ul>
          @for (measure of measures; track measure) {
            <li>{{ i18n.t(measure) }}</li>
          }
        </ul>
        <details>
          <summary>{{ i18n.t('siteDust.more') }}</summary>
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
        </details>
        <p class="muted small">{{ i18n.t('siteDust.source') }}</p>
      </section>
    }
  `,
})
export class SiteDustCard {
  protected readonly i18n = inject(I18n);
  readonly site = input.required<Worksite>();
  protected readonly rules = RULES;
  protected readonly measures = MEASURES;
  protected readonly shown = computed(() => hasDustRules(this.site()));
}
