import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  OrderInvoice,
  PurchaseDelivery,
  PurchaseList,
  PurchaseOrder,
  PurchaseRequest,
  Worksite,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { ListSearch } from '../shared/list-search';
import { matchesSearch } from '../shared/site-search';

import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Session } from '../session/session.service';
import { formatEuro } from '../shared/expense-receipts';
import {
  amountText,
  differences,
  orderedOf,
  orderLetter,
  orderText,
  orderTotal,
  receivedOf,
  type Difference,
} from '../shared/purchases';
import { localToday, shiftDays } from '../shared/today';
import { deliveryLine } from './deliveries';
import { DeliveryDamageForm } from './delivery-damage-form';
import { DeliveryDamagePhotos } from './delivery-damage-photos';
import { LetterMail } from './letter-mail';
import { PurchaseForm } from './purchase-form';
import { PurchaseOutbox } from './purchase-outbox';

/** What the page asks a reason for before it does it. */
interface Asking {
  readonly id: string;
  readonly action: 'decline' | 'close' | 'cancel' | 'withdraw-delivery';
}

/**
 * Purchases (BC13, ADR 0086), for supervisors and administrators: ask for material, order it,
 * follow what arrived and see the differences per project. Supervisors ask for the sites they
 * supervise; ordering, closing and prices are the administrator's. Opened from the overview.
 */
