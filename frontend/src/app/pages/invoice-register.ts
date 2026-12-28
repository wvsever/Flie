import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { InvoiceKind } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { downloadText } from '../shared/download';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { csvField } from '../shared/trip-csv';
import { formatMoney } from './invoice-rules';

export interface RegisterEntry {
  readonly id: string;
  readonly sequence: number;
  readonly number: string;
  readonly issuedOn: string;
  readonly customer: string;
  readonly customerVatNumber: string | null;
  readonly projectLabel: string;
  readonly creditsNumber: string | null;
  readonly creditsIssuedOn: string | null;
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
}

/** One answer of `GET /invoices/register`; `next` asks for the rest. */
interface RegisterPage {
  readonly entries: readonly RegisterEntry[];
  readonly next: number | null;
}

/** The places missing from a series that starts at 1, as "3" or "5-7". */
export function missingFrom(entries: readonly Pick<RegisterEntry, 'sequence'>[]): string[] {
  const gaps: string[] = [];
  let expected = 1;
  for (const { sequence } of entries) {
    if (sequence > expected)
      gaps.push(
        sequence - 1 === expected
          ? String(expected)
          : `${String(expected)}-${String(sequence - 1)}`,
      );
    expected = sequence + 1;
  }
  return gaps;
}

const COLUMNS = [
  'number',
  'issued_on',
  'corrects_number',
  'corrects_issued_on',
  'customer',
  'customer_vat_number',
  'project',
  'net',
  'tax',
  'gross',
  'currency',
];

/**
 * The register as a CSV file. Amounts are written as numbers: a credit note's are negative, and a
 * text with a minus would be read as a formula.
 */
export function registerCsv(entries: readonly RegisterEntry[]): string {
  const lines = entries.map((entry) => [
    entry.number,
    entry.issuedOn,
    entry.creditsNumber ?? '',
    entry.creditsIssuedOn ?? '',
    entry.customer,
    entry.customerVatNumber ?? '',
    entry.projectLabel,
    entry.netCents / 100,
    entry.taxCents / 100,
    entry.grossCents / 100,
    'EUR',
  ]);
  return [COLUMNS, ...lines].map((line) => `${line.map(csvField).join(',')}\r\n`).join('');
}

/**
 * The registers of issued credit notes and invoices, per year (BC10, ADR 0068), for
 * administrators. Royal decree no. 4, art. 4 asks a company that takes VAT back to enter each
 * correcting document in a register. It lists what Flie issued and decides nothing.
 */
