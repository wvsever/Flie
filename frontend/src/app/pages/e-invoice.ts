import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { InvoiceDetail } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  eInvoiceProblems,
  eInvoiceXml,
  needsZeroReason,
  KNOWN_UNITS,
  readIban,
  sellerOf,
  typedUnits,
  zeroKey,
  ZERO_REASONS,
  type EInvoiceChoices,
  type EInvoiceSeller,
  type ZeroReason,
} from './e-invoice-rules';
import { EInvoiceSend } from './e-invoice-send';
import { unitKey } from './invoice-rules';
import type { PublicContract } from './public-contract-rules';

/**
 * The structured invoice file for the company's own access point or invoicing tool (BC38,
 * ADR 0092). On a draft it shows what the file would still need while that can be changed; on an
 * issued document it hands the file over as a download, or to the provider the installation
 * configured (ADR 0184). Flie keeps none of the answers given here.
 */
@Component({
  selector: 'flie-e-invoice',
  imports: [EInvoiceSend, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="e-invoice-heading">
      <h2 id="e-invoice-heading">{{ i18n.t('eInvoice.title') }}</h2>
      @if (!business()) {
        <p class="small" data-e-invoice="no-vat-number">{{ i18n.t('eInvoice.noVatNumber') }}</p>
      } @else {
        <p class="small">
          {{ i18n.t(connected() ? 'eInvoice.introSend' : 'eInvoice.intro') }}
          @if (!connected()) {
            <a routerLink="/settings/peppol">{{ i18n.t('eInvoice.connect') }}</a>
          }
        </p>
        @if (needsReference()) {
          <div class="field">
            <label class="field-label" for="e-invoice-reference">{{
              i18n.t('eInvoice.reference')
            }}</label>
            <input
              id="e-invoice-reference"
              maxlength="80"
              autocomplete="off"
              aria-describedby="e-invoice-reference-hint"
              [value]="reference()"
              (input)="reference.set($any($event.target).value)"
            />
            <p class="small muted" id="e-invoice-reference-hint">
              {{ i18n.t('eInvoice.referenceHint') }}
            </p>
          </div>
        }
        @if (publicContract()) {
          <div class="field">
            <label class="field-label" for="e-invoice-contract">{{
              i18n.t('eInvoice.contract')
            }}</label>
            <input
              id="e-invoice-contract"
              maxlength="80"
              autocomplete="off"
              aria-describedby="e-invoice-contract-hint"
              [value]="contractReference()"
              (input)="contractReference.set($any($event.target).value)"
            />
            <p class="small muted" id="e-invoice-contract-hint">
              {{ i18n.t('eInvoice.contractHint') }}
            </p>
          </div>
        }
        @if (contractUnread()) {
          <p class="small" role="alert">{{ i18n.t('eInvoice.contractUnread') }}</p>
        }
        @for (unit of ownUnits(); track unit) {
          <div class="field">
            <label class="field-label" [attr.for]="'e-invoice-unit-' + $index">{{
              i18n.t('eInvoice.unit', { unit })
            }}</label>
            <select [id]="'e-invoice-unit-' + $index" (change)="setUnit(unit, $event)">
              <option value="">{{ i18n.t('eInvoice.choose') }}</option>
              @for (known of knownUnits; track known) {
                <option [value]="known">{{ unitText(known) }}</option>
              }
            </select>
          </div>
        }
        @for (zero of zeroLines(); track zero.key) {
          <div class="field">
            <label class="field-label" [attr.for]="'e-invoice-zero-' + $index">{{
              i18n.t('eInvoice.zero', { label: zero.label })
            }}</label>
            <select [id]="'e-invoice-zero-' + $index" (change)="setZero(zero.key, $event)">
              <option value="">{{ i18n.t('eInvoice.choose') }}</option>
              @for (reason of zeroReasons; track reason) {
                <option [value]="reason">{{ zeroText(reason) }}</option>
              }
            </select>
          </div>
        }
        <div aria-live="polite">
          @if (problems().length > 0) {
            <p class="small">{{ i18n.t('eInvoice.needs') }}</p>
            <ul class="rows" data-e-invoice="needs">
              @for (problem of problems(); track problem) {
                <li class="row">{{ problemText(problem) }}</li>
              }
            </ul>
            @if (issued()) {
              <p class="small">{{ i18n.t('eInvoice.issuedAlready') }}</p>
            }
          } @else if (!issued()) {
            <p class="small" data-e-invoice="after-issue">{{ i18n.t('eInvoice.afterIssue') }}</p>
          }
        </div>
        @if (bankLeftOut()) {
          <p class="small">{{ i18n.t('eInvoice.noIban') }}</p>
        }
        @if (issued()) {
          <p>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="checking() || problems().length > 0"
              (click)="download()"
            >
              {{ i18n.t('eInvoice.download') }}
            </button>
          </p>
          <flie-e-invoice-send
            [invoiceId]="detail().invoice.id"
            [number]="detail().invoice.number ?? ''"
            [customer]="detail().invoice.billToName"
            [xml]="file()"
            (connected)="connected.set($event)"
          />
        }
        <details>
          <summary>{{ i18n.t('eInvoice.about') }}</summary>
          <p class="small muted">{{ i18n.t('eInvoice.hint') }}</p>
        </details>
      }
    </section>
  `,
})
export class EInvoice {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly detail = input.required<InvoiceDetail>();
  /** The seller details a draft will be issued with; an issued invoice has its own copy. */
  readonly settings = input<EInvoiceSeller | null>(null);

  protected readonly knownUnits = KNOWN_UNITS;
  protected readonly zeroReasons = ZERO_REASONS;
  protected readonly reference = signal('');
  /** Whether the project is a public works contract, whose reference goes along (BC25). */
  protected readonly publicContract = signal(false);
  protected readonly contractUnread = signal(false);
  /** Until the project's contract is known, a file could miss its reference. */
  protected readonly checking = signal(true);
  protected readonly contractReference = signal('');
  private readonly units = signal<Readonly<Record<string, string>>>({});
  private readonly reasons = signal<Readonly<Record<string, ZeroReason>>>({});

  protected readonly issued = computed(() => this.detail().invoice.state === 'issued');
  /** Without a VAT number the customer is taken for a private person, whom no rule read covers. */
  protected readonly business = computed(
    () => (this.detail().invoice.billToVatNumber ?? '').trim() !== '',
  );
  protected readonly needsReference = computed(
    () => (this.detail().invoice.customerReference ?? '').trim() === '',
  );
  protected readonly ownUnits = computed(() => typedUnits(this.detail().lines));
  protected readonly zeroLines = computed(() => {
    const found = new Map<string, string>();
    for (const line of this.detail().lines.filter(needsZeroReason))
      found.set(zeroKey(line), line.taxLabel);
    return [...found].map(([key, label]) => ({ key, label }));
  });
  private readonly choices = computed<EInvoiceChoices>(() => ({
    buyerReference: this.reference(),
    contractReference: this.contractReference(),
    units: this.units(),
    zeroReasons: this.reasons(),
  }));
  protected readonly problems = computed(() =>
    eInvoiceProblems(this.detail(), this.settings(), this.choices()),
  );
  /** Whether this installation can hand the file to a provider itself. */
  protected readonly connected = signal(false);
  protected readonly file = computed(() =>
    this.checking() ? null : eInvoiceXml(this.detail(), this.choices(), this.i18n.language()),
  );
  protected readonly bankLeftOut = computed(
    () =>
      this.detail().invoice.kind === 'invoice' &&
      readIban(sellerOf(this.detail(), this.settings())?.sellerBankAccount ?? null) === null,
  );

  /** The project to look up; a computed value, so a reload of the invoice does not ask again. */
  private readonly projectId = computed(() =>
    this.business() ? this.detail().invoice.projectId : null,
  );

  constructor() {
    effect(() => {
      const projectId = this.projectId();
      if (projectId !== null) void this.readContract(projectId);
    });
  }

  private async readContract(projectId: string): Promise<void> {
    try {
      const { contract } = await this.api.get<{ contract: PublicContract | null }>(
        `/projects/${projectId}/public-contract`,
      );
      if (this.projectId() !== projectId) return;
      this.publicContract.set(contract !== null);
      this.contractReference.set(contract?.reference ?? '');
      this.contractUnread.set(false);
    } catch {
      if (this.projectId() === projectId) this.contractUnread.set(true);
    } finally {
      if (this.projectId() === projectId) this.checking.set(false);
    }
  }

  protected unitText(unit: string): string {
    const key = unitKey(unit);
    return key === null ? unit : this.i18n.t(key);
  }

  protected zeroText(reason: ZeroReason): string {
    return this.i18n.t(`eInvoice.zero.${reason}` as MessageKey);
  }

  protected problemText(problem: string): string {
    return this.i18n.t(`eInvoice.needs.${problem}` as MessageKey);
  }

  protected setUnit(unit: string, event: Event): void {
    const meant = (event.target as HTMLSelectElement).value;
    this.units.update((units) => ({ ...units, [unit]: meant }));
  }

  protected setZero(key: string, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    const reason = ZERO_REASONS.find((each) => each === value);
    this.reasons.update((reasons) => {
      const rest = Object.fromEntries(Object.entries(reasons).filter(([each]) => each !== key));
      return reason === undefined ? rest : { ...rest, [key]: reason };
    });
  }

  /** Builds the file on the device and hands it to the browser as a download. */
  protected download(): void {
    const xml = this.file();
    if (xml === null) return;
    const url = URL.createObjectURL(new Blob([xml], { type: 'application/xml' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-${this.detail().invoice.kind}-${this.detail().invoice.number ?? ''}.xml`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
}
