import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { aboveListed, lineCents, statementCents, type ClaimLine } from './claim-statement-rules';
import { formatMoney, formatQuantity, unitKey } from './invoice-rules';
import type { PublicClaim, PublicContract } from './public-contract-rules';

interface PrintedRow {
  readonly description: string;
  readonly price: string;
  readonly listed: string;
  readonly earlier: string;
  readonly now: string;
  readonly toDate: string;
  readonly above: string | null;
  readonly amount: string;
}

/**
 * The saved statement as a document (BC25, ADR 0094), printed through the browser's own dialog.
 * The day and the signature stay open, since the contractor dates and signs the claim on paper or
 * in the authority's own system.
 */
@Component({
  selector: 'flie-claim-statement-print',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .claim-doc .claim-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    .claim-doc table {
      width: 100%;
      border-collapse: collapse;
      font-variant-numeric: tabular-nums;
    }
    .claim-doc th,
    .claim-doc td {
      padding: 0.25rem 0.5rem;
      text-align: start;
      border-bottom: 1px solid var(--border, #d0d5dd);
      vertical-align: top;
    }
    .claim-doc .num {
      text-align: end;
      white-space: nowrap;
    }
    .claim-doc .claim-sign {
      margin-bottom: 3rem;
    }
    @media print {
      body.printing-claim * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-claim:has(.claim-doc) :not(:has(.claim-doc), .claim-doc, .claim-doc *) {
        display: none;
      }
      body.printing-claim .claim-doc,
      body.printing-claim .claim-doc * {
        visibility: visible;
      }
      body.printing-claim .claim-doc {
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
      body.printing-claim .claim-doc .claim-scroll {
        overflow: visible;
      }
    }
  `,
  template: `
    <article class="claim-doc" [attr.aria-label]="i18n.t('claimStatement.document')">
      <h2>{{ i18n.t('claimStatement.document') }}</h2>
      <p>
        <strong>{{ company() }}</strong>
        <br />{{ i18n.t('claimStatement.to', { authority: contract().authority }) }}
        @if (contract().reference; as reference) {
          <br />{{ i18n.t('claimStatement.reference', { reference }) }}
        }
        <br />{{ project() }} · {{ i18n.t('publicContract.claimName', { label: claim().label }) }}
      </p>
      <div
        class="claim-scroll"
        tabindex="0"
        role="region"
        [attr.aria-label]="i18n.t('claimStatement.open')"
      >
        <table>
          <thead>
            <tr>
              <th scope="col">{{ i18n.t('claimStatement.description') }}</th>
              <th scope="col" class="num">{{ i18n.t('claimStatement.column.price') }}</th>
              <th scope="col" class="num">{{ i18n.t('claimStatement.column.listed') }}</th>
              <th scope="col" class="num">{{ i18n.t('claimStatement.column.earlier') }}</th>
              <th scope="col" class="num">{{ i18n.t('claimStatement.column.now') }}</th>
              <th scope="col" class="num">{{ i18n.t('claimStatement.column.toDate') }}</th>
              <th scope="col" class="num">{{ i18n.t('claimStatement.column.amount') }}</th>
            </tr>
          </thead>
          @for (group of groups(); track group.kind) {
            <tbody>
              <tr>
                <th scope="rowgroup" colspan="7">{{ i18n.t(group.title) }}</th>
              </tr>
              @for (row of group.rows; track $index) {
                <tr>
                  <td>
                    {{ row.description }}
                    @if (row.above; as above) {
                      <br />{{ i18n.t('claimStatement.above', { quantity: above }) }}
                    }
                  </td>
                  <td class="num">{{ row.price }}</td>
                  <td class="num">{{ row.listed }}</td>
                  <td class="num">{{ row.earlier }}</td>
                  <td class="num">{{ row.now }}</td>
                  <td class="num">{{ row.toDate }}</td>
                  <td class="num">{{ row.amount }}</td>
                </tr>
              }
            </tbody>
          }
        </table>
      </div>
      <p>
        <strong>{{ i18n.t('claimStatement.total', { amount: total() }) }}</strong>
      </p>
      <p>{{ i18n.t('claimStatement.date') }}</p>
      <p class="claim-sign">{{ i18n.t('claimStatement.signature') }}</p>
    </article>
  `,
})
export class ClaimStatementPrint {
  protected readonly i18n = inject(I18n);
  readonly company = input.required<string>();
  readonly project = input.required<string>();
  readonly contract = input.required<PublicContract>();
  readonly claim = input.required<PublicClaim>();
  readonly lines = input.required<readonly ClaimLine[]>();
  /** Each item's quantity in the earlier claims. */
  readonly earlier = input.required<ReadonlyMap<string, number>>();

  protected readonly total = computed(() => this.money(statementCents(this.lines())));
  protected readonly groups = computed(() =>
    (
      [
        ['item', 'claimStatement.items'],
        ['order', 'claimStatement.kind.order'],
        ['proposed', 'claimStatement.kind.proposed'],
        ['revision', 'claimStatement.kind.revision'],
      ] as const satisfies readonly (readonly [string, MessageKey])[]
    )
      .map(([kind, title]) => ({
        kind,
        title,
        rows: this.lines()
          .filter((line) => line.kind === kind)
          .map((line) => this.row(line)),
      }))
      .filter((group) => group.rows.length > 0),
  );

  private row(line: ClaimLine): PrintedRow {
    const quantity = (value: number): string => this.quantity(value, line.unit);
    const before = line.itemKey === null ? 0 : (this.earlier().get(line.itemKey) ?? 0);
    const toDate = before + line.quantityThousandths;
    const listed = line.listedThousandths;
    const revision = line.kind === 'revision';
    const above = listed === null ? 0 : aboveListed(toDate, listed);
    return {
      description: line.description,
      price: revision ? '' : this.money(line.unitPriceCents),
      listed: listed === null ? '' : quantity(listed),
      earlier: listed === null ? '' : quantity(before),
      now: revision ? '' : quantity(line.quantityThousandths),
      toDate: listed === null ? '' : quantity(toDate),
      above: above === 0 ? null : quantity(above),
      amount: this.money(lineCents(line)),
    };
  }

  private money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  private quantity(thousandths: number, unit: string): string {
    const key = unitKey(unit);
    return `${formatQuantity(thousandths, this.i18n.locale())} ${key === null ? unit : this.i18n.t(key)}`;
  }
}
