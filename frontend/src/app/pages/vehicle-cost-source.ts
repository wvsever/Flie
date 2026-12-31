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
import type { ExpenseReceipt } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { shiftDays } from '../shared/today';
import type { VehicleCost } from './vehicle-cost-rules';
import {
  divisionOf,
  invoiceSources,
  looksRecorded,
  nextLine,
  receiptSources,
  type CostSource,
  type ReceivedInvoice,
} from './vehicle-cost-source-rules';

/** How far back the lists go, in days: the most the list of receipts answers at once. */
const DAYS_BACK = 365;

/**
 * Starts a vehicle's cost from a supplier invoice or an approved receipt (BC45, ADR 0215
 * amendment). It reads the two lists only when asked, and fills in the form; nothing is linked.
 */
@Component({
  selector: 'flie-vehicle-cost-source',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (groups(); as groups) {
      @if (empty()) {
        <p class="muted" role="status">{{ i18n.t('vehicleCosts.source.none') }}</p>
      } @else {
        <div class="field">
          <label class="field-label" for="cost-source">{{
            i18n.t('vehicleCosts.source.label')
          }}</label>
          <select
            id="cost-source"
            aria-describedby="cost-source-hint"
            (change)="choose($any($event.target))"
          >
            <option value="">{{ i18n.t('office.empty') }}</option>
            @for (group of groups; track group.label) {
              @if (group.sources.length > 0) {
                <optgroup [label]="i18n.t(group.label)">
                  @for (source of group.sources; track source.id) {
                    <option [value]="source.id">{{ text(source) }}</option>
                  }
                </optgroup>
              }
            }
          </select>
          <span id="cost-source-hint" class="muted small">{{
            i18n.t('vehicleCosts.source.hint')
          }}</span>
        </div>
      }
    } @else {
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="load()">
        {{ i18n.t('vehicleCosts.source.open') }}
      </button>
    }
    <p class="small" aria-live="polite">{{ divided()?.text ?? note() }}</p>
    @if (divided()?.left) {
      <button type="button" class="btn btn-secondary" (click)="again()">
        {{ i18n.t('vehicleCosts.source.next') }}
      </button>
    }
  `,
})
export class VehicleCostSource {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly today = input.required<string>();
  /** The lines recorded already, to mark an invoice that looks taken over. */
  readonly costs = input.required<readonly VehicleCost[]>();
  readonly chosen = output<CostSource>();
  protected readonly busy = signal(false);
  protected readonly note = signal('');
  /** The invoice chosen last, with what stood with vehicles at that moment. */
  private readonly last = signal<{ source: CostSource; recordedCents: number } | null>(null);
  /** Once a line of that invoice was saved: what is left of it, or that nothing is. */
  protected readonly divided = computed((): { text: string; left: boolean } | null => {
    const last = this.last();
    if (last === null) return null;
    const { recordedCents, restCents } = divisionOf(last.source, this.costs());
    if (recordedCents <= last.recordedCents) return null;
    const left = restCents > 0;
    return {
      left,
      text: this.i18n.t(left ? 'vehicleCosts.source.left' : 'vehicleCosts.source.divided', {
        invoice: last.source.note ?? '',
        amount: this.euro(restCents),
      }),
    };
  });
  protected readonly groups = signal<
    readonly { readonly label: MessageKey; readonly sources: readonly CostSource[] }[] | null
  >(null);

  protected empty(): boolean {
    return (this.groups() ?? []).every(({ sources }) => sources.length === 0);
  }

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  /** Whether it was taken over before; of an invoice, how much of it. */
  private recorded(source: CostSource): string[] {
    const { recordedCents, restCents } = divisionOf(source, this.costs());
    if (recordedCents > 0 && restCents > 0)
      return [this.i18n.t('vehicleCosts.source.partly', { amount: this.euro(recordedCents) })];
    return looksRecorded(source, this.costs()) ? [this.i18n.t('vehicleCosts.source.recorded')] : [];
  }

  protected text(source: CostSource): string {
    return [
      this.i18n.formatLocalDate(source.costOn),
      source.note ??
        this.i18n.t(
          source.kind === null ? 'vehicleCosts.source.noSupplier' : 'vehicleCosts.kind.fuel',
        ),
      this.euro(source.amountCents),
      ...this.recorded(source),
    ].join(' · ');
  }

  protected async load(): Promise<void> {
    this.busy.set(true);
    this.note.set('');
    const to = this.today();
    const from = shiftDays(to, -DAYS_BACK);
    try {
      const [{ invoices }, { receipts, complete }] = await Promise.all([
        this.api.get<{ invoices: ReceivedInvoice[] }>('/supplier-invoices'),
        this.api.get<{ receipts: ExpenseReceipt[]; complete: boolean }>(
          `/expense-receipts?from=${from}&to=${to}`,
        ),
      ]);
      this.groups.set([
        { label: 'vehicleCosts.source.invoices', sources: invoiceSources(invoices, from) },
        {
          label: 'vehicleCosts.source.creditNotes',
          sources: invoiceSources(invoices, from, 'credit-note'),
        },
        { label: 'vehicleCosts.source.receipts', sources: receiptSources(receipts) },
      ]);
      if (!complete) this.note.set(this.i18n.t('vehicleCosts.source.incomplete'));
    } catch (error: unknown) {
      this.note.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }

  protected choose(select: HTMLSelectElement): void {
    const source = (this.groups() ?? [])
      .flatMap(({ sources }) => sources)
      .find(({ id }) => id === select.value);
    // Back to empty, so the same invoice can be chosen again for a second vehicle.
    select.value = '';
    if (source !== undefined) this.fill(source);
  }

  /** The same invoice again, for the next vehicle. */
  protected again(): void {
    const last = this.last();
    if (last !== null) this.fill(last.source);
  }

  private fill(source: CostSource): void {
    const line = nextLine(source, this.costs());
    const key =
      source.from === 'receipt'
        ? 'vehicleCosts.source.filledReceipt'
        : line === source
          ? 'vehicleCosts.source.filled'
          : 'vehicleCosts.source.filledRest';
    this.note.set(
      this.i18n.t(key, { source: this.text(source), amount: this.euro(line.amountCents) }),
    );
    this.last.set({ source, recordedCents: divisionOf(source, this.costs()).recordedCents });
    this.chosen.emit(line);
  }
}
