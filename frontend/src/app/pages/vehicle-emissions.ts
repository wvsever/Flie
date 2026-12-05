import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { EuroStandard, Fuel, N1Class, VehicleCategory, VehicleView } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { EURO_STANDARDS, FUELS, N1_CLASSES, VEHICLE_CATEGORIES } from '../shared/low-emission';
import { localToday } from '../shared/today';
import {
  categoryKey,
  emissionSummary,
  euroLabel,
  fuelKey,
  n1ClassLabel,
} from './low-emission-text';

/**
 * A vehicle's emission facts, typed from its papers (BC21, ADR 0035): fuel, category, Euro
 * standard, and since the amendment of 5 December 2026 a van's weight class and the date of first
 * registration. The Plan page checks them against the low-emission zones the company recorded.
 */
@Component({
  selector: 'flie-vehicle-emissions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    details {
      margin-top: 0.5rem;
    }
    summary {
      cursor: pointer;
      min-height: 44px;
      display: flex;
      align-items: center;
    }
  `,
  template: `
    <details>
      <summary>{{ i18n.t('emissions.summary', { facts: summary() }) }}</summary>
      <form class="form" (submit)="$event.preventDefault(); save()">
        <p class="muted small">{{ i18n.t('emissions.hint') }}</p>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="'fuel-' + vehicle().id">{{
              i18n.t('emissions.fuel')
            }}</label>
            <select [id]="'fuel-' + vehicle().id" (change)="fuel.set($any($event.target).value)">
              <option value="" [selected]="fuel() === ''">{{ i18n.t('emissions.unknown') }}</option>
              @for (option of fuels; track option) {
                <option [value]="option" [selected]="fuel() === option">
                  {{ i18n.t(fuelKey(option)) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'category-' + vehicle().id">{{
              i18n.t('emissions.category')
            }}</label>
            <select
              [id]="'category-' + vehicle().id"
              (change)="category.set($any($event.target).value)"
            >
              <option value="" [selected]="category() === ''">
                {{ i18n.t('emissions.unknown') }}
              </option>
              @for (option of categories; track option) {
                <option [value]="option" [selected]="category() === option">
                  {{ i18n.t(categoryKey(option)) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'euro-' + vehicle().id">{{
              i18n.t('emissions.euro')
            }}</label>
            <select [id]="'euro-' + vehicle().id" (change)="euro.set($any($event.target).value)">
              <option value="" [selected]="euro() === ''">{{ i18n.t('emissions.unknown') }}</option>
              @for (option of euros; track option) {
                <option [value]="option" [selected]="euro() === option">
                  {{ euroLabel(option) }}
                </option>
              }
            </select>
          </div>
        </div>
        <div class="form-row">
          @if (category() === 'n1') {
            <div class="field grow">
              <label class="field-label" [for]="'class-' + vehicle().id">{{
                i18n.t('emissions.n1Class')
              }}</label>
              <select
                [id]="'class-' + vehicle().id"
                (change)="n1Class.set($any($event.target).value)"
              >
                <option value="" [selected]="n1Class() === ''">
                  {{ i18n.t('emissions.unknown') }}
                </option>
                @for (option of classes; track option) {
                  <option [value]="option" [selected]="n1Class() === option">
                    {{ i18n.t('emissions.n1ClassOption', { n1Class: n1ClassLabel(option) }) }}
                  </option>
                }
              </select>
            </div>
          }
          <div class="field grow">
            <label class="field-label" [for]="'registered-' + vehicle().id">{{
              i18n.t('emissions.firstRegistered')
            }}</label>
            <input
              [id]="'registered-' + vehicle().id"
              type="date"
              min="1900-01-01"
              [max]="today"
              [value]="registered()"
              (input)="registered.set($any($event.target).value)"
            />
          </div>
        </div>
        <p class="muted small">{{ i18n.t('emissions.estimateHint') }}</p>
        <div class="row-actions">
          <button
            type="submit"
            class="btn btn-secondary"
            [disabled]="busy() || !changed()"
            [attr.aria-label]="i18n.t('emissions.saveFor', { vehicle: vehicle().label })"
          >
            {{ i18n.t('emissions.save') }}
          </button>
        </div>
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
      </form>
    </details>
  `,
})
export class VehicleEmissions {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly today = localToday(inject(CompanyProfile).timeZone());
  readonly vehicle = input.required<VehicleView>();
  readonly saved = output();
  protected readonly fuels = FUELS;
  protected readonly categories = VEHICLE_CATEGORIES;
  protected readonly euros = EURO_STANDARDS;
  protected readonly classes = N1_CLASSES;
  protected readonly n1ClassLabel = n1ClassLabel;
  protected readonly euroLabel = euroLabel;
  protected readonly fuelKey = fuelKey;
  protected readonly categoryKey = categoryKey;
  protected readonly fuel = signal<Fuel | ''>('');
  protected readonly category = signal<VehicleCategory | ''>('');
  protected readonly euro = signal<EuroStandard | ''>('');
  protected readonly n1Class = signal<N1Class | ''>('');
  protected readonly registered = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly summary = computed(() => emissionSummary(this.i18n, this.vehicle()));
  protected readonly changed = computed(() => {
    const vehicle = this.vehicle();
    return (
      this.fuel() !== (vehicle.fuel ?? '') ||
      this.category() !== (vehicle.category ?? '') ||
      this.euro() !== (vehicle.euroStandard ?? '') ||
      this.classSent() !== vehicle.n1Class ||
      this.registered() !== (vehicle.firstRegisteredOn ?? '')
    );
  });

  constructor() {
    effect(() => {
      const vehicle = this.vehicle();
      this.fuel.set(vehicle.fuel ?? '');
      this.category.set(vehicle.category ?? '');
      this.euro.set(vehicle.euroStandard ?? '');
      this.n1Class.set(vehicle.n1Class ?? '');
      this.registered.set(vehicle.firstRegisteredOn ?? '');
    });
  }

  /** A weight class belongs to a van only; it is cleared with any other category. */
  private classSent(): N1Class | null {
    return this.category() === 'n1' && this.n1Class() !== '' ? (this.n1Class() as N1Class) : null;
  }

  protected async save(): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('PATCH', `/vehicles/${this.vehicle().id}`, {
        fuel: this.fuel() === '' ? null : this.fuel(),
        category: this.category() === '' ? null : this.category(),
        euroStandard: this.euro() === '' ? null : this.euro(),
        n1Class: this.classSent(),
        firstRegisteredOn: this.registered() === '' ? null : this.registered(),
        version: this.vehicle().version,
      });
      this.message.set({ text: this.i18n.t('emissions.saved'), error: false });
      this.saved.emit();
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
