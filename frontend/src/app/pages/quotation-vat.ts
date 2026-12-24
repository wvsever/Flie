import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { TaxCode, VatTreatment } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import {
  noVatCodeKey,
  VAT_RULES_VERSION,
  VAT_WORKS,
  vatCodes,
  type VatSuggestion,
  type VatWork,
} from './invoice-vat-rules';
import { VatForm, VatQuestions } from './vat-questions';

export interface QuotationVatLine {
  readonly id: string;
  readonly description: string;
  readonly taxCodeId: string;
}

interface Row {
  readonly line: QuotationVatLine;
  readonly suggestion: VatSuggestion;
  readonly codes: readonly TaxCode[];
  /** The code the button sets; empty leaves the line as it is. */
  readonly taxCodeId: string;
}

/**
 * The VAT suggestion on a draft quotation (BC10, ADR 0174): the questions of the invoice page, and
 * per line the tax code that fits. The button puts those codes in the form, which the office still
 * saves. Neither the answers nor the treatment are kept: the rate follows the invoice, where the
 * office confirms it.
 */
@Component({
  selector: 'flie-quotation-vat',
  imports: [RouterLink, VatQuestions],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .vat-line {
      min-width: 0;
      margin: 0 0 1rem;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }
    .vat-line legend {
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    select {
      max-width: 100%;
    }
  `,
  template: `
    <section class="card" aria-labelledby="quote-vat-heading" data-quotation-vat>
      <h2 id="quote-vat-heading">{{ i18n.t('quoteVat.title') }}</h2>
      <p class="small">{{ i18n.t('quoteVat.intro') }}</p>
      <details>
        <summary>{{ i18n.t('quoteVat.open') }}</summary>
        <form class="form" (submit)="$event.preventDefault(); apply()">
          <flie-vat-questions [form]="form" [quotation]="true" (changed)="chosen.set({})" />
          @for (row of rows(); track row.line.id; let i = $index) {
            <fieldset class="vat-line" [attr.data-vat-line]="i + 1">
              <legend>{{ i + 1 }}. {{ row.line.description }}</legend>
              <div class="field">
                <label class="field-label" [for]="'quote-vat-work-' + i">{{
                  i18n.t('invoiceVat.work')
                }}</label>
                <select
                  [id]="'quote-vat-work-' + i"
                  (change)="setWork(row.line.id, $any($event.target).value)"
                >
                  <option value="" [selected]="form.lineWork()[row.line.id] === undefined">
                    {{ i18n.t('invoiceVat.asAbove') }}
                  </option>
                  @for (option of works; track option) {
                    <option [value]="option" [selected]="form.lineWork()[row.line.id] === option">
                      {{ i18n.t(workKey(option)) }}
                    </option>
                  }
                </select>
              </div>
              <p class="small" data-vat-reason>
                @if (row.suggestion.treatment; as treatment) {
                  <strong
                    >{{
                      i18n.t('invoiceVat.suggested', {
                        treatment: i18n.t(treatmentKey(treatment)),
                      })
                    }}
                  </strong>
                }
                {{ i18n.t(reasonKey(row.suggestion)) }}
              </p>
              @if (row.suggestion.treatment === 'social-letting') {
                <p class="notice small" data-vat-letting>{{ i18n.t('invoiceVat.lettingDuty') }}</p>
              }
              @if (row.suggestion.treatment; as treatment) {
                @if (row.codes.length > 0) {
                  <div class="field">
                    <label class="field-label" [for]="'quote-vat-code-' + i">{{
                      i18n.t('quotes.taxCode')
                    }}</label>
                    <select
                      [id]="'quote-vat-code-' + i"
                      (change)="setCode(row.line.id, $any($event.target).value)"
                    >
                      <option value="" [selected]="row.taxCodeId === ''">
                        {{ i18n.t('quoteVat.keep') }}
                      </option>
                      @for (code of row.codes; track code.id) {
                        <option [value]="code.id" [selected]="row.taxCodeId === code.id">
                          {{ code.label }}
                        </option>
                      }
                    </select>
                  </div>
                } @else {
                  <p class="small" data-vat-no-code>
                    {{ i18n.t(noVatCodeKey(treatment)) }}
                    <a routerLink="/invoices">{{ i18n.t('invoiceVat.addCode') }}</a>
                  </p>
                }
              }
            </fieldset>
          }
          <p>
            <button type="submit" class="btn btn-secondary" [disabled]="busy() || !ready()">
              {{ i18n.t('quoteVat.apply') }}
            </button>
          </p>
          <p class="small" role="status">
            @if (applied()) {
              {{ i18n.t('quoteVat.applied') }}
            }
          </p>
        </form>
        <p class="small muted">{{ i18n.t('quoteVat.notStored') }}</p>
        <p class="small muted">{{ i18n.t('invoiceVat.limits', { version: rulesVersion }) }}</p>
      </details>
    </section>
  `,
})
export class QuotationVat {
  readonly lines = input.required<readonly QuotationVatLine[]>();
  readonly codes = input.required<readonly TaxCode[]>();
  readonly busy = input(false);
  /** The tax code per line id, for the lines that get one. */
  readonly codesChosen = output<Readonly<Record<string, string>>>();
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  protected readonly works = VAT_WORKS;
  protected readonly rulesVersion = VAT_RULES_VERSION;
  protected readonly noVatCodeKey = noVatCodeKey;
  protected readonly chosen = signal<Readonly<Record<string, string>>>({});
  protected readonly form = new VatForm(
    () => this.lines(),
    () => Number(localToday(this.company.timeZone()).slice(0, 4)),
  );
  protected readonly rows = computed<Row[]>(() =>
    this.lines().map((line) => {
      const suggestion = this.form.suggestion(line.id);
      const { codes, first } =
        suggestion.treatment === null
          ? { codes: [], first: null }
          : vatCodes(suggestion.treatment, this.codes());
      return { line, suggestion, codes, taxCodeId: this.chosen()[line.id] ?? first?.id ?? '' };
    }),
  );
  protected readonly ready = computed(() => this.rows().some(({ taxCodeId }) => taxCodeId !== ''));
  private readonly pressed = signal(false);
  /** After the button, for as long as every line has the code shown here. */
  protected readonly applied = computed(
    () =>
      this.pressed() &&
      this.ready() &&
      this.rows().every(({ line, taxCodeId }) => taxCodeId === '' || taxCodeId === line.taxCodeId),
  );

  protected workKey(option: VatWork): MessageKey {
    return `invoiceVat.work.${option}`;
  }
  protected treatmentKey(option: VatTreatment): MessageKey {
    return `invoiceVat.treatment.${option}`;
  }
  protected reasonKey({ reason }: VatSuggestion): MessageKey {
    return `invoiceVat.reason.${reason}`;
  }

  protected setWork(lineId: string, value: VatWork | ''): void {
    this.form.setWork(lineId, value);
    this.chosen.update((all) =>
      Object.fromEntries(Object.entries(all).filter(([id]) => id !== lineId)),
    );
  }

  protected setCode(lineId: string, id: string): void {
    this.chosen.update((all) => ({ ...all, [lineId]: id }));
  }

  protected apply(): void {
    if (this.busy() || !this.ready()) return;
    this.codesChosen.emit(
      Object.fromEntries(
        this.rows().flatMap(({ line, taxCodeId }) =>
          taxCodeId === '' ? [] : [[line.id, taxCodeId]],
        ),
      ),
    );
    this.pressed.set(true);
  }
}
