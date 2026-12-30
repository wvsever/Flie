import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type {
  MaterialUnit,
  PurchaseOrder,
  PurchaseRequest,
  WorkOrder,
  Worksite,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Outbox } from '../offline/outbox';
import { parseEuroCents } from '../shared/expense-receipts';
import { afterPaint } from '../shared/focus';
import { orderedOf, ORDERS_PATH, REQUESTS_PATH } from '../shared/purchases';
import { localToday, shiftDays } from '../shared/today';
import { BankruptcyWarning, readBankruptParties, type BankruptParties } from './bankruptcy-warning';
import { MATERIAL_UNITS, parseQuantity } from './materials';

/** The most lines the server takes on one request or order. */
const LINES_MAX = 30;

interface DraftLine {
  readonly key: number;
  readonly item: string;
  readonly quantity: string;
  readonly unit: MaterialUnit;
  readonly price: string;
  readonly requestLine: number | null;
}

/** A quantity as the field takes it: a comma, and no spaces between the thousands. */
const quantityField = (thousandths: number): string => String(thousandths / 1000).replace('.', ',');

/**
 * Asking for material, or recording the order placed for it (BC13, ADR 0086). A request waits on
 * the phone and goes when there is a signal, since it is made on site; an order is the office's
 * and is sent at once, so its answer is seen.
 */
