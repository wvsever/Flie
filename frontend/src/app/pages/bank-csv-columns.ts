import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import type { BankPayment, Direction } from './bank-file-rules';
import {
  CSV_FIELDS,
  proposeColumns,
  readCsvPayments,
  withoutAccounts,
  type BankTable,
  type CsvField,
} from './bank-csv';

/**
 * Which column of a bank's CSV file holds what (BC66, ADR 0178). Flie proposes by the names; the
 * office sees the first payments as they would be read and confirms before the list is made.
 */
@Component({
  selector: 'flie-bank-csv-columns',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="bank-columns">
      <h2 id="bank-columns">{{ i18n.t('bankCsv.title') }}</h2>
      <p class="muted">{{ i18n.t('bankCsv.hint') }}</p>
      <form class="form" (submit)="$event.preventDefault(); confirm()">
        @for (field of fields; track field) {
          <flie-form-field
            [name]="'column-' + field"
            kind="select"
            [label]="i18n.t(labelKey(field))"
            [required]="field === 'day' || field === 'amount'"
            [options]="options()"
            [value]="picked(field)"
            (valueChange)="pick(field, $event)"
          />
        }
        <div aria-live="polite" data-csv-preview>
          @if (problem(); as problem) {
            <p class="notice notice-error">{{ problem }}</p>
          } @else {
            <p>{{ i18n.t(own('preview'), { count: count() }) }}</p>
            <ul class="rows">
              @for (line of preview(); track $index) {
                <li class="row">{{ line }}</li>
              }
            </ul>
            @if (unsigned()) {
              <p class="notice" role="note">{{ i18n.t(own('unsigned')) }}</p>
            }
            @if (columns().currency === null) {
              <p class="muted small">{{ i18n.t('bankCsv.noCurrency') }}</p>
            }
          }
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="problem() !== null">
          {{ i18n.t('bankCsv.confirm') }}
        </button>
      </form>
    </section>
  `,
})
export class BankCsvColumns {
  readonly table = input.required<BankTable>();
  readonly direction = input<Direction>('in');
  readonly confirmed = output<{
    readonly payments: readonly BankPayment[];
    readonly skipped: number;
  }>();
  protected readonly i18n = inject(I18n);
  protected readonly fields = CSV_FIELDS;
  protected readonly columns = linkedSignal(() => proposeColumns(this.table(), this.direction()));
  private readonly file = computed(() =>
    readCsvPayments(this.table(), this.columns(), this.direction()),
  );

  protected readonly options = computed(() => {
    const { header, rows } = this.table();
    return [
      { value: '', label: this.i18n.t('bankCsv.noColumn') },
      ...header.map((name, column) => {
        const example = rows
          .map((row) => withoutAccounts((row[column] ?? '').trim()))
          .find((value) => value !== '');
        const title = name || this.i18n.t('bankCsv.nameless', { number: column + 1 });
        return {
          value: String(column),
          label: example === undefined ? title : `${title} (${example.slice(0, 40)})`,
        };
      }),
    ];
  });
  protected readonly problem = computed(() => {
    const file = this.file();
    if (!('problem' in file)) return null;
    return file.problem === 'damaged' || file.problem === 'not-euro'
      ? this.i18n.t(`bankFile.problem.${file.problem}`)
      : this.i18n.t(`bankCsv.problem.${file.problem}`, { value: file.value ?? '' });
  });
  private readonly payments = computed(() => {
    const file = this.file();
    return 'problem' in file ? [] : file.payments;
  });
  protected readonly unsigned = computed(() => {
    const file = this.file();
    return !('problem' in file) && file.unsigned;
  });
  protected readonly count = computed(() => this.payments().length);
  protected readonly preview = computed(() =>
    this.payments()
      .slice(0, 3)
      .map(({ day, cents, payer, text }) =>
        [
          this.i18n.formatLocalDate(day),
          formatEuro(cents, this.i18n.locale()),
          payer || this.i18n.t('bankFile.noName'),
          text || this.i18n.t('bankFile.noText'),
        ].join(' · '),
      ),
  );

  protected labelKey(field: CsvField): MessageKey {
    return field === 'amount' || field === 'payer' ? this.own(field) : `bankCsv.column.${field}`;
  }
  /** Texts that differ for money that came in and money that went out. */
  protected own(name: 'amount' | 'payer' | 'preview' | 'unsigned'): MessageKey {
    return `bankCsv.${this.direction()}.${name}`;
  }
  protected picked(field: CsvField): string {
    const column = this.columns()[field];
    return column === null ? '' : String(column);
  }
  protected pick(field: CsvField, value: string): void {
    this.columns.update((columns) => ({
      ...columns,
      [field]: value === '' ? null : Number(value),
    }));
  }
  protected confirm(): void {
    const file = this.file();
    if (!('problem' in file)) this.confirmed.emit(file);
  }
}
