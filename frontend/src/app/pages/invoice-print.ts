import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import type { InvoiceDetail, InvoiceLine, InvoiceSettings } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { vatPaybackStatement } from './credit-note-statement';
import { formatMoney, formatQuantity, formatRate, totalsOf, unitKey } from './invoice-rules';
import { inPlaceOfTax } from './invoice-statements';

/**
 * The invoice as a document (B3, ADR 0068): what the page shows and what Print puts on paper or
 * in a PDF through the browser's own print dialog. A draft says it is a draft and has no number.
 * Nothing here says the invoice meets a legal requirement or was sent.
 */
@Component({
  selector: 'flie-invoice-print',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .invoice-doc {
      min-width: 0;
    }
    .invoice-doc .invoice-parties {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem 2rem;
    }
    .invoice-doc .invoice-parties > div {
      flex: 1 1 14rem;
      min-width: 0;
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    .invoice-doc .invoice-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    .invoice-doc table {
      width: 100%;
      border-collapse: collapse;
      font-variant-numeric: tabular-nums;
    }
    .invoice-doc th,
    .invoice-doc td {
      padding: 0.25rem 0.5rem;
      text-align: start;
      border-bottom: 1px solid var(--border, #d0d5dd);
      vertical-align: top;
    }
    .invoice-doc .num {
      text-align: end;
      white-space: nowrap;
    }
    .invoice-doc dl {
      display: grid;
      grid-template-columns: auto auto;
      justify-content: end;
      gap: 0.125rem 1rem;
      font-variant-numeric: tabular-nums;
    }
    .invoice-doc dd {
      margin: 0;
      text-align: end;
    }
    .invoice-doc .gross {
      font-weight: 700;
    }
    @media print {
      body.printing-invoice * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-invoice:has(.invoice-doc)
        :not(:has(.invoice-doc), .invoice-doc, .invoice-doc *) {
        display: none;
      }
      body.printing-invoice .invoice-doc,
      body.printing-invoice .invoice-doc * {
        visibility: visible;
      }
      body.printing-invoice .invoice-doc {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
      body.printing-invoice .invoice-doc .invoice-scroll {
        overflow: visible;
      }
    }
  `,
  template: `
    <article class="card invoice-doc" [attr.aria-label]="heading()">
      <h2>{{ heading() }}</h2>
      @if (invoice().kind === 'credit-note' && detail().credited; as credited) {
        <p>
          {{ i18n.t('invoices.correctsInvoice', { number: credited.invoice.number ?? '—' }) }}
        </p>
      }
      @if (earlierNumbers(); as numbers) {
        <p data-earlier-documents>{{ i18n.t('invoices.earlierDocuments', { numbers }) }}</p>
      }
      <div class="invoice-parties">
        <div>
          <h3 class="small">{{ i18n.t('invoices.from') }}</h3>
          <strong>{{ seller().name }}</strong>
          @if (seller().address !== '') {
            <br />{{ seller().address }}
          }
          @if (seller().vat; as vat) {
            <br />{{ i18n.t('invoices.vatNumber', { number: vat }) }}
          }
        </div>
        <div>
          <h3 class="small">{{ i18n.t('invoices.to') }}</h3>
          <strong>{{ invoice().billToName }}</strong>
          @if (invoice().billToAddress !== '') {
            <br />{{ invoice().billToAddress }}
          }
          @if (invoice().billToVatNumber; as vat) {
            <br />{{ i18n.t('invoices.vatNumber', { number: vat }) }}
          }
        </div>
        <div>
          @if (invoice().issuedOn; as issuedOn) {
            {{ i18n.t('invoices.issuedOn', { date: date(issuedOn) }) }}
          } @else {
            {{ i18n.t('invoices.notIssued') }}
          }
          @if (invoice().dueOn; as dueOn) {
            <br />{{ i18n.t('invoices.dueOn', { date: date(dueOn) }) }}
          } @else if (invoice().paymentTermDays !== null) {
            <br />{{ i18n.t('invoices.termDays', { days: invoice().paymentTermDays ?? 0 }) }}
          }
          <br />{{ i18n.t('invoices.projectIs', { project: detail().project.label }) }}
          @if (invoice().customerReference; as reference) {
            <br />{{ i18n.t('invoices.yourReference', { reference: reference }) }}
          }
        </div>
      </div>

      <div
        class="invoice-scroll"
        tabindex="0"
        role="region"
        [attr.aria-label]="i18n.t('invoices.lines')"
      >
        <table>
          <caption class="visually-hidden">
            {{
              i18n.t('invoices.lines')
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">{{ i18n.t('invoices.description') }}</th>
              <th scope="col" class="num">{{ i18n.t('invoices.quantity') }}</th>
              <th scope="col" class="num">{{ i18n.t('invoices.unitPrice') }}</th>
              <th scope="col" class="num">{{ i18n.t('invoices.tax') }}</th>
              <th scope="col" class="num">{{ i18n.t('invoices.net') }}</th>
            </tr>
          </thead>
          <tbody>
            @for (line of detail().lines; track line.id) {
              <tr>
                <td>{{ line.description }}</td>
                <td class="num">{{ quantity(line.quantityThousandths) }} {{ unit(line.unit) }}</td>
                <td class="num">{{ money(line.unitPriceCents) }}</td>
                <td class="num">{{ shifted(line) ?? line.taxLabel }}</td>
                <td class="num">{{ money(line.netCents) }}</td>
              </tr>
            } @empty {
              <tr>
                <td colspan="5" class="muted">{{ i18n.t('invoices.noLines') }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <dl [attr.aria-label]="i18n.t('invoices.totals')">
        @for (group of replaced(); track group.statement) {
          <dt data-tax-replaced>
            {{
              i18n.t('invoices.taxShifted', { statement: group.statement, net: money(group.net) })
            }}
          </dt>
          <dd></dd>
        }
        @for (group of taxed(); track group.taxRateBasisPoints) {
          <dt>
            {{
              i18n.t('invoices.taxOn', {
                label: group.taxLabel,
                rate: rate(group.taxRateBasisPoints),
                net: money(group.netCents),
              })
            }}
          </dt>
          <dd>{{ money(group.taxCents) }}</dd>
        }
        <dt [class.gross]="noTax()">{{ i18n.t('invoices.totalNet') }}</dt>
        <dd [class.gross]="noTax()">{{ money(totals().netCents) }}</dd>
        @if (!noTax()) {
          <dt>{{ i18n.t('invoices.totalTax') }}</dt>
          <dd>{{ money(totals().taxCents) }}</dd>
          <dt class="gross">{{ i18n.t('invoices.totalGross') }}</dt>
          <dd class="gross">{{ money(totals().grossCents) }}</dd>
        }
      </dl>

      @if (progress(); as progress) {
        <h3 class="small">{{ i18n.t('invoices.progressSummary') }}</h3>
        <dl>
          <dt>{{ i18n.t('invoices.contractValue') }}</dt>
          <dd>{{ money(progress.total) }}</dd>
          <dt>{{ i18n.t('invoices.claimedBefore') }}</dt>
          <dd>{{ money(progress.before) }}</dd>
          <dt>{{ i18n.t('invoices.claimedNow') }}</dt>
          <dd>{{ money(progress.claimed) }}</dd>
          <dt>{{ i18n.t('invoices.claimedLeft') }}</dt>
          <dd>{{ money(progress.left) }}</dd>
        </dl>
      }

      @for (note of taxNotes(); track note) {
        <p class="small">{{ note }}</p>
      }
      @if (vatPayback(); as statement) {
        <p class="small" data-vat-payback>{{ statement }}</p>
      }
      @if (invoice().note; as note) {
        <p class="small" style="white-space: pre-line">{{ note }}</p>
      }
      @if (seller().bank; as bank) {
        <p class="small">{{ i18n.t('invoices.payTo', { account: bank }) }}</p>
      }
    </article>
  `,
})
export class InvoicePrint {
  protected readonly i18n = inject(I18n);
  readonly detail = input.required<InvoiceDetail>();
  /** The seller details a draft will be issued with; an issued invoice prints its own copy. */
  readonly settings = input<InvoiceSettings | null>(null);
  readonly timeZone = input('Europe/Brussels');

  protected readonly invoice = computed(() => this.detail().invoice);
  protected readonly totals = computed(() => {
    const invoice = this.invoice();
    return invoice.grossCents !== null && invoice.netCents !== null && invoice.taxCents !== null
      ? {
          ...totalsOf(this.detail().lines),
          netCents: invoice.netCents,
          taxCents: invoice.taxCents,
          grossCents: invoice.grossCents,
        }
      : totalsOf(this.detail().lines);
  });
  /**
   * Reverse charge and the small-business scheme: the statement takes the place of the rate and of
   * the VAT (royal decree no. 1, art. 5, § 1, 9°bis and 10°quater, and art. 20, § 3).
   */
  protected readonly replaced = computed(() => {
    const nets = new Map<string, number>();
    for (const line of this.detail().lines) {
      const statement = this.shifted(line);
      if (statement !== null) nets.set(statement, (nets.get(statement) ?? 0) + line.netCents);
    }
    return [...nets].map(([statement, net]) => ({ statement, net }));
  });
  /** The other lines, per rate. */
  protected readonly taxed = computed(
    () => totalsOf(this.detail().lines.filter((line) => this.shifted(line) === null)).groups,
  );
  /** Nothing on the document has a rate, so it states no VAT total either. */
  protected readonly noTax = computed(
    () => this.replaced().length > 0 && this.taxed().length === 0,
  );
  protected readonly seller = computed(() => {
    const invoice = this.invoice();
    if (invoice.state === 'issued')
      return {
        name: invoice.sellerName ?? '',
        address: invoice.sellerAddress ?? '',
        vat: invoice.sellerVatNumber,
        bank: invoice.sellerBankAccount,
      };
    const settings = this.settings();
    return {
      name: settings?.sellerName ?? '',
      address: settings?.sellerAddress ?? '',
      vat: settings?.sellerVatNumber ?? null,
      bank: settings?.sellerBankAccount ?? null,
    };
  });
  protected readonly taxNotes = computed(() => [
    ...new Set(
      this.detail()
        .lines.map((line) => line.taxNote)
        .filter((note): note is string => note !== null),
    ),
  ]);
  protected readonly vatPayback = computed(() =>
    vatPaybackStatement(this.detail(), this.i18n.language()),
  );
  /** Progress claimed on this invoice, and before it on the project's other issued invoices. */
  protected readonly progress = computed(() => {
    const detail = this.detail();
    const claimed = detail.lines
      .filter((line) => line.kind === 'progress')
      .reduce((sum, line) => sum + line.netCents, 0);
    const total = detail.project.contractValueCents;
    if (claimed === 0 || total === null) return null;
    const before = detail.project.previousProgressCents;
    return { total, before, claimed, after: before + claimed, left: total - before - claimed };
  });

  /**
   * The numbers of the project's earlier progress claims and their credit notes, which a later
   * claim refers to (royal decree no. 1, art. 5, § 1, 11°); null when there are none.
   */
  protected readonly earlierNumbers = computed(() => {
    const numbers = this.detail().earlierDocuments.map((document) => document.number);
    return numbers.length === 0 ? null : numbers.join(', ');
  });

  protected heading(): string {
    const invoice = this.invoice();
    const kind = this.i18n.t(
      invoice.kind === 'credit-note' ? 'invoices.creditNote' : 'invoices.invoice',
    );
    return invoice.number === null
      ? this.i18n.t('invoices.draftHeading', { kind })
      : `${kind} ${invoice.number}`;
  }

  protected shifted(line: InvoiceLine): string | null {
    return inPlaceOfTax(line, this.i18n.language());
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected quantity(thousandths: number): string {
    return formatQuantity(thousandths, this.i18n.locale());
  }

  protected rate(basisPoints: number): string {
    return formatRate(basisPoints, this.i18n.locale());
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  protected unit(unit: string): string {
    const key = unitKey(unit);
    return key === null ? unit : this.i18n.t(key);
  }
}