@Component({
  selector: 'flie-invoice-register',
  imports: [RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .table-scroll {
      overflow-x: auto;
    }
    table {
      border-collapse: collapse;
      width: 100%;
    }
    th,
    td {
      text-align: start;
      padding: 0.25rem 0.5rem;
      border-bottom: 1px solid var(--border);
    }
    .amount {
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
  template: `
    <div class="page">
      <p>
        <a routerLink="/invoices">{{ i18n.t('invoiceRegister.back') }}</a>
      </p>
      <h1>{{ i18n.t('invoiceRegister.title') }}</h1>
      <p class="muted">{{ i18n.t('invoiceRegister.intro') }}</p>
      <section class="card">
        <form class="form" novalidate (submit)="show($event)">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="register-kind">{{
                i18n.t('invoiceRegister.which')
              }}</label>
              <select id="register-kind" name="kind">
                <option value="credit-note">{{ i18n.t('invoiceRegister.credits') }}</option>
                <option value="invoice">{{ i18n.t('invoiceRegister.invoices') }}</option>
              </select>
            </div>
            <div class="field grow">
              <label class="field-label" for="register-year">{{
                i18n.t('invoiceRegister.year')
              }}</label>
              <input
                id="register-year"
                name="year"
                inputmode="numeric"
                maxlength="4"
                autocomplete="off"
                [value]="year()"
              />
            </div>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
            {{ i18n.t('invoiceRegister.show') }}
          </button>
        </form>
        @if (yearWrong()) {
          <p class="notice notice-error" role="alert">{{ i18n.t('invoiceRegister.yearWrong') }}</p>
        }
        <flie-run-message [run]="run" />
      </section>
      @if (entries(); as entries) {
        <section class="card" aria-labelledby="register-heading">
          <h2 id="register-heading">{{ heading() }}</h2>
          @if (entries.length === 0) {
            <p>{{ i18n.t('invoiceRegister.none', { year: year() }) }}</p>
          } @else {
            <p role="status">
              {{
                i18n.t('invoiceRegister.count', {
                  count: entries.length,
                  year: year(),
                  tax: money(tax()),
                })
              }}
            </p>
            @if (gaps(); as gaps) {
              <p class="notice" role="note" data-gaps>
                {{ i18n.t('invoiceRegister.gaps', { numbers: gaps }) }}
              </p>
            }
            <button type="button" class="btn btn-secondary" (click)="download()">
              {{ i18n.t('invoiceRegister.download') }}
            </button>
            <!-- A wide table scrolls inside its box, never the page. -->
            <div class="table-scroll" tabindex="0" role="region" aria-labelledby="register-heading">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('invoiceRegister.number') }}</th>
                    <th scope="col">{{ i18n.t('invoiceRegister.issued') }}</th>
                    @if (kind() === 'credit-note') {
                      <th scope="col">{{ i18n.t('invoiceRegister.corrects') }}</th>
                    }
                    <th scope="col">{{ i18n.t('invoiceRegister.customer') }}</th>
                    <th scope="col" class="amount">{{ i18n.t('invoiceRegister.net') }}</th>
                    <th scope="col" class="amount">{{ i18n.t('invoiceRegister.tax') }}</th>
                    <th scope="col" class="amount">{{ i18n.t('invoiceRegister.gross') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (entry of entries; track entry.id) {
                    <tr>
                      <th scope="row">
                        <a [routerLink]="['/invoices', entry.id]">{{ entry.number }}</a>
                      </th>
                      <td>{{ i18n.formatLocalDate(entry.issuedOn) }}</td>
                      @if (kind() === 'credit-note') {
                        <td>{{ corrects(entry) }}</td>
                      }
                      <td>{{ entry.customer }}</td>
                      <td class="amount">{{ money(entry.netCents) }}</td>
                      <td class="amount">{{ money(entry.taxCents) }}</td>
                      <td class="amount">{{ money(entry.grossCents) }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </section>
      }
      <p class="small muted">{{ i18n.t('invoiceRegister.law') }}</p>
    </div>
  `,
})
export default class InvoiceRegisterPage {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly kind = signal<InvoiceKind>('credit-note');
  protected readonly year = signal(localToday(this.company.timeZone()).slice(0, 4));
  protected readonly yearWrong = signal(false);
  protected readonly entries = signal<readonly RegisterEntry[] | null>(null);
  protected readonly tax = computed(() =>
    (this.entries() ?? []).reduce((sum, entry) => sum + entry.taxCents, 0),
  );
  protected readonly gaps = computed(() => missingFrom(this.entries() ?? []).join(', '));
  protected readonly heading = computed(
    () =>
      `${this.i18n.t(
        this.kind() === 'invoice' ? 'invoiceRegister.invoices' : 'invoiceRegister.credits',
      )} ${this.year()}`,
  );

  constructor() {
    void this.run.refresh();
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected corrects(entry: RegisterEntry): string {
    return entry.creditsNumber === null || entry.creditsIssuedOn === null
      ? '—'
      : this.i18n.t('invoiceRegister.of', {
          number: entry.creditsNumber,
          date: this.i18n.formatLocalDate(entry.creditsIssuedOn),
        });
  }

  protected async show(event: Event): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.target as HTMLFormElement);
    const typed = form.get('year');
    const year = typeof typed === 'string' ? typed.trim() : '';
    this.yearWrong.set(!/^2\d{3}$/.test(year));
    if (this.yearWrong()) return;
    // The old list goes first: it must never stand under another year or kind.
    this.entries.set(null);
    this.kind.set(form.get('kind') === 'invoice' ? 'invoice' : 'credit-note');
    this.year.set(year);
    await this.run.refresh();
  }

  protected download(): void {
    downloadText(
      `flie-${this.kind()}-register-${this.year()}.csv`,
      'text/csv',
      registerCsv(this.entries() ?? []),
    );
  }

  /** Every page of the year; the list shows only once it is complete. */
  private async load(): Promise<void> {
    const entries: RegisterEntry[] = [];
    let after: number | null = 0;
    while (after !== null) {
      const page: RegisterPage = await this.api.get<RegisterPage>(
        `/invoices/register?kind=${this.kind()}&year=${this.year()}&after=${String(after)}`,
      );
      entries.push(...page.entries);
      after = page.next;
    }
    this.entries.set(entries);
  }
}
