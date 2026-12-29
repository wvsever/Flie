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
import type {
  EuroStandard,
  Fuel,
  N1Class,
  N2Mass,
  VehicleCategory,
  VehicleView,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { standardOfCode } from '../shared/euro-codes';
import {
  EURO_STANDARDS,
  FUELS,
  N1_CLASSES,
  N2_MASSES,
  VEHICLE_CATEGORIES,
} from '../shared/low-emission';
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
 * registration; since 24 December 2026 also an N2 lorry's mass, a mobile crane, a hybrid's CO2 and
 * the letters D and E of a heavy Euro VI. The Plan page checks them against the low-emission zones the company recorded.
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
          <div class="field grow">
            <label class="field-label" [for]="'euro-code-' + vehicle().id">{{
              i18n.t('emissions.code')
            }}</label>
            <input
              [id]="'euro-code-' + vehicle().id"
              maxlength="4"
              autocomplete="off"
              autocapitalize="characters"
              [value]="code()"
              [attr.aria-describedby]="'euro-code-hint-' + vehicle().id"
              (input)="code.set($any($event.target).value)"
            />
          </div>
        </div>
        <p class="muted small" [id]="'euro-code-hint-' + vehicle().id">
          {{ i18n.t('emissions.codeHint') }}
        </p>
        <p class="small" aria-live="polite" data-euro-code>{{ codeResult() }}</p>
        @if (euro() === 'euro-6e' || euro() === 'euro-6e-bis') {
          <p class="muted small" data-euro-6e>{{ i18n.t('emissions.euro6e') }}</p>
        }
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
          @if (category() === 'n2') {
            <div class="field grow">
              <label class="field-label" [for]="'mass-' + vehicle().id">{{
                i18n.t('emissions.n2Mass')
              }}</label>
              <select
                [id]="'mass-' + vehicle().id"
                (change)="n2Mass.set($any($event.target).value)"
              >
                <option value="" [selected]="n2Mass() === ''">
                  {{ i18n.t('emissions.unknown') }}
                </option>
                @for (option of masses; track option) {
                  <option [value]="option" [selected]="n2Mass() === option">
                    {{ i18n.t(massKey(option)) }}
                  </option>
                }
              </select>
            </div>
          }
          <div class="field grow">
            <label class="field-label" [for]="'co2-' + vehicle().id">{{
              i18n.t('emissions.hybridCo2')
            }}</label>
            <input
              [id]="'co2-' + vehicle().id"
              type="number"
              inputmode="numeric"
              min="0"
              max="999"
              step="1"
              [value]="co2()"
              (input)="co2.set($any($event.target).value)"
            />
          </div>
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
        @if (category() === 'n3') {
          <label class="check">
            <input
              type="checkbox"
              name="mobileCrane"
              [checked]="crane()"
              (change)="crane.set($any($event.target).checked)"
            />
            {{ i18n.t('emissions.crane') }}
          </label>
          <p class="muted small">{{ i18n.t('emissions.craneHint') }}</p>
        }
        @if (category() === 'n2' || category() === 'n3') {
          <p class="muted small">{{ i18n.t('emissions.lettersHint') }}</p>
          <p class="muted small" data-parking-disc>{{ i18n.t('emissions.parkingDisc') }}</p>
        }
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
  protected readonly masses = N2_MASSES;
  protected readonly massKey = (mass: N2Mass): MessageKey => `emissions.n2Mass.${mass}`;
  protected readonly n1ClassLabel = n1ClassLabel;
  protected readonly euroLabel = euroLabel;
  protected readonly fuelKey = fuelKey;
  protected readonly categoryKey = categoryKey;
  protected readonly fuel = signal<Fuel | ''>('');
  protected readonly category = signal<VehicleCategory | ''>('');
  protected readonly euro = signal<EuroStandard | ''>('');
  /** Typed from the papers to find the standard; never sent or kept. */
  protected readonly code = signal('');
  private readonly standard = computed(() =>
    standardOfCode(
      this.code(),
      this.category() === 'n3' || (this.category() === 'n2' && this.n2Mass() === 'heavy'),
    ),
  );
  protected readonly codeResult = computed(() => {
    if (this.code().trim() === '') return '';
    const standard = this.standard();
    return standard === null
      ? this.i18n.t('emissions.codeUnknown')
      : this.i18n.t('emissions.codeFound', { euro: euroLabel(standard) });
  });
  protected readonly n1Class = signal<N1Class | ''>('');
  protected readonly n2Mass = signal<N2Mass | ''>('');
  protected readonly crane = signal(false);
  protected readonly co2 = signal('');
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
      this.massSent() !== (vehicle.n2Mass ?? null) ||
      this.craneSent() !== (vehicle.mobileCrane ?? false) ||
      this.co2() !== String(vehicle.hybridCo2 ?? '') ||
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
      this.n2Mass.set(vehicle.n2Mass ?? '');
      this.crane.set(vehicle.mobileCrane ?? false);
      this.co2.set(String(vehicle.hybridCo2 ?? ''));
      this.registered.set(vehicle.firstRegisteredOn ?? '');
      this.code.set('');
    });
    // A known code chooses the standard; an unknown one leaves the choice as it is.
    effect(() => {
      const standard = this.standard();
      if (standard !== null) this.euro.set(standard);
    });
  }

  /** A weight class belongs to a van only; it is cleared with any other category. */
  private classSent(): N1Class | null {
    return this.category() === 'n1' && this.n1Class() !== '' ? (this.n1Class() as N1Class) : null;
  }

  /** The mass belongs to an N2 lorry and the crane to N3; each is cleared with another category. */
  private massSent(): N2Mass | null {
    return this.category() === 'n2' && this.n2Mass() !== '' ? (this.n2Mass() as N2Mass) : null;
  }
  private craneSent(): boolean {
    return this.category() === 'n3' && this.crane();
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
        n2Mass: this.massSent(),
        mobileCrane: this.craneSent(),
        hybridCo2: this.co2() === '' ? null : Number(this.co2()),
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
