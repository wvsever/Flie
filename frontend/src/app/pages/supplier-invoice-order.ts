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
import type { InvoiceMatch, PurchaseList, PurchaseOrder } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { holdFocus } from '../shared/focus';
import { amountText, receivedOf } from '../shared/purchases';
import { localToday, shiftDays } from '../shared/today';
import { parseQuantity } from './materials';

/**
 * A received invoice against its purchase order (BC13, ADR 0086 amendment; administrators). The
 * office chooses the order and the quantities on the document; the server compares them with what
 * arrived and with the order's prices. It stays unapproved until a person approves it, with a
 * reason when something differs.
 */
@Component({
  selector: 'flie-supplier-invoice-order',
  imports: [RouterLink],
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
              <div class="field">
                <label class="field-label" for="invoice-order">{{
                  i18n.t('invoiceOrder.choose')
                }}</label>
                <select id="invoice-order" (change)="choose($any($event.target).value)">
                  <option value="" [selected]="orderId() === ''">
                    {{ i18n.t('invoiceOrder.none') }}
                  </option>
                  @for (group of groups(); track group.label) {
                    <optgroup [label]="i18n.t(group.label)">
                      @for (order of group.orders; track order.id) {
                        <option [value]="order.id" [selected]="order.id === orderId()">
                          {{ orderText(order) }}
                        </option>
                      }
                    </optgroup>
                  }
                </select>
              </div>
              @if (order(); as order) {
                @for (line of order.lines; track $index) {
                  <div class="field">
                    <label class="field-label" [attr.for]="'invoice-line-' + $index">{{
                      i18n.t('invoiceOrder.quantity', { item: line.item, unit: unit(line.unit) })
                    }}</label>
                    <span class="small muted" [id]="'invoice-line-hint-' + $index">{{
                      lineHint(order, $index)
                    }}</span>
                    <input
                      [id]="'invoice-line-' + $index"
                      inputmode="decimal"
                      autocomplete="off"
                      [attr.aria-describedby]="'invoice-line-hint-' + $index"
                      [value]="quantities()[$index] ?? ''"
                      (input)="setQuantity($index, $any($event.target).value)"
                    />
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
            <ul class="facts">
              @for (text of findings(view); track text) {
                <li>{{ text }}</li>
              }
            </ul>
            @if (view.others.length > 0) {
              <h3 class="small">{{ i18n.t('invoiceOrder.otherDocuments') }}</h3>
              <ul class="facts">
                @for (other of view.others; track other.invoiceId) {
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
            @if (match.state === 'open') {
              <form class="form" (submit)="approve($event, match.version)">
                @if (differs(view)) {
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
  protected readonly orderId = signal('');
  protected readonly quantities = signal<readonly string[]>([]);
  protected readonly reason = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  /** Orders of the last year that were not cancelled, and the one it is matched to if older. */
  protected readonly orders = computed(() => {
    const matched = this.view()?.order ?? null;
    const listed = this.listed().filter((order) => order.state !== 'cancelled');
    return matched === null || listed.some((order) => order.id === matched.id)
      ? listed
      : [matched, ...listed];
  });
  protected readonly order = computed(
    () => this.orders().find((order) => order.id === this.orderId()) ?? null,
  );
  protected readonly groups = computed(() => {
    const invoice = this.view()?.invoice;
    const name = invoice?.supplierName.toLowerCase();
    const same = (order: PurchaseOrder): boolean =>
      order.supplierNumber === null
        ? order.supplierName.toLowerCase() === name
        : order.supplierNumber === invoice?.companyNumber;
    const orders = this.orders();
    return [
      { label: 'invoiceOrder.sameSupplier' as const, orders: orders.filter(same) },
      { label: 'invoiceOrder.others' as const, orders: orders.filter((order) => !same(order)) },
    ].filter((group) => group.orders.length > 0);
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
    this.orderId.set(view.match?.orderId ?? '');
    this.reason.set('');
    const number = new Intl.NumberFormat('en', { maximumFractionDigits: 3, useGrouping: false });
    this.quantities.set(
      (view.order?.lines ?? []).map((_, index) => {
        const line = view.match?.lines.find((each) => each.orderLine === index + 1);
        return line === undefined
          ? ''
          : number.format(line.quantityThousandths / 1000).replace('.', ',');
      }),
    );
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

  protected differs(view: InvoiceMatch): boolean {
    return (view.comparison?.lines.length ?? 0) > 0 || view.comparison?.amountDiffers === true;
  }

  /** What the server's comparison says, in sentences. */
  protected findings(view: InvoiceMatch): string[] {
    const { comparison, order } = view;
    if (comparison === null || order === null) return [];
    const texts = comparison.lines.flatMap((each) => {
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
    if (comparison.expectedCents === null) {
      if (texts.length === 0) texts.push(this.i18n.t('invoiceOrder.quantitiesMatch'));
      texts.push(this.i18n.t('invoiceOrder.noPrice'));
    } else if (comparison.amountDiffers)
      texts.push(
        this.i18n.t('invoiceOrder.amount', {
          asked: this.euro(view.invoice.netCents),
          expected: this.euro(comparison.expectedCents),
        }),
      );
    return texts.length === 0 ? [this.i18n.t('invoiceOrder.matches')] : texts;
  }

  protected choose(id: string): void {
    this.orderId.set(id);
    this.quantities.set([]);
  }

  protected setQuantity(index: number, text: string): void {
    this.quantities.update((quantities) => {
      const next = [...quantities];
      next[index] = text;
      return next;
    });
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const order = this.order();
    if (order === null) return;
    const lines: { orderLine: number; quantityThousandths: number }[] = [];
    for (const index of order.lines.keys()) {
      const text = (this.quantities()[index] ?? '').trim();
      if (text === '') continue;
      const quantityThousandths = parseQuantity(text);
      if (quantityThousandths === null) {
        this.say('invoiceOrder.quantityInvalid', true);
        document.getElementById(`invoice-line-${String(index)}`)?.focus();
        return;
      }
      lines.push({ orderLine: index + 1, quantityThousandths });
    }
    if (lines.length === 0) {
      this.say('invoiceOrder.empty', true);
      document.getElementById('invoice-line-0')?.focus();
      return;
    }
    await this.act('PUT', `${this.path}/order`, {
      orderId: order.id,
      version: this.view()?.match?.version ?? 0,
      lines,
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
