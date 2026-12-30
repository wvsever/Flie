import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { BankFileList, type BankPart } from './bank-file-list';
import { customerBankInvoice, type CustomerPayments } from './customer-payment-rules';

/**
 * Finds the invoice of each payment in a bank's statement file (BC66, ADR 0178), for administrators.
 * Only a payment the office confirms is stored, as its day and amount.
 */
@Component({
  selector: 'flie-bank-file',
  imports: [BankFileList, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('bankFile.title') }}</h1>
        <p class="muted">{{ i18n.t('bankFile.hint') }}</p>
        <p>
          <a routerLink="/invoices/payments">{{ i18n.t('customerPayments.title') }}</a>
        </p>
      </header>
      @if (listed(); as listed) {
        @if (!listed.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('customerPayments.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <flie-bank-file-list
            direction="in"
            [invoices]="invoices()"
            [truncated]="listed.truncated ? i18n.t('customerPayments.truncated') : ''"
            [store]="store"
          />
        }
      }
      @if (failed()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('customerPayments.failed') }}</p>
      }
    </div>
  `,
})
export class BankFilePage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  /** Null until the server answered. */
  protected readonly listed = signal<CustomerPayments | null>(null);
  protected readonly failed = signal(false);
  protected readonly invoices = computed(() =>
    (this.listed()?.invoices ?? []).map(customerBankInvoice),
  );

  ngOnInit(): void {
    void this.load().catch(() => {
      this.failed.set(true);
    });
  }

  private async load(): Promise<void> {
    this.listed.set(await this.api.get<CustomerPayments>('/customer-payments'));
  }

  protected readonly store = async ({
    id,
    invoiceId,
    day,
    amountCents,
  }: BankPart): Promise<{ key: MessageKey; error: boolean }> => {
    let said: { key: MessageKey; error: boolean } = { key: 'customerPayments.saved', error: false };
    try {
      await this.api.send('POST', `/invoices/${invoiceId}/payment-entries`, {
        id,
        kind: 'payment',
        happenedOn: day,
        amountCents,
        channel: null,
      });
    } catch (error: unknown) {
      said = { key: this.refusal(error), error: true };
    }
    try {
      await this.load();
    } catch {
      said = { key: 'customerPayments.failed', error: true };
    }
    return said;
  };

  private refusal(error: unknown): MessageKey {
    const reason = error instanceof ApiError ? error.reason : null;
    switch (reason) {
      case 'switched-off':
      case 'too-many-records':
      case 'not-after-today':
      case 'before-invoice':
        return `customerPayments.error.${reason}`;
      // Somebody recorded this payment meanwhile, on another invoice or for another amount.
      case 'mutation-reused':
        return 'bankFile.reused';
      default:
        return 'customerPayments.failed';
    }
  }
}
