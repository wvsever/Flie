import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import type { InvoiceOverview } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { hoursAndMinutes } from '../shared/payroll';
import { formatQuantity, unbilledMinutes, unitKey } from './invoice-rules';
import {
  materialKey,
  orderKey,
  severalLines,
  weekKey,
  type OpenMaterial,
  type OpenOrder,
  type OpenWeek,
  type SeveralLine,
} from './invoice-several-rules';

/**
 * Adds several weeks, materials and work orders to a draft at once (BC96, ADR 0227). The office
 * types the hours and prices; what stays empty is not added.
 */
@Component({
  selector: 'flie-invoice-several',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      display: grid;
      gap: 0.75rem;
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    fieldset p {
      margin: 0;
    }
  `,
  template: `
    <section class="card" aria-labelledby="several-heading">
      <h2 id="several-heading">{{ i18n.t('invoiceSeveral.title') }}</h2>
      <p class="small muted">{{ i18n.t('invoiceSeveral.hint') }}</p>
      <form class="form" (submit)="submit($event)">
        @if (weeks().length > 0) {
          <fieldset>
            <legend class="field-label">{{ i18n.t('invoiceSeveral.weeks') }}</legend>
            <p class="small muted">{{ i18n.t('invoiceSeveral.weeksHint') }}</p>
            <div class="field">
              <label class="field-label" for="several-rate">{{
                i18n.t('invoiceSeveral.rate')
              }}</label>
              <input
                id="several-rate"
                inputmode="decimal"
                autocomplete="off"
                [value]="rate()"
                [attr.aria-invalid]="wrong() === 'rate' ? true : null"
                (input)="setRate($any($event.target).value)"
              />
            </div>
            @for (week of weeks(); track weekKey(week)) {
              <div class="field">
                <label class="field-label" [attr.for]="'several-' + weekKey(week)">
                  {{ week.workerName }} · {{ i18n.formatLocalDate(week.weekStart) }} ·
                  {{ i18n.t('invoices.unbilled', { hours: hours(week) }) }}
                </label>
                <input
                  [id]="'several-' + weekKey(week)"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="typed().get(weekKey(week)) ?? ''"
                  [attr.aria-invalid]="wrong() === weekKey(week) ? true : null"
                  (input)="type(weekKey(week), $any($event.target).value)"
                />
              </div>
            }
            <p>
              <button type="button" class="btn btn-secondary" (click)="fillHours()">
                {{ i18n.t('invoiceSeveral.fill') }}
              </button>
            </p>
          </fieldset>
        }
        @if (materials().length > 0) {
          <fieldset>
            <legend class="field-label">{{ i18n.t('invoiceSeveral.materials') }}</legend>
            @for (material of materials(); track material.id) {
              <div class="field">
                <label class="field-label" [attr.for]="'several-' + materialKey(material)">
                  {{ material.item }} · {{ quantity(material) }} · {{ material.workOrderTitle }}
                </label>
                <input
                  [id]="'several-' + materialKey(material)"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="typed().get(materialKey(material)) ?? ''"
                  [attr.aria-invalid]="wrong() === materialKey(material) ? true : null"
                  (input)="type(materialKey(material), $any($event.target).value)"
                />
              </div>
            }
          </fieldset>
        }
        @if (orders().length > 0) {
          <fieldset>
            <legend class="field-label">{{ i18n.t('invoiceSeveral.orders') }}</legend>
            <p class="small muted">{{ i18n.t('invoiceSeveral.ordersHint') }}</p>
            @for (order of orders(); track order.id) {
              <div class="field">
                <label class="field-label" [attr.for]="'several-' + orderKey(order)">
                  {{ order.title }} · {{ i18n.formatLocalDate(order.plannedOn) }}
                </label>
                <input
                  [id]="'several-' + orderKey(order)"
                  inputmode="decimal"
                  autocomplete="off"
                  [value]="typed().get(orderKey(order)) ?? ''"
                  [attr.aria-invalid]="wrong() === orderKey(order) ? true : null"
                  (input)="type(orderKey(order), $any($event.target).value)"
                />
              </div>
            }
          </fieldset>
        }
        <div class="field">
          <label class="field-label" for="several-tax">{{ i18n.t('invoiceSeveral.tax') }}</label>
          <select id="several-tax" name="severalTax">
            @for (code of codes(); track code.id) {
              <option [value]="code.id">{{ code.label }}</option>
            }
          </select>
        </div>
        @if (refused(); as refused) {
          <p class="notice notice-error" role="alert">{{ i18n.t(refused) }}</p>
        }
        <p>
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('invoiceSeveral.add') }}
          </button>
        </p>
      </form>
    </section>
  `,
})
export class InvoiceSeveral {
  protected readonly i18n = inject(I18n);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly weeks = input.required<readonly OpenWeek[]>();
  readonly materials = input.required<readonly OpenMaterial[]>();
  readonly orders = input.required<readonly OpenOrder[]>();
  readonly codes = input.required<InvoiceOverview['taxCodes']>();
  readonly existing = input.required<number>();
  readonly busy = input.required<boolean>();
  /** Adds the lines in order and says how many the server took; it stops at the first refusal. */
  readonly add = input.required<(lines: readonly SeveralLine[]) => Promise<number>>();

  protected readonly weekKey = weekKey;
  protected readonly materialKey = materialKey;
  protected readonly orderKey = orderKey;
  protected readonly typed = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly rate = signal('');
  private readonly problem = signal<{ refused: MessageKey; field: string } | null>(null);
  protected readonly refused = computed(() => this.problem()?.refused ?? null);
  protected readonly wrong = computed(() => this.problem()?.field ?? '');

  protected hours(week: OpenWeek): string {
    return hoursAndMinutes(unbilledMinutes(week));
  }

  protected quantity(material: OpenMaterial): string {
    const key = unitKey(material.unit);
    return `${formatQuantity(material.quantityThousandths, this.i18n.locale())} ${key === null ? material.unit : this.i18n.t(key)}`;
  }

  protected setRate(value: string): void {
    this.problem.set(null);
    this.rate.set(value);
  }

  protected type(key: string, value: string): void {
    this.problem.set(null);
    this.typed.update((typed) => new Map(typed).set(key, value));
  }

  /** Every hour left; the office still lowers a week that holds hours of another project. */
  protected fillHours(): void {
    this.problem.set(null);
    this.typed.update(
      (typed) =>
        new Map([
          ...typed,
          ...this.weeks().map((week): [string, string] => [weekKey(week), this.hours(week)]),
        ]),
    );
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const taxCodeId = new FormData(event.target as HTMLFormElement).get('severalTax');
    const lines = severalLines({
      weeks: this.weeks(),
      materials: this.materials(),
      orders: this.orders(),
      typed: this.typed(),
      rate: this.rate(),
      taxCodeId: typeof taxCodeId === 'string' ? taxCodeId : '',
      existing: this.existing(),
      describeWeek: (weekStart) =>
        this.i18n.t('invoices.labourOf', { date: this.i18n.formatLocalDate(weekStart) }),
    });
    if ('refused' in lines) {
      this.problem.set(lines);
      if (lines.field !== '')
        this.host.nativeElement
          .querySelector<HTMLElement>(`[id="several-${lines.field}"]`)
          ?.focus();
      return;
    }
    this.problem.set(null);
    const taken = await this.add()(lines);
    // What is on the draft is not offered again; what was refused stays typed.
    this.typed.update((typed) => {
      const left = new Map(typed);
      for (const line of lines.slice(0, taken)) left.delete(line.key);
      return left;
    });
  }
}
