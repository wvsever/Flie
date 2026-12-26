import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { SiteRegion } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { guidingLines, guidingTitle } from './guiding-traffic-rules';

/**
 * The checklist for the person who guides traffic at road works (BC16, ADR 0167), as a card
 * part or, with the class `paper-doc`, as a paper to print. Text only: nothing to tick,
 * and nothing is stored.
 */
@Component({
  selector: 'flie-guiding-traffic',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }
    ul {
      display: grid;
      gap: 0.5rem;
      margin: 0;
      padding-left: 1.1rem;
    }
    p {
      margin: 0.5rem 0;
    }
  `,
  template: `
    <h3>{{ i18n.t(title()) }}</h3>
    <ul>
      @for (line of lines(); track line.text) {
        <li [attr.data-law]="line.law">
          {{ i18n.t(line.text) }}
          <span class="small muted"
            >({{ i18n.t(line.law ? 'guiding.law' : 'guiding.advice') }})</span
          >
        </li>
      }
    </ul>
    <p class="small muted">{{ i18n.t('guiding.footer') }}</p>
  `,
})
export class GuidingTraffic {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly region = input<SiteRegion | null>(null);
  private readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly lines = computed(() => guidingLines(this.region(), this.today()));
  protected readonly title = computed(() => guidingTitle(this.today()));
}
