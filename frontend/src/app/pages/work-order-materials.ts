import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { DeliveredMaterial, Material, MaterialUnit, WorkOrder } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CompanyProfile } from '../company/company.service';
import { Outbox, type OutboxAction } from '../offline/outbox';
import {
  canReverse,
  knownItems,
  MATERIAL_UNITS,
  parseQuantity,
  totals,
  type MaterialTotal,
} from './materials';

/**
 * Material used on one work order (E1, ADR 0026): what was booked, net of reversals, and a form
 * to book more. The assigned worker's bookings wait on the phone when offline and are sent in
 * order with their other actions; a reviewer books and reverses online. The ledger never edits a
 * row: a mistake is undone with **Undo**, which books the opposite quantity.
 */
@Component({
  selector: 'flie-work-order-materials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex-basis: 100%;
    }
    .totals,
    .rows,
    .waiting {
      list-style: none;
      padding: 0;
      margin: 0.25rem 0;
    }
    .rows li,
    .waiting li {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 0.75rem;
      align-items: center;
      margin-bottom: 0.375rem;
    }
    .reversed {
      text-decoration: line-through;
    }
    /* A touch target of at least 24 px, also with the longest labels at 320 px. */
    summary {
      min-height: 1.5rem;
      line-height: 1.5rem;
    }
    form {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    .amount {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 0.5rem;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
  `,
  template: `
    <section [attr.aria-label]="i18n.t('materials.title')">
      <p class="small">
        <strong>{{ i18n.t('materials.title') }}</strong>
        @if (sums().length === 0 && waiting().length === 0) {
          · <span class="muted">{{ i18n.t('materials.none') }}</span>
        }
      </p>
      @if (sums().length > 0) {
        <ul class="totals small">
          @for (total of sums(); track total.item + total.unit) {
            <li>{{ amount(total) }} · {{ total.item }}</li>
          }
        </ul>
      }
      @if (waiting().length > 0) {
        <ul class="waiting small" [attr.aria-label]="i18n.t('materials.waitingLabel')">
          @for (action of waiting(); track action.id) {
            <li>
              <span>{{ describe(action) }}</span>
              @if (action.state === 'rejected') {
                <span class="notice notice-error" role="alert">{{ refusal(action) }}</span>
                @if (action.reason !== 'mutation-reused') {
                  <button type="button" class="btn btn-secondary" (click)="retry(action)">
                    {{ i18n.t('materials.retry') }}
                  </button>
                }
                <button type="button" class="btn btn-secondary" (click)="discard(action)">
                  {{ i18n.t('materials.discard') }}
                </button>
              } @else {
                <span class="badge">{{ i18n.t('materials.waiting') }}</span>
              }
            </li>
          }
        </ul>
      }
      @if (rows().length > 0) {
        <details>
          <summary class="small">{{ i18n.t('materials.rows', { count: rows().length }) }}</summary>
          <ul class="rows small">
            @for (row of rows(); track row.id) {
              <li>
                <span [class.reversed]="row.reversedById !== null">
                  {{ signedAmount(row) }} · {{ row.item }}
                </span>
                <span class="muted">
                  {{
                    i18n.t(row.reversesId === null ? 'materials.bookedBy' : 'materials.undoneBy', {
                      name: row.bookedByName,
                      time: when(row.bookedAt),
                    })
                  }}
                </span>
                @if (canBook() && mayReverse(row)) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('materials.undoLabel', { item: row.item })"
                    (click)="reverse(row)"
                  >
                    {{ i18n.t('materials.undo') }}
                  </button>
                }
              </li>
            }
          </ul>
        </details>
      }
      @if (message(); as m) {
        <p class="small" [class.notice]="m.error" [class.notice-error]="m.error" role="status">
          {{ m.text }}
        </p>
      }
      @if (canBook()) {
        @if (open()) {
          @if (offered().length > 0) {
            <div class="delivered small">
              <p [id]="listId() + '-delivered'">{{ i18n.t('materials.delivered') }}</p>
              <ul class="rows" [attr.aria-labelledby]="listId() + '-delivered'">
                @for (line of offered(); track line.bookingId) {
                  <li>
                    <span>{{ amount(line) }} · {{ line.item }}</span>
                    <span class="muted">
                      {{ line.supplierName }}, {{ i18n.formatLocalDate(line.deliveredOn) }}
                      @if (bookedAlready(line); as booked) {
                        · {{ i18n.t('materials.deliveredBooked', { amount: booked }) }}
                      }
                    </span>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="i18n.t('materials.takeOverLabel', { item: line.item })"
                      [attr.aria-pressed]="taken()?.bookingId === line.bookingId"
                      (click)="takeOver(line)"
                    >
                      {{ i18n.t('materials.takeOver') }}
                    </button>
                  </li>
                }
              </ul>
            </div>
          }
          <form (submit)="book($event)">
            <label>
              <span class="small">{{ i18n.t('materials.item') }}</span>
              <input
                type="text"
                name="item"
                maxlength="80"
                autocomplete="off"
                [attr.list]="listId()"
                [value]="item()"
                (input)="typeItem(value($event))"
              />
              <datalist [id]="listId()">
                @for (known of known(); track known) {
                  <option [value]="known"></option>
                }
              </datalist>
            </label>
            <div class="amount">
              <label>
                <span class="small">{{ i18n.t('materials.quantity') }}</span>
                <input
                  type="text"
                  name="quantity"
                  [id]="listId() + '-quantity'"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="quantity()"
                  (input)="quantity.set(value($event))"
                />
              </label>
              <label>
                <span class="small">{{ i18n.t('materials.unit') }}</span>
                <select name="unit" (change)="unit.set(asUnit($event))">
                  @for (choice of units; track choice) {
                    <option [value]="choice" [selected]="choice === unit()">
                      {{ i18n.t(unitKey(choice)) }}
                    </option>
                  }
                </select>
              </label>
            </div>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('materials.book') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="cancel()">
                {{ i18n.t('materials.cancel') }}
              </button>
            </div>
          </form>
        } @else {
          <button type="button" class="btn btn-secondary" (click)="start()">
            {{ i18n.t('materials.add') }}
          </button>
        }
      }
    </section>
  `,
})
export class WorkOrderMaterials implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly outbox = inject(Outbox);
  private readonly company = inject(CompanyProfile);
  readonly order = input.required<WorkOrder>();
  /** Whether booking is offered here; the server checks the order's state and the person. */
  readonly canBook = input(false);
  /** A supervisor or administrator: books online and may undo anyone's row. */
  readonly reviewer = input(false);

  protected readonly units = MATERIAL_UNITS;
  protected readonly rows = signal<Material[]>([]);
  protected readonly open = signal(false);
  protected readonly busy = signal(false);
  protected readonly item = signal('');
  protected readonly quantity = signal('');
  protected readonly unit = signal<MaterialUnit>('piece');
  /** What arrived for this order, read when the form opens; empty offline and without orders. */
  private readonly delivered = signal<readonly DeliveredMaterial[]>([]);
  /** The delivered line the form was filled in from. */
  protected readonly taken = signal<DeliveredMaterial | null>(null);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly sums = computed(() => totals(this.rows()));
  protected readonly known = computed(() => knownItems(this.rows()));
  protected readonly listId = computed(() => `materials-${this.order().id}`);
  private readonly path = computed(() => `/work-orders/${this.order().id}/materials`);
  /** This order's bookings still on the phone, waiting or refused. */
  protected readonly waiting = computed(() =>
    this.outbox.actions().filter((action) => action.path === this.path()),
  );
  /** Delivered lines not taken over yet, neither in the ledger nor waiting on this phone. */
  protected readonly offered = computed(() => {
    const used = new Set([
      ...this.rows().map((row) => row.id),
      ...this.waiting().map((action) => action.id),
    ]);
    return this.delivered().filter((line) => !used.has(line.bookingId));
  });

  constructor() {
    // Read the ledger again once a booking that was waiting has been confirmed.
    let before = 0;
    effect(() => {
      const pending = this.waiting().filter((action) => action.state === 'pending').length;
      if (pending < before) void untracked(() => this.load());
      before = pending;
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.load();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  /** The connection often returns in steps, so a failed send is tried again a few times. */
  private readonly onOnline = (): void => {
    void this.sendWaiting(3);
  };

  private async sendWaiting(attemptsLeft: number): Promise<void> {
    if (!this.waiting().some((action) => action.state === 'pending')) return;
    const outcome = await this.outbox.sync();
    if (outcome === 'offline' && attemptsLeft > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.sendWaiting(attemptsLeft - 1),
        (4 - attemptsLeft) * 3000,
      );
    }
  }

  async load(): Promise<void> {
    try {
      const answer = await this.api.get<{ materials: Material[] }>(this.path());
      this.rows.set(answer.materials);
    } catch {
      // Offline: keep what was shown; waiting bookings stay listed from the phone.
    }
  }

  protected start(): void {
    this.open.set(true);
    void this.loadDelivered();
  }

  protected cancel(): void {
    this.open.set(false);
    this.taken.set(null);
  }

  private async loadDelivered(): Promise<void> {
    try {
      const answer = await this.api.get<{ lines: DeliveredMaterial[] }>(
        `/work-orders/${this.order().id}/deliveries`,
      );
      this.delivered.set(answer.lines);
    } catch {
      // Offline: material is typed as before.
    }
  }

  /** Fills in the form from a delivered line; the person lowers the quantity when less was used. */
  protected takeOver(line: DeliveredMaterial): void {
    this.taken.set(line);
    this.item.set(line.item);
    this.quantity.set(String(line.quantityThousandths / 1000).replace('.', ','));
    this.unit.set(line.unit);
    document.getElementById(`${this.listId()}-quantity`)?.focus();
  }

  /** Another item is another booking: the delivered line stays on offer. */
  protected typeItem(text: string): void {
    this.item.set(text);
    this.taken.set(null);
  }

  /** What stands on the order of the same item and unit, perhaps typed by hand before. */
  protected bookedAlready(line: DeliveredMaterial): string | null {
    const item = line.item.toLocaleLowerCase();
    const total = this.sums().find(
      (sum) => sum.unit === line.unit && sum.item.toLocaleLowerCase() === item,
    );
    return total === undefined ? null : this.amount(total);
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected asUnit(event: Event): MaterialUnit {
    const chosen = (event.target as HTMLSelectElement).value;
    return MATERIAL_UNITS.find((unit) => unit === chosen) ?? 'piece';
  }

  protected unitKey(unit: MaterialUnit): MessageKey {
    return `materials.unit.${unit}` as MessageKey;
  }

  private format(thousandths: number, unit: MaterialUnit): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    return `${number.format(thousandths / 1000)} ${this.i18n.t(this.unitKey(unit))}`;
  }

  /** When a row was booked, in the company's time zone. */
  protected when(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected amount(total: Omit<MaterialTotal, 'item'>): string {
    return this.format(total.quantityThousandths, total.unit);
  }

  protected signedAmount(row: Material): string {
    const text = this.format(Math.abs(row.quantityThousandths), row.unit);
    return row.quantityThousandths < 0 ? `− ${text}` : text;
  }

  protected describe(action: OutboxAction): string {
    const quantity = action.body['quantityThousandths'];
    const unit = MATERIAL_UNITS.find((choice) => choice === action.body['unit']) ?? 'piece';
    const item = action.body['item'];
    return typeof quantity === 'number' && typeof item === 'string'
      ? `${this.format(quantity, unit)} · ${item}`
      : this.i18n.t('materials.title');
  }

  protected refusal(action: OutboxAction): string {
    const reason = action.reason ?? '';
    return ['not-bookable', 'too-many-materials', 'worker-inactive', 'mutation-reused'].includes(
      reason,
    )
      ? this.i18n.t(`materials.refused.${reason}` as MessageKey)
      : this.i18n.t('materials.refused.other');
  }

  protected mayReverse(row: Material): boolean {
    return canReverse(row, this.reviewer());
  }

  protected async book(event: Event): Promise<void> {
    event.preventDefault();
    const item = this.item().trim().replace(/\s+/g, ' ');
    const quantityThousandths = parseQuantity(this.quantity());
    if (item === '' || quantityThousandths === null) {
      this.message.set({
        text: this.i18n.t(item === '' ? 'materials.itemMissing' : 'materials.quantityInvalid'),
        error: true,
      });
      return;
    }
    const id = this.taken()?.bookingId ?? crypto.randomUUID();
    const body = { id, item, quantityThousandths, unit: this.unit() };
    this.busy.set(true);
    try {
      if (this.reviewer()) {
        await this.api.send('POST', this.path(), body);
        await this.load();
      } else {
        // The worker's booking waits on the phone and goes in order after their other actions.
        await this.outbox.add(this.path(), body);
        void this.outbox.sync();
      }
      this.item.set('');
      this.quantity.set('');
      this.taken.set(null);
      this.open.set(false);
      this.message.set({ text: this.i18n.t('materials.booked'), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  /** Undo books the opposite quantity; it needs a connection. */
  protected async reverse(row: Material): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('POST', this.path(), { id: crypto.randomUUID(), reverses: row.id });
      await this.load();
      this.message.set({ text: this.i18n.t('materials.undone', { item: row.item }), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  /**
   * Sends a refused booking again, after the reason was dealt with. It keeps its id: nothing was
   * stored under it, and a delivered line must still count once.
   */
  protected async retry(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
    await this.outbox.add(this.path(), { ...action.body, id: action.id });
    void this.outbox.sync();
  }

  protected async discard(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
  }

  private failure(error: unknown): string {
    if (error instanceof ApiError && error.status === 0) return this.i18n.t('materials.offline');
    if (error instanceof ApiError && error.reason !== null) {
      // Someone else took the delivered line over meanwhile: show their booking.
      if (error.reason === 'mutation-reused') void this.load();
      const known = [
        'not-bookable',
        'too-many-materials',
        'already-reversed',
        'not-reversible',
        'mutation-reused',
      ];
      if (known.includes(error.reason))
        return this.i18n.t(`materials.refused.${error.reason}` as MessageKey);
    }
    return this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }
}
