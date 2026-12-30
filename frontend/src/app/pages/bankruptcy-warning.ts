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
import { bankruptcyOf, type BankruptParty } from './bankruptcy-rules';

/**
 * Says that the office keeps an open bankruptcy file about this company (BC77, ADR 0136), before it
 * is paid or reminded. It blocks nothing, and says so when it could not look. It knows only the
 * files the office made itself, so showing nothing is no sign that a company is not bankrupt.
 */
@Component({
  selector: 'flie-bankruptcy-warning',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (text(); as text) {
      <p class="notice" aria-live="polite" data-bankruptcy-warning>
        {{ text }}
        <a routerLink="/invoices/bankruptcies">{{ i18n.t('bankruptcy.title') }}</a>
      </p>
    }
  `,
})
export class BankruptcyWarning {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly side = input.required<'pay' | 'collect'>();
  /** A company or VAT number, or null when it is not known. */
  readonly companyNumber = input.required<string | null>();
  readonly name = input('');
  private readonly parties = signal<readonly BankruptParty[] | 'failed' | null>(null);
  /** Whom the question is about; a name being typed beside a number asks nothing new. */
  private readonly key = computed(() => this.companyNumber() ?? this.name().trim());
  protected readonly text = computed(() => {
    const parties = this.parties();
    if (this.key() === '' || parties === null) return null;
    if (parties === 'failed') return this.i18n.t('bankruptcy.warningFailed');
    const found = bankruptcyOf({ companyNumber: this.companyNumber(), name: this.name() }, parties);
    return found === null
      ? null
      : this.i18n.t(this.side() === 'pay' ? 'bankruptcy.warningPay' : 'bankruptcy.warningCollect', {
          day: this.i18n.formatLocalDate(found.judgmentOn),
        });
  });

  constructor() {
    let asked = '';
    // Read again for each company chosen, so a file added meanwhile is not missed.
    effect(() => {
      const key = this.key();
      if (key === '' || key === asked) return;
      asked = key;
      void this.read();
    });
  }

  private async read(): Promise<void> {
    try {
      const { parties } = await this.api.get<{ parties: readonly BankruptParty[] }>(
        '/bankruptcy-files/parties',
      );
      this.parties.set(parties);
    } catch {
      this.parties.set('failed');
    }
  }
}
