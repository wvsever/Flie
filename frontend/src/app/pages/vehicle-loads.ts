import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { VehicleView } from '../api/models';
import { loadTotals, type VehicleLoad } from './office-rules';
import { PrintButton } from './print-button';
import { hasSheet, type HazardousProduct } from './product-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/**
 * Which hazardous products are on board of a van (BC78, ADR 0140), for administrators, with a list
 * to print. The transport line is what a person copied from section 14 of the safety data sheet.
 * Flie compares no quantity with a limit and never says that a load is exempt from the road
 * transport rules; who drives is not on the list.
 */
@Component({
  selector: 'flie-vehicle-loads',
  imports: [RouterLink, RegisterForm, PrintButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('loads.title') }}</h1>
        <p class="muted">{{ i18n.t('loads.hint') }}</p>
        <p>
          <a routerLink="/vehicles">{{ i18n.t('vehicles.title') }}</a> ·
          <a routerLink="/hazardous-products">{{ i18n.t('products.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        <p class="notice small" role="note">{{ i18n.t('loads.never') }}</p>
        @if (vehicles().length === 0) {
          <p>{{ i18n.t('loads.noVehicle') }}</p>
        } @else {
          <div class="field">
            <label class="field-label" for="load-van">{{ i18n.t('loads.vehicle') }}</label>
            <select id="load-van" (change)="choose($any($event.target).value)">
              @for (vehicle of vehicles(); track vehicle.id) {
                <option [value]="vehicle.id" [selected]="vehicle.id === vehicleId()">
                  {{ name(vehicle) }}
                </option>
              }
            </select>
          </div>
          <section class="card" aria-labelledby="load-form">
            <h2 id="load-form">
              {{ i18n.t(editing() === null ? 'loads.add' : 'loads.changing') }}
            </h2>
            @if (products().size === 0) {
              <p>{{ i18n.t('loads.noProduct') }}</p>
            } @else {
              <flie-register-form
                prefix="load"
                [fields]="fields()"
                [value]="value()"
                [busy]="busy()"
                [cancellable]="editing() !== null"
                (saved)="saveLoad($event)"
                (cancelled)="reset()"
              />
            }
          </section>
          <section class="card" aria-labelledby="load-list">
            <h2 id="load-list">{{ i18n.t('loads.list') }}</h2>
            <ul class="rows">
              @for (line of lines(); track line.load.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ line.name }}</span>
                    <span class="row-meta">
                      {{ line.amount }} ·
                      {{ i18n.t('loads.countedShown', { date: date(line.load.countedOn) }) }}
                    </span>
                    @for (note of line.notes; track note) {
                      <span class="small">{{ note }}</span>
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: line.name })"
                      (click)="edit(line.load)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: line.name })"
                      (click)="remove(line.load, line.name)"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('loads.none') }}</li>
              }
            </ul>
            @if (lines().length > 0) {
              <flie-print-button [sheet]="sheet" />
              <article
                #sheet
                class="print-sheet"
                tabindex="0"
                [attr.aria-label]="i18n.t('loads.sheet')"
              >
                <h3>{{ i18n.t('loads.sheet') }}</h3>
                <p>{{ company.name() }}, {{ vehicleName() }}, {{ date(today()) }}</p>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ i18n.t('loads.product') }}</th>
                      <th scope="col">{{ i18n.t('products.transport') }}</th>
                      <th scope="col">{{ i18n.t('loads.amount') }}</th>
                      <th scope="col">{{ i18n.t('loads.countedOn') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (line of lines(); track line.load.id) {
                      <tr>
                        <td>{{ line.name }}</td>
                        <td>{{ line.transport ?? i18n.t('loads.noTransport') }}</td>
                        <td>{{ line.amount }}</td>
                        <td>{{ date(line.load.countedOn) }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
                <p>{{ i18n.t('loads.total', { amounts: totals() }) }}</p>
                <p class="small">{{ i18n.t('loads.sheetNote') }}</p>
              </article>
            }
          </section>
        }
      }
    </div>
  `,
})
export class VehicleLoads extends RegisterPage<VehicleLoad> {
  protected readonly path = '/vehicle-loads';
  protected readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly products = signal<ReadonlyMap<string, HazardousProduct>>(new Map());
  protected readonly vehicleId = signal('');
  protected readonly vehicleName = computed(() => {
    const vehicle = this.vehicles().find((one) => one.id === this.vehicleId());
    return vehicle === undefined ? '…' : this.name(vehicle);
  });
  private readonly aboard = computed(() =>
    this.records().filter((load) => load.vehicleId === this.vehicleId()),
  );
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'productId',
      label: 'loads.product',
      type: 'select',
      required: true,
      options: [...this.products().values()].map(({ id, name }) => ({ value: id, label: name })),
    },
    {
      name: 'packages',
      label: 'loads.packages',
      type: 'number',
      min: 1,
      max: 9999,
      required: true,
    },
    {
      name: 'amountThousandths',
      label: 'loads.each',
      hint: 'loads.eachHint',
      type: 'amount',
      required: true,
    },
    {
      name: 'unit',
      label: 'loads.unit',
      type: 'select',
      required: true,
      options: (['l', 'kg'] as const).map((value) => ({
        value,
        label: this.i18n.t(`loads.unit.${value}`),
      })),
    },
    {
      name: 'countedOn',
      label: 'loads.countedOn',
      type: 'date',
      max: this.today(),
      required: true,
    },
  ]);
  protected readonly lines = computed(() =>
    this.aboard().map((load) => {
      const product = this.products().get(load.productId);
      const transport = product?.transportLine ?? null;
      return {
        load,
        name: product?.name ?? '…',
        transport,
        amount: `${String(load.packages)} × ${this.quantity(load.amountThousandths)} ${load.unit}`,
        notes: [
          transport ?? this.i18n.t('loads.noTransport'),
          ...(product !== undefined && !hasSheet(product) ? [this.i18n.t('loads.noSheet')] : []),
        ],
      };
    }),
  );
  protected readonly totals = computed(() =>
    loadTotals(this.aboard())
      .map(({ unit, thousandths }) => `${this.quantity(thousandths)} ${unit}`)
      .join(', '),
  );

  constructor() {
    super();
    this.reset();
  }

  protected override async prepare(): Promise<void> {
    const [{ vehicles }, { products }] = await Promise.all([
      this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
      this.api.get<{ products: HazardousProduct[] }>('/hazardous-products'),
    ]);
    this.vehicles.set(vehicles);
    this.vehicleId.set(vehicles[0]?.id ?? '');
    this.products.set(new Map(products.map((product) => [product.id, product])));
  }
  protected override reset(): void {
    super.reset();
    this.value.set({ countedOn: this.today() });
  }
  protected choose(id: string): void {
    this.vehicleId.set(id);
    this.reset();
  }
  protected name(vehicle: VehicleView): string {
    return vehicle.plate === null ? vehicle.label : `${vehicle.label} (${vehicle.plate})`;
  }
  private quantity(thousandths: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 }).format(
      thousandths / 1000,
    );
  }
  protected saveLoad(fields: FieldValues): Promise<void> {
    return this.save({ ...fields, vehicleId: this.vehicleId() });
  }
}