@Component({
  selector: 'flie-purchase-form',
  imports: [BankruptcyWarning],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
  `,
  template: `
    <form class="form" (submit)="submit($event)">
      @if (again() !== null) {
        <p class="notice" role="note">{{ i18n.t('purchases.againHint') }}</p>
      }
      @if (request() === null) {
        <div class="field">
          <label class="field-label" [for]="id('site')">{{ i18n.t('expenseReceipts.site') }}</label>
          <select [id]="id('site')" (change)="pickSite(value($event))">
            @for (site of sites(); track site.id) {
              <option [value]="site.id" [selected]="site.id === siteId()">{{ site.label }}</option>
            }
          </select>
        </div>
        @if (workOrders().length > 0) {
          <div class="field">
            <label class="field-label" [for]="id('work-order')">{{
              i18n.t('expenseReceipts.workOrder')
            }}</label>
            <select [id]="id('work-order')" (change)="workOrderId.set(value($event) || null)">
              <option value="" [selected]="workOrderId() === null">
                {{ i18n.t('expenseReceipts.noWorkOrder') }}
              </option>
              @for (order of workOrders(); track order.id) {
                <option [value]="order.id" [selected]="order.id === workOrderId()">
                  {{ order.title }}
                </option>
              }
            </select>
          </div>
        }
      }
      @if (ordering()) {
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="id('supplier')">{{
              i18n.t('purchases.supplier')
            }}</label>
            <input
              [id]="id('supplier')"
              maxlength="120"
              required
              autocomplete="off"
              [attr.list]="id('suppliers')"
              [value]="supplierName()"
              (input)="pickSupplier(value($event))"
            />
            <datalist [id]="id('suppliers')">
              @for (supplier of suppliers(); track supplier.name) {
                <option [value]="supplier.name"></option>
              }
            </datalist>
          </div>
          <div class="field grow">
            <label class="field-label" [for]="id('number')">{{
              i18n.t('purchases.supplierNumber')
            }}</label>
            <input
              [id]="id('number')"
              maxlength="20"
              autocomplete="off"
              [value]="supplierNumber()"
              (input)="supplierNumber.set(value($event))"
            />
          </div>
        </div>
        <flie-bankruptcy-warning
          side="deal"
          [companyNumber]="supplierNumber().trim() || null"
          [name]="supplierName()"
          [known]="bankrupt()"
        />
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="id('reference')">{{
              i18n.t('purchases.reference')
            }}</label>
            <input
              [id]="id('reference')"
              maxlength="60"
              autocomplete="off"
              [value]="reference()"
              (input)="reference.set(value($event))"
            />
          </div>
          <div class="field grow">
            <label class="field-label" [for]="id('ordered-on')">{{
              i18n.t('purchases.orderedOnLabel')
            }}</label>
            <input
              [id]="id('ordered-on')"
              type="date"
              required
              [min]="earliest()"
              [max]="today()"
              [value]="orderedOn()"
              (input)="orderedOn.set(value($event))"
            />
          </div>
        </div>
      }
      <div class="field">
        <label class="field-label" [for]="id('day')">{{
          i18n.t(ordering() ? 'purchases.expectedOnLabel' : 'purchases.neededOnLabel')
        }}</label>
        <input [id]="id('day')" type="date" [value]="day()" (input)="day.set(value($event))" />
      </div>

      @for (line of lines(); track line.key) {
        <fieldset>
          <legend class="small">{{ i18n.t('purchases.line', { number: $index + 1 }) }}</legend>
          <div class="field">
            <label class="field-label" [for]="id('item-' + line.key)">{{
              i18n.t('materials.item')
            }}</label>
            <input
              [id]="id('item-' + line.key)"
              maxlength="80"
              autocomplete="off"
              [value]="line.item"
              (input)="change(line.key, { item: value($event) })"
            />
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" [for]="id('quantity-' + line.key)">{{
                i18n.t('materials.quantity')
              }}</label>
              <input
                [id]="id('quantity-' + line.key)"
                inputmode="decimal"
                autocomplete="off"
                [value]="line.quantity"
                (input)="change(line.key, { quantity: value($event) })"
              />
            </div>
            <div class="field grow">
              <label class="field-label" [for]="id('unit-' + line.key)">{{
                i18n.t('materials.unit')
              }}</label>
              <select
                [id]="id('unit-' + line.key)"
                (change)="change(line.key, { unit: asUnit(value($event)) })"
              >
                @for (unit of units; track unit) {
                  <option [value]="unit" [selected]="unit === line.unit">
                    {{ i18n.t(unitKey(unit)) }}
                  </option>
                }
              </select>
            </div>
            @if (ordering()) {
              <div class="field grow">
                <label class="field-label" [for]="id('price-' + line.key)">{{
                  i18n.t('purchases.unitPrice')
                }}</label>
                <input
                  [id]="id('price-' + line.key)"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="line.price"
                  (input)="change(line.key, { price: value($event) })"
                />
              </div>
            }
          </div>
          @if (lines().length > 1) {
            <button type="button" class="btn btn-secondary" (click)="removeLine(line.key)">
              {{ i18n.t('purchases.removeLine', { number: $index + 1 }) }}
            </button>
          }
        </fieldset>
      }
      @if (lines().length < linesMax) {
        <button type="button" class="btn btn-secondary" (click)="addLine()">
          {{ i18n.t('purchases.addLine') }}
        </button>
      }

      @if (!ordering()) {
        <div class="field">
          <label class="field-label" [for]="id('note')">{{ i18n.t('expenseReceipts.note') }}</label>
          <input
            [id]="id('note')"
            maxlength="300"
            [value]="note()"
            (input)="note.set(value($event))"
          />
        </div>
      } @else if (request() !== null) {
        <label class="check">
          <input
            type="checkbox"
            [checked]="completes()"
            (change)="completes.set($any($event.target).checked)"
          />
          {{ i18n.t('purchases.completes') }}
        </label>
      }
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
      <div class="row-actions">
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t(ordering() ? 'purchases.saveOrder' : 'purchases.ask') }}
        </button>
        @if (ordering()) {
          <button type="button" class="btn btn-secondary" (click)="cancelled.emit()">
            {{ i18n.t('expenseReceipts.cancel') }}
          </button>
        }
      </div>
    </form>
  `,
})
export class PurchaseForm implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly outbox = inject(Outbox);
  private readonly company = inject(CompanyProfile);

  /** Records an order; otherwise asks for material. */
  readonly ordering = input(false);
  /** The request the order answers, if any. */
  readonly request = input<PurchaseRequest | null>(null);
  /** An earlier order that a new one starts from, if any. */
  readonly again = input<PurchaseOrder | null>(null);
  readonly sites = input<readonly Worksite[]>([]);
  /** Earlier orders: the suppliers to suggest, and what was ordered of the request already. */
  readonly orders = input<readonly PurchaseOrder[]>([]);
  readonly saved = output();
  readonly cancelled = output();

  protected readonly units = MATERIAL_UNITS;
  protected readonly linesMax = LINES_MAX;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly earliest = computed(() => shiftDays(this.today(), -366));
  private readonly chosenSite = signal<string | null>(null);
  protected readonly siteId = computed(() => this.chosenSite() ?? this.sites()[0]?.id ?? null);
  protected readonly workOrders = signal<readonly WorkOrder[]>([]);
  protected readonly workOrderId = signal<string | null>(null);
  protected readonly supplierName = signal('');
  protected readonly supplierNumber = signal('');
  protected readonly reference = signal('');
  protected readonly orderedOn = signal(localToday(this.company.timeZone()));
  protected readonly day = signal('');
  protected readonly note = signal('');
  protected readonly completes = signal(true);
  protected readonly lines = signal<readonly DraftLine[]>([]);
  protected readonly bankrupt = signal<BankruptParties | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** Chosen once per form, so sending the same order again after a lost answer is a replay. */
  private orderId = crypto.randomUUID() as string;
  private nextKey = 1;

  protected readonly suppliers = computed(() => {
    const byName = new Map<string, string | null>();
    for (const order of this.orders())
      byName.set(order.supplierName, byName.get(order.supplierName) ?? order.supplierNumber);
    return [...byName].map(([name, number]) => ({ name, number }));
  });

  ngOnInit(): void {
    if (this.ordering())
      void readBankruptParties(this.api).then((parties) => {
        this.bankrupt.set(parties);
      });
    const request = this.request();
    if (request === null) {
      const again = this.again();
      if (again === null) this.addLine();
      else this.startFrom(again);
      const site = this.siteId();
      if (site !== null) void this.loadWorkOrders(site);
      return;
    }
    // What was not ordered yet of each line; a line ordered in full is left out.
    this.lines.set(
      request.lines.flatMap((line, index) => {
        const left = line.quantityThousandths - orderedOf(request, index + 1, this.orders());
        return left <= 0
          ? []
          : [
              {
                key: this.nextKey++,
                item: line.item,
                quantity: quantityField(left),
                unit: line.unit,
                price: '',
                requestLine: index + 1,
              },
            ];
      }),
    );
    if (this.lines().length === 0) this.addLine();
    this.day.set(
      request.neededOn !== null && request.neededOn >= this.today() ? request.neededOn : '',
    );
  }

  /**
   * The supplier, site and lines of an earlier order. Its reference, days and work order belong to
   * that order and stay empty.
   */
  private startFrom(order: PurchaseOrder): void {
    if (this.sites().some((site) => site.id === order.worksiteId))
      this.chosenSite.set(order.worksiteId);
    this.supplierName.set(order.supplierName);
    this.supplierNumber.set(order.supplierNumber ?? '');
    this.lines.set(
      order.lines.map((line) => ({
        key: this.nextKey++,
        item: line.item,
        quantity: quantityField(line.quantityThousandths),
        unit: line.unit,
        price:
          line.unitPriceCents === null
            ? ''
            : (line.unitPriceCents / 100).toFixed(2).replace('.', ','),
        requestLine: null,
      })),
    );
    this.focusLine(this.lines()[0]);
  }

  /**
   * Puts the lines of an earlier request in the form, below what is typed already. The earlier
   * site is only taken over by a form that was still empty.
   */
  askAgain(request: PurchaseRequest): void {
    const typed = this.lines().filter((line) => line.item.trim() !== '' || line.quantity !== '');
    if (
      typed.length === 0 &&
      request.worksiteId !== this.siteId() &&
      this.sites().some((site) => site.id === request.worksiteId)
    )
      this.pickSite(request.worksiteId);
    const added = request.lines.map((line) => ({
      key: this.nextKey++,
      item: line.item,
      quantity: quantityField(line.quantityThousandths),
      unit: line.unit,
      price: '',
      requestLine: null,
    }));
    if (typed.length + added.length > LINES_MAX) {
      this.say('purchases.againTooMany', true);
      return;
    }
    this.lines.set([...typed, ...added]);
    this.say('purchases.againAsked', false);
    this.focusLine(added[0]);
  }

  private focusLine(line: DraftLine | undefined): void {
    if (line === undefined) return;
    afterPaint(() => document.getElementById(this.id(`quantity-${String(line.key)}`))?.focus());
  }

  /** Two forms can be on the page: the request form and an order's. */
  protected id(name: string): string {
    return `${this.ordering() ? 'order' : 'request'}-${name}`;
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected asUnit(value: string): MaterialUnit {
    return MATERIAL_UNITS.find((unit) => unit === value) ?? 'piece';
  }

  protected unitKey(unit: MaterialUnit): MessageKey {
    return `materials.unit.${unit}` as MessageKey;
  }

  protected pickSite(id: string): void {
    this.chosenSite.set(id);
    this.workOrderId.set(null);
    void this.loadWorkOrders(id);
  }

  /** The site's open work orders, when they can be read; without a signal the field is left out. */
  private async loadWorkOrders(siteId: string): Promise<void> {
    this.workOrders.set([]);
    try {
      const { workOrders } = await this.api.get<{ workOrders: WorkOrder[] }>(
        `/worksites/${siteId}/work-orders`,
      );
      if (this.siteId() === siteId)
        this.workOrders.set(workOrders.filter((order) => order.state !== 'accepted'));
    } catch {
      // The request can do without a work order.
    }
  }

  protected pickSupplier(name: string): void {
    this.supplierName.set(name);
    const known = this.suppliers().find((supplier) => supplier.name === name);
    if (known?.number) this.supplierNumber.set(known.number);
  }

  protected addLine(): void {
    this.lines.update((lines) => [
      ...lines,
      {
        key: this.nextKey++,
        item: '',
        quantity: '',
        unit: 'piece',
        price: '',
        requestLine: null,
      },
    ]);
  }

  protected removeLine(key: number): void {
    this.lines.update((lines) => lines.filter((line) => line.key !== key));
  }

  protected change(key: number, change: Partial<DraftLine>): void {
    this.lines.update((lines) =>
      lines.map((line) => (line.key === key ? { ...line, ...change } : line)),
    );
  }

  private say(key: MessageKey, error: boolean): void {
    this.message.set({ text: this.i18n.t(key), error });
  }

  /** The lines as sent, or null after pointing at the first one that is wrong. */
  private readLines(): Record<string, unknown>[] | null {
    const lines: Record<string, unknown>[] = [];
    for (const line of this.lines()) {
      const wrong = (field: string, key: MessageKey): null => {
        this.say(key, true);
        document.getElementById(this.id(`${field}-${String(line.key)}`))?.focus();
        return null;
      };
      const item = line.item.trim().replace(/\s+/g, ' ');
      if (item === '') return wrong('item', 'materials.itemMissing');
      const quantityThousandths = parseQuantity(line.quantity);
      if (quantityThousandths === null) return wrong('quantity', 'materials.quantityInvalid');
      const base = { item, quantityThousandths, unit: line.unit };
      if (!this.ordering()) {
        lines.push(base);
        continue;
      }
      const unitPriceCents = line.price.trim() === '' ? null : parseEuroCents(line.price);
      if (line.price.trim() !== '' && unitPriceCents === null)
        return wrong('price', 'expenseReceipts.amountInvalid');
      lines.push({ ...base, unitPriceCents, requestLine: line.requestLine });
    }
    return lines;
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const lines = this.readLines();
    if (lines === null) return;
    if (this.request() === null && this.siteId() === null) {
      this.say('purchases.noSite', true);
      return;
    }
    this.busy.set(true);
    try {
      await (this.ordering() ? this.sendOrder(lines) : this.sendRequest(lines));
    } catch (error: unknown) {
      const own =
        error instanceof ApiError && error.reason === 'check-digits'
          ? 'purchases.numberInvalid'
          : error instanceof ApiError && error.reason === 'version-mismatch'
            ? 'purchases.changedMeanwhile'
            : null;
      this.say(own ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'), true);
    } finally {
      this.busy.set(false);
    }
  }

  private async sendRequest(lines: Record<string, unknown>[]): Promise<void> {
    const site = this.sites().find((candidate) => candidate.id === this.siteId());
    const first = this.lines()[0]?.item ?? '';
    await this.outbox.add(
      REQUESTS_PATH,
      {
        id: crypto.randomUUID(),
        worksiteId: this.siteId(),
        workOrderId: this.workOrderId(),
        neededOn: this.day() || null,
        note: this.note().trim() || null,
        lines,
      },
      { label: `${site?.label ?? ''} · ${first}` },
    );
    this.lines.set([]);
    this.addLine();
    this.day.set('');
    this.note.set('');
    this.workOrderId.set(null);
    this.say('purchases.asked', false);
    void this.outbox.sync();
    this.saved.emit();
  }

  private async sendOrder(lines: Record<string, unknown>[]): Promise<void> {
    const request = this.request();
    await this.api.send('POST', ORDERS_PATH, {
      id: this.orderId,
      ...(request === null
        ? { worksiteId: this.siteId(), workOrderId: this.workOrderId() }
        : {
            requestId: request.id,
            requestVersion: request.version,
            completesRequest: this.completes(),
          }),
      supplierName: this.supplierName(),
      supplierNumber: this.supplierNumber().trim() || null,
      reference: this.reference().trim() || null,
      orderedOn: this.orderedOn(),
      expectedOn: this.day() || null,
      lines,
    });
    this.orderId = crypto.randomUUID();
    this.saved.emit();
  }
}
