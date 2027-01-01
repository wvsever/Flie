import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { BankFileList, type BankParty, type BankPart } from './bank-file-list';
import type { BankInvoice } from './bank-file-rules';
import { readBankruptParties, type BankruptParties } from './bankruptcy-warning';
import { customerBankInvoice, entryRefusal, type CustomerPayments } from './customer-payment-rules';
import { settlementRefusal, supplierBankInvoices } from './supplier-bank-file-rules';
import type { ToPay } from './supplier-to-pay-rules';

/**
 * Finds the invoice of each payment in a bank's statement file (BC66, ADR 0178), for administrators.
 * Only a payment the office confirms is stored, as its day and amount. Money that a supplier paid
 * back closes the supplier's credit note (BC70, ADR 0135).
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
        <p>
          <a routerLink="/withholding-checks/supplier-invoices/bank-file">{{
            i18n.t('bankPaid.title')
          }}</a>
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
            [noteFor]="noteFor"
            [partyOf]="partyOf"
            [bankrupt]="bankrupt()"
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
  protected readonly bankrupt = signal<BankruptParties | null>(null);
  private readonly suppliers = signal<ToPay | null>(null);
  /** Credit notes of suppliers, who can pay the money back instead of setting it off. */
  private readonly refunds = computed<readonly BankInvoice[]>(() => {
    const all = this.suppliers();
    return all === null ? [] : supplierBankInvoices(all, 'credit-note');
  });
  protected readonly invoices = computed(() => [
    ...(this.listed()?.invoices ?? []).map(customerBankInvoice),
    ...this.refunds().map((note) => ({
      ...note,
      label: this.i18n.t('bankFile.creditNote', { number: note.number }),
    })),
  ]);

  ngOnInit(): void {
    void this.load()
      .then(async () => {
        if (this.listed()?.enabled === true) this.bankrupt.set(await readBankruptParties(this.api));
      })
      .catch(() => {
        this.failed.set(true);
      });
  }

  private async load(): Promise<void> {
    const listed = await this.api.get<CustomerPayments>('/customer-payments');
    if (listed.enabled) this.suppliers.set(await this.api.get<ToPay>('/supplier-invoices-to-pay'));
    this.listed.set(listed);
  }

  private isRefund({ invoiceId }: Pick<BankPart, 'invoiceId'>): boolean {
    return this.refunds().some(({ id }) => id === invoiceId);
  }
  protected readonly partyOf = (invoiceId: string): BankParty | null => {
    const invoice = this.listed()?.invoices.find(({ id }) => id === invoiceId);
    if (invoice !== undefined)
      return { companyNumber: invoice.billToVatNumber, name: invoice.billToName };
    const note = this.suppliers()?.documents.find(({ id }) => id === invoiceId);
    return note === undefined
      ? null
      : { companyNumber: note.companyNumber, name: note.supplierName };
  };
  protected readonly noteFor = (part: Omit<BankPart, 'id'>): string =>
    this.isRefund(part) ? this.i18n.t('bankFile.refund') : '';

  protected readonly store = async (
    part: BankPart,
  ): Promise<{ key: MessageKey; error: boolean }> => {
    const { id, invoiceId, day, amountCents } = part;
    const refund = this.isRefund(part);
    let said: { key: MessageKey; error: boolean } = {
      key: refund ? 'toPay.refund.saved' : 'customerPayments.saved',
      error: false,
    };
    try {
      if (refund)
        await this.api.send('POST', `/supplier-invoices/${invoiceId}/settlements`, {
          id,
          paymentId: null,
          creditNoteId: null,
          paidOn: day,
          amountCents,
        });
      else
        await this.api.send('POST', `/invoices/${invoiceId}/payment-entries`, {
          id,
          kind: 'payment',
          happenedOn: day,
          amountCents,
          channel: null,
        });
    } catch (error: unknown) {
      said = { key: refund ? settlementRefusal(error) : entryRefusal(error), error: true };
    }
    try {
      await this.load();
    } catch {
      said = { key: 'customerPayments.failed', error: true };
    }
    return said;
  };
}
