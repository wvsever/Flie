import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { InvoiceOverview, InvoiceSummary, Project } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { ListSearch } from '../shared/list-search';
import { amountText } from '../shared/quotations';
import { matchesSearch } from '../shared/site-search';
import { formatMoney } from './invoice-rules';
import { TaxCodes } from './tax-codes';

/** Refusals the page explains in its own words; anything else gets the general message. */
const REFUSALS = ['stale-version', 'mutation-reused'] as const;

/** How many documents the server lists at most, drafts and the newest first. */
const LISTED = 1000;

const text = (form: FormData, name: string): string => {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
};

/**
 * Invoices and credit notes to customers (B3, ADR 0068), for administrators: the list, a new
 * draft for a project, the seller details printed on invoices and the company's own tax codes.
 * Flie ships no tax rate and no legal mention, and sends nothing to anyone.
 */
@Component({
  selector: 'flie-invoices',
  imports: [RouterLink, TaxCodes, ListSearch],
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
        <p class="small">
          <a routerLink="/invoices/uninvoiced">{{ i18n.t('uninvoiced.title') }}</a> ·
          <a routerLink="/invoices/register">{{ i18n.t('invoiceRegister.title') }}</a> ·
          <a routerLink="/invoices/price-revision">{{ i18n.t('priceRevision.title') }}</a> ·
          <a routerLink="/invoices/payments">{{ i18n.t('customerPayments.title') }}</a> ·
          <a routerLink="/invoices/bankruptcies">{{ i18n.t('bankruptcy.title') }}</a>
        </p>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      <section class="card" aria-labelledby="invoices-list-heading">
        <h2 id="invoices-list-heading">{{ i18n.t('invoices.list') }}</h2>
        @if (invoices().length >= listed) {
          <p class="notice small" role="note">{{ i18n.t('invoices.truncated') }}</p>
        }
        <flie-list-search
          fieldId="invoices-search"
          [hint]="i18n.t('invoices.searchHint')"
          [shown]="shown().length"
          [total]="invoices().length"
          [query]="query()"
          (queryChange)="query.set($event)"
        />
        <ul class="rows">
          @for (invoice of shown(); track invoice.id) {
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
            @if (invoices().length === 0) {
              <li class="row muted">{{ i18n.t('invoices.none') }}</li>
            }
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
                <option [value]="project.id" [selected]="project.id === this.project()">
                  {{ project.label }}
                </option>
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
        <!-- Only once the saved details are here: they would replace what somebody typed. -->
        @if (overview() !== null) {
          <form class="form" (submit)="saveSeller($event)">
            <div class="field">
              <label class="field-label" for="seller-name">{{
                i18n.t('invoices.sellerName')
              }}</label>
              <input
                id="seller-name"
                name="sellerName"
                maxlength="120"
                required
                [value]="overview()?.settings?.sellerName ?? ''"
              />
            </div>
            <div class="field">
              <label class="field-label" for="seller-address">{{
                i18n.t('invoices.address')
              }}</label>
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
              <label class="field-label" for="seller-bank">{{
                i18n.t('invoices.sellerBank')
              }}</label>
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
        }
      </section>

      <flie-tax-codes [codes]="taxCodes()" (changed)="load()" />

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
  protected readonly listed = LISTED;
  protected readonly query = signal('');
  /** Chosen on the page of work not invoiced yet (BC96): `?project=`. */
  readonly project = input<string>();
  protected readonly shown = computed(() =>
    this.invoices().filter((invoice) =>
      matchesSearch(this.query(), [
        this.title(invoice),
        invoice.billToName,
        invoice.projectLabel,
        ...(invoice.grossCents === null
          ? []
          : [amountText(invoice.grossCents), this.money(invoice.grossCents)]),
      ]),
    ),
  );
  protected readonly taxCodes = computed(() => this.overview()?.taxCodes ?? []);
  protected readonly projects = computed(() =>
    this.allProjects().filter((project) => project.state === 'active'),
  );

  ngOnInit(): void {
    void this.load();
  }

  protected async load(): Promise<void> {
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
