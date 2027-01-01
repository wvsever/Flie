import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { shiftDays } from '../shared/today';
import { invoiceSources } from './vehicle-cost-source-rules';
import { compareWithInvoice, type FuelInvoice } from './vehicle-fuel-file-rules';

/** How far back the list goes, in days. */
const DAYS_BACK = 365;

/**
 * Lays a fuel card's file beside the supplier invoice it came with (BC45, ADR 0215 amendment). It
 * reads the invoices only when asked, and stores and links nothing.
 */
@Component({
  selector: 'flie-vehicle-fuel-invoice',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (sources(); as sources) {
      @if (sources.length === 0) {
        <p class="muted" role="status">{{ i18n.t('fuelFile.invoice.none') }}</p>
      } @else {
        <flie-form-field
          name="fuel-invoice"
          kind="select"
          [label]="i18n.t('fuelFile.invoice.label')"
          [hint]="i18n.t('fuelFile.invoice.hint')"
          [options]="options()"
          [value]="chosenId()"
          (valueChange)="choose($event)"
        />
      }
    } @else {
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="load()">
        {{ i18n.t('fuelFile.invoice.open') }}
      </button>
    }
    <div aria-live="polite">
      @if (problem() !== '') {
        <p class="notice notice-error small">{{ problem() }}</p>
      }
      @if (answer(); as answer) {
        <p class="notice small" data-invoice-answer>{{ answer }}</p>
      }
    </div>
  `,
})
export class VehicleFuelInvoice {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly today = input.required<string>();
  /** What all rows of the file come to, also those without a vehicle, and how many there are. */
  readonly fileCents = input.required<number>();
  readonly rowCount = input.required<number>();
  /** The supplier and number of the invoice chosen, for the note of the lines. */
  readonly chosen = output<string>();
  protected readonly busy = signal(false);
  protected readonly problem = signal('');
  protected readonly chosenId = signal('');
  private readonly invoices = signal<readonly FuelInvoice[] | null>(null);
  protected readonly sources = computed(() => {
    const invoices = this.invoices();
    return invoices === null ? null : invoiceSources(invoices, shiftDays(this.today(), -DAYS_BACK));
  });
  protected readonly options = computed(() => [
    { value: '', label: this.i18n.t('office.empty') },
    ...(this.sources() ?? []).map(({ id, costOn, note, amountCents }) => ({
      value: id,
      label: [this.i18n.formatLocalDate(costOn), note ?? '', this.euro(amountCents)].join(' · '),
    })),
  ]);
  protected readonly answer = computed(() => {
    const invoice = this.invoices()?.find(({ id }) => id === this.chosenId());
    if (invoice === undefined) return null;
    const { outcome, differenceCents } = compareWithInvoice(
      this.fileCents(),
      this.rowCount(),
      invoice,
    );
    return this.i18n.t(`fuelFile.invoice.${outcome}`, {
      file: this.euro(this.fileCents()),
      invoice: this.euro(invoice.netCents),
      difference: this.euro(Math.abs(differenceCents)),
    });
  });

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected async load(): Promise<void> {
    this.busy.set(true);
    this.problem.set('');
    try {
      this.invoices.set(
        (await this.api.get<{ invoices: FuelInvoice[] }>('/supplier-invoices')).invoices,
      );
    } catch (error: unknown) {
      this.problem.set(
        this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      );
    } finally {
      this.busy.set(false);
    }
  }

  protected choose(id: string): void {
    this.chosenId.set(id);
    this.chosen.emit((this.sources() ?? []).find((source) => source.id === id)?.note ?? '');
  }
}
