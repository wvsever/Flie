import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { InvoiceDetail } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  invoiceParticulars,
  type Particular,
  type ParticularStatus,
  type SellerDetails,
} from './invoice-particulars-rules';

/**
 * What the VAT rules ask an invoice to state, beside what this one holds (BC38, ADR 0068
 * amendment of 23 December 2026): missing first, then what the office checks itself. Advice only.
 */
@Component({
  selector: 'flie-invoice-particulars',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="invoice-particulars-heading">
      <h2 id="invoice-particulars-heading">{{ i18n.t('invoices.particulars.title') }}</h2>
      <p class="small" data-particulars-summary>
        {{
          i18n.t('invoices.particulars.summary', {
            missing: missing().length,
            check: toCheck().length,
          })
        }}
      </p>
      @if (missing().length > 0) {
        <ul class="rows" data-particulars="missing">
          @for (item of missing(); track item.id) {
            <li class="row">
              <span class="badge">{{ i18n.t('invoices.particulars.missing') }}</span>
              {{ text(item) }}
            </li>
          }
        </ul>
      }
      <details>
        <summary>{{ i18n.t('invoices.particulars.rest') }}</summary>
        <ul class="rows" data-particulars="rest">
          @for (item of rest(); track item.id) {
            <li class="row">
              <span class="badge">{{ statusText(item.status) }}</span>
              {{ text(item) }}
            </li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('invoices.particulars.hint') }}</p>
      </details>
      @if (noDueDate()) {
        <p class="small">{{ i18n.t('invoices.advice.no-due-date') }}</p>
      }
    </section>
  `,
})
export class InvoiceParticulars {
  protected readonly i18n = inject(I18n);
  readonly detail = input.required<InvoiceDetail>();
  /** The seller details a draft will be issued with; an issued invoice has its own copy. */
  readonly settings = input<SellerDetails | null>(null);

  private readonly items = computed(() => invoiceParticulars(this.detail(), this.settings()));
  protected readonly missing = computed(() => this.having('missing'));
  protected readonly toCheck = computed(() => this.having('check'));
  protected readonly rest = computed(() => [...this.toCheck(), ...this.having('present')]);
  /** Not a particular of art. 5; the customer still needs to know when to pay. */
  protected readonly noDueDate = computed(() => {
    const { invoice } = this.detail();
    return invoice.kind === 'invoice' && invoice.paymentTermDays === null;
  });

  private having(status: ParticularStatus): Particular[] {
    return this.items().filter((item) => item.status === status);
  }

  protected statusText(status: ParticularStatus): string {
    return this.i18n.t(`invoices.particulars.${status}` as MessageKey);
  }

  protected text(item: Particular): string {
    const words = this.i18n.t(`invoices.particular.${item.id}` as MessageKey);
    return `${words} (${this.i18n.t('invoices.particulars.article', { number: item.article })})`;
  }
}
