import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { InvoiceDetail, TaxCode } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { formatMoney } from './invoice-rules';

/** As long as a description on an invoice may be. */
const MAX_DESCRIPTION = 200;

/**
 * Puts the difference of a price revision on the draft invoice the office came from, as a line of
 * its own (BC10, ADR 0068 amendment of 25 December 2026). The office checks the text and the tax
 * code first. The server decides whether the draft still takes a line.
 */
@Component({
  selector: 'flie-price-revision-line',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (error(); as error) {
      <p class="notice notice-error" role="alert">{{ error }}</p>
    }
    @if (draft(); as draft) {
      <section class="card" aria-labelledby="revision-line-heading">
        <h2 id="revision-line-heading">{{ i18n.t('priceRevision.line.title') }}</h2>
        <p>
          <a [routerLink]="['/invoices', draft.invoice.id]">{{ draft.project.label }}</a>,
          {{ draft.invoice.billToName }}
        </p>
        @if (draft.invoice.state !== 'draft' || draft.invoice.kind !== 'invoice') {
          <p class="muted">{{ i18n.t('priceRevision.line.notDraft') }}</p>
        } @else if (cents() === null || cents() === 0) {
          <p class="muted">{{ i18n.t('priceRevision.line.nothing') }}</p>
        } @else {
          <form class="form" (submit)="add($event)">
            <p>{{ i18n.t('priceRevision.line.amount', { amount: money(cents() ?? 0) }) }}</p>
            <div class="field">
              <label class="field-label" for="revision-line-text">{{
                i18n.t('invoices.description')
              }}</label>
              <input
                id="revision-line-text"
                maxlength="200"
                autocomplete="off"
                required
                [value]="description()"
                (input)="description.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="revision-line-tax">{{
                i18n.t('invoices.tax')
              }}</label>
              <select
                id="revision-line-tax"
                required
                (change)="taxCodeId.set($any($event.target).value)"
              >
                @for (code of codes(); track code.id) {
                  <option [value]="code.id" [selected]="code.id === taxCodeId()">
                    {{ code.label }}
                  </option>
                }
              </select>
            </div>
            <p class="small muted">{{ i18n.t('priceRevision.line.hint') }}</p>
            <p>
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('priceRevision.line.add') }}
              </button>
            </p>
          </form>
        }
      </section>
    }
  `,
})
export class PriceRevisionLine implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  readonly invoiceId = input.required<string>();
  /** What the revision adds or takes off; null while the calculation is not complete. */
  readonly cents = input.required<number | null>();
  /** The calculation written out. */
  readonly worked = input.required<string>();

  protected readonly draft = signal<InvoiceDetail | null>(null);
  protected readonly codes = signal<readonly TaxCode[]>([]);
  protected readonly error = signal<string | null>(null);
  protected readonly busy = signal(false);
  /** One id for one line: pressing again after a lost answer adds no second line. */
  private readonly lineId = linkedSignal({
    source: () => [this.cents(), this.description(), this.taxCodeId()].join('/'),
    computation: () => crypto.randomUUID(),
  });
  protected readonly description = linkedSignal(() => {
    const full = this.i18n.t('priceRevision.line.text', { worked: this.worked() });
    return full.length <= MAX_DESCRIPTION ? full : this.i18n.t('priceRevision.line.short');
  });
  /** The tax code of the draft's first line, or the first one in use. */
  protected readonly taxCodeId = linkedSignal(() => {
    const used = this.draft()?.lines[0]?.taxCodeId;
    return (this.codes().find((code) => code.id === used) ?? this.codes()[0])?.id ?? '';
  });
  private readonly version = computed(() => this.draft()?.invoice.version ?? 0);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [draft, { taxCodes }] = await Promise.all([
        this.api.get<InvoiceDetail>(`/invoices/${encodeURIComponent(this.invoiceId())}`),
        this.api.get<{ taxCodes: TaxCode[] }>('/tax-codes'),
      ]);
      this.codes.set(taxCodes.filter((code) => code.active));
      this.draft.set(draft);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const description = this.description().trim();
    if (description === '' || this.busy()) return;
    this.busy.set(true);
    this.error.set(null);
    try {
      await this.api.send('POST', `/invoices/${this.invoiceId()}/lines`, {
        id: this.lineId(),
        version: this.version(),
        kind: 'other',
        description,
        quantityThousandths: 1000,
        unit: 'lump-sum',
        unitPriceCents: this.cents(),
        taxCodeId: this.taxCodeId(),
      });
      await this.router.navigate(['/invoices', this.invoiceId()]);
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
  }
}
