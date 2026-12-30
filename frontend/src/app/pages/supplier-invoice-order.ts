import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { InvoiceMatch, InvoiceOrderPart, PurchaseList, PurchaseOrder } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { holdFocus } from '../shared/focus';
import { amountText, receivedOf } from '../shared/purchases';
import { localToday, shiftDays } from '../shared/today';
import { InvoiceFileQuantities } from './invoice-file-quantities';
import type { OrderTarget } from './invoice-file-quantities-rules';
import { parseQuantity } from './materials';

const ORDERS_PER_INVOICE = 20;

/** An order in the form, with the quantities as typed. */
interface Chosen {
  readonly orderId: string;
  readonly quantities: readonly string[];
}
/** A quantity as a person would type it: "2,5". */
const typed = (thousandths: number): string =>
  new Intl.NumberFormat('en', { maximumFractionDigits: 3, useGrouping: false })
    .format(thousandths / 1000)
    .replace('.', ',');
const NONE: Chosen = { orderId: '', quantities: [] };

/**
 * A received invoice against its purchase orders (BC13, ADR 0086 amendments; administrators). The
 * office chooses the orders and the quantities on the document; the server compares them with what
 * arrived and with the orders' prices. It stays unapproved until a person approves it, with a
 * reason when something differs.
 */
