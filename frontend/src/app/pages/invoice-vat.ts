import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type WritableSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { InvoiceDetail, InvoiceLine, TaxCode, VatTreatment } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import {
  confirmedEarlier,
  knownAnswers,
  occupationYear,
  suggestVat,
  VAT_CUSTOMERS,
  VAT_JOBS,
  VAT_RULES_VERSION,
  VAT_TREATMENTS,
  VAT_USES,
  VAT_WORKS,
  vatCodes,
  type VatAnswers,
  type VatCustomer,
  type VatJob,
  type VatSuggestion,
  type VatUse,
  type VatWork,
} from './invoice-vat-rules';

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
  readonly work: VatWork | null;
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
  imports: [RouterLink],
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
          <div class="field">
            <label class="field-label" for="vat-customer">{{
              i18n.t('invoiceVat.customer')
            }}</label>
            <select
              id="vat-customer"
              aria-describedby="vat-customer-help"
              (change)="answer(customer, $any($event.target).value)"
            >
              <option value="" [selected]="answers().customer === null">
                {{ i18n.t('invoiceVat.choose') }}
              </option>
              @for (option of customers; track option) {
                <option [value]="option" [selected]="answers().customer === option">
                  {{ i18n.t(customerKey(option)) }}
                </option>
              }
            </select>
            <p class="small muted" id="vat-customer-help">
              {{ i18n.t('invoiceVat.customerHelp') }}
            </p>
          </div>
          @if (answers().customer !== null && answers().customer !== 'returns') {
            <div class="field">
              <label class="field-label" for="vat-job">{{ i18n.t('invoiceVat.job') }}</label>
              <select
                id="vat-job"
                aria-describedby="vat-job-help"
                (change)="answer(job, $any($event.target).value)"
              >
                <option value="" [selected]="answers().job === null">
                  {{ i18n.t('invoiceVat.choose') }}
                </option>
                @for (option of jobs; track option) {
                  <option [value]="option" [selected]="answers().job === option">
                    {{ i18n.t(jobKey(option)) }}
                  </option>
                }
              </select>
              <p class="small muted" id="vat-job-help">
                {{
                  i18n.t(
                    answers().job === 'rebuild'
                      ? 'invoiceVat.rebuildHelp'
                      : 'invoiceVat.existingHelp'
                  )
                }}
              </p>
            </div>
            @if (answers().job === 'existing-home') {
              <div class="field">
                <label class="field-label" for="vat-year">{{ i18n.t('invoiceVat.year') }}</label>
                <input
                  id="vat-year"
                  inputmode="numeric"
                  maxlength="4"
                  autocomplete="off"
                  aria-describedby="vat-year-help"
                  [value]="year()"
                  (input)="year.set($any($event.target).value); forget()"
                />
                <p class="small muted" id="vat-year-help">
                  {{ i18n.t('invoiceVat.yearHelp', { year: invoiceYear() }) }}
                </p>
              </div>
            }
            @if (asksUse()) {
              <div class="field">
                <label class="field-label" for="vat-use">{{ i18n.t('invoiceVat.use') }}</label>
                <select id="vat-use" (change)="answer(use, $any($event.target).value)">
                  <option value="" [selected]="answers().use === null">
                    {{ i18n.t('invoiceVat.choose') }}
                  </option>
                  @for (option of uses; track option) {
                    <option [value]="option" [selected]="answers().use === option">
                      {{ i18n.t(useKey(option)) }}
                    </option>
                  }
                </select>
              </div>
            }
          }
          <div class="field">
            <label class="field-label" for="vat-work">{{ i18n.t('invoiceVat.workAll') }}</label>
            <select id="vat-work" (change)="answer(work, $any($event.target).value)">
              <option value="" [selected]="work() === null">
                {{ i18n.t('invoiceVat.choose') }}
              </option>
              @for (option of works; track option) {
                <option [value]="option" [selected]="work() === option">
                  {{ i18n.t(workKey(option)) }}
                </option>
              }
            </select>
          </div>
          <details>
            <summary>{{ i18n.t('invoiceVat.workHelp') }}</summary>
            <ul class="small">
              <li>{{ i18n.t('invoiceVat.workHelp.fossil') }}</li>
              <li>{{ i18n.t('invoiceVat.workHelp.pump') }}</li>
              <li>{{ i18n.t('invoiceVat.workHelp.outside') }}</li>
              <li>{{ i18n.t('invoiceVat.workHelp.mixed') }}</li>
              <li>{{ i18n.t('invoiceVat.workHelp.appliances') }}</li>
              <li>{{ i18n.t('invoiceVat.workHelp.cleaning') }}</li>
              <li>{{ i18n.t('invoiceVat.workHelp.other') }}</li>
            </ul>
          </details>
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
                  <option value="" [selected]="lineWork()[row.line.id] === undefined">
                    {{ i18n.t('invoiceVat.asAbove') }}
                  </option>
                  @for (option of works; track option) {
                    <option [value]="option" [selected]="lineWork()[row.line.id] === option">
                      {{ i18n.t(workKey(option)) }}
                    </option>
                  }
                </select>
              </div>
              <p class="small" role="status" data-vat-reason>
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
                    {{ i18n.t(noCodeKey(row.treatment)) }}
                    <a routerLink="/invoices">{{ i18n.t('invoiceVat.addCode') }}</a>
                  </p>
                }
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
  protected readonly customers = VAT_CUSTOMERS;
  protected readonly jobs = VAT_JOBS;
  protected readonly uses = VAT_USES;
  protected readonly works = VAT_WORKS;
  protected readonly treatments = VAT_TREATMENTS;
  protected readonly rulesVersion = VAT_RULES_VERSION;

  protected readonly customer = signal<VatCustomer | null>(null);
  protected readonly job = signal<VatJob | null>(null);
  protected readonly use = signal<VatUse | null>(null);
  protected readonly year = signal('');
  protected readonly work = signal<VatWork | null>(null);
  protected readonly lineWork = signal<PerLine<VatWork>>({});
  private readonly chosen = signal<PerLine<VatTreatment | null>>({});
  private readonly chosenCode = signal<PerLine<string>>({});

  protected readonly editable = computed(() => {
    const { invoice, lines } = this.detail();
    return invoice.state === 'draft' && invoice.kind === 'invoice' && lines.length > 0;
  });
  /** A draft gets today's date when it is issued. */
  protected readonly invoiceYear = computed(() => Number(localToday(this.timeZone()).slice(0, 4)));
  protected readonly answers = computed<VatAnswers>(() => {
    const known = knownAnswers(this.detail().lines);
    return {
      customer: this.customer() ?? known.customer,
      job: this.job() ?? known.job,
      use: this.use(),
      occupiedIn: occupationYear(this.year(), this.invoiceYear()),
    };
  });
  /** An existing home, or a new one that gets a heat pump: only a private home has a lower rate. */
  protected readonly asksUse = computed(() => {
    const { job } = this.answers();
    if (job === 'existing-home') return true;
    if (job !== 'new-home' && job !== 'rebuild-undeclared') return false;
    return this.detail().lines.some((line) => this.workOf(line) === 'heat-pump');
  });
  protected readonly rows = computed<Row[]>(() =>
    this.detail().lines.map((line) => {
      const work = this.workOf(line);
      const suggestion = suggestVat(this.answers(), work, this.invoiceYear());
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
        work,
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

  private workOf(line: InvoiceLine): VatWork | null {
    return this.lineWork()[line.id] ?? this.work();
  }

  /** Another answer: every choice made on the answers before it gives way to the suggestion. */
  protected answer<T extends string>(question: WritableSignal<T | null>, value: T | ''): void {
    question.set(value === '' ? null : value);
    this.forget();
  }

  protected forget(): void {
    this.chosen.set({});
    this.chosenCode.set({});
  }

  protected customerKey(option: VatCustomer): MessageKey {
    return `invoiceVat.customer.${option}`;
  }
  protected jobKey(option: VatJob): MessageKey {
    return `invoiceVat.job.${option}`;
  }
  protected useKey(option: VatUse): MessageKey {
    return `invoiceVat.use.${option}`;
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
  protected noCodeKey(treatment: VatTreatment): MessageKey {
    return treatment === 'normal'
      ? 'invoiceVat.noCode.normal'
      : treatment === 'reverse-charge'
        ? 'invoiceVat.noCode.reverse-charge'
        : 'invoiceVat.noCode.reduced';
  }

  protected confirmedText(vat: NonNullable<InvoiceLine['vat']>): string {
    return this.i18n.t('invoiceVat.confirmed', {
      treatment: this.i18n.t(this.treatmentKey(vat.treatment)),
      date: this.i18n.formatDate(vat.confirmedAt, this.timeZone(), 'short'),
    });
  }

  protected setWork(lineId: string, value: VatWork | ''): void {
    this.lineWork.update((all) => {
      const others = without(all, lineId);
      return value === '' ? others : { ...others, [lineId]: value };
    });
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
