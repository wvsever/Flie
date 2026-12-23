import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

type Period =
  | 'timeRecordYears'
  | 'planYears'
  | 'workOrderYears'
  | 'auditYears'
  | 'endedRecordYears'
  | 'officialSubmissionYears'
  | 'mileageYears';

type RetentionPolicy = Readonly<Record<Period, number | null>> & {
  /** Decided expense receipts: always set, seven years until changed (ADR 0037 amendment). */
  readonly receiptYears: number;
  /**
   * Days after a site was archived that its coordinator's link to a person is kept: always set,
   * 365 until changed (ADR 0012 amendment of 7 December 2026).
   */
  readonly coordinatorLinkDays: number;
  readonly version: number;
};

interface PeriodField {
  readonly period: Period;
  readonly id: string;
  readonly label: MessageKey;
  readonly hint: MessageKey;
  /** The periods read in the law, shown under the hint (ADR 0012 amendment of 5 December 2026). */
  readonly reference?: MessageKey;
}

const YEARS = Array.from({ length: 30 }, (_, index) => index + 1);

const FIELDS: readonly PeriodField[] = [
  {
    period: 'timeRecordYears',
    id: 'record-years',
    label: 'settings.recordYears',
    hint: 'settings.recordHint',
  },
  { period: 'planYears', id: 'plan-years', label: 'settings.planYears', hint: 'settings.planHint' },
  {
    period: 'workOrderYears',
    id: 'work-order-years',
    label: 'settings.workOrderYears',
    hint: 'settings.workOrderHint',
    reference: 'settings.retentionLaw',
  },
  {
    period: 'endedRecordYears',
    id: 'ended-record-years',
    label: 'settings.endedRecordYears',
    hint: 'settings.endedRecordHint',
  },
  {
    period: 'officialSubmissionYears',
    id: 'official-submission-years',
    label: 'settings.officialSubmissionYears',
    hint: 'settings.officialSubmissionHint',
  },
  {
    period: 'mileageYears',
    id: 'mileage-years',
    label: 'settings.mileageYears',
    hint: 'settings.mileageHint',
  },
  {
    period: 'auditYears',
    id: 'audit-years',
    label: 'settings.auditYears',
    hint: 'settings.auditHint',
  },
];

/**
 * How long each kind of record is kept. Each is unset until the company chooses, except decided
 * expense receipts, which have a period of seven years until it is changed (ADR 0037 amendment of
 * 5 December 2026). Accepted work orders and receipts show the periods read in the law next to
 * the setting; the text advises and never limits the choice (ADR 0012 amendment of 5 December 2026).
 */
