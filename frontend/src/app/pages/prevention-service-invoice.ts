import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { afterPaint } from '../shared/focus';
import { shiftDays } from '../shared/today';
import {
  billedTotal,
  contractSupplier,
  numbersOf,
  suppliersSince,
  type InvoiceSupplier,
  type ServiceInvoice,
} from './prevention-service-invoice-rules';

/** Two years: a bill for a year can come well after it. */
const DAYS_BACK = 731;

/** What the page puts in its form. */
export interface BilledInvoices {
  readonly billedCents: number;
  readonly invoiceNumber: string;
}

/**
 * Takes the billed amount and the number from supplier invoices in Flie (BC107, ADR 0234
 * amendment). It reads the invoices only when asked, and fills in the form; nothing is linked.
 */
@Component({
  selector: 'flie-prevention-service-invoice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (suppliers(); as suppliers) {
      @if (suppliers.length === 0) {
        <p class="muted" role="status">{{ i18n.t('preventionService.source.none') }}</p>
      } @else {
        <div class="field">
          <label class="field-label" for="service-supplier">{{
            i18n.t('preventionService.source.supplier')
          }}</label>
          <select id="service-supplier" (change)="supplier.set($any($event.target).value)">
            <option value="" [selected]="supplier() === ''">{{ i18n.t('office.empty') }}</option>
            @for (one of suppliers; track one.key) {
              <option [value]="one.key" [selected]="one.key === supplier()">{{ one.name }}</option>
            }
          </select>
        </div>
        @if (documents().length > 0) {
          <fieldset class="field">
            <legend class="field-label">{{ i18n.t('preventionService.source.pick') }}</legend>
            @for (one of documents(); track one.id) {
              <label class="choice">
                <input type="checkbox" [checked]="ticked().has(one.id)" (change)="tick(one.id)" />
                {{ text(one) }}
              </label>
            }
          </fieldset>
          <p class="muted small">{{ i18n.t('preventionService.source.hint') }}</p>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="picked().length === 0 || total() < 0"
            (click)="fill()"
          >
            {{ i18n.t('preventionService.source.fill', { amount: euro(total()) }) }}
          </button>
        }
      }
    } @else {
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="load()">
        {{ i18n.t('preventionService.source.open') }}
      </button>
    }
    <p class="small" aria-live="polite">{{ note() }}</p>
  `,
})
export class PreventionServiceInvoice {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly today = input.required<string>();
  /** Who the contract is with, to start with the right supplier. */
  readonly organisation = input<string | null>(null);
  readonly chosen = output<BilledInvoices>();
  protected readonly busy = signal(false);
  protected readonly note = signal('');
  protected readonly suppliers = signal<readonly InvoiceSupplier[] | null>(null);
  protected readonly supplier = linkedSignal(() =>
    contractSupplier(this.suppliers() ?? [], this.organisation()),
  );
  protected readonly documents = computed(
    () => this.suppliers()?.find(({ key }) => key === this.supplier())?.documents ?? [],
  );
  /** Another supplier starts with nothing ticked. */
  protected readonly ticked = linkedSignal<string, ReadonlySet<string>>({
    source: this.supplier,
    computation: () => new Set(),
  });
  protected readonly picked = computed(() =>
    this.documents().filter(({ id }) => this.ticked().has(id)),
  );
  protected readonly total = computed(() => billedTotal(this.picked()));

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected text({ kind, issuedOn, number, netCents }: ServiceInvoice): string {
    return [
      this.i18n.formatLocalDate(issuedOn),
      number,
      this.euro(kind === 'invoice' ? netCents : -netCents),
    ].join(' · ');
  }

  protected tick(id: string): void {
    this.ticked.update((before) => {
      const next = new Set(before);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  protected async load(): Promise<void> {
    this.busy.set(true);
    this.note.set('');
    try {
      const { invoices } = await this.api.get<{ invoices: ServiceInvoice[] }>('/supplier-invoices');
      this.suppliers.set(suppliersSince(invoices, shiftDays(this.today(), -DAYS_BACK)));
      afterPaint(() => this.host.nativeElement.querySelector('select')?.focus());
    } catch (error: unknown) {
      this.note.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }

  protected fill(): void {
    const [billedCents, invoiceNumber] = [this.total(), numbersOf(this.picked())];
    this.chosen.emit({ billedCents, invoiceNumber });
    this.note.set(
      this.i18n.t('preventionService.source.filled', { amount: this.euro(billedCents) }),
    );
  }
}
