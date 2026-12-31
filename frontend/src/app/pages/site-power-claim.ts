import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { PrintPaper } from '../shared/print-paper';
import { claimLetter, type LateConnection } from './site-power-claim-text';

/**
 * The claim for a connection that came late, to print or copy (BC112, ADR 0247). In Dutch only: the
 * compensation is Flemish. The office checks it, completes it and sends it itself.
 */
@Component({
  selector: 'flie-site-power-claim',
  imports: [PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details>
      <summary [attr.aria-label]="i18n.t('power.claimLetter') + ': ' + name()">
        {{ i18n.t('power.claimLetter') }}
      </summary>
      <p class="muted small">{{ i18n.t('power.claimHint') }}</p>
      <flie-print-paper />
      <article class="paper-doc" lang="nl" [attr.aria-label]="i18n.t('power.claimLetter')">
        <h3>{{ text().subject }}</h3>
        @for (line of text().paragraphs; track $index) {
          <p class="paper-lines">{{ line }}</p>
        }
      </article>
    </details>
  `,
})
export class SitePowerClaim {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly card = input.required<LateConnection>();
  readonly name = input.required<string>();
  readonly site = input.required<string>();
  readonly today = input.required<string>();
  protected readonly text = computed(() =>
    claimLetter(this.card(), this.site(), this.company.name(), this.today()),
  );
}
