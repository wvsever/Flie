import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { ComplianceCard } from './compliance-card';

/**
 * Every obligation per project and site, with reasons, next steps, people and kept evidence
 * (BC1, ADR 0025). It has its own page because it is long; Today shows only the counts.
 */
@Component({
  selector: 'flie-obligations',
  imports: [ComplianceCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .page {
      max-width: 90rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1 id="obligations-heading">{{ i18n.t('compliance.title') }}</h1>
      </header>
      <flie-compliance-card />
    </div>
  `,
})
export class Obligations {
  protected readonly i18n = inject(I18n);
}