@Component({
  selector: 'flie-supplier-invoice-order',
  imports: [InvoiceFileQuantities, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('invoiceOrder.title') }}</h1>
        <p class="muted">{{ i18n.t('invoiceOrder.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices">{{
            i18n.t('invoiceOrder.back')
          }}</a>
          · <a routerLink="/purchases">{{ i18n.t('invoiceOrder.toPurchases') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          id="invoice-order-message"
          tabindex="-1"
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }

      @if (view(); as view) {
        <section class="card" aria-labelledby="invoice-order-heading">
          <h2 id="invoice-order-heading">{{ view.invoice.supplierName }}</h2>
          <p class="muted">{{ documentText(view.invoice) }}</p>
          @if (orders().length === 0) {
            <p>{{ i18n.t('invoiceOrder.noOrders') }}</p>
          } @else {
            <form class="form" (submit)="save($event)">
              @for (each of chosen(); track $index; let at = $index) {
                <div
                  role="group"
                  class="form"
                  [attr.aria-label]="chosen().length > 1 ? orderLabel(at) : null"
                >
                  <div class="field">
                    <label class="field-label" [attr.for]="fieldId(at)">{{ orderLabel(at) }}</label>
                    <select [id]="fieldId(at)" (change)="choose(at, $any($event.target).value)">
                      <option value="" [selected]="each.orderId === ''">
                        {{ i18n.t('invoiceOrder.none') }}
                      </option>
                      @for (group of groups(at); track group.label) {
                        <optgroup [label]="i18n.t(group.label)">
                          @for (order of group.orders; track order.id) {
                            <option [value]="order.id" [selected]="order.id === each.orderId">
                              {{ orderText(order) }}
                            </option>
                          }
                        </optgroup>
                      }
                    </select>
                  </div>
                  @if (orderOf(each); as order) {
                    @for (line of order.lines; track $index) {
                      <div class="field">
                        <label class="field-label" [attr.for]="lineId(at, $index)">{{
                          i18n.t('invoiceOrder.quantity', {
                            item: line.item,
                            unit: unit(line.unit),
                          })
                        }}</label>
                        <span class="small muted" [id]="lineId(at, $index) + '-hint'">{{
                          lineHint(order, $index)
                        }}</span>
                        <input
                          [id]="lineId(at, $index)"
                          inputmode="decimal"
                          autocomplete="off"
                          [attr.aria-describedby]="lineId(at, $index) + '-hint'"
                          [value]="each.quantities[$index] ?? ''"
                          (input)="setQuantity(at, $index, $any($event.target).value)"
                        />
                      </div>
                    }
                  }
                  @if (chosen().length > 1) {
                    <div>
                      <button
                        type="button"
                        class="btn btn-secondary btn-small"
                        (click)="remove(at)"
                      >
                        {{ i18n.t('invoiceOrder.remove', { number: at + 1 }) }}
                      </button>
                    </div>
                  }
                </div>
              }
              @if (ready()) {
                <flie-invoice-file-quantities
                  [invoice]="view.invoice"
                  [targets]="targets()"
                  (filled)="fill($event)"
                />
                @if (canAdd()) {
                  <div>
                    <button
                      type="button"
                      id="invoice-order-add"
                      class="btn btn-secondary btn-small"
                      (click)="add()"
                    >
                      {{ i18n.t('invoiceOrder.add') }}
                    </button>
                  </div>
                }
                <div class="row-actions">
                  <button
                    type="submit"
                    class="btn"
                    [class.btn-primary]="view.match === null"
                    [class.btn-secondary]="view.match !== null"
                    [disabled]="busy()"
                  >
                    {{ i18n.t('invoiceOrder.save') }}
                  </button>
                  @if (view.match !== null) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="clear(view.match.version)"
                    >
                      {{ i18n.t('invoiceOrder.clear') }}
                    </button>
                  }
                </div>
              }
            </form>
          }
        </section>

        @if (view.match; as match) {
          <section class="card" aria-labelledby="invoice-compare-heading">
            <h2 id="invoice-compare-heading">{{ i18n.t('invoiceOrder.compare') }}</h2>
            <p>
              <span class="badge">{{ i18n.t(stateKey(match.state)) }}</span>
              @if (match.approvedAt; as at) {
                {{
                  i18n.t('invoiceOrder.approvedBy', {
                    name: match.approvedByName ?? '',
                    date: i18n.formatDate(at, company.timeZone(), 'short'),
                  })
                }}
              }
              @if (match.reason) {
                · {{ i18n.t('expenseReceipts.reasonWas', { reason: match.reason }) }}
              }
            </p>
            @for (part of view.orders; track part.order.id) {
              @if (view.orders.length > 1) {
                <h3 class="small">{{ orderText(part.order) }}</h3>
              }
              @if (quantityFindings(part, view); as texts) {
                @if (texts.length > 0) {
                  <ul class="facts">
                    @for (text of texts; track text) {
                      <li>{{ text }}</li>
                    }
                  </ul>
                }
              }
              @if (part.others.length > 0) {
                <p class="small">{{ i18n.t('invoiceOrder.otherDocuments') }}</p>
                <ul class="facts">
                  @for (other of part.others; track other.invoiceId) {
                    <li>
                      <a
                        [routerLink]="[
                          '/withholding-checks/supplier-invoices',
                          other.invoiceId,
                          'order',
                        ]"
                        >{{ documentText(other) }}</a
                      >
                      · {{ i18n.t(stateKey(other.state)) }}
                    </li>
                  }
                </ul>
              }
            }
            <p>{{ amountFinding(view) }}</p>
            @if (match.state === 'open') {
              @if (view.invoice.kind === 'invoice') {
                <p>
                  <a
                    class="btn btn-secondary"
                    [routerLink]="[
                      '/withholding-checks/supplier-invoices',
                      view.invoice.id,
                      'contest',
                    ]"
                    >{{ i18n.t('contest.start') }}</a
                  >
                </p>
              }
              <form class="form" (submit)="approve($event, match.version)">
                @if (view.needsReason) {
                  <div class="field">
                    <label class="field-label" for="invoice-reason">{{
                      i18n.t('invoiceOrder.reason')
                    }}</label>
                    <input
                      id="invoice-reason"
                      maxlength="300"
                      required
                      [value]="reason()"
                      (input)="reason.set($any($event.target).value)"
                    />
                  </div>
                }
                <button type="submit" class="btn btn-primary" [disabled]="busy()">
                  {{ i18n.t('invoiceOrder.approve') }}
                </button>
              </form>
            } @else {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="decide('reopen', match.version, null)"
              >
                {{ i18n.t('invoiceOrder.reopen') }}
              </button>
            }
          </section>
        }
      }
    </div>
  `,
})
export default class SupplierInvoiceOrder implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);

  /** The invoice, from the address. */
  readonly id = input.required<string>();

  protected readonly view = signal<InvoiceMatch | null>(null);
  private readonly listed = signal<readonly PurchaseOrder[]>([]);
  /** The orders in the form, always at least one. */
  protected readonly chosen = signal<readonly Chosen[]>([NONE]);
  protected readonly reason = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  /** Orders of the last year that were not cancelled, and the ones it is matched to if older. */
  protected readonly orders = computed(() => {
    const listed = this.listed().filter((order) => order.state !== 'cancelled');
    const older = (this.view()?.orders ?? [])
      .map((part) => part.order)
      .filter((order) => !listed.some((each) => each.id === order.id));
    return [...older, ...listed];
  });
  /** Whether an order was chosen, so there is something to save. */
  protected readonly ready = computed(() => this.chosen().some((each) => each.orderId !== ''));
  /** Every order line in the form, for the lines of an invoice file to count for. */
  protected readonly targets = computed<readonly OrderTarget[]>(() =>
    this.chosen().flatMap((each, at) =>
      (this.orderOf(each)?.lines ?? []).map((line, index) => ({
        key: this.lineId(at, index),
        item: line.item,
        unit: line.unit,
      })),
    ),
  );
  protected readonly canAdd = computed(() => {
    const chosen = this.chosen();
    return (
      chosen.every((each) => each.orderId !== '') &&
      chosen.length < Math.min(ORDERS_PER_INVOICE, this.orders().length)
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  private get path(): string {
    return `/supplier-invoices/${this.id()}`;
  }

  private async load(): Promise<void> {
    const today = localToday(this.company.timeZone());
    try {
      const [view, purchases] = await Promise.all([
        this.api.get<InvoiceMatch>(`${this.path}/order`),
        this.api.get<PurchaseList>(`/purchases?from=${shiftDays(today, -365)}&to=${today}`),
      ]);
      this.listed.set(purchases.orders);
      this.show(view);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private show(view: InvoiceMatch): void {
    this.view.set(view);
    this.reason.set('');
    const chosen = view.orders.map(({ order, lines }) => ({
      orderId: order.id,
      quantities: order.lines.map((_, index) => {
        const line = lines.find((each) => each.orderLine === index + 1);
        return line === undefined ? '' : typed(line.quantityThousandths);
      }),
    }));
    this.chosen.set(chosen.length === 0 ? [NONE] : chosen);
  }

  /** The orders a block offers: not the ones another block already has. */
  protected groups(
    at: number,
  ): { readonly label: MessageKey; readonly orders: readonly PurchaseOrder[] }[] {
    const invoice = this.view()?.invoice;
    const name = invoice?.supplierName.toLowerCase();
    const same = (order: PurchaseOrder): boolean =>
      order.supplierNumber === null
        ? order.supplierName.toLowerCase() === name
        : order.supplierNumber === invoice?.companyNumber;
    const orders = this.orders().filter(
      (order) => !this.chosen().some((each, index) => index !== at && each.orderId === order.id),
    );
    return [
      { label: 'invoiceOrder.sameSupplier' as const, orders: orders.filter(same) },
      { label: 'invoiceOrder.others' as const, orders: orders.filter((order) => !same(order)) },
    ].filter((group) => group.orders.length > 0);
  }

  protected orderOf(chosen: Chosen): PurchaseOrder | null {
    return this.orders().find((order) => order.id === chosen.orderId) ?? null;
  }

  protected orderLabel(at: number): string {
    return at === 0
      ? this.i18n.t('invoiceOrder.choose')
      : this.i18n.t('invoiceOrder.chooseNext', { number: at + 1 });
  }

  protected fieldId(at: number): string {
    return at === 0 ? 'invoice-order' : `invoice-order-${String(at + 1)}`;
  }

  protected lineId(at: number, index: number): string {
    return at === 0 ? `invoice-line-${String(index)}` : `${this.fieldId(at)}-line-${String(index)}`;
  }

  protected documentText(invoice: {
    readonly kind: 'invoice' | 'credit-note';
    readonly number: string;
    readonly issuedOn: string;
    readonly netCents: number;
  }): string {
    return [
      `${this.i18n.t(`supplierInvoices.kind.${invoice.kind}`)} ${invoice.number}`,
      this.i18n.formatLocalDate(invoice.issuedOn),
      this.euro(invoice.netCents),
    ].join(' · ');
  }

  protected orderText(order: PurchaseOrder): string {
    return [
      order.supplierName,
      order.reference,
      this.i18n.formatLocalDate(order.orderedOn),
      order.worksiteLabel,
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected unit(unit: PurchaseOrder['lines'][number]['unit']): string {
    return this.i18n.t(`materials.unit.${unit}` as MessageKey);
  }

  protected lineHint(order: PurchaseOrder, index: number): string {
    const line = order.lines[index];
    return line === undefined
      ? ''
      : this.i18n.t('invoiceOrder.lineHint', {
          ordered: amountText(this.i18n, line.quantityThousandths, line.unit),
          received: amountText(this.i18n, receivedOf(order, index + 1), line.unit),
        });
  }

  protected stateKey(state: 'open' | 'approved'): MessageKey {
    return `invoiceOrder.state.${state}`;
  }

  /** What the server's comparison says about one order, in sentences. */
  protected quantityFindings({ order, excess }: InvoiceOrderPart, view: InvoiceMatch): string[] {
    const texts = excess.flatMap((each) => {
      const line = order.lines[each.orderLine - 1];
      return line === undefined
        ? []
        : [
            this.i18n.t('invoiceOrder.excess', {
              item: line.item,
              invoiced: amountText(this.i18n, each.invoicedThousandths, line.unit),
              received: amountText(this.i18n, each.receivedThousandths, line.unit),
            }),
          ];
    });
    // With one order that matches in everything, the sentence about the amount says it all.
    return texts.length > 0 || (view.orders.length === 1 && !view.needsReason && this.priced(view))
      ? texts
      : [this.i18n.t('invoiceOrder.quantitiesMatch')];
  }

  private priced(view: InvoiceMatch): boolean {
    return (view.amount?.expectedCents ?? null) !== null;
  }

  /** The amount of the whole document against the prices of all its orders. */
  protected amountFinding(view: InvoiceMatch): string {
    const expected = view.amount?.expectedCents ?? null;
    if (expected === null) return this.i18n.t('invoiceOrder.noPrice');
    if (view.amount?.differs === true)
      return this.i18n.t('invoiceOrder.amount', {
        asked: this.euro(view.invoice.netCents),
        expected: this.euro(expected),
      });
    return this.i18n.t(view.needsReason ? 'invoiceOrder.amountMatches' : 'invoiceOrder.matches');
  }

  protected choose(at: number, id: string): void {
    this.change(at, () => ({ orderId: id, quantities: [] }));
  }

  protected setQuantity(at: number, index: number, text: string): void {
    this.change(at, (chosen) => {
      const quantities = [...chosen.quantities];
      quantities[index] = text;
      return { ...chosen, quantities };
    });
  }

  /** Shows the quantities of the invoice file; order lines it does not charge stay as they are. */
  protected fill(found: ReadonlyMap<string, number>): void {
    for (const [at, each] of this.chosen().entries())
      for (const index of this.orderOf(each)?.lines.keys() ?? []) {
        const quantity = found.get(this.lineId(at, index));
        if (quantity !== undefined) this.setQuantity(at, index, typed(quantity));
      }
  }

  private change(at: number, update: (chosen: Chosen) => Chosen): void {
    this.chosen.update((chosen) =>
      chosen.map((each, index) => (index === at ? update(each) : each)),
    );
  }

  protected add(): void {
    const at = this.chosen().length;
    this.chosen.update((chosen) => [...chosen, NONE]);
    this.focus(this.fieldId(at));
  }

  protected remove(at: number): void {
    this.chosen.update((chosen) => chosen.filter((_, index) => index !== at));
    this.focus(this.fieldId(Math.max(0, at - 1)));
  }

  private focus(id: string): void {
    setTimeout(() => document.getElementById(id)?.focus(), 0);
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const orders: { orderId: string; lines: InvoiceOrderPart['lines'] }[] = [];
    for (const [at, chosen] of this.chosen().entries()) {
      const order = this.orderOf(chosen);
      if (order === null) continue;
      const lines: { orderLine: number; quantityThousandths: number }[] = [];
      for (const index of order.lines.keys()) {
        const text = (chosen.quantities[index] ?? '').trim();
        if (text === '') continue;
        const quantityThousandths = parseQuantity(text);
        if (quantityThousandths === null) {
          this.say('invoiceOrder.quantityInvalid', true);
          document.getElementById(this.lineId(at, index))?.focus();
          return;
        }
        lines.push({ orderLine: index + 1, quantityThousandths });
      }
      if (lines.length === 0) {
        this.say('invoiceOrder.empty', true);
        document.getElementById(this.lineId(at, 0))?.focus();
        return;
      }
      orders.push({ orderId: order.id, lines });
    }
    if (orders.length === 0) return;
    await this.act('PUT', `${this.path}/order`, {
      version: this.view()?.match?.version ?? 0,
      orders,
    });
  }

  protected async approve(event: Event, version: number): Promise<void> {
    event.preventDefault();
    await this.decide('approve', version, this.reason().trim() || null);
  }

  protected async decide(
    action: 'approve' | 'reopen',
    version: number,
    reason: string | null,
  ): Promise<void> {
    await this.act('POST', `${this.path}/approval`, { action, version, reason });
  }

  protected async clear(version: number): Promise<void> {
    await this.act('DELETE', `${this.path}/order?version=${String(version)}`);
  }

  private async act(
    method: 'POST' | 'PUT' | 'DELETE',
    path: string,
    body?: Record<string, unknown>,
  ): Promise<void> {
    const restore = holdFocus(() => document.getElementById('invoice-order-message'));
    this.busy.set(true);
    try {
      this.show(await this.api.send<InvoiceMatch>(method, path, body));
      this.say('invoiceOrder.saved', false);
    } catch (error: unknown) {
      this.fail(error);
      // Something changed since the page was read: show it as it is now, beside the message.
      if (error instanceof ApiError && ['version-mismatch', 'differs'].includes(error.reason ?? ''))
        await this.load();
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private say(key: MessageKey, error: boolean): void {
    this.message.set({ text: this.i18n.t(key), error });
  }

  private fail(error: unknown): void {
    const own: Readonly<Record<string, MessageKey>> = {
      'version-mismatch': 'purchases.changedMeanwhile',
      differs: 'invoiceOrder.reasonNeeded',
    };
    this.say(
      error instanceof ApiError ? (own[error.reason ?? ''] ?? error.messageKey()) : 'error.generic',
      true,
    );
  }
}
