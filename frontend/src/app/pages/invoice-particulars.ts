import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { InvoiceDetail } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  invoiceAdvice,
  invoiceParticulars,
  type InvoiceAdvice,
  type Particular,
  type ParticularStatus,
  type SellerDetails,
} from './invoice-particulars-rules';
import { statementsFor, type Statement } from './invoice-statements';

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
      @for (statement of statements(); track statement.id) {
        <details [attr.data-statement]="statement.id">
          <summary>{{ i18n.t(statementKey(statement.id)) }}</summary>
          @for (words of statement.words; track words) {
            <blockquote class="small">{{ words }}</blockquote>
          }
          <p class="small muted">{{ i18n.t('invoices.statement.copy') }}</p>
        </details>
      }
      @for (advice of advices(); track advice) {
        <p class="small" [attr.data-advice]="advice">{{ i18n.t(adviceKey(advice)) }}</p>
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
  /** The long statements this invoice may need and does not carry yet. */
  protected readonly statements = computed(() => {
    const { lines, invoice } = this.detail();
    return statementsFor(lines, invoice.note, this.i18n.language());
  });
  /** Not particulars of art. 5. */
  protected readonly advices = computed(() => invoiceAdvice(this.detail()));

  private having(status: ParticularStatus): Particular[] {
    return this.items().filter((item) => item.status === status);
  }

  protected statementKey(id: Statement['id']): MessageKey {
    return `invoices.statement.${id}`;
  }
  protected adviceKey(advice: InvoiceAdvice): MessageKey {
    return `invoices.advice.${advice}`;
  }

  protected statusText(status: ParticularStatus): string {
    return this.i18n.t(`invoices.particulars.${status}` as MessageKey);
  }

  protected text(item: Particular): string {
    const words = this.i18n.t(`invoices.particular.${item.id}` as MessageKey);
    return `${words} (${this.i18n.t('invoices.particulars.article', { number: item.article })})`;
  }
}