@Component({
  selector: 'flie-retention-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .form {
      container-type: inline-size;
    }
    /* A wide card: the periods in two columns, each with its explanation. */
    @container (min-width: 40rem) {
      .form {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        column-gap: 1.5rem;
        align-items: start;
      }
      .form > :not(.field),
      .form > .receipt-field {
        grid-column: 1 / -1;
      }
    }
  `,
  template: `
    <form
      class="card form"
      aria-labelledby="retention-settings-heading"
      (submit)="$event.preventDefault(); save()"
    >
      <h2 id="retention-settings-heading">{{ i18n.t('settings.records') }}</h2>
      <p class="muted small">{{ i18n.t('settings.recordUnsetHint') }}</p>
      @for (field of fields; track field.period) {
        <div class="field">
          <label class="field-label" [for]="field.id">{{ i18n.t(field.label) }}</label>
          <select
            [id]="field.id"
            [attr.aria-describedby]="
              field.id + '-hint' + (field.reference ? ' ' + field.id + '-reference' : '')
            "
            [disabled]="policy() === null"
            (change)="set(field.period, $any($event.target).value)"
          >
            <option value="" [selected]="years()[field.period] === null">
              {{ i18n.t('settings.recordNotSet') }}
            </option>
            @for (option of options; track option) {
              <option [value]="option" [selected]="option === years()[field.period]">
                {{ i18n.t('settings.recordYearsOption', { years: option }) }}
              </option>
            }
          </select>
          <span [id]="field.id + '-hint'" class="muted small">{{ i18n.t(field.hint) }}</span>
          @if (field.reference; as reference) {
            <span [id]="field.id + '-reference'" class="muted small">{{ i18n.t(reference) }}</span>
          }
        </div>
      }
      <div class="field receipt-field">
        <label class="field-label" for="receipt-years">{{ i18n.t('settings.receiptYears') }}</label>
        <select
          id="receipt-years"
          aria-describedby="receipt-years-hint receipt-years-reference"
          [disabled]="policy() === null"
          (change)="receiptYears.set(+$any($event.target).value)"
        >
          @for (option of options; track option) {
            <option [value]="option" [selected]="option === receiptYears()">
              {{ i18n.t('settings.recordYearsOption', { years: option }) }}
            </option>
          }
        </select>
        <span id="receipt-years-hint" class="muted small">{{
          i18n.t('settings.receiptHint')
        }}</span>
        <span id="receipt-years-reference" class="muted small">
          {{ i18n.t('settings.receiptReference') }} {{ i18n.t('settings.retentionLaw') }}
        </span>
      </div>
      <div class="field receipt-field">
        <label class="field-label" for="coordinator-link-days">{{
          i18n.t('settings.coordinatorLinkDays')
        }}</label>
        <input
          id="coordinator-link-days"
          type="number"
          inputmode="numeric"
          min="1"
          max="365"
          step="1"
          required
          aria-describedby="coordinator-link-days-hint"
          [disabled]="policy() === null"
          [value]="coordinatorLinkDays()"
          (input)="coordinatorLinkDays.set(+$any($event.target).value)"
        />
        <span id="coordinator-link-days-hint" class="muted small">{{
          i18n.t('settings.coordinatorLinkHint')
        }}</span>
      </div>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      <button type="submit" class="btn btn-primary" [disabled]="busy() || policy() === null">
        {{ i18n.t('common.save') }}
      </button>
    </form>
  `,
})
export class RetentionSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly options = YEARS;
  protected readonly fields = FIELDS;
  protected readonly policy = signal<RetentionPolicy | null>(null);
  protected readonly years = signal<Readonly<Record<Period, number | null>>>({
    timeRecordYears: null,
    planYears: null,
    workOrderYears: null,
    auditYears: null,
    endedRecordYears: null,
    officialSubmissionYears: null,
    mileageYears: null,
  });
  protected readonly receiptYears = signal(7);
  protected readonly coordinatorLinkDays = signal(365);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  protected set(period: Period, value: string): void {
    this.years.update((years) => ({ ...years, [period]: value === '' ? null : Number(value) }));
  }

  private show(policy: RetentionPolicy): void {
    this.policy.set(policy);
    this.years.set({
      timeRecordYears: policy.timeRecordYears,
      planYears: policy.planYears,
      workOrderYears: policy.workOrderYears,
      auditYears: policy.auditYears,
      endedRecordYears: policy.endedRecordYears,
      officialSubmissionYears: policy.officialSubmissionYears,
      mileageYears: policy.mileageYears,
    });
    this.receiptYears.set(policy.receiptYears);
    this.coordinatorLinkDays.set(policy.coordinatorLinkDays);
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<RetentionPolicy>('/retention-policy'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async save(): Promise<void> {
    const current = this.policy();
    if (current === null) return;
    this.busy.set(true);
    try {
      this.show(
        await this.api.send<RetentionPolicy>('PUT', '/retention-policy', {
          ...this.years(),
          receiptYears: this.receiptYears(),
          coordinatorLinkDays: this.coordinatorLinkDays(),
          version: current.version,
        }),
      );
      this.message.set({ text: this.i18n.t('settings.recordSaved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }
}
