import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import type { VehicleView } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import { kindKey, serviceHistory, type VehicleCost } from './vehicle-cost-rules';

/**
 * The servicing, repairs, tyres and inspections of one vehicle over all years (BC45, ADR 0215
 * amendment of 2 January 2027), from its cost lines, on the screen and on one paper for the garage
 * or a buyer. Amounts are on the paper only when asked for. Nothing is stored or sent.
 */
@Component({
  selector: 'flie-vehicle-history',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: [PRINT_AREA_STYLES],
  template: `
    @if (choices().length > 0) {
      <section class="card" aria-labelledby="vehicle-history">
        <h2 id="vehicle-history">{{ i18n.t('vehicleHistory.title') }}</h2>
        <p class="small muted">{{ i18n.t('vehicleHistory.hint') }}</p>
        <div class="field">
          <label class="field-label" for="history-vehicle">{{ i18n.t('loads.vehicle') }}</label>
          <select id="history-vehicle" (change)="chosen.set($any($event.target).value)">
            <option value="" [selected]="vehicle() === null">
              {{ i18n.t('vehicleHistory.choose') }}
            </option>
            @for (one of choices(); track one.id) {
              <option [value]="one.id" [selected]="one.id === vehicle()?.id">
                {{ name(one) }}
              </option>
            }
          </select>
        </div>
        @if (vehicle(); as vehicle) {
          <ul class="rows">
            @for (line of lines(); track line.id) {
              <li class="row" data-history>
                <div class="row-main">
                  <span class="row-title">{{ line.day }}: {{ line.kind }}</span>
                  <span class="row-meta">{{ line.details }}</span>
                </div>
              </li>
            }
          </ul>
          <label class="choice">
            <input
              type="checkbox"
              name="historyAmounts"
              [checked]="amounts()"
              (change)="amounts.set($any($event.target).checked)"
            />
            {{ i18n.t('vehicleHistory.amounts') }}
          </label>
          <button type="button" class="btn btn-secondary" (click)="print(paper)">
            {{ i18n.t('vehicleHistory.print') }}
          </button>

          <!-- Only on paper. -->
          <article class="print-area" #paper>
            <h1>{{ i18n.t('vehicleHistory.paper', { vehicle: name(vehicle) }) }}</h1>
            <p>{{ company.name() }}, {{ i18n.formatLocalDate(today()) }}</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ i18n.t('vehicleHistory.day') }}</th>
                  <th scope="col">{{ i18n.t('vehicleCosts.kind') }}</th>
                  <th scope="col">{{ i18n.t('vehicleHistory.reading') }}</th>
                  <th scope="col">{{ i18n.t('vehicleHistory.note') }}</th>
                  @if (amounts()) {
                    <th scope="col">{{ i18n.t('vehicleHistory.amount') }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (line of lines(); track line.id) {
                  <tr>
                    <td>{{ line.day }}</td>
                    <td>{{ line.kind }}</td>
                    <td>{{ line.reading ?? '' }}</td>
                    <td>{{ line.note ?? '' }}</td>
                    @if (amounts()) {
                      <td>{{ line.amount }}</td>
                    }
                  </tr>
                }
              </tbody>
            </table>
            <p>{{ i18n.t('vehicleHistory.limit') }}</p>
          </article>
        }
      </section>
    }
  `,
})
export class VehicleHistory {
  readonly vehicles = input.required<readonly VehicleView[]>();
  readonly costs = input.required<readonly VehicleCost[]>();
  readonly today = input.required<string>();

  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly chosen = signal('');
  protected readonly amounts = signal(false);

  /** The vehicles with at least one such line, also those no longer in use. */
  protected readonly choices = computed(() =>
    this.vehicles().filter(({ id }) => serviceHistory(this.costs(), id).length > 0),
  );
  protected readonly vehicle = computed(
    () => this.choices().find(({ id }) => id === this.chosen()) ?? null,
  );
  protected readonly lines = computed(() => {
    const vehicle = this.vehicle();
    if (vehicle === null) return [];
    const number = new Intl.NumberFormat(this.i18n.locale());
    return serviceHistory(this.costs(), vehicle.id).map((cost) => {
      const reading =
        cost.reading === null ? null : `${number.format(cost.reading)} ${vehicle.unit}`;
      const amount = formatEuro(cost.amountCents, this.i18n.locale());
      return {
        id: cost.id,
        day: this.i18n.formatLocalDate(cost.costOn),
        kind: this.i18n.t(kindKey(cost.kind)),
        reading,
        note: cost.note,
        amount,
        details: [reading, cost.note, amount].filter((part) => part !== null).join(' · '),
      };
    });
  });

  protected name({ label, plate }: VehicleView): string {
    return plate === null ? label : `${label} (${plate})`;
  }

  protected print(paper: HTMLElement): void {
    printArea(paper);
  }
}
