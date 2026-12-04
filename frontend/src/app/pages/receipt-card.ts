import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { Outbox } from '../offline/outbox';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';

/** Where receipts wait in the outbox (BC14, ADR 0037). */
export const RECEIPTS_PATH = '/expense-receipts';

/**
 * Today's expenses card (BC14, ADR 0037): a way to the receipts page, and how many receipts this
 * phone still has to send. The page itself loads only when opened.
 */
@Component({
  selector: 'flie-receipt-card',
  imports: [Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [CARD_HEAD_STYLES],
  template: `
    <section class="card" aria-labelledby="receipt-card-heading">
      <div class="card-head">
        <span class="card-icon"><flie-icon name="payroll" /></span>
        <h2 id="receipt-card-heading">{{ i18n.t('expenseReceipts.cardTitle') }}</h2>
      </div>
      <p class="muted small">{{ i18n.t('expenseReceipts.cardHint') }}</p>
      @if (waiting() > 0) {
        <p role="status">{{ i18n.t('expenseReceipts.cardWaiting', { count: waiting() }) }}</p>
      }
      <a id="receipt-card-open" class="btn btn-secondary" routerLink="/expense-receipts">{{
        i18n.t('expenseReceipts.cardOpen')
      }}</a>
    </section>
  `,
})
export class ReceiptCard {
  protected readonly i18n = inject(I18n);
  private readonly outbox = inject(Outbox);
  protected readonly waiting = computed(
    () => this.outbox.actions().filter((action) => action.path.startsWith(RECEIPTS_PATH)).length,
  );
}
