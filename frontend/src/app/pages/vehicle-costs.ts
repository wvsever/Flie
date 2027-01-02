import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { VehicleView } from '../api/models';
import { downloadText } from '../shared/download';
import { formatEuro } from '../shared/expense-receipts';
import { RegisterForm, type FormField } from './register-form';
import { RegisterPage } from './register-page';
import {
  COST_KINDS,
  costCsv,
  costYears,
  kindKey,
  signedCents,
  vehicleTotals,
  type VehicleCost,
} from './vehicle-cost-rules';
import { VehicleCostSource } from './vehicle-cost-source';
import type { CostSource } from './vehicle-cost-source-rules';
import { VehicleHistory } from './vehicle-history';

/**
 * What each vehicle costs per year (BC45, ADR 0215), for administrators: one line per invoice,
 * receipt or refund, a total per vehicle, and a file for the bookkeeper. Nobody who drove is on a line.
 */
@Component({
  selector: 'flie-vehicle-costs',
  imports: [RouterLink, RegisterForm, VehicleCostSource, VehicleHistory],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('vehicleCosts.title') }}</h1>
        <p class="muted">{{ i18n.t('vehicleCosts.hint') }}</p>
        <p>
          <a routerLink="/vehicles">{{ i18n.t('vehicles.title') }}</a>
        </p>
        <p>
          <a routerLink="/vehicle-costs/file">{{ i18n.t('fuelFile.title') }}</a>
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
        @if (vehicles().length === 0) {
          <p>{{ i18n.t('loads.noVehicle') }}</p>
        } @else {
          <section class="card" aria-labelledby="cost-form">
            <h2 id="cost-form">
              {{ i18n.t(editing() === null ? 'vehicleCosts.add' : 'vehicleCosts.changing') }}
            </h2>
            @if (editing() === null) {
              <flie-vehicle-cost-source
                [today]="today()"
                [costs]="records()"
                (chosen)="start($event)"
              />
            }
            <flie-register-form
              prefix="cost"
              [fields]="fields()"
              [value]="value()"
              [busy]="busy()"
              [cancellable]="editing() !== null"
              (saved)="save($event)"
              (cancelled)="reset()"
            />
          </section>
          <div class="field">
            <label class="field-label" for="cost-year">{{ i18n.t('vehicleCosts.year') }}</label>
            <select id="cost-year" (change)="chosenYear.set($any($event.target).value)">
              @for (one of years(); track one) {
                <option [value]="one" [selected]="one === year()">{{ one }}</option>
              }
            </select>
          </div>
          <section class="card" aria-labelledby="cost-totals">
            <h2 id="cost-totals">{{ i18n.t('vehicleCosts.totals', { year: year() }) }}</h2>
            <ul class="rows">
              @for (total of totals(); track total.vehicleId) {
                <li class="row" data-total>
                  <div class="row-main">
                    <span class="row-title">{{ name(total.vehicleId) }}: {{ total.amount }}</span>
                    <span class="row-meta">{{ total.kinds }}</span>
                    @if (total.distance !== null) {
                      <span class="small">{{ total.distance }}</span>
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('vehicleCosts.none') }}</li>
              }
            </ul>
            @if (totals().length > 0) {
              <p>
                <strong>{{ i18n.t('vehicleCosts.all', { amount: all() }) }}</strong>
              </p>
              <button type="button" class="btn btn-secondary" (click)="download()">
                {{ i18n.t('vehicleCosts.download') }}
              </button>
            }
          </section>
          @if (shown().length > 0) {
            <section class="card" aria-labelledby="cost-list">
              <h2 id="cost-list">{{ i18n.t('vehicleCosts.list') }}</h2>
              <ul class="rows">
                @for (cost of shown(); track cost.id) {
                  <li class="row" data-cost>
                    <div class="row-main">
                      <span class="row-title">{{ label(cost) }}</span>
                      <span class="row-meta">{{ details(cost) }}</span>
                    </div>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('office.changeOne', { name: label(cost) })"
                        (click)="edit(cost)"
                      >
                        {{ i18n.t('office.change') }}
                      </button>
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('office.removeOne', { name: label(cost) })"
                        (click)="remove(cost, label(cost))"
                      >
                        {{ i18n.t('office.remove') }}
                      </button>
                    </div>
                  </li>
                }
              </ul>
            </section>
          }
          <flie-vehicle-history [vehicles]="vehicles()" [costs]="records()" [today]="today()" />
        }
      }
    </div>
  `,
})
export default class VehicleCosts extends RegisterPage<VehicleCost> {
  protected readonly path = '/vehicle-costs';
  protected readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly chosenYear = signal<string | null>(null);
  protected readonly years = computed(() => costYears(this.records(), this.today()));
  /** The chosen year while it still has a line, otherwise this year. */
  protected readonly year = computed(() => {
    const chosen = this.chosenYear();
    return chosen !== null && this.years().includes(chosen) ? chosen : this.today().slice(0, 4);
  });
  protected readonly shown = computed(() =>
    this.records().filter(({ costOn }) => costOn.startsWith(this.year())),
  );
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'vehicleId',
      label: 'loads.vehicle',
      type: 'select',
      required: true,
      options: this.vehicles()
        .filter(({ id, state }) => state === 'active' || id === this.editing()?.vehicleId)
        .map(({ id }) => ({ value: id, label: this.name(id) })),
    },
    {
      name: 'kind',
      label: 'vehicleCosts.kind',
      type: 'select',
      required: true,
      options: COST_KINDS.map((kind) => ({ value: kind, label: this.i18n.t(kindKey(kind)) })),
    },
    {
      name: 'entry',
      label: 'vehicleCosts.entry',
      type: 'select',
      required: true,
      options: (['cost', 'credit'] as const).map((entry) => ({
        value: entry,
        label: this.i18n.t(`vehicleCosts.entry.${entry}`),
      })),
    },
    {
      name: 'costOn',
      label: 'vehicleCosts.costOn',
      type: 'date',
      max: this.today(),
      required: true,
    },
    {
      name: 'amountCents',
      label: 'vehicleCosts.amount',
      hint: 'vehicleCosts.amountHint',
      type: 'euro',
      required: true,
    },
    {
      name: 'reading',
      label: 'vehicleCosts.reading',
      hint: 'vehicleCosts.readingHint',
      type: 'number',
      min: 0,
      max: 999_999,
    },
    {
      name: 'note',
      label: 'vehicleCosts.note',
      hint: 'vehicleCosts.noteHint',
      type: 'text',
      max: 100,
    },
  ]);
  private readonly found = computed(() => vehicleTotals(this.shown()));
  protected readonly totals = computed(() =>
    this.found().map(({ vehicleId, totalCents, kinds, distance }) => ({
      vehicleId,
      amount: this.euro(totalCents),
      kinds: kinds
        .map(({ kind, cents }) => `${this.i18n.t(kindKey(kind))} ${this.euro(cents)}`)
        .join(' · '),
      distance:
        distance === null
          ? null
          : this.i18n.t('vehicleCosts.distance', { distance: this.distance(vehicleId, distance) }),
    })),
  );
  protected readonly all = computed(() =>
    this.euro(this.found().reduce((sum, { totalCents }) => sum + totalCents, 0)),
  );

  constructor() {
    super();
    this.reset();
  }

  protected override async prepare(): Promise<void> {
    this.vehicles.set((await this.api.get<{ vehicles: VehicleView[] }>('/vehicles')).vehicles);
  }
  protected override reset(): void {
    super.reset();
    this.value.set({ costOn: this.today() });
  }
  /** Fills in the form from an invoice or receipt; the office chooses the vehicle and the kind. */
  protected start({ costOn, amountCents, note, kind, entry }: CostSource): void {
    this.message.set(null);
    this.value.set({ costOn, amountCents, note, entry, ...(kind === null ? {} : { kind }) });
    this.focusForm();
  }
  private vehicle(id: string): VehicleView | undefined {
    return this.vehicles().find((one) => one.id === id);
  }
  protected name(id: string): string {
    const vehicle = this.vehicle(id);
    if (vehicle === undefined) return '…';
    return vehicle.plate === null ? vehicle.label : `${vehicle.label} (${vehicle.plate})`;
  }
  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private distance(vehicleId: string, value: number): string {
    const number = new Intl.NumberFormat(this.i18n.locale()).format(value);
    return `${number} ${this.vehicle(vehicleId)?.unit ?? ''}`.trim();
  }
  protected label(cost: VehicleCost): string {
    return `${this.name(cost.vehicleId)}, ${this.i18n.t(kindKey(cost.kind))}, ${this.date(cost.costOn)}`;
  }
  protected details(cost: VehicleCost): string {
    return [
      ...(cost.entry === 'credit' ? [this.i18n.t('vehicleCosts.entry.credit')] : []),
      this.euro(signedCents(cost)),
      ...(cost.reading === null ? [] : [this.distance(cost.vehicleId, cost.reading)]),
      ...(cost.note === null ? [] : [cost.note]),
    ].join(' · ');
  }
  protected download(): void {
    downloadText(
      `vehicle-costs-${this.year()}.csv`,
      'text/csv',
      costCsv(this.shown(), (id) => this.vehicle(id)),
    );
  }
}
