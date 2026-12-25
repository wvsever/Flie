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
import type { InvoiceDetail, InvoiceLine, TaxCode, VatTreatment } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import {
  confirmedEarlier,
  knownAnswers,
  noVatCodeKey,
  VAT_RULES_VERSION,
  VAT_TREATMENTS,
  VAT_WORKS,
  vatCodes,
  type VatSuggestion,
  type VatWork,
} from './invoice-vat-rules';
import { VatForm, VatQuestions } from './vat-questions';

/** What the office confirms, as the server takes it. */
export interface VatConfirmed {
  readonly rulesVersion: number;
  readonly lines: readonly {
    readonly lineId: string;
    readonly treatment: VatTreatment;
    readonly taxCodeId: string;
  }[];
}

interface Row {
  readonly line: InvoiceLine;
  readonly suggestion: VatSuggestion;
  readonly treatment: VatTreatment | null;
  readonly codes: readonly TaxCode[];
  readonly taxCodeId: string;
  /** Confirmed in an earlier year: it does not stand for this invoice without a new look. */
  readonly earlier: boolean;
}

type PerLine<T> = Readonly<Record<string, T>>;

/**
 * The VAT treatment of a draft invoice's lines (BC10, ADR 0165). The office answers a few questions
 * about the customer, the building and the work; Flie suggests a treatment and a tax code per line,
 * and the office confirms or chooses otherwise. The answers describe the customer, so they stay on
 * the page. An issued invoice or a credit note only shows what was confirmed.
 */
