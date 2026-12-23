import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { ComplianceCard } from './compliance-card';
import { ReadyCheckSection } from './ready-check';

/**
 * Every obligation per project and site, with reasons, next steps, people and kept evidence
 * (BC1, ADR 0025). It has its own page because it is long; Today shows only the counts. A
 * supervisor also finds the ready-to-start check for their own sites here (BC11, ADR 0032
 * amendment); administrators have it on the Plan page, and a link here to the inventory of every
 * obligation and what Flie covers (BC32, ADR 0072).
 */
@Component({
  selector: 'flie-obligations',
  imports: [ComplianceCard, ReadyCheckSection, RouterLink],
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
      @if (session.isAdmin()) {
        <p>
          <a routerLink="/obligations/inventory">{{ i18n.t('inventory.link') }}</a>
        </p>
      } @else {
        <flie-ready-check />
      }
      <flie-compliance-card />
    </div>
  `,
})
export class Obligations {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
}
