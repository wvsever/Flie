import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { creditsFor, type PayableDocument, type ToPay } from './supplier-to-pay-rules';

/**
 * Says beside an open invoice that a credit note of the same supplier was not set off yet, so that
 * the office does not pay the whole invoice by oversight (BC70, ADR 0135). A note only.
 */
@Component({
  selector: 'flie-open-credit-note',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    span {
      display: block;
    }
  `,
  template: `
    @for (one of lines(); track one.id) {
      <span class="small" data-open-credit>{{ one.text }}</span>
    }
  `,
})
export class OpenCreditNote {
  private readonly i18n = inject(I18n);
  readonly invoice = input.required<PayableDocument>();
  readonly all = input.required<ToPay | null>();

  protected readonly lines = computed(() => {
    const all = this.all();
    return (all === null ? [] : creditsFor(this.invoice(), all)).map((note) => ({
      id: note.id,
      text: this.i18n.t('toPay.openCredit', {
        number: note.number,
        amount: formatEuro(note.openCents, this.i18n.locale()),
      }),
    }));
  });
}