@Component({
  selector: 'flie-purchases',
  imports: [
    DeliveryDamageForm,
    DeliveryDamagePhotos,
    LetterMail,
    ListSearch,
    PurchaseForm,
    PurchaseOutbox,
    RouterLink,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('purchases.title') }}</h1>
        <p class="muted">{{ i18n.t('purchases.intro') }}</p>
        <p>
          <a routerLink="/">{{ i18n.t('expenseReceipts.back') }}</a> ·
          <a routerLink="/deliveries">{{ i18n.t('deliveries.open') }}</a>
          @if (admin()) {
            · <a routerLink="/delivery-damages">{{ i18n.t('damages.title') }}</a> ·
            <a routerLink="/product-recalls">{{ i18n.t('recalls.title') }}</a> ·
            <a routerLink="/recycled-loads">{{ i18n.t('recycled.title') }}</a>
          }
        </p>
      </header>

      <div class="col col-side">
        <section class="card" aria-labelledby="purchase-ask-heading">
          <h2 id="purchase-ask-heading">{{ i18n.t('purchases.askTitle') }}</h2>
          @if (sites().length > 0) {
            <flie-purchase-form #askForm [sites]="sites()" />
          } @else {
            <p class="muted">{{ i18n.t('purchases.noSite') }}</p>
          }
        </section>
        <flie-purchase-outbox kind="requests" (settled)="load()" />
        <flie-purchase-outbox kind="deliveries" (settled)="load()" />
      </div>

      <div class="col col-main">
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }

        <section class="card" aria-labelledby="purchase-differences-heading">
          <h2 id="purchase-differences-heading">{{ i18n.t('purchases.differences') }}</h2>
          @for (project of differences(); track project.projectId) {
            <h3 class="small">{{ project.projectLabel ?? i18n.t('expenseReceipts.noProject') }}</h3>
            <ul class="rows">
              @for (difference of project.lines; track $index) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ difference.line.item }}</span>
                    <span class="row-meta">{{ differenceText(difference) }}</span>
                  </div>
                </li>
              }
            </ul>
          } @empty {
            <p class="muted">{{ i18n.t('purchases.noDifferences') }}</p>
          }
        </section>

        @if (unapproved().length > 0) {
          <section class="card" aria-labelledby="purchase-invoices-heading">
            <h2 id="purchase-invoices-heading">{{ i18n.t('purchases.invoicesOpen') }}</h2>
            <ul class="rows">
              @for (invoice of unapproved(); track invoice.invoiceId) {
                <li class="row">
                  <div class="row-main">
                    <a [routerLink]="invoiceLink(invoice)">{{ invoiceText(invoice) }}</a>
                  </div>
                </li>
              }
            </ul>
          </section>
        }

        <section class="card" aria-labelledby="purchase-requests-heading">
          <h2 id="purchase-requests-heading">
            {{ i18n.t('purchases.requests', { count: open().length }) }}
          </h2>
          @if (list() !== null && open().length === 0) {
            <p class="muted">{{ i18n.t('purchases.noRequests') }}</p>
          }
          <ul class="rows">
            @for (request of open(); track request.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ request.worksiteLabel }}</span>
                  <span class="row-meta">{{ aboutRequest(request) }}</span>
                  @for (line of request.lines; track $index) {
                    <span class="row-meta">{{ requestLine(request, $index) }}</span>
                  }
                  @if (ordering() === request.id) {
                    <flie-purchase-form
                      [ordering]="true"
                      [request]="request"
                      [orders]="orders()"
                      (saved)="ordered()"
                      (cancelled)="ordering.set(null)"
                    />
                  }
                </div>
                @if (ordering() !== request.id && asking()?.id !== request.id) {
                  <div class="row-actions">
                    @if (admin()) {
                      <button
                        type="button"
                        class="btn btn-primary"
                        (click)="ordering.set(request.id)"
                      >
                        {{ i18n.t('purchases.order') }}
                      </button>
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="decide(request, 'done', null)"
                      >
                        {{ i18n.t('purchases.done') }}
                      </button>
                      <button
                        type="button"
                        class="btn btn-secondary"
                        (click)="ask(request.id, 'decline')"
                      >
                        {{ i18n.t('purchases.decline') }}
                      </button>
                    }
                    @if (request.mine) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="decide(request, 'withdraw', null)"
                      >
                        {{ i18n.t('deliveries.withdraw') }}
                      </button>
                    }
                  </div>
                }
                @if (asking()?.id === request.id) {
                  <form class="form" (submit)="confirm($event, request, null, null)">
                    <div class="field">
                      <label class="field-label" for="purchase-reason">{{ reasonLabel() }}</label>
                      <input
                        id="purchase-reason"
                        maxlength="300"
                        required
                        [value]="reason()"
                        (input)="reason.set($any($event.target).value)"
                      />
                    </div>
                    <div class="row-actions">
                      <button type="submit" class="btn btn-primary" [disabled]="busy()">
                        {{ i18n.t('purchases.confirm') }}
                      </button>
                      <button type="button" class="btn btn-secondary" (click)="asking.set(null)">
                        {{ i18n.t('expenseReceipts.cancel') }}
                      </button>
                    </div>
                  </form>
                }
              </li>
            }
          </ul>
        </section>

        @if (admin()) {
          <section class="card" aria-labelledby="purchase-new-order-heading">
            <h2 id="purchase-new-order-heading">{{ i18n.t('purchases.orderWithoutRequest') }}</h2>
            @if (ordering() === 'new') {
              <flie-purchase-form
                [ordering]="true"
                [again]="again()"
                [sites]="sites()"
                [orders]="orders()"
                (saved)="ordered()"
                (cancelled)="ordering.set(null)"
              />
            } @else {
              <button type="button" class="btn btn-secondary" (click)="orderNew(null)">
                {{ i18n.t('purchases.newOrder') }}
              </button>
            }
          </section>
        }

        <section class="card" aria-labelledby="purchase-orders-heading">
          <h2 id="purchase-orders-heading">{{ i18n.t('purchases.orders') }}</h2>
          <form class="form" (submit)="show($event)">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="purchase-from">{{
                  i18n.t('purchases.from')
                }}</label>
                <input
                  id="purchase-from"
                  type="date"
                  required
                  [value]="from()"
                  (input)="from.set($any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="purchase-to">{{ i18n.t('purchases.to') }}</label>
                <input
                  id="purchase-to"
                  type="date"
                  required
                  [value]="to()"
                  (input)="to.set($any($event.target).value)"
                />
              </div>
            </div>
            <button type="submit" class="btn btn-secondary">
              {{ i18n.t('expenseReceipts.show') }}
            </button>
          </form>
          <p class="small muted">{{ i18n.t('purchases.periodHint') }}</p>
          @if (list()?.complete === false) {
            <p class="notice">{{ i18n.t('purchases.incomplete') }}</p>
          }
          @if (list() !== null && orders().length === 0) {
            <p class="muted">{{ i18n.t('purchases.noOrders') }}</p>
          }
          <flie-list-search
            fieldId="purchases-search"
            [hint]="i18n.t('purchases.searchHint')"
            [shown]="shownOrders().length"
            [total]="orders().length"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          <ul class="rows">
            @for (order of shownOrders(); track order.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ order.supplierName }}</span>
                  <span class="row-meta">
                    <span class="badge">{{ i18n.t(orderState(order)) }}</span>
                    {{ aboutOrder(order) }}
                  </span>
                  @for (line of order.lines; track $index) {
                    <span class="row-meta">{{ orderLine(order, $index) }}</span>
                  }
                  @if (total(order); as total) {
                    <span class="row-meta">{{ i18n.t('purchases.total', { amount: total }) }}</span>
                  }
                  @for (invoice of invoicesOf(order); track invoice.invoiceId) {
                    <span class="row-meta">
                      <a [routerLink]="invoiceLink(invoice)">{{ invoiceText(invoice) }}</a>
                      · {{ i18n.t(invoiceState(invoice)) }}
                    </span>
                  }
                  @if (order.reason) {
                    <span class="row-meta">{{
                      i18n.t('expenseReceipts.reasonWas', { reason: order.reason })
                    }}</span>
                  }
                  @for (delivery of order.deliveries; track delivery.id) {
                    <span class="row-meta">{{ history(order, delivery) }}</span>
                    <div class="row-actions">
                      @if (delivery.hasImage) {
                        <a
                          class="btn btn-secondary"
                          target="_blank"
                          rel="noopener"
                          [href]="'/api/v1/purchase-deliveries/' + delivery.id + '/image'"
                          >{{ i18n.t('purchases.showNote') }}</a
                        >
                      } @else {
                        <span class="small muted">{{ i18n.t('purchases.noNotePhoto') }}</span>
                      }
                      @if (delivery.damaged && admin()) {
                        <a class="btn btn-secondary" routerLink="/delivery-damages">{{
                          i18n.t('damages.open')
                        }}</a>
                      } @else if (!delivery.damaged && delivery.state === 'recorded') {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-expanded]="reporting() === delivery.id"
                          (click)="reporting.set(reporting() === delivery.id ? null : delivery.id)"
                        >
                          {{ i18n.t('deliveries.damageReport') }}
                        </button>
                      }
                      @if (admin() && delivery.state === 'recorded') {
                        <a
                          class="btn btn-secondary"
                          routerLink="/recycled-loads"
                          [queryParams]="{ delivery: delivery.id }"
                          >{{ i18n.t('recycled.open') }}</a
                        >
                      }
                      @if (order.state === 'ordered' && delivery.state === 'recorded') {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="ask(delivery.id, 'withdraw-delivery')"
                        >
                          {{ i18n.t('deliveries.withdraw') }}
                        </button>
                      }
                    </div>
                    <!-- An administrator adds them beside the letter. -->
                    @if (delivery.damaged && !admin() && delivery.state === 'recorded') {
                      <flie-delivery-damage-photos
                        [delivery]="delivery.id"
                        [name]="order.supplierName"
                        [photos]="delivery.damagePhotos ?? []"
                        [camera]="false"
                        (changed)="load()"
                      />
                    }
                    @if (reporting() === delivery.id) {
                      <flie-delivery-damage-form
                        [delivery]="delivery"
                        [supplier]="order.supplierName"
                        (done)="reporting.set(null)"
                      />
                    }
                  }
                  @if (mailing(); as mailing) {
                    @if (mailing.order === order.id) {
                      <flie-letter-mail
                        kind="purchase-order"
                        whenOff="purchases.mailOff"
                        [subjectId]="order.id"
                        [title]="mailing.title"
                        [paragraphs]="mailing.paragraphs"
                        [writtenOn]="mailing.writtenOn"
                        [canSend]="order.state === 'ordered'"
                      />
                    }
                  }
                  @if (askingFor(order); as target) {
                    <form class="form" (submit)="confirm($event, null, order, target.delivery)">
                      <div class="field">
                        <label class="field-label" for="purchase-reason">{{ reasonLabel() }}</label>
                        <input
                          id="purchase-reason"
                          maxlength="300"
                          [required]="asking()?.action !== 'close'"
                          [value]="reason()"
                          (input)="reason.set($any($event.target).value)"
                        />
                      </div>
                      <div class="row-actions">
                        <button type="submit" class="btn btn-primary" [disabled]="busy()">
                          {{ i18n.t('purchases.confirm') }}
                        </button>
                        <button type="button" class="btn btn-secondary" (click)="asking.set(null)">
                          {{ i18n.t('expenseReceipts.cancel') }}
                        </button>
                      </div>
                    </form>
                  }
                </div>
                <div class="row-actions">
                  @if (admin()) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="mailing()?.order === order.id"
                      (click)="mail(order)"
                    >
                      {{ i18n.t('purchases.mail') }}
                    </button>
                    @if (ordering() === null) {
                      <button type="button" class="btn btn-secondary" (click)="orderNew(order)">
                        {{ i18n.t('purchases.orderAgain') }}
                      </button>
                    }
                  }
                  @if (order.state === 'ordered') {
                    <a
                      class="btn btn-secondary"
                      routerLink="/deliveries"
                      [queryParams]="{ order: order.id }"
                      >{{ i18n.t('deliveries.record') }}</a
                    >
                    @if (admin()) {
                      <button type="button" class="btn btn-secondary" (click)="copy(order)">
                        {{ i18n.t('purchases.copy') }}
                      </button>
                      <button
                        type="button"
                        class="btn btn-secondary"
                        (click)="ask(order.id, 'close')"
                      >
                        {{ i18n.t('purchases.close') }}
                      </button>
                      @if (!arrived(order)) {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="ask(order.id, 'cancel')"
                        >
                          {{ i18n.t('purchases.cancelOrder') }}
                        </button>
                      }
                    }
                  } @else if (order.state === 'closed' && admin()) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="changeOrder(order, 'reopen', null)"
                    >
                      {{ i18n.t('purchases.reopen') }}
                    </button>
                  }
                </div>
              </li>
            }
          </ul>
        </section>

        @if (finished().length > 0) {
          <section class="card" aria-labelledby="purchase-finished-heading">
            <h2 id="purchase-finished-heading">{{ i18n.t('purchases.finished') }}</h2>
            <ul class="rows">
              @for (request of finished(); track request.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ request.worksiteLabel }}</span>
                    <span class="row-meta">
                      <span class="badge">{{ i18n.t(requestState(request)) }}</span>
                      {{ aboutRequest(request) }}
                    </span>
                    @for (line of request.lines; track $index) {
                      <span class="row-meta">{{ requestLine(request, $index) }}</span>
                    }
                    @if (request.reason) {
                      <span class="row-meta">{{
                        i18n.t('expenseReceipts.reasonWas', { reason: request.reason })
                      }}</span>
                    }
                  </div>
                  @if (sites().length > 0) {
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        (click)="askForm()?.askAgain(request)"
                      >
                        {{ i18n.t('purchases.askAgain') }}
                      </button>
                    </div>
                  }
                </li>
              }
            </ul>
          </section>
        }
      </div>
    </div>
  `,
})
export default class Purchases implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  private readonly session = inject(Session);

  protected readonly admin = computed(() => this.session.isAdmin());
  protected readonly list = signal<PurchaseList | null>(null);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly to = signal(localToday(this.company.timeZone()));
  protected readonly from = signal(shiftDays(localToday(this.company.timeZone()), -30));
  protected readonly orders = computed(() => this.list()?.orders ?? []);
  protected readonly query = signal('');
  protected readonly shownOrders = computed(() =>
    this.orders().filter((order) =>
      matchesSearch(this.query(), [
        order.supplierName,
        this.aboutOrder(order),
        ...order.lines.map((line) => line.item),
        ...this.invoicesOf(order).map((invoice) => invoice.number),
      ]),
    ),
  );
  protected readonly open = computed(() =>
    (this.list()?.requests ?? []).filter((request) => request.state === 'open'),
  );
  protected readonly finished = computed(() =>
    (this.list()?.requests ?? []).filter((request) => request.state !== 'open'),
  );
  /** Matched invoices a person still has to approve; administrators only. */
  protected readonly unapproved = computed(() =>
    // One that covers several orders is listed with each of them, and waits once.
    (this.list()?.invoices ?? []).filter(
      (invoice, index, all) =>
        invoice.state === 'open' &&
        all.findIndex((each) => each.invoiceId === invoice.invoiceId) === index,
    ),
  );
  protected readonly differences = computed(() => differences(this.orders()));
  /** The request being ordered, 'new' for an order without one, or null. */
  protected readonly ordering = signal<string | null>(null);
  /** The earlier order a new one starts from. */
  protected readonly again = signal<PurchaseOrder | null>(null);
  protected readonly askForm = viewChild<PurchaseForm>('askForm');
  /** The delivery whose damage is being reported (BC116, ADR 0225). */
  protected readonly reporting = signal<string | null>(null);
  protected readonly asking = signal<Asking | null>(null);
  protected readonly reason = signal('');
  /** The order whose e-mail to the supplier is open, with the text it starts from. */
  protected readonly mailing = signal<
    (ReturnType<typeof orderLetter> & { order: string; writtenOn: string }) | null
  >(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.loadSites();
    void this.load();
  }

  /** The sites to ask for, also from this phone's copy: a supervisor asks without a signal. */
  private async loadSites(): Promise<void> {
    try {
      const { worksites } = await this.api.get<{ worksites: Worksite[] }>('/worksites');
      const active = worksites.filter((site) => site.state === 'active');
      this.sites.set(active);
      await this.cache.put('purchase-sites', active);
    } catch {
      this.sites.set((await this.cache.get<Worksite[]>('purchase-sites')) ?? []);
    }
  }

  async load(): Promise<void> {
    try {
      this.list.set(
        await this.api.get<PurchaseList>(`/purchases?from=${this.from()}&to=${this.to()}`),
      );
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected orderNew(again: PurchaseOrder | null): void {
    this.again.set(again);
    this.ordering.set('new');
  }

  protected show(event: Event): void {
    event.preventDefault();
    void this.load();
  }

  private say(key: MessageKey, error: boolean): void {
    this.message.set({ text: this.i18n.t(key), error });
  }

  private fail(error: unknown): void {
    const own: Readonly<Record<string, MessageKey>> = {
      'version-mismatch': 'purchases.changedMeanwhile',
      'already-decided': 'purchases.changedMeanwhile',
      'has-deliveries': 'purchases.hasDeliveries',
      'order-closed': 'purchases.changedMeanwhile',
    };
    this.say(
      error instanceof ApiError ? (own[error.reason ?? ''] ?? error.messageKey()) : 'error.generic',
      true,
    );
  }

  protected aboutRequest(request: PurchaseRequest): string {
    return [
      request.workOrderTitle,
      this.i18n.t('purchases.askedBy', {
        name: request.requestedByName,
        date: this.i18n.formatDate(request.requestedAt, this.company.timeZone(), 'short'),
      }),
      request.neededOn === null
        ? null
        : this.i18n.t('purchases.neededOn', { date: this.i18n.formatLocalDate(request.neededOn) }),
      request.note,
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  protected requestLine(request: PurchaseRequest, index: number): string {
    const line = request.lines[index];
    if (line === undefined) return '';
    return this.i18n.t('purchases.requestLine', {
      item: line.item,
      asked: amountText(this.i18n, line.quantityThousandths, line.unit),
      ordered: amountText(this.i18n, orderedOf(request, index + 1, this.orders()), line.unit),
    });
  }

  protected aboutOrder(order: PurchaseOrder): string {
    return [
      order.worksiteLabel,
      order.workOrderTitle,
      order.reference,
      this.i18n.t('purchases.orderedOn', { date: this.i18n.formatLocalDate(order.orderedOn) }),
      order.expectedOn === null
        ? null
        : this.i18n.t('purchases.expectedOn', {
            date: this.i18n.formatLocalDate(order.expectedOn),
          }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  protected orderLine(order: PurchaseOrder, index: number): string {
    const line = order.lines[index];
    if (line === undefined) return '';
    const progress = this.i18n.t('deliveries.progress', {
      ordered: amountText(this.i18n, line.quantityThousandths, line.unit),
      received: amountText(this.i18n, receivedOf(order, index + 1), line.unit),
    });
    const price =
      line.unitPriceCents === null
        ? ''
        : ` · ${this.i18n.t('purchases.pricePerUnit', { amount: formatEuro(line.unitPriceCents, this.i18n.locale()) })}`;
    return `${line.item}: ${progress}${price}`;
  }

  protected differenceText(difference: Difference): string {
    const { order, line, received, missing } = difference;
    return this.i18n.t(
      missing < 0
        ? 'purchases.extra'
        : order.state === 'closed'
          ? 'purchases.short'
          : 'purchases.stillExpected',
      {
        ordered: amountText(this.i18n, line.quantityThousandths, line.unit),
        received: amountText(this.i18n, received, line.unit),
        difference: amountText(this.i18n, Math.abs(missing), line.unit),
        supplier: order.supplierName,
      },
    );
  }

  protected invoicesOf(order: PurchaseOrder): readonly OrderInvoice[] {
    return (this.list()?.invoices ?? []).filter((invoice) => invoice.orderId === order.id);
  }

  protected invoiceLink(invoice: OrderInvoice): string[] {
    return ['/withholding-checks/supplier-invoices', invoice.invoiceId, 'order'];
  }

  protected invoiceText(invoice: OrderInvoice): string {
    const order = this.orders().find((each) => each.id === invoice.orderId);
    return [
      `${this.i18n.t(`supplierInvoices.kind.${invoice.kind}`)} ${invoice.number}`,
      order?.supplierName,
      this.i18n.formatLocalDate(invoice.issuedOn),
      formatEuro(invoice.netCents, this.i18n.locale()),
    ].join(' · ');
  }

  protected invoiceState(invoice: OrderInvoice): MessageKey {
    return `invoiceOrder.state.${invoice.state}`;
  }

  protected total(order: PurchaseOrder): string | null {
    const total = orderTotal(order);
    return total === null ? null : formatEuro(total, this.i18n.locale());
  }

  protected history(order: PurchaseOrder, delivery: PurchaseDelivery): string {
    return deliveryLine(this.i18n, order, delivery);
  }

  protected orderState(order: PurchaseOrder): MessageKey {
    return `purchases.orderState.${order.state}` as MessageKey;
  }

  protected requestState(request: PurchaseRequest): MessageKey {
    return `purchases.requestState.${request.state}` as MessageKey;
  }

  protected arrived(order: PurchaseOrder): boolean {
    return order.deliveries.some((delivery) => delivery.state === 'recorded');
  }

  protected ask(id: string, action: Asking['action']): void {
    this.asking.set({ id, action });
    this.reason.set('');
    setTimeout(() => document.getElementById('purchase-reason')?.focus(), 0);
  }

  protected reasonLabel(): string {
    return this.i18n.t(`purchases.reason.${this.asking()?.action ?? 'close'}` as MessageKey);
  }

  /** The order whose reason is being asked: its own, or one of its deliveries'. */
  protected askingFor(order: PurchaseOrder): { delivery: PurchaseDelivery | null } | null {
    const id = this.asking()?.id;
    const delivery = order.deliveries.find((candidate) => candidate.id === id) ?? null;
    return order.id === id || delivery !== null ? { delivery } : null;
  }

  protected async confirm(
    event: Event,
    request: PurchaseRequest | null,
    order: PurchaseOrder | null,
    delivery: PurchaseDelivery | null,
  ): Promise<void> {
    event.preventDefault();
    const reason = this.reason().trim() || null;
    const action = this.asking()?.action;
    if (request !== null) await this.decide(request, 'decline', reason);
    else if (delivery !== null)
      await this.act(`/purchase-deliveries/${delivery.id}/withdrawal`, { reason });
    else if (order !== null && (action === 'close' || action === 'cancel'))
      await this.changeOrder(order, action, reason);
  }

  protected async decide(
    request: PurchaseRequest,
    action: 'decline' | 'done' | 'withdraw',
    reason: string | null,
  ): Promise<void> {
    await this.act(`/purchase-requests/${request.id}/decision`, {
      action,
      version: request.version,
      reason,
    });
  }

  protected async changeOrder(
    order: PurchaseOrder,
    action: 'close' | 'reopen' | 'cancel',
    reason: string | null,
  ): Promise<void> {
    await this.act(`/purchase-orders/${order.id}/state`, {
      action,
      version: order.version,
      reason,
    });
  }

  private async act(path: string, body: Record<string, unknown>): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('POST', path, body);
      this.asking.set(null);
      this.say('purchases.saved', false);
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  protected ordered(): void {
    this.ordering.set(null);
    this.query.set('');
    this.say('purchases.orderSaved', false);
    void this.load();
  }

  /** Opens or closes the e-mail to the supplier; the text is made once, so a reload keeps edits. */
  protected mail(order: PurchaseOrder): void {
    this.mailing.set(
      this.mailing()?.order === order.id
        ? null
        : {
            ...orderLetter(this.i18n, order, this.company.name()),
            order: order.id,
            writtenOn: localToday(this.company.timeZone()),
          },
    );
  }

  protected async copy(order: PurchaseOrder): Promise<void> {
    try {
      await navigator.clipboard.writeText(orderText(this.i18n, order));
      this.say('purchases.copied', false);
    } catch {
      this.say('purchases.copyFailed', true);
    }
  }
}
