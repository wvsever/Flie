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
import { formatEuro } from '../shared/expense-receipts';
import { BankFileList, type BankParty, type BankPart } from './bank-file-list';
import type { BankInvoice, BankPayment } from './bank-file-rules';
import { readBankruptParties, type BankruptParties } from './bankruptcy-warning';
import {
  receiptBankInvoice,
  receiptChoiceOf,
  receiptChoices,
  repaidBankInvoice,
  someReceipts,
  type ReceiptChoice,
  type RepayableReceipts,
} from './receipt-bank-rules';
import { entryRefusal, refundBankInvoice, type CustomerPayments } from './customer-payment-rules';
import {
  recordedPaymentFor,
  settlementRefusal,
  supplierBankInvoices,
} from './supplier-bank-file-rules';
import type { ToPay } from './supplier-to-pay-rules';

/**
 * Which supplier invoices the bank paid, by its statement file (BC70, ADR 0178), for
 * administrators. Only what the office confirms is stored, the same way as under "Paid". Flie pays
 * nothing and does not say that a payment was allowed. Money that went back to a customer who paid
 * too much is recorded on that customer's invoice (BC66), and money for a worker's receipts on those
 * receipts (BC14).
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
        <p>
          <a routerLink="/invoices/bank-file">{{ i18n.t('bankPaid.cameIn') }}</a>
        </p>
        <p>
          <a routerLink="/expense-receipts">{{ i18n.t('expenseReceipts.title') }}</a>
        </p>
      </header>
      @if (listed(); as listed) {
        <p class="notice small" role="note">{{ i18n.t('bankPaid.withheld') }}</p>
        <flie-bank-file-list
          direction="out"
          [invoices]="invoices()"
          [alsoFor]="alsoFor"
          [truncated]="truncated()"
          [store]="store"
          [noteFor]="noteFor"
          [partyOf]="partyOf"
          [bankrupt]="bankrupt()"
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
  protected readonly bankrupt = signal<BankruptParties | null>(null);
  private readonly customers = signal<CustomerPayments['invoices']>([]);
  /** Invoices of customers who paid too much, while the company follows their payments. */
  private readonly refunds = computed<readonly BankInvoice[]>(() =>
    this.customers().flatMap((invoice) => refundBankInvoice(invoice) ?? []),
  );
  /** Workers' receipts still to pay back, and what was paid back lately. */
  private readonly receipts = signal<RepayableReceipts>({ complete: true, receipts: [] });
  /** Repayments recorded on this page: the server knows their day, not the bank's payment. */
  private readonly justRepaid = signal<readonly BankInvoice[]>([]);
  protected readonly truncated = computed(() =>
    [
      this.listed()?.truncated === true ? this.i18n.t('supplierInvoices.truncated') : '',
      this.receipts().complete ? '' : this.i18n.t('expenseReceipts.repay.more'),
    ]
      .join(' ')
      .trim(),
  );
  protected readonly invoices = computed(() => {
    const all = this.listed();
    return [
      ...(all === null ? [] : supplierBankInvoices(all)),
      ...this.refunds().map((invoice) => ({
        ...invoice,
        label: this.i18n.t('bankPaid.ownInvoice', { number: invoice.number }),
      })),
      ...receiptChoices(this.receipts().receipts).map((choice) =>
        receiptBankInvoice(choice, this.receiptLabel(choice)),
      ),
      ...this.justRepaid(),
      ...(this.receipts().repaid ?? []).map(({ name, repaidOn, amountCents }, index) =>
        repaidBankInvoice(this.i18n.t('bankPaid.receiptsOf', { name }), {
          id: String(index),
          amountCents,
          happenedOn: repaidOn,
        }),
      ),
    ];
  });

  ngOnInit(): void {
    void this.load()
      .then(async () => {
        this.bankrupt.set(await readBankruptParties(this.api));
      })
      .catch(() => {
        this.failed.set(true);
      });
  }

  private async load(): Promise<void> {
    const [listed, { invoices }, receipts] = await Promise.all([
      this.api.get<ToPay>('/supplier-invoices-to-pay'),
      this.api.get<CustomerPayments>('/customer-payments'),
      this.api.get<RepayableReceipts>('/expense-receipts/repayment'),
    ]);
    this.customers.set(invoices);
    this.receipts.set(receipts);
    this.listed.set(listed);
  }

  /** Some of a worker's receipts that add up to this payment; named by their days. */
  protected readonly alsoFor = (payment: BankPayment, leftCents: number): BankInvoice[] =>
    someReceipts(this.receipts().receipts, payment, leftCents).map((choice) =>
      receiptBankInvoice(
        choice,
        this.i18n.t('bankPaid.receiptsSome', {
          count: choice.days.length,
          days: choice.days.map((day) => this.i18n.formatLocalDate(day)).join(', '),
        }),
      ),
    );

  private receiptLabel({ receiptIds, spentOn }: ReceiptChoice): string {
    return receiptIds.length === 1
      ? this.i18n.t('bankPaid.receipt', { day: this.i18n.formatLocalDate(spentOn) })
      : this.i18n.t('bankPaid.receipts', { count: receiptIds.length });
  }
  private choiceOf({ invoiceId }: Pick<BankPart, 'invoiceId'>): ReceiptChoice | null {
    return receiptChoiceOf(this.receipts().receipts, invoiceId);
  }
  private isRefund({ invoiceId }: Pick<BankPart, 'invoiceId'>): boolean {
    return this.refunds().some(({ id }) => id === invoiceId);
  }

  protected readonly partyOf = (invoiceId: string): BankParty | null => {
    const invoice = this.listed()?.documents.find(({ id }) => id === invoiceId);
    if (invoice !== undefined)
      return { companyNumber: invoice.companyNumber, name: invoice.supplierName };
    const customer = this.customers().find(({ id }) => id === invoiceId);
    return customer === undefined
      ? null
      : { companyNumber: customer.billToVatNumber, name: customer.billToName };
  };

  private paymentOf(part: Omit<BankPart, 'id'>): ToPay['payments'][number] | null {
    const all = this.listed();
    return all === null ? null : recordedPaymentFor(all, part);
  }
  protected readonly noteFor = (part: Omit<BankPart, 'id'>): string => {
    const choice = this.choiceOf(part);
    if (choice !== null)
      return choice.cents === part.amountCents
        ? this.i18n.t('bankPaid.receiptsNote', { name: choice.name })
        : this.i18n.t('bankPaid.receiptsWhole', {
            amount: formatEuro(choice.cents, this.i18n.locale()),
          });
    if (this.isRefund(part)) return this.i18n.t('bankPaid.refund');
    const payment = this.paymentOf(part);
    return payment === null
      ? ''
      : this.i18n.t('bankPaid.withPayment', { day: this.i18n.formatLocalDate(payment.paidOn) });
  };

  protected readonly store = async (
    part: BankPart,
  ): Promise<{ key: MessageKey; error: boolean }> => {
    const choice = this.choiceOf(part);
    if (choice !== null) return this.repay(choice, part);
    const refund = this.isRefund(part);
    let said: { key: MessageKey; error: boolean } = {
      key: refund ? 'customerPayments.saved' : 'toPay.saved',
      error: false,
    };
    const paymentId = this.paymentOf(part)?.paymentId ?? null;
    try {
      if (refund)
        await this.api.send('POST', `/invoices/${part.invoiceId}/payment-entries`, {
          id: part.id,
          kind: 'refund',
          happenedOn: part.day,
          amountCents: part.amountCents,
          channel: null,
        });
      else
        await this.api.send('POST', `/supplier-invoices/${part.invoiceId}/settlements`, {
          id: part.id,
          paymentId,
          creditNoteId: null,
          paidOn: paymentId === null ? part.day : null,
          amountCents: part.amountCents,
        });
    } catch (error: unknown) {
      said = { key: refund ? entryRefusal(error) : settlementRefusal(error), error: true };
    }
    try {
      await this.load();
    } catch {
      said = { key: 'toPay.failed', error: true };
    }
    return said;
  };

  /** A receipt is paid back as a whole or not at all, so another amount is not recorded. */
  private async repay(
    choice: ReceiptChoice,
    part: BankPart,
  ): Promise<{ key: MessageKey; error: boolean }> {
    if (choice.cents !== part.amountCents) return { key: 'bankPaid.receiptsOther', error: true };
    let said: { key: MessageKey; error: boolean } = { key: 'bankPaid.repaid', error: false };
    try {
      await this.api.send('POST', '/expense-receipts/repayment', {
        receiptIds: choice.receiptIds,
        repaidOn: part.day,
      });
      const label = this.i18n.t('bankPaid.receiptsOf', { name: choice.name });
      this.justRepaid.update((all) => [
        ...all,
        repaidBankInvoice(label, {
          id: part.id,
          amountCents: part.amountCents,
          happenedOn: part.day,
        }),
      ]);
    } catch (error: unknown) {
      const early = error instanceof ApiError && error.reason === 'before-expense';
      said = {
        key: early
          ? 'bankPaid.beforeExpense'
          : error instanceof ApiError
            ? error.messageKey()
            : 'error.generic',
        error: true,
      };
    }
    try {
      await this.load();
    } catch {
      said = { key: 'toPay.failed', error: true };
    }
    return said;
  }
}
