import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { lineNetCents, type QuotationLine } from '../shared/quotations';
import type { Tender } from './tender-rules';

export type TenderLetterKind = 'errors' | 'price' | 'reasons';

/**
 * What a letter leaves to the office to write: the errors found, or the grounds on which a price is
 * justified (royal decree of 18 April 2017, art. 36, § 2) and the social, labour and environmental
 * duties. Kept in the browser only, until the page is left.
 */
const PARTS: Readonly<Record<TenderLetterKind, readonly string[]>> = {
  errors: ['errors'],
  price: ['process', 'solutions', 'originality', 'aid', 'duties'],
  reasons: [],
};

/**
 * A letter to a contracting authority (BC58, ADR 0126), printed through the browser's own dialog:
 * errors in the documents, a price justification built from the quotation's lines, or a request
 * for the reasons. The office reads, signs and sends it. Flie judges no price.
 */
@Component({
  selector: 'flie-tender-letter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .tender-doc {
      margin-top: 1rem;
      padding: 1rem;
      border: 1px solid var(--border);
    }
    .tender-doc .tender-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    .tender-doc table {
      width: 100%;
      border-collapse: collapse;
      font-variant-numeric: tabular-nums;
    }
    .tender-doc th,
    .tender-doc td {
      padding: 0.25rem 0.5rem;
      text-align: start;
      border-bottom: 1px solid var(--border, #d0d5dd);
      vertical-align: top;
    }
    .tender-doc .num {
      text-align: end;
      white-space: nowrap;
    }
    .tender-doc .tender-written {
      white-space: pre-wrap;
      min-height: 3rem;
    }
    .tender-doc .tender-sign {
      margin-bottom: 3rem;
    }
    .tender-pick {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
    .tender-pick input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      min-height: 0;
      margin: 0;
    }
    @media print {
      body.printing-tender * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-tender:has(.tender-doc) :not(:has(.tender-doc), .tender-doc, .tender-doc *) {
        display: none;
      }
      body.printing-tender .tender-doc,
      body.printing-tender .tender-doc * {
        visibility: visible;
      }
      body.printing-tender .tender-doc {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
      body.printing-tender .tender-doc .tender-scroll {
        overflow: visible;
      }
    }
  `,
  template: `
    @if (kind() === 'price') {
      <fieldset class="field">
        <legend class="field-label">{{ i18n.t('tender.price.choose') }}</legend>
        @for (line of lines(); track line.id) {
          <label class="tender-pick">
            <input
              type="checkbox"
              [checked]="chosen().has(line.id)"
              (change)="choose(line.id, $any($event.target).checked)"
            />
            {{ line.description }}
          </label>
        } @empty {
          <p class="muted small">{{ i18n.t('tender.price.noLines') }}</p>
        }
      </fieldset>
      <label class="tender-pick">
        <input
          type="checkbox"
          [checked]="showCost()"
          (change)="showCost.set($any($event.target).checked)"
        />
        {{ i18n.t('tender.price.showCost') }}
      </label>
      @if (showCost()) {
        <p class="notice small" role="note">{{ i18n.t('tender.price.reveals') }}</p>
      }
    }
    @for (part of parts(); track part) {
      <div class="field">
        <label class="field-label" [for]="'tender-part-' + part">{{ i18n.t(partKey(part)) }}</label>
        <textarea
          [id]="'tender-part-' + part"
          rows="3"
          maxlength="4000"
          [value]="written()[part] ?? ''"
          (input)="write(part, $any($event.target).value)"
        ></textarea>
      </div>
    }
    <p class="muted small">{{ i18n.t('tender.letter.notKept') }}</p>
    <button type="button" class="btn btn-secondary" (click)="print()">
      {{ i18n.t('tender.letter.print') }}
    </button>
    <article class="tender-doc" [attr.aria-label]="i18n.t(titleKey())">
      <h3>{{ i18n.t(titleKey()) }}</h3>
      <p>
        <strong>{{ company.name() }}</strong>
        <br />{{ i18n.t('tender.letter.to', { authority: tender().authority }) }}
        @if (tender().reference; as reference) {
          <br />{{ i18n.t('tender.letter.reference', { reference }) }}
        }
        <br />{{ subject() }}
      </p>
      <p>{{ opening() }}</p>
      @if (kind() === 'price') {
        <div
          class="tender-scroll"
          tabindex="0"
          role="region"
          [attr.aria-label]="i18n.t('quotes.linesTitle')"
        >
          <table>
            <thead>
              <tr>
                <th scope="col">{{ i18n.t('quotes.description') }}</th>
                <th scope="col" class="num">{{ i18n.t('quotes.quantity') }}</th>
                <th scope="col" class="num">{{ i18n.t('quotes.unitPrice') }}</th>
                @if (showCost()) {
                  <th scope="col" class="num">{{ i18n.t('quotes.unitCost') }}</th>
                  <th scope="col" class="num">{{ i18n.t('quotes.margin') }}</th>
                }
                <th scope="col" class="num">{{ i18n.t('quotes.amount') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (row of rows(); track row.id) {
                <tr>
                  <td>{{ row.description }}</td>
                  <td class="num">{{ row.quantity }}</td>
                  <td class="num">{{ row.price }}</td>
                  @if (showCost()) {
                    <td class="num">{{ row.cost }}</td>
                    <td class="num">{{ row.margin }}</td>
                  }
                  <td class="num">{{ row.amount }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
      @for (part of parts(); track part) {
        <h4>{{ i18n.t(partKey(part)) }}</h4>
        <p class="tender-written">{{ written()[part] ?? '' }}</p>
      }
      <p>{{ i18n.t('claimStatement.date') }}</p>
      <p class="tender-sign">{{ i18n.t('tender.letter.sign') }}</p>
    </article>
  `,
})
export class TenderLetter {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly kind = input.required<TenderLetterKind>();
  readonly tender = input.required<Tender>();
  readonly subject = input.required<string>();
  readonly lines = input.required<readonly QuotationLine[]>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly showCost = signal(true);
  protected readonly written = signal<Readonly<Record<string, string>>>({});
  protected readonly parts = computed(() => PARTS[this.kind()]);
  protected readonly titleKey = computed((): MessageKey => `tender.letter.${this.kind()}`);

  protected readonly opening = computed(() => {
    const { closesOn, priceQuestionOn, refusedOn, specialSectors } = this.tender();
    const kind = this.kind();
    const day = { errors: closesOn, price: priceQuestionOn, reasons: refusedOn }[kind];
    // Another decree holds the same rule there, under another article.
    const special = specialSectors === 'yes' && kind !== 'reasons';
    return this.i18n.t(special ? `tender.opening.${kind}.special` : `tender.opening.${kind}`, {
      date: day === null ? '……………' : this.i18n.formatLocalDate(day),
    });
  });

  protected readonly rows = computed(() =>
    this.lines()
      .filter((line) => this.chosen().has(line.id))
      .map((line) => ({
        id: line.id,
        description: line.description,
        quantity: this.quantity(line),
        price: this.euro(line.unitPriceCents),
        cost: line.unitCostCents === null ? '—' : this.euro(line.unitCostCents),
        margin:
          line.unitCostCents === null ? '—' : this.euro(line.unitPriceCents - line.unitCostCents),
        amount: this.euro(lineNetCents(line.quantityThousandths, line.unitPriceCents)),
      })),
  );

  protected partKey(part: string): MessageKey {
    return `tender.part.${part}` as MessageKey;
  }

  protected choose(id: string, chosen: boolean): void {
    this.chosen.update((before) => {
      const next = new Set(before);
      if (chosen) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  protected write(part: string, value: string): void {
    this.written.update((written) => ({ ...written, [part]: value }));
  }

  protected print(): void {
    document.body.classList.add('printing-tender');
    window.print();
    document.body.classList.remove('printing-tender');
  }

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  private quantity({ quantityThousandths, unit }: QuotationLine): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    const own = unit === 'hour' || unit === 'day' || unit === 'lump-sum';
    const label = this.i18n.t(`${own ? 'quotes' : 'materials'}.unit.${unit}` as MessageKey);
    return `${number.format(quantityThousandths / 1000)} ${label}`;
  }
}
