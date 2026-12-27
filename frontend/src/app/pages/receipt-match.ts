import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import type { ReceiptMatch } from './supplier-to-pay-rules';

/**
 * Says that a supplier's invoice looks like a receipt a worker handed in, so that the office checks
 * before it pays twice (BC14, ADR 0135). A note only, without the worker's name.
 */
@Component({
  selector: 'flie-receipt-match',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    span {
      display: block;
    }
  `,
  template: `
    @for (one of lines(); track one.id) {
      <span class="small" data-receipt-match>{{ one.text }}</span>
    }
  `,
})
export class ReceiptMatchNote {
  private readonly i18n = inject(I18n);
  readonly invoiceId = input.required<string>();
  /** Absent in an answer from before it. */
  readonly matches = input<readonly ReceiptMatch[] | undefined>();

  protected readonly lines = computed(() =>
    (this.matches() ?? [])
      .filter(({ invoiceId }) => invoiceId === this.invoiceId())
      .map(({ receiptId, spentOn, amountCents, repaidOn }) => ({
        id: receiptId,
        text: this.i18n.t(repaidOn === null ? 'toPay.receipt' : 'toPay.receiptRepaid', {
          day: this.i18n.formatLocalDate(spentOn),
          amount: formatEuro(amountCents, this.i18n.locale()),
          repaid: repaidOn === null ? '' : this.i18n.formatLocalDate(repaidOn),
        }),
      })),
  );
}
