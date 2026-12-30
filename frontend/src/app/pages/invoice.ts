import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  BillableSources,
  InvoiceDetail,
  InvoiceLine,
  InvoiceLineKind,
  InvoiceOverview,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { hoursAndMinutes } from '../shared/payroll';
import { localToday } from '../shared/today';
import { EInvoice } from './e-invoice';
import { InvoiceParticulars } from './invoice-particulars';
import { InvoicePrint } from './invoice-print';
import { InvoiceSeveral } from './invoice-several';
import type { SeveralLine } from './invoice-several-rules';
import { InvoiceVat, type VatConfirmed } from './invoice-vat';
import { confirmedEarlier } from './invoice-vat-rules';
import {
  billsBothWays,
  formatMoney,
  formatQuantity,
  invoiceCsv,
  overQuoted,
  parseBasisPoints,
  parseCents,
  parseMinutes,
  parseThousandths,
  type QuotedLine,
  unbilledMinutes,
  unbilledThousandths,
  unclaimedCents,
  unitKey,
} from './invoice-rules';

/** Refusals the page explains in its own words; anything else gets the general message. */
const REFUSALS = [
  'already-billed',
  'already-credited',
  'over-cap',
  'week-not-approved',
  'reversed',
  'order-not-accepted',
  'no-contract-value',
  'tax-code-inactive',
  'quotation-not-accepted',
  'stale-quotation',
  'stale-version',
  'issued',
  'no-lines',
  'seller-missing',
  'too-many-lines',
  'mutation-reused',
] as const;

/** What the office bills. An accepted quotation line becomes a fixed-price line that names it. */
type Billed = Exclude<InvoiceLineKind, 'credit'> | 'quotation';
const ADDABLE: readonly Billed[] = [
  'labour',
  'material',
  'quotation',
  'fixed',
  'progress',
  'other',
];

const text = (form: FormData, name: string): string => {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
};

/**
 * One invoice or credit note (B3, ADR 0068). A draft takes lines from what the project offers to
 * bill (approved weeks, material, accepted orders and quotation lines, a share of the contract
 * value) or as typed; what was billed of a quotation line is shown beside what was quoted;
 * the page shows the totals it works out, and the server recomputes them when it issues the
 * invoice with the next number. Print uses the browser's print dialog; the CSV is for the
 * company's accounting tool. Nothing is sent to the customer or to any service.
 */
