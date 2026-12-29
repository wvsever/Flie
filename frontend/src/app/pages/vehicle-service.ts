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
import type { VehicleView } from '../api/models';
import { I18n } from '../i18n/i18n.service';

/**
 * When a vehicle's next service is due (BC45, ADR 0215 amendment): a day, an odometer reading or
 * both, typed by the office. The Overview names it in time; nothing blocks a trip.
 */
@Component({
  selector: 'flie-vehicle-service',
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
      <summary>{{ summary() }}</summary>
      <form class="form" (submit)="$event.preventDefault(); save()">
        <p class="muted small" [id]="'service-hint-' + vehicle().id">
          {{ i18n.t('vehicleService.hint') }}
        </p>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" [for]="'service-on-' + vehicle().id">{{
              i18n.t('vehicleService.on')
            }}</label>
            <input
              [id]="'service-on-' + vehicle().id"
              type="date"
              min="2000-01-01"
              [value]="on()"
              [attr.aria-describedby]="'service-hint-' + vehicle().id"
              (input)="on.set($any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" [for]="'service-at-' + vehicle().id">{{
              i18n.t('vehicleService.at', { unit: vehicle().unit })
            }}</label>
            <input
              [id]="'service-at-' + vehicle().id"
              type="number"
              inputmode="numeric"
              min="1"
              max="9999999"
              step="1"
              [value]="at()"
              (input)="at.set($any($event.target).value)"
            />
          </div>
        </div>
        <div class="row-actions">
          <button
            type="submit"
            class="btn btn-secondary"
            [disabled]="busy() || !changed()"
            [attr.aria-label]="i18n.t('vehicleService.saveFor', { vehicle: vehicle().label })"
          >
            {{ i18n.t('vehicleService.save') }}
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
export class VehicleService {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly vehicle = input.required<VehicleView>();
  readonly saved = output();
  protected readonly on = signal('');
  protected readonly at = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly summary = computed(() => {
    const { serviceDueOn, serviceDueReading, unit } = this.vehicle();
    const facts = [
      ...(serviceDueOn ? [this.i18n.formatLocalDate(serviceDueOn)] : []),
      ...(serviceDueReading
        ? [`${new Intl.NumberFormat(this.i18n.locale()).format(serviceDueReading)} ${unit}`]
        : []),
    ];
    return this.i18n.t('vehicleService.summary', {
      facts: facts.length === 0 ? this.i18n.t('vehicleService.none') : facts.join(' · '),
    });
  });
  protected readonly changed = computed(
    () =>
      this.on() !== (this.vehicle().serviceDueOn ?? '') ||
      this.at() !== String(this.vehicle().serviceDueReading ?? ''),
  );

  constructor() {
    effect(() => {
      const vehicle = this.vehicle();
      this.on.set(vehicle.serviceDueOn ?? '');
      this.at.set(String(vehicle.serviceDueReading ?? ''));
    });
  }

  protected async save(): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('PATCH', `/vehicles/${this.vehicle().id}`, {
        serviceDueOn: this.on() === '' ? null : this.on(),
        serviceDueReading: this.at() === '' ? null : Number(this.at()),
        version: this.vehicle().version,
      });
      this.message.set({ text: this.i18n.t('vehicleService.saved'), error: false });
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
