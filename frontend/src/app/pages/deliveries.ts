import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { PurchaseDelivery, PurchaseOrder } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Outbox } from '../offline/outbox';
import { resizeForUpload } from '../shared/photo-resize';
import {
  amountText,
  damagedDelivery,
  damagePath,
  deliveryPath,
  lineText,
  ORDERS_PATH,
  receivedOf,
} from '../shared/purchases';
import { localToday, shiftDays } from '../shared/today';
import { DeliveryDamageFields } from './delivery-damage-fields';
import { DeliveryDamageForm } from './delivery-damage-form';
import { DeliveryDamagePhotos } from './delivery-damage-photos';
import { parseQuantity } from './materials';
import { PurchaseOutbox } from './purchase-outbox';

/** Deliveries that may wait on one phone, photos included, so a phone without signal stays light. */
export const DELIVERIES_WAITING_MAX = 10;

/**
 * Recording what arrived (BC13, ADR 0086). The person picks an order expected on their site, types
 * what came of each line, and photographs the delivery note. The delivery waits on the phone with
 * its photo and goes when there is a signal; resending it is a replay, so it counts once. Prices
 * are never shown here.
 */
@Component({
  selector: 'flie-deliveries',
  imports: [
    DeliveryDamageFields,
    DeliveryDamageForm,
    DeliveryDamagePhotos,
    PurchaseOutbox,
    RouterLink,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('deliveries.title') }}</h1>
        <p class="muted">{{ i18n.t('deliveries.intro') }}</p>
        <p>
          <a routerLink="/">{{ i18n.t('expenseReceipts.back') }}</a>
        </p>
      </header>

      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }

      @if (chosen(); as order) {
        <section class="card" aria-labelledby="delivery-form-heading">
          <h2 id="delivery-form-heading">
            {{ i18n.t('deliveries.from', { supplier: order.supplierName }) }}
          </h2>
          <p class="muted">{{ about(order) }}</p>
          <form class="form" (submit)="submit($event, order)">
            @for (line of order.lines; track $index) {
              <div class="field">
                <label class="field-label" [attr.for]="'delivery-line-' + $index">{{
                  line.item
                }}</label>
                <span class="small muted" [id]="'delivery-line-hint-' + $index">{{
                  progress(order, $index)
                }}</span>
                <input
                  [id]="'delivery-line-' + $index"
                  inputmode="decimal"
                  autocomplete="off"
                  [attr.aria-describedby]="'delivery-line-hint-' + $index"
                  [value]="amounts()[$index] ?? ''"
                  (input)="setAmount($index, value($event))"
                />
              </div>
            }
            <div class="row-actions">
              <button type="button" class="btn btn-secondary" (click)="everything(order)">
                {{ i18n.t('deliveries.everything') }}
              </button>
            </div>
            <div class="field">
              <span class="field-label">{{ i18n.t('deliveries.photo') }}</span>
              <label class="btn btn-secondary file-button">
                {{
                  i18n.t(
                    photo() === null ? 'expenseReceipts.takePhoto' : 'expenseReceipts.retakePhoto'
                  )
                }}
                <input
                  id="delivery-photo"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  (change)="picked($event)"
                />
              </label>
              @if (photo(); as photo) {
                <span class="small" role="status">{{
                  i18n.t('expenseReceipts.photoReady', { size: kilobytes(photo.size) })
                }}</span>
              }
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="delivery-number">{{
                  i18n.t('deliveries.noteNumber')
                }}</label>
                <input
                  id="delivery-number"
                  maxlength="60"
                  autocomplete="off"
                  [value]="noteNumber()"
                  (input)="noteNumber.set(value($event))"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="delivery-date">{{
                  i18n.t('deliveries.date')
                }}</label>
                <input
                  id="delivery-date"
                  type="date"
                  required
                  [min]="earliest()"
                  [max]="today()"
                  [value]="deliveredOn()"
                  (input)="deliveredOn.set(value($event))"
                />
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="delivery-note">{{ i18n.t('deliveries.note') }}</label>
              <input
                id="delivery-note"
                maxlength="300"
                [value]="note()"
                (input)="note.set(value($event))"
              />
            </div>
            <label class="check">
              <input
                id="delivery-damaged"
                type="checkbox"
                [checked]="damaged()"
                (change)="damaged.set($any($event.target).checked)"
              />
              {{ i18n.t('deliveries.damageTick') }}
            </label>
            @if (damaged()) {
              <flie-delivery-damage-fields fieldId="delivery-damage" />
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('deliveries.save') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="choose(null)">
                {{ i18n.t('expenseReceipts.cancel') }}
              </button>
            </div>
          </form>
        </section>
      }

      <flie-purchase-outbox kind="deliveries" (settled)="load()" />

      <section class="card" aria-labelledby="delivery-orders-heading">
        <h2 id="delivery-orders-heading">{{ i18n.t('deliveries.expected') }}</h2>
        @if (known() && orders().length === 0) {
          <p class="muted">{{ i18n.t('deliveries.none') }}</p>
        }
        <ul class="rows">
          @for (order of orders(); track order.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ order.supplierName }}</span>
                <span class="row-meta">{{ about(order) }}</span>
                @for (line of order.lines; track $index) {
                  <span class="row-meta">{{ line.item }}: {{ progress(order, $index) }}</span>
                }
                @for (delivery of order.deliveries; track delivery.id) {
                  <span class="row-meta">{{ history(order, delivery) }}</span>
                  @if (delivery.mine && delivery.state === 'recorded' && !delivery.damaged) {
                    @if (reporting() === delivery.id) {
                      <flie-delivery-damage-form
                        [delivery]="delivery"
                        [supplier]="order.supplierName"
                        (done)="reported($event)"
                      />
                    } @else {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        (click)="reporting.set(delivery.id)"
                      >
                        {{ i18n.t('deliveries.damageReport') }}
                      </button>
                    }
                  }
                  @if (delivery.mine && delivery.state === 'recorded' && delivery.damaged) {
                    <flie-delivery-damage-photos
                      [delivery]="delivery.id"
                      [name]="order.supplierName"
                      [photos]="delivery.damagePhotos ?? []"
                      (changed)="load()"
                    />
                  }
                  @if (delivery.mine && delivery.state === 'recorded') {
                    @if (withdrawing() === delivery.id) {
                      <form class="form" (submit)="withdraw($event, delivery)">
                        <div class="field">
                          <label class="field-label" for="withdraw-reason">{{
                            i18n.t('deliveries.withdrawReason')
                          }}</label>
                          <input
                            id="withdraw-reason"
                            maxlength="300"
                            required
                            [value]="reason()"
                            (input)="reason.set(value($event))"
                          />
                        </div>
                        <button type="submit" class="btn btn-secondary" [disabled]="busy()">
                          {{ i18n.t('deliveries.withdrawConfirm') }}
                        </button>
                      </form>
                    } @else {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        (click)="startWithdrawing(delivery)"
                      >
                        {{ i18n.t('deliveries.withdraw') }}
                      </button>
                    }
                  }
                }
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-primary"
                  [attr.aria-label]="
                    i18n.t('deliveries.recordFor', { supplier: order.supplierName })
                  "
                  (click)="choose(order.id)"
                >
                  {{ i18n.t('deliveries.record') }}
                </button>
              </div>
            </li>
          }
        </ul>
      </section>
    </div>
  `,
})
export default class Deliveries implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  private readonly outbox = inject(Outbox);

  /** Bound from the `order` query parameter: the order to record a delivery for. */
  readonly order = input<string | undefined>(undefined);

  protected readonly orders = signal<readonly PurchaseOrder[]>([]);
  protected readonly known = signal(false);
  private readonly chosenId = signal<string | null>(null);
  protected readonly chosen = computed(
    () => this.orders().find((order) => order.id === this.chosenId()) ?? null,
  );
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly earliest = computed(() => shiftDays(this.today(), -366));
  protected readonly amounts = signal<readonly string[]>([]);
  protected readonly photo = signal<Blob | null>(null);
  protected readonly noteNumber = signal('');
  protected readonly note = signal('');
  protected readonly deliveredOn = signal(localToday(this.company.timeZone()));
  /** Damaged or incomplete (BC116, ADR 0225): sent as a report of its own after the delivery. */
  protected readonly damaged = signal(false);
  private readonly damage = viewChild(DeliveryDamageFields);
  protected readonly reporting = signal<string | null>(null);
  protected readonly withdrawing = signal<string | null>(null);
  protected readonly reason = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    this.chosenId.set(this.order() ?? null);
    void this.load();
  }

  async load(): Promise<void> {
    try {
      const { orders } = await this.api.get<{ orders: PurchaseOrder[] }>(`${ORDERS_PATH}/expected`);
      this.orders.set(orders);
      await this.cache.put('expected-orders', orders);
    } catch {
      const kept = await this.cache.get<PurchaseOrder[]>('expected-orders');
      if (kept !== undefined && this.orders().length === 0) this.orders.set(kept);
    } finally {
      this.known.set(true);
    }
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected kilobytes(bytes: number): string {
    return String(Math.max(1, Math.round(bytes / 1024)));
  }

  protected about(order: PurchaseOrder): string {
    return [
      order.worksiteLabel,
      order.workOrderTitle,
      order.reference,
      order.expectedOn === null
        ? null
        : this.i18n.t('purchases.expectedOn', {
            date: this.i18n.formatLocalDate(order.expectedOn),
          }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  protected progress(order: PurchaseOrder, index: number): string {
    const line = order.lines[index];
    if (line === undefined) return '';
    return this.i18n.t('deliveries.progress', {
      ordered: amountText(this.i18n, line.quantityThousandths, line.unit),
      received: amountText(this.i18n, receivedOf(order, index + 1), line.unit),
    });
  }

  protected history(order: PurchaseOrder, delivery: PurchaseDelivery): string {
    return deliveryLine(this.i18n, order, delivery);
  }

  protected choose(id: string | null): void {
    this.chosenId.set(id);
    this.amounts.set([]);
    this.photo.set(null);
    this.noteNumber.set('');
    this.note.set('');
    this.damaged.set(false);
    this.deliveredOn.set(this.today());
    this.message.set(null);
    if (id !== null) setTimeout(() => document.getElementById('delivery-line-0')?.focus(), 0);
  }

  protected setAmount(index: number, text: string): void {
    this.amounts.update((amounts) => {
      const next = [...amounts];
      next[index] = text;
      return next;
    });
  }

  /** Fills in what is still missing of each line, for a delivery that is complete. */
  protected everything(order: PurchaseOrder): void {
    const number = new Intl.NumberFormat('en', { maximumFractionDigits: 3, useGrouping: false });
    this.amounts.set(
      order.lines.map((line, index) =>
        number
          .format(Math.max(0, line.quantityThousandths - receivedOf(order, index + 1)) / 1000)
          .replace('.', ','),
      ),
    );
  }

  /** Resizes the photo here, as for work-order photos, before it waits on the phone. */
  protected async picked(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    try {
      this.photo.set(await resizeForUpload(file));
      this.message.set(null);
    } catch {
      this.say('expenseReceipts.photoUnreadable', true);
    }
  }

  private say(key: MessageKey, error: boolean): void {
    this.message.set({ text: this.i18n.t(key), error });
  }

  protected async submit(event: Event, order: PurchaseOrder): Promise<void> {
    event.preventDefault();
    const lines: { orderLine: number; quantityThousandths: number }[] = [];
    for (const index of order.lines.keys()) {
      const text = (this.amounts()[index] ?? '').trim();
      const quantity = /^0+(?:[.,]0*)?$/.test(text) ? 0 : parseQuantity(text);
      if (quantity === null) {
        this.say('deliveries.amountInvalid', true);
        document.getElementById(`delivery-line-${String(index)}`)?.focus();
        return;
      }
      lines.push({ orderLine: index + 1, quantityThousandths: quantity });
    }
    if (lines.every((line) => line.quantityThousandths === 0)) {
      this.say('deliveries.nothing', true);
      return;
    }
    const day = this.deliveredOn();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day > this.today() || day < this.earliest()) {
      this.say('deliveries.dateInvalid', true);
      return;
    }
    const held = this.outbox
      .actions()
      .filter(({ path }) => path.endsWith('/deliveries') || damagedDelivery(path) !== null);
    if (held.length >= DELIVERIES_WAITING_MAX) {
      this.say('deliveries.phoneFull', true);
      return;
    }
    const photo = this.photo();
    const damage = this.damaged() ? this.damage() : undefined;
    const id = crypto.randomUUID();
    this.busy.set(true);
    try {
      await this.outbox.add(
        deliveryPath(order.id),
        {
          id,
          deliveredOn: day,
          noteNumber: this.noteNumber().trim() || null,
          note: this.note().trim() || null,
          lines,
          ...(photo === null ? {} : { image: photo }),
        },
        { label: `${order.supplierName} · ${this.i18n.formatLocalDate(day)}` },
      );
      if (damage !== undefined) {
        const picture = damage.photo();
        await this.outbox.add(
          damagePath(id),
          {
            id: crypto.randomUUID(),
            foundOn: day,
            note: damage.note().trim() || null,
            ...(picture === null ? {} : { image: picture }),
          },
          { label: this.i18n.t('deliveries.damageLabel', { supplier: order.supplierName }) },
        );
      }
      this.choose(null);
      this.say('deliveries.saved', false);
      void this.outbox.sync();
    } catch {
      this.say('error.generic', true);
    } finally {
      this.busy.set(false);
    }
  }

  protected reported(kept: boolean): void {
    this.reporting.set(null);
    if (kept) this.say('deliveries.damageKept', false);
  }

  protected startWithdrawing(delivery: PurchaseDelivery): void {
    this.withdrawing.set(delivery.id);
    this.reason.set('');
    setTimeout(() => document.getElementById('withdraw-reason')?.focus(), 0);
  }

  protected async withdraw(event: Event, delivery: PurchaseDelivery): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    try {
      await this.api.send('POST', `/purchase-deliveries/${delivery.id}/withdrawal`, {
        reason: this.reason(),
      });
      this.withdrawing.set(null);
      this.say('deliveries.withdrawn', false);
      await this.load();
    } catch (error: unknown) {
      this.say(error instanceof ApiError ? error.messageKey() : 'error.generic', true);
    } finally {
      this.busy.set(false);
    }
  }
}

/** One delivery in a line: the day, the note's number, what came, and whether it still counts. */
export function deliveryLine(i18n: I18n, order: PurchaseOrder, delivery: PurchaseDelivery): string {
  const items = delivery.lines.flatMap((entry) => {
    const line = order.lines[entry.orderLine - 1];
    return line === undefined || entry.quantityThousandths === 0
      ? []
      : [lineText(i18n, { ...line, quantityThousandths: entry.quantityThousandths })];
  });
  const parts = [
    i18n.t('deliveries.on', { date: i18n.formatLocalDate(delivery.deliveredOn) }),
    delivery.noteNumber,
    items.join(', '),
    delivery.recordedByName,
    delivery.note,
    delivery.damaged === true ? i18n.t('deliveries.damaged') : null,
    delivery.state === 'withdrawn'
      ? i18n.t('deliveries.wasWithdrawn', { reason: delivery.withdrawnReason ?? '' })
      : null,
  ];
  return parts.filter((part) => part !== null && part !== '').join(' · ');
}
