import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { amountText, parseAmountCents } from '../shared/quotations';
import { targetsFor, type ToPay } from './supplier-to-pay-rules';

const REFUSALS: ReadonlySet<string> = new Set([
  'over-payment',
  'over-invoice',
  'already-settled',
  'other-company',
]);

/**
 * Which supplier invoices one recorded payment settled, and a form to link it to another (BC70, ADR
 * 0135). The likeliest invoice comes first; only a person links. Undoing is on the page with the
 * invoices to pay.
 */
@Component({
  selector: 'flie-payment-invoices',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: grid;
      gap: 0.5rem;
      justify-items: start;
    }
    p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    form {
      width: 100%;
    }
  `,
  template: `
    @for (link of linked(); track link.id) {
      <p class="small" data-linked>
        {{ i18n.t('payments.forInvoice', { amount: euro(link.cents), number: link.number }) }}
      </p>
    }
    @if (left(); as left) {
      @if (linked().length > 0) {
        <p class="small muted" data-left>
          {{ i18n.t('payments.notLinked', { amount: euro(left.leftCents) }) }}
        </p>
      }
      @if (targets().length > 0) {
        <button
          type="button"
          class="btn btn-secondary"
          [attr.aria-expanded]="opened()"
          [attr.aria-label]="
            i18n.t('payments.linkNamed', { day: i18n.formatLocalDate(left.paidOn) })
          "
          (click)="toggle()"
        >
          {{ i18n.t('payments.link') }}
        </button>
      }
    }
    @if (opened() && targets().length > 0) {
      <form class="form" (submit)="link($event)">
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="'link-invoice-' + paymentId()">{{
              i18n.t('payments.linkTo')
            }}</label>
            <select [id]="'link-invoice-' + paymentId()" (change)="pick($any($event.target).value)">
              @for (option of targets(); track option.invoice.id) {
                <option
                  [value]="option.invoice.id"
                  [selected]="option.invoice.id === target()?.invoice?.id"
                >
                  {{ option.invoice.number }} ·
                  {{ i18n.t('toPay.stillOpen', { amount: euro(option.invoice.openCents) }) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'link-amount-' + paymentId()">{{
              i18n.t('toPay.amount')
            }}</label>
            <input
              [id]="'link-amount-' + paymentId()"
              inputmode="decimal"
              autocomplete="off"
              required
              [attr.aria-describedby]="'link-hint-' + paymentId()"
              [value]="amount()"
              (input)="change($any($event.target).value)"
            />
            <span [id]="'link-hint-' + paymentId()" class="muted small">{{
              i18n.t('toPay.amountHint')
            }}</span>
          </div>
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
          {{ i18n.t('toPay.save') }}
        </button>
      </form>
    }
    @if (error(); as error) {
      <p class="notice notice-error" role="alert">{{ error }}</p>
    }
  `,
})
export class PaymentInvoices {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly paymentId = input.required<string>();
  readonly all = input.required<ToPay>();
  /** A link was made: the page reads the list again. */
  readonly linkedNow = output();

  protected readonly opened = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly amount = signal('');
  private readonly picked = signal('');
  /** Kept until the link is made or edited, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  protected readonly linked = computed(() => {
    const { documents, settlements } = this.all();
    return settlements
      .filter(({ paymentId, cancelled }) => paymentId === this.paymentId() && !cancelled)
      .map(({ id, invoiceId, amountCents }) => ({
        id,
        cents: amountCents,
        number: documents.find((document) => document.id === invoiceId)?.number ?? '–',
      }));
  });
  /** The payment while something of it is linked to no invoice. */
  protected readonly left = computed(
    () => this.all().payments.find(({ paymentId }) => paymentId === this.paymentId()) ?? null,
  );
  protected readonly targets = computed(() => {
    const left = this.left();
    return left === null ? [] : targetsFor(left, this.all());
  });
  protected readonly target = computed(
    () =>
      this.targets().find(({ invoice }) => invoice.id === this.picked()) ??
      this.targets().at(0) ??
      null,
  );
  protected readonly complete = computed(() => (parseAmountCents(this.amount()) ?? 0) > 0);

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected toggle(): void {
    this.opened.update((opened) => !opened);
    this.error.set(null);
    this.pick('');
  }

  protected pick(invoiceId: string): void {
    this.picked.set(invoiceId);
    const cents = this.target()?.cents;
    this.change(cents === undefined ? '' : amountText(cents));
  }

  protected change(amount: string): void {
    this.sendId = crypto.randomUUID();
    this.amount.set(amount);
  }

  protected async link(event: Event): Promise<void> {
    event.preventDefault();
    const target = this.target();
    if (target === null || this.busy() || !this.complete()) return;
    this.busy.set(true);
    this.error.set(null);
    try {
      await this.api.send('POST', `/supplier-invoices/${target.invoice.id}/settlements`, {
        id: this.sendId,
        paymentId: this.paymentId(),
        creditNoteId: null,
        paidOn: null,
        amountCents: parseAmountCents(this.amount()),
      });
      this.opened.set(false);
      this.linkedNow.emit();
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.error.set(
        this.i18n.t(
          REFUSALS.has(reason) ? (`toPay.error.${reason}` as MessageKey) : 'toPay.failed',
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