@Component({
  selector: 'flie-invoice-vat',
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
    @if (editable()) {
      <section class="card" aria-labelledby="invoice-vat-heading" data-invoice-vat>
        <h2 id="invoice-vat-heading">{{ i18n.t('invoiceVat.title') }}</h2>
        <p class="small">{{ i18n.t('invoiceVat.intro') }}</p>
        <form class="form" (submit)="$event.preventDefault(); confirm()">
          @if (before(); as earlier) {
            <p class="notice small" role="note" data-vat-before>
              {{
                i18n.t('invoiceVat.before', {
                  number: earlier.number,
                  date: i18n.formatLocalDate(earlier.issuedOn),
                })
              }}
            </p>
          }
          <flie-vat-questions [form]="form" (changed)="forget()" />
          @for (row of rows(); track row.line.id) {
            <fieldset class="vat-line" [attr.data-vat-line]="row.line.id">
              <legend>{{ row.line.position }}. {{ row.line.description }}</legend>
              <div class="field">
                <label class="field-label" [for]="'vat-work-' + row.line.id">{{
                  i18n.t('invoiceVat.work')
                }}</label>
                <select
                  [id]="'vat-work-' + row.line.id"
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
              <div class="field">
                <label class="field-label" [for]="'vat-treatment-' + row.line.id">{{
                  i18n.t('invoiceVat.treatment')
                }}</label>
                <select
                  [id]="'vat-treatment-' + row.line.id"
                  (change)="setTreatment(row.line.id, $any($event.target).value)"
                >
                  <option value="" [selected]="row.treatment === null">
                    {{ i18n.t('invoiceVat.choose') }}
                  </option>
                  @for (option of treatments; track option) {
                    <option [value]="option" [selected]="row.treatment === option">
                      {{ i18n.t(treatmentKey(option)) }}
                    </option>
                  }
                </select>
              </div>
              @if (row.treatment !== null) {
                @if (row.codes.length > 0) {
                  <div class="field">
                    <label class="field-label" [for]="'vat-code-' + row.line.id">{{
                      i18n.t('invoices.tax')
                    }}</label>
                    <select
                      [id]="'vat-code-' + row.line.id"
                      (change)="setCode(row.line.id, $any($event.target).value)"
                    >
                      <option value="" [selected]="row.taxCodeId === ''">
                        {{ i18n.t('invoiceVat.choose') }}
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
                    {{ i18n.t(noVatCodeKey(row.treatment)) }}
                    <a routerLink="/invoices">{{ i18n.t('invoiceVat.addCode') }}</a>
                  </p>
                }
              }
              @if (row.treatment === 'social-letting') {
                <p class="notice small" data-vat-letting>{{ i18n.t('invoiceVat.lettingDuty') }}</p>
              }
              @if (row.line.vat; as vat) {
                <p class="small muted" data-vat-confirmed>{{ confirmedText(vat) }}</p>
                @if (row.earlier) {
                  <p class="notice small" data-vat-earlier>
                    {{ i18n.t('invoiceVat.earlierYear') }}
                  </p>
                }
              }
            </fieldset>
          }
          <p>
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !ready()">
              {{ i18n.t('invoiceVat.confirm') }}
            </button>
          </p>
          @if (!ready()) {
            <p class="small muted">{{ i18n.t('invoiceVat.notReady') }}</p>
          }
        </form>
        <p class="small muted">{{ i18n.t('invoiceVat.notStored') }}</p>
        <p class="small muted">
          {{ i18n.t('invoiceVat.limits', { version: rulesVersion }) }}
        </p>
      </section>
    } @else if (confirmed().length > 0) {
      <section class="card" aria-labelledby="invoice-vat-heading" data-invoice-vat>
        <h2 id="invoice-vat-heading">{{ i18n.t('invoiceVat.title') }}</h2>
        <ul class="rows">
          @for (line of confirmed(); track line.id) {
            <li class="row">{{ line.position }}. {{ line.description }}: {{ line.text }}</li>
          }
        </ul>
        @if (hasLetting()) {
          <p class="notice small" data-vat-letting>{{ i18n.t('invoiceVat.lettingDuty') }}</p>
        }
      </section>
    }
  `,
})
export class InvoiceVat {
  readonly detail = input.required<InvoiceDetail>();
  readonly codes = input.required<readonly TaxCode[]>();
  readonly timeZone = input('Europe/Brussels');
  readonly busy = input(false);
  readonly confirmedLines = output<VatConfirmed>();
  protected readonly i18n = inject(I18n);
  protected readonly works = VAT_WORKS;
  protected readonly treatments = VAT_TREATMENTS;
  protected readonly noVatCodeKey = noVatCodeKey;
  protected readonly rulesVersion = VAT_RULES_VERSION;

  private readonly chosen = signal<PerLine<VatTreatment | null>>({});
  private readonly chosenCode = signal<PerLine<string>>({});

  protected readonly editable = computed(() => {
    const { invoice, lines } = this.detail();
    return invoice.state === 'draft' && invoice.kind === 'invoice' && lines.length > 0;
  });
  /** A draft gets today's date when it is issued. */
  protected readonly invoiceYear = computed(() => Number(localToday(this.timeZone()).slice(0, 4)));
  private readonly given = computed(() =>
    this.detail().lines.flatMap(({ vat }) => (vat === null ? [] : [vat.treatment])),
  );
  private readonly known = computed(() =>
    knownAnswers(this.given().length > 0 ? this.given() : (this.before()?.treatments ?? [])),
  );
  /** The earlier invoice the first answers come from, while no line here is confirmed. */
  protected readonly before = computed(() => {
    const { vatBefore } = this.detail();
    if (vatBefore === null || this.given().length > 0) return null;
    return Object.values(knownAnswers(vatBefore.treatments)).some((answer) => answer !== null)
      ? vatBefore
      : null;
  });
  protected readonly form = new VatForm(
    () => this.detail().lines,
    () => this.invoiceYear(),
    () => this.known(),
  );
  protected readonly rows = computed<Row[]>(() =>
    this.detail().lines.map((line) => {
      const suggestion = this.form.suggestion(line.id);
      const chosen = this.chosen()[line.id];
      const earlier = confirmedEarlier(line.vat, this.invoiceYear(), this.timeZone());
      const kept = earlier ? null : line.vat;
      const treatment =
        chosen === undefined
          ? (suggestion.treatment ??
            (suggestion.reason === 'missing' ? (kept?.treatment ?? null) : null))
          : chosen;
      const { codes, first } =
        treatment === null ? { codes: [], first: null } : vatCodes(treatment, this.codes());
      const own = kept?.treatment === treatment ? line.taxCodeId : null;
      const wanted = this.chosenCode()[line.id] ?? own ?? first?.id ?? '';
      return {
        line,
        suggestion,
        treatment,
        codes,
        taxCodeId: codes.some((code) => code.id === wanted) ? wanted : '',
        earlier,
      };
    }),
  );
  protected readonly ready = computed(() =>
    this.rows().every((row) => row.treatment !== null && row.taxCodeId !== ''),
  );
  protected readonly confirmed = computed(() =>
    this.detail().lines.flatMap(({ id, position, description, vat }) =>
      vat === null ? [] : [{ id, position, description, text: this.confirmedText(vat) }],
    ),
  );

  protected readonly hasLetting = computed(() =>
    this.detail().lines.some(({ vat }) => vat?.treatment === 'social-letting'),
  );

  /** Another answer: every choice made on the answers before it gives way to the suggestion. */
  protected forget(): void {
    this.chosen.set({});
    this.chosenCode.set({});
  }

  protected workKey(option: VatWork): MessageKey {
    return `invoiceVat.work.${option}`;
  }
  protected treatmentKey(option: VatTreatment): MessageKey {
    return `invoiceVat.treatment.${option}`;
  }
  protected reasonKey({ reason }: VatSuggestion): MessageKey {
    return `invoiceVat.reason.${reason}`;
  }
  protected confirmedText(vat: NonNullable<InvoiceLine['vat']>): string {
    return this.i18n.t('invoiceVat.confirmed', {
      treatment: this.i18n.t(this.treatmentKey(vat.treatment)),
      date: this.i18n.formatDate(vat.confirmedAt, this.timeZone(), 'short'),
    });
  }

  protected setWork(lineId: string, value: VatWork | ''): void {
    this.form.setWork(lineId, value);
    this.chosen.update((all) => without(all, lineId));
    this.chosenCode.update((all) => without(all, lineId));
  }

  protected setTreatment(lineId: string, value: VatTreatment | ''): void {
    this.chosen.update((all) => ({ ...all, [lineId]: value === '' ? null : value }));
    this.chosenCode.update((all) => without(all, lineId));
  }

  protected setCode(lineId: string, id: string): void {
    this.chosenCode.update((all) => ({ ...all, [lineId]: id }));
  }

  protected confirm(): void {
    if (this.busy() || !this.ready()) return;
    this.confirmedLines.emit({
      rulesVersion: VAT_RULES_VERSION,
      lines: this.rows().flatMap(({ line, treatment, taxCodeId }) =>
        treatment === null ? [] : [{ lineId: line.id, treatment, taxCodeId }],
      ),
    });
  }
}

function without<T>(all: PerLine<T>, lineId: string): PerLine<T> {
  return Object.fromEntries(Object.entries(all).filter(([id]) => id !== lineId));
}
