import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { InvoiceOverview, InvoiceSummary, InvoiceTaxCode, Project } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatMoney, formatRate, parseDecimal } from './invoice-rules';

/** Refusals the page explains in its own words; anything else gets the general message. */
const REFUSALS = ['stale-version', 'no-change', 'mutation-reused'] as const;

const text = (form: FormData, name: string): string => {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
};

/**
 * Invoices and credit notes to customers (B3, ADR 0059), for administrators: the list, a new
 * draft for a project, the seller details printed on invoices and the company's own tax codes.
 * Flie ships no tax rate and no legal mention, and sends nothing to anyone.
 */
@Component({
  selector: 'flie-invoices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .invoice-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.25rem 1rem;
    }
    .invoice-row a {
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .amount {
      font-variant-numeric: tabular-nums;
    }
    textarea {
      min-height: 4.5rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('invoices.title') }}</h1>
        <p class="muted">{{ i18n.t('invoices.hint') }}</p>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      <section class="card" aria-labelledby="invoices-list-heading">
        <h2 id="invoices-list-heading">{{ i18n.t('invoices.list') }}</h2>
        <ul class="rows">
          @for (invoice of invoices(); track invoice.id) {
            <li class="row invoice-row">
              <a [routerLink]="['/invoices', invoice.id]">{{ title(invoice) }}</a>
              <span>{{ invoice.billToName }} · {{ invoice.projectLabel }}</span>
              <span class="amount">
                @if (invoice.grossCents !== null) {
                  {{ money(invoice.grossCents) }}
                } @else {
                  <span class="badge">{{ i18n.t('invoices.state.draft') }}</span>
                }
              </span>
            </li>
          } @empty {
            <li class="row muted">{{ i18n.t('invoices.none') }}</li>
          }
        </ul>
      </section>

      <section class="card" aria-labelledby="invoices-new-heading">
        <h2 id="invoices-new-heading">{{ i18n.t('invoices.new') }}</h2>
        @if (taxCodes().length === 0 || overview()?.settings === null) {
          <p class="notice small" role="note">{{ i18n.t('invoices.setupFirst') }}</p>
        }
        <form class="form" (submit)="create($event)">
          <div class="field">
            <label class="field-label" for="invoice-project">{{
              i18n.t('invoices.project')
            }}</label>
            <select id="invoice-project" name="projectId" required>
              @for (project of projects(); track project.id) {
                <option [value]="project.id">{{ project.label }}</option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="invoice-customer">{{
              i18n.t('invoices.customer')
            }}</label>
            <input id="invoice-customer" name="billToName" maxlength="120" required />
          </div>
          <div class="field">
            <label class="field-label" for="invoice-address">{{
              i18n.t('invoices.address')
            }}</label>
            <textarea id="invoice-address" name="billToAddress" maxlength="300"></textarea>
          </div>
          <div class="field">
            <label class="field-label" for="invoice-vat">{{
              i18n.t('invoices.customerVat')
            }}</label>
            <input id="invoice-vat" name="billToVatNumber" maxlength="30" autocomplete="off" />
          </div>
          <div class="field">
            <label class="field-label" for="invoice-term">{{ i18n.t('invoices.term') }}</label>
            <input
              id="invoice-term"
              name="paymentTermDays"
              inputmode="numeric"
              maxlength="3"
              autocomplete="off"
            />
          </div>
          <p>
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('invoices.create') }}
            </button>
          </p>
        </form>
      </section>

      <section class="card" aria-labelledby="invoices-seller-heading">
        <h2 id="invoices-seller-heading">{{ i18n.t('invoices.seller') }}</h2>
        <p class="small muted">{{ i18n.t('invoices.sellerHint') }}</p>
        <form class="form" (submit)="saveSeller($event)">
          <div class="field">
            <label class="field-label" for="seller-name">{{ i18n.t('invoices.sellerName') }}</label>
            <input
              id="seller-name"
              name="sellerName"
              maxlength="120"
              required
              [value]="overview()?.settings?.sellerName ?? ''"
            />
          </div>
          <div class="field">
            <label class="field-label" for="seller-address">{{ i18n.t('invoices.address') }}</label>
            <textarea
              id="seller-address"
              name="sellerAddress"
              maxlength="300"
              [value]="overview()?.settings?.sellerAddress ?? ''"
            ></textarea>
          </div>
          <div class="field">
            <label class="field-label" for="seller-vat">{{ i18n.t('invoices.sellerVat') }}</label>
            <input
              id="seller-vat"
              name="sellerVatNumber"
              maxlength="30"
              autocomplete="off"
              [value]="overview()?.settings?.sellerVatNumber ?? ''"
            />
          </div>
          <div class="field">
            <label class="field-label" for="seller-bank">{{ i18n.t('invoices.sellerBank') }}</label>
            <input
              id="seller-bank"
              name="sellerBankAccount"
              maxlength="40"
              autocomplete="off"
              [value]="overview()?.settings?.sellerBankAccount ?? ''"
            />
          </div>
          <p>
            <button type="submit" class="btn btn-secondary" [disabled]="busy()">
              {{ i18n.t('invoices.saveSeller') }}
            </button>
          </p>
        </form>
      </section>

      <section class="card" aria-labelledby="invoices-tax-heading">
        <h2 id="invoices-tax-heading">{{ i18n.t('invoices.taxCodes') }}</h2>
        <p class="small muted">{{ i18n.t('invoices.taxHint') }}</p>
        <ul class="rows">
          @for (code of taxCodes(); track code.id) {
            <li class="row invoice-row" [class.row-inactive]="!code.active">
              <span>
                {{ code.label }} · {{ rate(code.rateBasisPoints) }}
                @if (code.invoiceNote; as note) {
                  <span class="small muted"> · {{ note }}</span>
                }
              </span>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="
                  i18n.t(code.active ? 'invoices.taxOffFor' : 'invoices.taxOnFor', {
                    label: code.label,
                  })
                "
                (click)="toggle(code)"
              >
                {{ i18n.t(code.active ? 'invoices.taxOff' : 'invoices.taxOn') }}
              </button>
            </li>
          } @empty {
            <li class="row muted">{{ i18n.t('invoices.noTaxCodes') }}</li>
          }
        </ul>
        <form class="form" (submit)="addTax($event)">
          <div class="field">
            <label class="field-label" for="tax-label">{{ i18n.t('invoices.taxLabel') }}</label>
            <input id="tax-label" name="label" maxlength="40" required autocomplete="off" />
          </div>
          <div class="field">
            <label class="field-label" for="tax-rate">{{ i18n.t('invoices.taxRate') }}</label>
            <input id="tax-rate" name="rate" inputmode="decimal" required autocomplete="off" />
          </div>
          <div class="field">
            <label class="field-label" for="tax-note">{{ i18n.t('invoices.taxNote') }}</label>
            <input id="tax-note" name="invoiceNote" maxlength="300" autocomplete="off" />
          </div>
          <p>
            <button type="submit" class="btn btn-secondary" [disabled]="busy()">
              {{ i18n.t('invoices.addTax') }}
            </button>
          </p>
        </form>
      </section>

      <p class="small muted">{{ i18n.t('invoices.notSent') }}</p>
    </div>
  `,
})
export class Invoices implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);

  protected readonly overview = signal<InvoiceOverview | null>(null);
  private readonly allProjects = signal<readonly Project[]>([]);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly invoices = computed(() => this.overview()?.invoices ?? []);
  protected readonly taxCodes = computed(() => this.overview()?.taxCodes ?? []);
  protected readonly projects = computed(() =>
    this.allProjects().filter((project) => project.state === 'active'),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [overview, projects] = await Promise.all([
        this.api.get<InvoiceOverview>('/invoices'),
        this.api.get<{ projects: Project[] }>('/projects'),
      ]);
      this.overview.set(overview);
      this.allProjects.set(projects.projects);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected title(invoice: InvoiceSummary): string {
    const kind = this.i18n.t(
      invoice.kind === 'credit-note' ? 'invoices.creditNote' : 'invoices.invoice',
    );
    return invoice.number === null
      ? `${kind} · ${this.i18n.t('invoices.state.draft')}`
      : `${kind} ${invoice.number}`;
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected rate(basisPoints: number): string {
    return formatRate(basisPoints, this.i18n.locale());
  }

  protected async create(event: Event): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.target as HTMLFormElement);
    const term = text(form, 'paymentTermDays');
    const id = crypto.randomUUID();
    const created = await this.run(() =>
      this.api.send('POST', '/invoices', {
        id,
        kind: 'invoice',
        projectId: text(form, 'projectId'),
        billToName: text(form, 'billToName'),
        billToAddress: text(form, 'billToAddress'),
        billToVatNumber: text(form, 'billToVatNumber') || null,
        paymentTermDays: term === '' ? null : Number(term),
      }),
    );
    if (created) await this.router.navigate(['/invoices', id]);
  }

  protected async saveSeller(event: Event): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.target as HTMLFormElement);
    if (
      await this.run(() =>
        this.api.send('PUT', '/invoice-settings', {
          version: this.overview()?.settings?.version ?? null,
          sellerName: text(form, 'sellerName'),
          sellerAddress: text(form, 'sellerAddress'),
          sellerVatNumber: text(form, 'sellerVatNumber') || null,
          sellerBankAccount: text(form, 'sellerBankAccount') || null,
        }),
      )
    )
      await this.load();
  }

  protected async addTax(event: Event): Promise<void> {
    event.preventDefault();
    const element = event.target as HTMLFormElement;
    const form = new FormData(element);
    const rate = parseDecimal(text(form, 'rate').replace(/%$/, ''), 2);
    if (rate === null || rate > 10_000) {
      this.error.set(this.i18n.t('invoices.rateWrong'));
      return;
    }
    if (
      await this.run(() =>
        this.api.send('POST', '/invoice-tax-codes', {
          id: crypto.randomUUID(),
          label: text(form, 'label'),
          rateBasisPoints: rate,
          invoiceNote: text(form, 'invoiceNote') || null,
        }),
      )
    ) {
      element.reset();
      await this.load();
    }
  }

  protected async toggle(code: InvoiceTaxCode): Promise<void> {
    if (
      await this.run(() =>
        this.api.send('PATCH', `/invoice-tax-codes/${code.id}`, {
          version: code.version,
          active: !code.active,
        }),
      )
    )
      await this.load();
  }

  /** Runs an action; true when it succeeded. */
  private async run(action: () => Promise<unknown>): Promise<boolean> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
      return true;
    } catch (error: unknown) {
      this.fail(error);
      return false;
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const reason = error instanceof ApiError ? error.reason : null;
    const known = REFUSALS.find((refusal) => refusal === reason);
    this.error.set(
      known !== undefined
        ? this.i18n.t(`invoices.refused.${known}` as MessageKey)
        : this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
    );
  }
}
