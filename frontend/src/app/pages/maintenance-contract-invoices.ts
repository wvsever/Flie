import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { draftInvoice, lastCustomer, type InvoiceList } from '../shared/draft-invoice';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import type { PageRun } from '../shared/page-run';
import { billingPeriods, type BillingPeriod, type MaintenanceContract } from './contract-rules';

/**
 * The invoices of a maintenance contract per period (BC76, ADR 0173): which period has one, and a
 * draft for one that has none. The office picks the VAT rate and issues the invoice itself.
 */
@Component({
  selector: 'flie-maintenance-contract-invoices',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3>{{ i18n.t('contracts.invoices') }}</h3>
    @if (contract().priceCents === null) {
      <p class="muted small">{{ i18n.t('contracts.invoices.noPrice') }}</p>
    } @else {
      <p class="muted small">{{ i18n.t('contracts.invoices.hint') }}</p>
      @if (missing(); as missing) {
        <p class="notice small" role="note">{{ missing }}</p>
      }
      <ul class="rows" data-periods>
        @for (period of periods(); track period.from) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">{{ span(period) }}</span>
              @if (period.short) {
                <span class="row-meta">{{ i18n.t('contracts.invoices.short') }}</span>
              }
            </div>
            <div class="row-actions">
              @if (period.invoice; as invoice) {
                <a [routerLink]="['/invoices', invoice.invoiceId]">{{
                  invoice.number ?? i18n.t('contracts.invoices.draft')
                }}</a>
              } @else if (list() === null) {
                <span class="badge" data-status="pending">{{
                  i18n.t('contracts.invoices.open')
                }}</span>
              } @else {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run().busy() || missing() !== null || taxCode() === ''"
                  [attr.aria-label]="i18n.t('contracts.invoices.makeFor', { period: span(period) })"
                  (click)="make(period)"
                >
                  {{ i18n.t('contracts.invoices.make') }}
                </button>
              }
            </div>
          </li>
        }
      </ul>
      @if (list() === null) {
        <p>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="run().busy()"
            (click)="prepare()"
          >
            {{ i18n.t('contracts.invoices.prepare') }}
          </button>
        </p>
      } @else {
        <flie-form-field
          [name]="'tax' + contract().id"
          kind="select"
          [label]="i18n.t('draftInvoice.tax')"
          [hint]="i18n.t('contracts.invoices.taxHint', { price: price() })"
          [required]="true"
          [options]="taxCodes()"
          [value]="taxCode()"
          (valueChange)="taxCode.set($event)"
        />
      }
    }
  `,
})
export class MaintenanceContractInvoices {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  readonly contract = input.required<MaintenanceContract>();
  readonly sites = input.required<readonly Worksite[]>();
  readonly today = input.required<string>();
  readonly run = input.required<PageRun>();

  /** Null until somebody wants to make an invoice here. */
  protected readonly list = signal<InvoiceList | null>(null);
  protected readonly periods = computed(() => billingPeriods(this.contract(), this.today()));
  protected readonly price = computed(() =>
    formatEuro(this.contract().priceCents ?? 0, this.i18n.locale()),
  );
  private readonly projectId = computed(
    () => this.sites().find(({ id }) => id === this.contract().worksiteId)?.projectId ?? null,
  );
  /** What an invoice needs and the contract does not say. */
  protected readonly missing = computed(() =>
    this.projectId() === null
      ? this.i18n.t('contracts.invoices.noProject')
      : this.contract().customer === null
        ? this.i18n.t('contracts.invoices.noCustomer')
        : null,
  );
  protected readonly taxCodes = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('draftInvoice.chooseTax') },
    ...(this.list()?.taxCodes ?? [])
      .filter(({ active }) => active)
      .map(({ id, label }) => ({ value: id, label })),
  ]);
  protected readonly taxCode = signal('');

  protected span({ from, to }: BillingPeriod): string {
    return this.i18n.t('contracts.invoices.period', {
      from: this.i18n.formatLocalDate(from),
      to: this.i18n.formatLocalDate(to),
    });
  }

  protected prepare(): void {
    void this.run().do(async () => {
      this.list.set(await this.api.get<InvoiceList>('/invoices'));
    });
  }

  protected async make(period: BillingPeriod): Promise<void> {
    const { id, label, reference, customer, siteAddress, priceCents } = this.contract();
    const projectId = this.projectId();
    if (projectId === null || customer === null || priceCents === null) return;
    const before = lastCustomer(this.list()?.invoices ?? [], projectId, customer);
    const what = reference === null ? label : `${label} (${reference})`;
    await this.run().do(async () => {
      const invoice = await draftInvoice(
        this.api,
        {
          projectId,
          billToName: customer,
          billToAddress: before?.billToAddress ?? siteAddress ?? '',
          billToVatNumber: before?.billToVatNumber ?? null,
        },
        { kind: 'contract-period', contractId: id, from: period.from, to: period.to },
        [
          {
            description: `${what}: ${this.span(period)}`,
            amountCents: priceCents,
            taxCodeId: this.taxCode(),
          },
        ],
      );
      await this.router.navigate(['/invoices', invoice]);
    });
  }
}
