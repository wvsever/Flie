import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { ClaimedCompanies } from './payment-hold-rules';

/**
 * Says that a creditor claims what the company owes to this supplier (BC82, ADR 0158). It blocks
 * nothing, and says so when it could not look. Nothing is shown while the company keeps no letters.
 */
@Component({
  selector: 'flie-claim-warning',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (text(); as text) {
      <p class="notice" role="status" data-claim-warning>
        {{ text }}
        <a routerLink="/payment-holds">{{ i18n.t('holds.open') }}</a>
      </p>
    }
  `,
})
export class ClaimWarning {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** Ten digits, or null while no company is chosen. */
  readonly companyNumber = input.required<string | null>();
  private readonly claimed = signal<ClaimedCompanies['companies'] | 'failed' | null>(null);
  protected readonly text = computed(() => {
    const claimed = this.claimed();
    const number = this.companyNumber();
    if (number === null || claimed === null) return null;
    if (claimed === 'failed') return this.i18n.t('holds.warningFailed');
    const claims = claimed.find(({ companyNumber }) => companyNumber === number)?.claims ?? 0;
    if (claims === 0) return null;
    return this.i18n.t(claims === 1 ? 'holds.warning' : 'holds.warningMany', { count: claims });
  });

  constructor() {
    let asked: string | null = null;
    // Read again for each company chosen, so a letter added meanwhile is not missed.
    effect(() => {
      const number = this.companyNumber();
      if (number === null || number === asked) return;
      asked = number;
      void this.read();
    });
  }

  private async read(): Promise<void> {
    try {
      const { companies } = await this.api.get<ClaimedCompanies>('/payment-holds/companies');
      this.claimed.set(companies);
    } catch {
      this.claimed.set('failed');
    }
  }
}
