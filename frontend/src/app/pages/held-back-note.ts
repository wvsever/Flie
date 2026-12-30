import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { disputedOf, heldBackOf, type PayableDocument } from './supplier-to-pay-rules';

/**
 * Says beside an open invoice what the company holds back of it, with the way to the page where a
 * release is recorded (BC68, ADR 0135), and what is in dispute (BC124, ADR 0226). A note only: paying all of it stays possible.
 */
@Component({
  selector: 'flie-held-back-note',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    span {
      display: block;
    }
    a {
      display: inline-block;
      min-height: 24px;
    }
  `,
  template: `
    @if (cents() > 0) {
      <span class="small" data-held-back
        >{{ text() }} <a routerLink="/held-amounts">{{ i18n.t('held.title') }}</a></span
      >
    }
    @if (disputed() > 0) {
      <span class="small" data-disputed
        >{{ disputedText() }}
        <a [routerLink]="['/withholding-checks/supplier-invoices', invoice().id, 'contest']">{{
          i18n.t('contest.open')
        }}</a></span
      >
    }
  `,
})
export class HeldBackNote {
  protected readonly i18n = inject(I18n);
  readonly invoice = input.required<PayableDocument>();

  protected readonly cents = computed(() => heldBackOf(this.invoice()));
  protected readonly disputed = computed(() => disputedOf(this.invoice()));
  protected readonly disputedText = computed(() =>
    this.i18n.t('toPay.disputed', { amount: formatEuro(this.disputed(), this.i18n.locale()) }),
  );
  protected readonly text = computed(() =>
    this.i18n.t('toPay.heldBack', { amount: formatEuro(this.cents(), this.i18n.locale()) }),
  );
}
