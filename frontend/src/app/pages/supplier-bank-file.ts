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
import { recordedPaymentFor, supplierBankInvoices } from './supplier-bank-file-rules';
import { SETTLEMENT_REFUSALS, type ToPay } from './supplier-to-pay-rules';

/**
 * Which supplier invoices the bank paid, by its statement file (BC70, ADR 0178), for
 * administrators. Only what the office confirms is stored, the same way as under "Paid". Flie pays
 * nothing and does not say that a payment was allowed.
 */
@Component({
  selector: 'flie-supplier-bank-file',
  imports: [BankFileList, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('bankPaid.title') }}</h1>
        <p class="muted">{{ i18n.t('bankPaid.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices/to-pay">{{
            i18n.t('toPay.title')
          }}</a>
        </p>
      </header>
      @if (listed(); as listed) {
        <p class="notice small" role="note">{{ i18n.t('bankPaid.withheld') }}</p>
        <flie-bank-file-list
          direction="out"
          [invoices]="invoices()"
          [truncated]="listed.truncated ? i18n.t('supplierInvoices.truncated') : ''"
          [store]="store"
          [noteFor]="noteFor"
        />
      }
      @if (failed()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('toPay.failed') }}</p>
      }
    </div>
  `,
})
export class SupplierBankFile implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  /** Null until the server answered. */
  protected readonly listed = signal<ToPay | null>(null);
  protected readonly failed = signal(false);
  protected readonly invoices = computed(() => {
    const all = this.listed();
    return all === null ? [] : supplierBankInvoices(all);
  });

  ngOnInit(): void {
    void this.load().catch(() => {
      this.failed.set(true);
    });
  }

  private async load(): Promise<void> {
    this.listed.set(await this.api.get<ToPay>('/supplier-invoices-to-pay'));
  }

  private paymentOf(part: Omit<BankPart, 'id'>): ToPay['payments'][number] | null {
    const all = this.listed();
    return all === null ? null : recordedPaymentFor(all, part);
  }
  protected readonly noteFor = (part: Omit<BankPart, 'id'>): string => {
    const payment = this.paymentOf(part);
    return payment === null
      ? ''
      : this.i18n.t('bankPaid.withPayment', { day: this.i18n.formatLocalDate(payment.paidOn) });
  };

  protected readonly store = async (
    part: BankPart,
  ): Promise<{ key: MessageKey; error: boolean }> => {
    let said: { key: MessageKey; error: boolean } = { key: 'toPay.saved', error: false };
    const paymentId = this.paymentOf(part)?.paymentId ?? null;
    try {
      await this.api.send('POST', `/supplier-invoices/${part.invoiceId}/settlements`, {
        id: part.id,
        paymentId,
        creditNoteId: null,
        paidOn: paymentId === null ? part.day : null,
        amountCents: part.amountCents,
      });
    } catch (error: unknown) {
      said = { key: this.refusal(error), error: true };
    }
    try {
      await this.load();
    } catch {
      said = { key: 'toPay.failed', error: true };
    }
    return said;
  };

  private refusal(error: unknown): MessageKey {
    const reason = error instanceof ApiError ? (error.reason ?? '') : '';
    // Somebody recorded this payment meanwhile, on another invoice or for another amount.
    if (reason === 'mutation-reused') return 'bankFile.reused';
    return SETTLEMENT_REFUSALS.has(reason)
      ? (`toPay.error.${reason}` as MessageKey)
      : 'toPay.failed';
  }
}
