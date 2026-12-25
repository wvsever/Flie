import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { downloadText } from '../shared/download';
import {
  hoursAndMinutes,
  payrollKindLabel,
  type AgencyPayrollChoice,
  type PayrollMapping,
} from '../shared/payroll';
import { checkExample, sameHours, type ExampleRow } from '../shared/payroll-example';

/**
 * Tries a mapping with an invented week before real hours are sent (BC35, ADR 0023 amendment): the
 * codes in the form or a saved version. The office downloads the example, has the payroll program
 * read it and types back the hours per code. Nothing is stored, and nothing holds a file back.
 */
@Component({
  selector: 'flie-payroll-mapping-check',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details>
      <summary>{{ i18n.t('payrollCheck.title') }}</summary>
      <p class="small">{{ i18n.t('payrollCheck.intro') }}</p>
      <div class="field">
        <label class="field-label" for="payroll-check-version">{{
          i18n.t('payrollCheck.which')
        }}</label>
        <select id="payroll-check-version" (change)="choose($any($event.target).value)">
          <option value="" [selected]="version() === null">
            {{ i18n.t('payrollCheck.form') }}
          </option>
          @for (mapping of mappings(); track mapping.version) {
            <option [value]="mapping.version" [selected]="version() === mapping.version">
              {{
                i18n.t('payroll.versionLine', {
                  version: mapping.version,
                  date: i18n.formatLocalDate(mapping.effectiveFrom),
                  format: mapping.formatName,
                })
              }}
            </option>
          }
        </select>
      </div>
      @if (!check().matches) {
        <p class="notice notice-error" role="alert">{{ i18n.t('payrollCheck.broken') }}</p>
      }
      @if (shared(); as codes) {
        <p class="notice small" role="note" data-shared>
          {{ i18n.t('payrollCheck.shared', { codes }) }}
        </p>
      }
      @if (without(); as kinds) {
        <p class="notice small" role="note" data-without>
          {{ i18n.t('payrollCheck.without', { kinds }) }}
        </p>
      }
      <p>
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="!check().matches"
          (click)="download()"
        >
          {{ i18n.t('payrollCheck.download') }}
        </button>
      </p>
      <p class="small">{{ i18n.t('payrollCheck.type') }}</p>
      <ul class="rows">
        @for (row of check().rows; track row.key; let index = $index) {
          <li class="row" [attr.data-code]="row.code ?? ''">
            <div class="row-main">
              <label class="row-title" [for]="'payroll-check-' + index">{{
                i18n.t('payrollCheck.row', {
                  code: row.code ?? i18n.t('payroll.notMapped'),
                  hours: hours(row.minutes),
                })
              }}</label>
              <span class="row-meta">{{ kindsOf(row) }}</span>
              <input
                [id]="'payroll-check-' + index"
                type="text"
                inputmode="text"
                autocomplete="off"
                maxlength="8"
                [value]="typed().get(row.key) ?? ''"
                (input)="type(row.key, $any($event.target).value)"
              />
              @if (stateOf(row); as state) {
                <span class="small" [attr.data-state]="state">{{
                  i18n.t(
                    state === 'same'
                      ? 'payrollCheck.same'
                      : state === 'different'
                        ? 'payrollCheck.different'
                        : 'payrollCheck.unreadable'
                  )
                }}</span>
              }
            </div>
          </li>
        }
      </ul>
      <p class="notice" [class.notice-error]="summary().different > 0" role="status" data-summary>
        {{
          summary().different > 0
            ? i18n.t('payrollCheck.differs', { count: summary().different })
            : summary().same === check().rows.length
              ? i18n.t('payrollCheck.allSame')
              : i18n.t('payrollCheck.progress', {
                  done: summary().same,
                  total: check().rows.length,
                })
        }}
      </p>
      <p class="muted small">{{ i18n.t('payrollCheck.wholeDay') }}</p>
      <p class="muted small">{{ i18n.t('payrollCheck.limits') }}</p>
    </details>
  `,
})
export class PayrollMappingCheck {
  protected readonly i18n = inject(I18n);
  /** The codes typed in the form, as the version they would become. */
  readonly draft = input.required<PayrollMapping>();
  readonly mappings = input.required<readonly PayrollMapping[]>();
  /** The company's choice decides whether the file has a column for the agency. */
  readonly agencyWorkers = input.required<AgencyPayrollChoice>();

  protected readonly version = signal<number | null>(null);
  protected readonly typed = signal<ReadonlyMap<string, string>>(new Map());
  private readonly mapping = computed(
    () => this.mappings().find((one) => one.version === this.version()) ?? this.draft(),
  );
  protected readonly check = computed(() => checkExample(this.mapping(), this.agencyWorkers()));
  protected readonly shared = computed(() =>
    this.check()
      .rows.filter((row) => row.kinds.length > 1)
      .map((row) => `${row.code ?? ''} (${this.kindsOf(row)})`)
      .join('; '),
  );
  protected readonly without = computed(() =>
    this.check()
      .rows.filter((row) => row.code === null)
      .map((row) => this.kindsOf(row))
      .join(', '),
  );
  protected readonly summary = computed(() => {
    const states = this.check().rows.map((row) => this.stateOf(row));
    return {
      same: states.filter((state) => state === 'same').length,
      different: states.filter((state) => state === 'different').length,
    };
  });

  protected choose(value: string): void {
    this.version.set(value === '' ? null : Number(value));
    // What payroll read belongs to the file it read.
    this.typed.set(new Map());
  }

  protected type(key: string, value: string): void {
    this.typed.update((typed) => new Map(typed).set(key, value));
  }

  protected stateOf(row: ExampleRow): 'same' | 'different' | 'unreadable' | null {
    const typed = this.typed().get(row.key)?.trim() ?? '';
    if (typed === '') return null;
    const same = sameHours(typed, row.minutes);
    return same === null ? 'unreadable' : same ? 'same' : 'different';
  }

  protected kindsOf(row: ExampleRow): string {
    return row.kinds.map((kind) => this.i18n.t(payrollKindLabel(kind))).join(', ');
  }

  protected hours(minutes: number): string {
    return hoursAndMinutes(minutes);
  }

  protected download(): void {
    downloadText(
      `flie-payroll-EXAMPLE-${this.version() === null ? 'draft' : `v${String(this.mapping().version)}`}.csv`,
      'text/csv',
      this.check().csv,
    );
  }
}
