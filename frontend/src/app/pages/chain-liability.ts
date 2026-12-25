import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { ChainParty } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { liabilityLines, type LiabilityLine } from './chain';

/**
 * Whose social debts the own company could be called on for on this project (BC2, ADR 0030
 * amendment of 24 December 2026), read from the recorded chain. Information only: Flie knows no
 * debts, and says so.
 */
@Component({
  selector: 'flie-chain-liability',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <details class="small">
        <summary>{{ i18n.t('chainLiability.title') }}</summary>
        <p>{{ i18n.t('chainLiability.intro') }}</p>
        <ul>
          @for (line of lines(); track line.party.id) {
            <li>
              <strong>{{ line.party.name }}</strong>: {{ text(line) }}
            </li>
          }
        </ul>
        <p>{{ i18n.t('chainLiability.avoid') }}</p>
        <p class="muted">{{ i18n.t('chainLiability.source') }}</p>
      </details>
    }
  `,
})
export class ChainLiability {
  protected readonly i18n = inject(I18n);
  readonly parties = input.required<readonly ChainParty[]>();
  protected readonly lines = computed(() => liabilityLines(this.parties()));

  protected text({ party, before }: LiabilityLine): string {
    if (before.length > 0)
      return this.i18n.t('chainLiability.after', {
        names: before.map(({ name }) => name).join(', '),
      });
    const cents = party.contractValueExclVatCents;
    return cents === null
      ? this.i18n.t('chainLiability.direct')
      : this.i18n.t('chainLiability.directUpTo', {
          amount: new Intl.NumberFormat(this.i18n.locale(), {
            style: 'currency',
            currency: 'EUR',
          }).format(cents / 100),
        });
  }
}