@Component({
  selector: 'flie-invoice',
  imports: [RouterLink, EInvoice, InvoiceParticulars, InvoicePrint, InvoiceSeveral, InvoiceVat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .invoice-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .line-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.25rem 1rem;
    }
    .line-row span {
      overflow-wrap: anywhere;
    }
    textarea {
      min-height: 4.5rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/invoices">{{ i18n.t('invoices.back') }}</a>
        </p>
        <h1>{{ heading() }}</h1>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (notice(); as notice) {
        <p class="notice" role="status">{{ notice }}</p>
      }

      @if (detail(); as detail) {
        <div class="invoice-actions">
          @if (detail.invoice.state === 'draft') {
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="busy() || detail.lines.length === 0"
              (click)="issue()"
            >
              {{ i18n.t('invoices.issue') }}
            </button>
            <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="discard()">
              {{ i18n.t('invoices.discard') }}
            </button>
          } @else if (detail.invoice.kind === 'invoice') {
            <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="credit()">
              {{ i18n.t('invoices.correct') }}
            </button>
          }
          <button type="button" class="btn btn-secondary" (click)="print()">
            {{ i18n.t('invoices.print') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="download()">
            {{ i18n.t('invoices.csv') }}
          </button>
          @if (detail.invoice.kind === 'invoice') {
            <a class="btn btn-secondary" [routerLink]="['/invoices', detail.invoice.id, 'premium']">
              {{ i18n.t('premium.link') }}
            </a>
          }
        </div>

        <flie-invoice-particulars [detail]="detail" [settings]="overview()?.settings ?? null" />

        <flie-invoice-print
          [detail]="detail"
          [settings]="overview()?.settings ?? null"
          [timeZone]="company.timeZone()"
        />

        @if (detail.creditNotes.length > 0) {
          <p class="small">
            {{ i18n.t('invoices.creditNotes') }}
            @for (note of detail.creditNotes; track note.id) {
              <a [routerLink]="['/invoices', note.id]">{{
                note.number ?? i18n.t('invoices.state.draft')
              }}</a>
            }
          </p>
        }

        @if (detail.invoice.state === 'draft') {
          <section class="card" aria-labelledby="invoice-lines-heading">
            <h2 id="invoice-lines-heading">{{ i18n.t('invoices.lines') }}</h2>
            <ul class="rows">
              @for (line of detail.lines; track line.id) {
                <li class="row line-row">
                  <span>
                    <span>{{ line.description }} · {{ money(line.netCents) }}</span>
                    @if (quotedText(line); as quoted) {
                      <span class="small muted" data-quoted> · {{ quoted }}</span>
                    }
                  </span>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('invoices.removeLine', { line: line.description })"
                    (click)="remove(line)"
                  >
                    {{ i18n.t('invoices.remove') }}
                  </button>
                </li>
              } @empty {
                <li class="row muted">{{ i18n.t('invoices.noLines') }}</li>
              }
            </ul>
          </section>

          @if (detail.invoice.kind === 'invoice') {
            <flie-invoice-vat
              [detail]="detail"
              [codes]="activeTaxCodes()"
              [timeZone]="company.timeZone()"
              [busy]="busy()"
              (confirmedLines)="confirmVat($event)"
            />
          }

          @if (detail.invoice.kind === 'credit-note') {
            <section class="card" aria-labelledby="invoice-credit-heading">
              <h2 id="invoice-credit-heading">{{ i18n.t('invoices.creditWhich') }}</h2>
              <ul class="rows">
                @for (line of detail.credited?.lines ?? []; track line.id) {
                  <li class="row line-row">
                    <span>{{ line.description }} · {{ money(line.netCents) }}</span>
                    @if (line.creditedBy; as by) {
                      <span class="badge">{{
                        i18n.t('invoices.creditedOn', {
                          number: by.number ?? i18n.t('invoices.state.draft'),
                        })
                      }}</span>
                    } @else {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="
                          i18n.t('invoices.creditLineFor', { line: line.description })
                        "
                        (click)="creditLine(line)"
                      >
                        {{ i18n.t('invoices.creditLine') }}
                      </button>
                    }
                  </li>
                }
              </ul>
            </section>
          } @else {
            <section class="card" aria-labelledby="invoice-add-heading">
              <h2 id="invoice-add-heading">{{ i18n.t('invoices.addLine') }}</h2>
              @if (kind() === 'other') {
                <p class="small">
                  <a
                    routerLink="/invoices/price-revision"
                    [queryParams]="{ invoice: detail.invoice.id }"
                    >{{ i18n.t('priceRevision.line.link') }}</a
                  >
                </p>
              }
              <div class="field">
                <label class="field-label" for="line-kind">{{ i18n.t('invoices.lineKind') }}</label>
                <select id="line-kind" [value]="kind()" (change)="chooseKind($event)">
                  @for (option of kinds; track option) {
                    <option [value]="option">{{ kindText(option) }}</option>
                  }
                </select>
              </div>
              <form class="form" (submit)="addLine($event)">
                @if (billedTwice()) {
                  <p class="notice small" role="status" data-billed-twice>
                    {{ i18n.t('invoices.billedBothWays') }}
                  </p>
                }
                @switch (kind()) {
                  @case ('labour') {
                    <div class="field">
                      <label class="field-label" for="line-week">{{
                        i18n.t('invoices.week')
                      }}</label>
                      <select id="line-week" name="week" required>
                        @for (week of openWeeks(); track week.workerId + week.weekStart) {
                          <option [value]="week.workerId + '/' + week.weekStart">
                            {{ week.workerName }} · {{ i18n.formatLocalDate(week.weekStart) }} ·
                            {{ i18n.t('invoices.unbilled', { hours: hours(unbilled(week)) }) }}
                          </option>
                        }
                      </select>
                      @if (openWeeks().length === 0) {
                        <p class="small muted">{{ i18n.t('invoices.noWeeks') }}</p>
                      }
                    </div>
                    <div class="field">
                      <label class="field-label" for="line-hours">{{
                        i18n.t('invoices.hours')
                      }}</label>
                      <input
                        id="line-hours"
                        name="hours"
                        inputmode="decimal"
                        autocomplete="off"
                        aria-describedby="line-hours-hint"
                      />
                      <p class="small muted" id="line-hours-hint">
                        {{ i18n.t('invoices.hoursHint') }}
                      </p>
                    </div>
                  }
                  @case ('material') {
                    <div class="field">
                      <label class="field-label" for="line-booking">{{
                        i18n.t('invoices.booking')
                      }}</label>
                      <select id="line-booking" name="bookingId" required>
                        @for (material of openMaterials(); track material.id) {
                          <option [value]="material.id">
                            {{ material.item }} · {{ material.workOrderTitle }}
                          </option>
                        }
                      </select>
                      @if (openMaterials().length === 0) {
                        <p class="small muted">{{ i18n.t('invoices.noMaterials') }}</p>
                      }
                    </div>
                  }
                  @case ('quotation') {
                    <div class="field">
                      <label class="field-label" for="line-quoted">{{
                        i18n.t('invoices.quotationLine')
                      }}</label>
                      <select id="line-quoted" required (change)="chooseQuoted($event)">
                        @for (line of quotedLines(); track line.id) {
                          <option [value]="line.id" [selected]="line.id === quoted()?.id">
                            {{ line.description }} · {{ line.quotationTitle }}
                            @if (line.extra) {
                              · {{ i18n.t('invoices.extra') }}
                            }
                          </option>
                        }
                      </select>
                      @if (quotedLines().length === 0) {
                        <p class="small muted">{{ i18n.t('invoices.noQuotationLines') }}</p>
                      }
                    </div>
                    @if (quoted(); as line) {
                      <p class="small" data-quoted-status>{{ quotedStatus(line) }}</p>
                      @if (line.extra; as extra) {
                        <p class="small" [class.notice]="extra.approvedOn === null" data-extra>
                          {{ extraText(line.quotationRevision, extra.approvedOn) }}
                        </p>
                      }
                      @if (line.billedInOtherUnit) {
                        <p class="small">{{ i18n.t('invoices.quotedOtherUnit') }}</p>
                      }
                    }
                    <div class="field">
                      <label class="field-label" for="line-quoted-quantity">{{
                        i18n.t('invoices.quantity')
                      }}</label>
                      <input
                        id="line-quoted-quantity"
                        inputmode="decimal"
                        autocomplete="off"
                        aria-describedby="line-quoted-hint"
                        [value]="quotedQuantity()"
                        (input)="quotedQuantity.set($any($event.target).value)"
                      />
                      <p class="small muted" id="line-quoted-hint">
                        {{ i18n.t('invoices.quotedQuantityHint') }}
                      </p>
                    </div>
                    <div role="status">
                      @if (quotedAdvice(); as advice) {
                        <p class="notice small" data-over-quoted>{{ advice }}</p>
                      }
                    </div>
                  }
                  @case ('progress') {
                    <p class="small">{{ progressText() }}</p>
                    <div class="field">
                      <label class="field-label" for="line-share">{{
                        i18n.t('invoices.share')
                      }}</label>
                      <input
                        id="line-share"
                        name="share"
                        autocomplete="off"
                        aria-describedby="line-share-hint"
                      />
                      <p class="small muted" id="line-share-hint">
                        {{ i18n.t('invoices.shareHint') }}
                      </p>
                    </div>
                  }
                  @default {
                    @if (kind() === 'fixed') {
                      <div class="field">
                        <label class="field-label" for="line-order">{{
                          i18n.t('invoices.order')
                        }}</label>
                        <select id="line-order" name="workOrderId">
                          <option value="">{{ i18n.t('invoices.noOrder') }}</option>
                          @for (order of openOrders(); track order.id) {
                            <option [value]="order.id">
                              {{ order.title }}
                              @if (order.signedVersion !== null) {
                                · {{ i18n.t('invoices.signed') }}
                              }
                            </option>
                          }
                        </select>
                      </div>
                    }
                    <div class="field">
                      <label class="field-label" for="line-quantity">{{
                        i18n.t('invoices.quantity')
                      }}</label>
                      <input
                        id="line-quantity"
                        name="quantity"
                        inputmode="decimal"
                        autocomplete="off"
                        value="1"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" for="line-unit">{{
                        i18n.t('invoices.unit')
                      }}</label>
                      <input id="line-unit" name="unit" maxlength="20" autocomplete="off" />
                    </div>
                  }
                }
                @if (kind() !== 'material' && kind() !== 'quotation') {
                  <div class="field">
                    <label class="field-label" for="line-description">{{
                      i18n.t('invoices.description')
                    }}</label>
                    <input
                      id="line-description"
                      name="description"
                      maxlength="200"
                      autocomplete="off"
                    />
                  </div>
                }
                @if (kind() !== 'progress' && kind() !== 'quotation') {
                  <div class="field">
                    <label class="field-label" for="line-price">{{
                      i18n.t(kind() === 'labour' ? 'invoices.hourlyRate' : 'invoices.unitPrice')
                    }}</label>
                    <input id="line-price" name="price" inputmode="decimal" autocomplete="off" />
                  </div>
                }
                <div class="field">
                  <label class="field-label" for="line-tax">{{ i18n.t('invoices.tax') }}</label>
                  <select
                    id="line-tax"
                    name="taxCodeId"
                    required
                    (change)="taxCodeId.set($any($event.target).value)"
                  >
                    @for (code of activeTaxCodes(); track code.id) {
                      <option [value]="code.id" [selected]="code.id === shownTaxCode()">
                        {{ code.label }}
                      </option>
                    }
                  </select>
                </div>
                <p>
                  <button type="submit" class="btn btn-primary" [disabled]="busy()">
                    {{ i18n.t('invoices.add') }}
                  </button>
                  @if (kind() === 'quotation' && unbilledOfQuotation().length > 1) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="addWholeQuotation()"
                    >
                      {{
                        i18n.t('invoices.addWhole', {
                          count: unbilledOfQuotation().length,
                          title: quoted()?.quotationTitle ?? '',
                        })
                      }}
                    </button>
                  }
                </p>
              </form>
            </section>

            @if (openWeeks().length + openMaterials().length + openOrders().length > 1) {
              <flie-invoice-several
                [weeks]="openWeeks()"
                [materials]="openMaterials()"
                [orders]="openOrders()"
                [codes]="activeTaxCodes()"
                [existing]="detail.lines.length"
                [busy]="busy()"
                [add]="addSeveral"
              />
            }

            <section class="card" aria-labelledby="invoice-header-heading">
              <h2 id="invoice-header-heading">{{ i18n.t('invoices.customerDetails') }}</h2>
              <form class="form" (submit)="saveHeader($event)">
                <div class="field">
                  <label class="field-label" for="edit-customer">{{
                    i18n.t('invoices.customer')
                  }}</label>
                  <input
                    id="edit-customer"
                    name="billToName"
                    maxlength="120"
                    required
                    [value]="detail.invoice.billToName"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="edit-address">{{
                    i18n.t('invoices.address')
                  }}</label>
                  <textarea
                    id="edit-address"
                    name="billToAddress"
                    maxlength="300"
                    [value]="detail.invoice.billToAddress"
                  ></textarea>
                </div>
                <div class="field">
                  <label class="field-label" for="edit-vat">{{
                    i18n.t('invoices.customerVat')
                  }}</label>
                  <input
                    id="edit-vat"
                    name="billToVatNumber"
                    maxlength="30"
                    autocomplete="off"
                    [value]="detail.invoice.billToVatNumber ?? ''"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="edit-reference">{{
                    i18n.t('invoices.reference')
                  }}</label>
                  <input
                    id="edit-reference"
                    name="customerReference"
                    maxlength="80"
                    autocomplete="off"
                    [value]="detail.invoice.customerReference ?? ''"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="edit-term">{{ i18n.t('invoices.term') }}</label>
                  <input
                    id="edit-term"
                    name="paymentTermDays"
                    inputmode="numeric"
                    maxlength="3"
                    autocomplete="off"
                    [value]="detail.invoice.paymentTermDays ?? ''"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="edit-note">{{ i18n.t('invoices.note') }}</label>
                  <textarea
                    id="edit-note"
                    name="note"
                    maxlength="1000"
                    [value]="detail.invoice.note ?? ''"
                  ></textarea>
                </div>
                <p>
                  <button type="submit" class="btn btn-secondary" [disabled]="busy()">
                    {{ i18n.t('invoices.saveDetails') }}
                  </button>
                </p>
              </form>
            </section>
          }
        }
        @if (detail.invoice.state === 'issued' || detail.invoice.kind === 'credit-note') {
          <flie-invoice-vat [detail]="detail" [codes]="[]" [timeZone]="company.timeZone()" />
        }
        <flie-e-invoice [detail]="detail" [settings]="overview()?.settings ?? null" />

        @if (detail.invoice.state === 'issued') {
          <p class="small" data-archive>
            @if (detail.invoice.archiveUntil; as until) {
              {{ i18n.t('invoices.archiveUntil', { date: i18n.formatLocalDate(until) }) }}
            } @else {
              {{ i18n.t('invoices.archiveOff') }}
            }
          </p>
        }
        <p class="small muted">{{ i18n.t('invoices.notSent') }}</p>
      }
    </div>
  `,
})
export class InvoicePage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly kinds = ADDABLE;

  protected readonly detail = signal<InvoiceDetail | null>(null);
  protected readonly overview = signal<InvoiceOverview | null>(null);
  private readonly sources = signal<BillableSources | null>(null);
  protected readonly kind = signal<Billed>('labour');
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);

  protected readonly heading = computed(() => {
    const invoice = this.detail()?.invoice;
    if (invoice === undefined) return this.i18n.t('invoices.title');
    const kind = this.i18n.t(
      invoice.kind === 'credit-note' ? 'invoices.creditNote' : 'invoices.invoice',
    );
    return invoice.number === null
      ? this.i18n.t('invoices.draftHeading', { kind })
      : `${kind} ${invoice.number}`;
  });
  protected readonly activeTaxCodes = computed(() =>
    (this.overview()?.taxCodes ?? []).filter((code) => code.active),
  );
  protected readonly openWeeks = computed(() =>
    (this.sources()?.weeks ?? []).filter((week) => unbilledMinutes(week) > 0),
  );
  protected readonly openMaterials = computed(() =>
    (this.sources()?.materials ?? []).filter(
      (material) => !material.reversed && material.billedOn === null,
    ),
  );
  protected readonly openOrders = computed(() =>
    (this.sources()?.workOrders ?? []).filter((order) => order.billedOn === null),
  );
  protected readonly quotedLines = computed(() => this.sources()?.quotationLines ?? []);
  private readonly quotedId = signal('');
  protected readonly quotedQuantity = signal('');
  /** The quotation line chosen, or the first; a line of a version replaced since is not kept. */
  protected readonly quoted = computed<QuotedLine | null>(
    () =>
      this.quotedLines().find((line) => line.id === this.quotedId()) ??
      this.quotedLines()[0] ??
      null,
  );
  /** The code the person chose, and until then a quotation line's own. */
  protected readonly taxCodeId = signal<string | null>(null);
  protected readonly shownTaxCode = computed(
    () => this.taxCodeId() ?? (this.kind() === 'quotation' ? this.quoted()?.taxCodeId : null),
  );
  /** What billing the typed quantity would pass; never a refusal. */
  protected readonly quotedAdvice = computed(() => {
    const line = this.quoted();
    if (line === null) return null;
    const typed = this.quotedQuantity().trim();
    const over = overQuoted(line, typed === '' ? 0 : (parseThousandths(typed) ?? 0));
    return over === 0
      ? null
      : this.i18n.t('invoices.overQuoted', { over: this.amountOf(over, line.unit) });
  });
  protected readonly billedTwice = computed(() => {
    const sources = this.sources();
    const kind = this.kind();
    return (
      sources !== null &&
      billsBothWays(sources, {
        progress: kind === 'progress',
        quoted: kind === 'quotation' ? this.quoted() : null,
      })
    );
  });
  protected readonly progressText = computed(() => {
    const sources = this.sources();
    if (sources === null) return '';
    const total = sources.project.contractValueCents;
    const left = unclaimedCents(sources);
    return total === null || left === null
      ? this.i18n.t('invoices.noContractValue')
      : this.i18n.t('invoices.contractLeft', {
          total: this.money(total),
          claimed: this.money(sources.progressClaimedCents),
          left: this.money(left),
        });
  });

  ngOnInit(): void {
    void this.load();
  }

  private id(): string {
    return this.route.snapshot.paramMap.get('id') ?? '';
  }

  private async load(): Promise<void> {
    try {
      const [detail, overview] = await Promise.all([
        this.api.get<InvoiceDetail>(`/invoices/${this.id()}`),
        this.api.get<InvoiceOverview>('/invoices'),
      ]);
      this.detail.set(detail);
      this.overview.set(overview);
      if (detail.invoice.state === 'draft' && detail.invoice.kind === 'invoice')
        this.sources.set(
          await this.api.get<BillableSources>(`/projects/${detail.invoice.projectId}/billable`),
        );
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  protected hours(minutes: number): string {
    return hoursAndMinutes(minutes);
  }

  protected kindText(kind: Billed): string {
    return this.i18n.t(`invoices.kind.${kind}` as MessageKey);
  }

  private amountOf(thousandths: number, unit: string): string {
    const key = unitKey(unit);
    return `${formatQuantity(thousandths, this.i18n.locale())} ${key === null ? unit : this.i18n.t(key)}`;
  }

  protected quotedStatus(line: QuotedLine): string {
    return this.i18n.t('invoices.quotedStatus', {
      quoted: this.amountOf(line.quantityThousandths, line.unit),
      price: this.money(line.unitPriceCents),
      version: line.quotationRevision,
      billed: this.amountOf(line.billedThousandths, line.unit),
      left: this.amountOf(unbilledThousandths(line), line.unit),
    });
  }

  /** Whether the customer approved the extra work the chosen line belongs to (ADR 0163). */
  protected extraText(version: number, approvedOn: string | null): string {
    return approvedOn === null
      ? this.i18n.t('invoices.extraMissing', { version })
      : this.i18n.t('invoices.extraApproved', {
          version,
          day: this.i18n.formatLocalDate(approvedOn),
        });
  }

  /** The chosen line's quotation: every line with a quantity left to bill. */
  protected readonly unbilledOfQuotation = computed(() =>
    this.quotedLines().filter(
      (line) =>
        line.quotationId === this.quoted()?.quotationId &&
        !line.billedInOtherUnit &&
        unbilledThousandths(line) > 0,
    ),
  );

  /** Bills what is left of the whole quotation, line by line; stops at the first refusal. */
  protected async addWholeQuotation(): Promise<void> {
    const detail = this.detail();
    if (detail === null) return;
    const lines = this.unbilledOfQuotation();
    await this.run(async () => {
      // Each line added makes the next version of the draft.
      for (const [index, line] of lines.entries())
        await this.api.send('POST', `/invoices/${detail.invoice.id}/lines`, {
          id: crypto.randomUUID(),
          version: detail.invoice.version + index,
          kind: 'fixed',
          quotationLineId: line.id,
          quotationRevision: line.quotationRevision,
          quantityThousandths: unbilledThousandths(line),
          taxCodeId: line.taxCodeId,
        });
      this.quotedQuantity.set('');
    });
  }

  /** Adds the lines one by one, each on the draft's next version; how many the server took. */
  protected readonly addSeveral = async (lines: readonly SeveralLine[]): Promise<number> => {
    const detail = this.detail();
    if (detail === null) return 0;
    let taken = 0;
    await this.run(async () => {
      for (const line of lines) {
        await this.api.send('POST', `/invoices/${detail.invoice.id}/lines`, {
          id: crypto.randomUUID(),
          version: detail.invoice.version + taken,
          ...line.body,
        });
        taken += 1;
      }
    });
    return taken;
  };

  /** For a draft's line that bills a quotation line: billed so far beside quoted, or null. */
  protected quotedText(line: InvoiceLine): string | null {
    if (line.sourceKind !== 'quotation-line') return null;
    const quoted = this.quotedLines().find((each) => each.key === line.sourceKey);
    if (quoted === undefined) return null;
    return this.i18n.t(
      overQuoted(quoted) > 0 ? 'invoices.billedOverQuoted' : 'invoices.billedOfQuoted',
      {
        billed: this.amountOf(quoted.billedThousandths, quoted.unit),
        quoted: this.amountOf(quoted.quantityThousandths, quoted.unit),
      },
    );
  }

  protected chooseQuoted(event: Event): void {
    this.quotedId.set((event.target as HTMLSelectElement).value);
    this.taxCodeId.set(null);
  }

  protected unbilled(week: BillableSources['weeks'][number]): number {
    return unbilledMinutes(week);
  }

  protected chooseKind(event: Event): void {
    this.kind.set((event.target as HTMLSelectElement).value as Billed);
    this.taxCodeId.set(null);
  }

  /** The request body for the chosen kind, from the form; a message key when something is wrong. */
  private lineBody(form: FormData): Record<string, unknown> | MessageKey {
    const kind = this.kind();
    const description = text(form, 'description');
    const taxCodeId = text(form, 'taxCodeId');
    if (taxCodeId === '') return 'invoices.taxNeeded';
    if (kind === 'quotation') {
      const line = this.quoted();
      if (line === null) return 'invoices.quotationLineNeeded';
      const typed = this.quotedQuantity().trim();
      const quantityThousandths =
        typed === '' ? unbilledThousandths(line) : parseThousandths(typed);
      if (quantityThousandths === null) return 'invoices.quantityWrong';
      if (quantityThousandths === 0) return 'invoices.quotedAllBilled';
      return {
        kind: 'fixed',
        quotationLineId: line.id,
        quotationRevision: line.quotationRevision,
        quantityThousandths,
        taxCodeId,
      };
    }
    const price = parseCents(text(form, 'price'), kind === 'other');
    if (kind !== 'progress' && price === null) return 'invoices.priceWrong';
    switch (kind) {
      case 'labour': {
        const [workerId, week] = text(form, 'week').split('/');
        const chosen = this.openWeeks().find(
          (candidate) => candidate.workerId === workerId && candidate.weekStart === week,
        );
        if (chosen === undefined) return 'invoices.weekNeeded';
        const typed = text(form, 'hours');
        const minutes = typed === '' ? unbilledMinutes(chosen) : parseMinutes(typed);
        if (minutes === null) return 'invoices.hoursWrong';
        return {
          kind,
          workerId,
          week,
          minutes,
          unitPriceCents: price,
          taxCodeId,
          description:
            description ||
            this.i18n.t('invoices.labourOf', { date: this.i18n.formatLocalDate(chosen.weekStart) }),
        };
      }
      case 'material': {
        const bookingId = text(form, 'bookingId');
        if (bookingId === '') return 'invoices.bookingNeeded';
        return { kind, bookingId, unitPriceCents: price, taxCodeId };
      }
      case 'progress': {
        const share = text(form, 'share');
        const named = description || this.i18n.t('invoices.progressOf', { share });
        if (share.endsWith('%')) {
          const basisPoints = parseBasisPoints(share);
          if (basisPoints === null) return 'invoices.shareWrong';
          return { kind, basisPoints, description: named, taxCodeId };
        }
        const amountCents = parseCents(share);
        if (amountCents === null || amountCents <= 0) return 'invoices.shareWrong';
        return { kind, amountCents, description: named, taxCodeId };
      }
      default: {
        const quantity = parseThousandths(text(form, 'quantity'));
        if (quantity === null) return 'invoices.quantityWrong';
        if (description === '') return 'invoices.descriptionNeeded';
        const unit = text(form, 'unit') || 'piece';
        const order = text(form, 'workOrderId');
        return {
          kind,
          description,
          quantityThousandths: quantity,
          unit,
          unitPriceCents: price,
          taxCodeId,
          ...(kind === 'fixed' && order !== '' ? { workOrderId: order } : {}),
        };
      }
    }
  }

  protected async addLine(event: Event): Promise<void> {
    event.preventDefault();
    const detail = this.detail();
    if (detail === null) return;
    const element = event.target as HTMLFormElement;
    const body = this.lineBody(new FormData(element));
    if (typeof body === 'string') {
      this.error.set(this.i18n.t(body));
      return;
    }
    await this.run(async () => {
      await this.api.send('POST', `/invoices/${detail.invoice.id}/lines`, {
        id: crypto.randomUUID(),
        version: detail.invoice.version,
        ...body,
      });
      // Cleared before the page reloads: after it, this would wipe the next line being typed.
      this.quotedQuantity.set('');
      // The quotation line and its tax code stay chosen; every other kind starts afresh.
      if (this.kind() !== 'quotation') {
        element.reset();
        this.taxCodeId.set(null);
      }
    });
  }

  protected async remove(line: InvoiceLine): Promise<void> {
    const detail = this.detail();
    if (detail === null) return;
    await this.run(() =>
      this.api.send('POST', `/invoices/${detail.invoice.id}/lines/${line.id}/remove`, {
        version: detail.invoice.version,
      }),
    );
  }

  /** Keeps the VAT treatment the office confirmed and sets each line's tax code (ADR 0165). */
  protected async confirmVat(confirmed: VatConfirmed): Promise<void> {
    const detail = this.detail();
    if (detail === null) return;
    if (
      await this.run(() =>
        this.api.send('PUT', `/invoices/${detail.invoice.id}/vat`, {
          version: detail.invoice.version,
          ...confirmed,
        }),
      )
    )
      this.notice.set(this.i18n.t('invoiceVat.saved'));
  }

  protected async creditLine(line: InvoiceLine): Promise<void> {
    const detail = this.detail();
    if (detail === null) return;
    await this.run(() =>
      this.api.send('POST', `/invoices/${detail.invoice.id}/lines`, {
        id: crypto.randomUUID(),
        version: detail.invoice.version,
        kind: 'credit',
        creditsLineId: line.id,
      }),
    );
  }

  protected async saveHeader(event: Event): Promise<void> {
    event.preventDefault();
    const detail = this.detail();
    if (detail === null) return;
    const form = new FormData(event.target as HTMLFormElement);
    const term = text(form, 'paymentTermDays');
    await this.run(() =>
      this.api.send('PATCH', `/invoices/${detail.invoice.id}`, {
        version: detail.invoice.version,
        billToName: text(form, 'billToName'),
        billToAddress: text(form, 'billToAddress'),
        billToVatNumber: text(form, 'billToVatNumber') || null,
        customerReference: text(form, 'customerReference') || null,
        paymentTermDays: term === '' ? null : Number(term),
        note: text(form, 'note') || null,
      }),
    );
  }

  /** Issues at the version shown, after the person confirms: the number cannot be taken back. */
  protected async issue(): Promise<void> {
    const detail = this.detail();
    if (detail === null || !window.confirm(this.i18n.t('invoices.confirmIssue'))) return;
    const timeZone = this.company.timeZone();
    const year = Number(localToday(timeZone).slice(0, 4));
    if (
      detail.invoice.kind === 'invoice' &&
      detail.lines.some(({ vat }) => confirmedEarlier(vat, year, timeZone)) &&
      !window.confirm(this.i18n.t('invoiceVat.issueEarlierYear'))
    )
      return;
    if (
      await this.run(() =>
        this.api.send('POST', `/invoices/${detail.invoice.id}/issue`, {
          version: detail.invoice.version,
        }),
      )
    )
      this.notice.set(this.i18n.t('invoices.issued'));
  }

  protected async discard(): Promise<void> {
    const detail = this.detail();
    if (detail === null || !window.confirm(this.i18n.t('invoices.confirmDiscard'))) return;
    if (
      await this.run(
        () =>
          this.api.send('POST', `/invoices/${detail.invoice.id}/discard`, {
            version: detail.invoice.version,
          }),
        false,
      )
    )
      await this.router.navigate(['/invoices']);
  }

  /** Starts a credit note for this invoice and opens it. */
  protected async credit(): Promise<void> {
    const detail = this.detail();
    if (detail === null) return;
    const id = crypto.randomUUID();
    if (
      await this.run(
        () =>
          this.api.send('POST', '/invoices', {
            id,
            kind: 'credit-note',
            creditsInvoiceId: detail.invoice.id,
          }),
        false,
      )
    ) {
      await this.router.navigate(['/invoices', id]);
      await this.load();
    }
  }

  protected print(): void {
    document.body.classList.add('printing-invoice');
    try {
      window.print();
    } finally {
      document.body.classList.remove('printing-invoice');
    }
  }

  /** Builds the CSV on the device and hands it to the browser as a download. */
  protected download(): void {
    const detail = this.detail();
    if (detail === null) return;
    const blob = new Blob([invoiceCsv(detail)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-${detail.invoice.kind}-${detail.invoice.number ?? 'draft'}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  /** Runs an action and reloads; true when it succeeded. */
  private async run(action: () => Promise<unknown>, reload = true): Promise<boolean> {
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    let done = false;
    try {
      await action();
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    if (reload) {
      const message = this.error();
      await this.load();
      if (message !== null) this.error.set(message);
    }
    return done;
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
