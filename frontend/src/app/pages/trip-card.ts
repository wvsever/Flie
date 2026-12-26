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
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { TRIP_PURPOSES, type MyDay, type MyVehicles, type TripPurpose } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { Icon } from '../shared/icon';
import { afterPaint, holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { tripErrorKey } from '../shared/trip-errors';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

const TRIPS_PATH = '/me/trips';
const CACHE = 'my-vehicles';

/**
 * Today's mileage card (E3, ADR 0021): shown only to a worker who holds a vehicle today. They
 * type the odometer at the start and at the end; nothing reads their position. The start
 * reading is offered from the vehicle's last recorded reading, which they can change. Without a
 * signal a trip waits on the phone, for the vehicles this phone read today.
 */
@Component({
  selector: 'flie-trip-card',
  imports: [Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .vehicle {
        margin: 0 0 0.75rem;
        font-weight: 700;
      }
    `,
  ],
  template: `
    @if (mine(); as mine) {
      @if (mine.vehicles.length > 0) {
        <section class="card" aria-labelledby="trip-heading">
          <div class="card-head">
            <span class="card-icon"><flie-icon name="vehicles" /></span>
            <h2 id="trip-heading">{{ i18n.t('trips.cardTitle') }}</h2>
          </div>
          @for (one of refused(); track one.id) {
            <div class="notice notice-error" role="alert" data-refused>
              <p>{{ refusedText(one) }}</p>
              <button type="button" class="btn btn-secondary" (click)="throwAway(one)">
                {{ i18n.t('photos.remove') }}
              </button>
            </div>
          }
          @for (one of waiting(); track one.id) {
            <p class="small" data-waiting>
              {{ describe(one) }} · {{ i18n.t('siteCondition.waiting') }}
            </p>
          }
          @if (!entering()) {
            @if (mine.vehicles.length === 1) {
              <p class="vehicle">
                {{ vehicle()?.label }}
                @if (vehicle()?.plate; as plate) {
                  ({{ plate }})
                }
              </p>
            }
            @for (line of inspections(); track line.id) {
              <p class="small" [class.notice]="line.ended" data-inspection>{{ line.text }}</p>
            }
            <div class="row-actions">
              <button id="trip-open" type="button" class="btn btn-secondary" (click)="open()">
                {{ i18n.t('trips.open') }}
              </button>
              <a class="btn btn-secondary" routerLink="/trips">{{ i18n.t('trips.myTrips') }}</a>
            </div>
          } @else {
            <form class="form" (submit)="record($event)">
              @if (mine.vehicles.length > 1) {
                <div class="field">
                  <label class="field-label" for="trip-vehicle">{{
                    i18n.t('trips.vehicle')
                  }}</label>
                  <select id="trip-vehicle" (change)="chooseVehicle($any($event.target).value)">
                    @for (vehicle of mine.vehicles; track vehicle.id) {
                      <option [value]="vehicle.id" [selected]="vehicle.id === vehicleId()">
                        {{ vehicle.label }}
                      </option>
                    }
                  </select>
                </div>
              } @else {
                <p class="vehicle">
                  {{ vehicle()?.label }}
                  @if (vehicle()?.plate; as plate) {
                    ({{ plate }})
                  }
                </p>
              }
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="trip-start">{{
                    i18n.t('trips.startReadingUnit', { unit: vehicle()?.unit ?? '' })
                  }}</label>
                  <input
                    id="trip-start"
                    type="number"
                    inputmode="numeric"
                    min="0"
                    step="1"
                    required
                    [value]="start()"
                    (input)="start.set($any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="trip-end">{{
                    i18n.t('trips.endReadingUnit', { unit: vehicle()?.unit ?? '' })
                  }}</label>
                  <input
                    id="trip-end"
                    type="number"
                    inputmode="numeric"
                    min="0"
                    step="1"
                    required
                    [value]="end()"
                    (input)="end.set($any($event.target).value)"
                  />
                </div>
              </div>
              @if (distanceText(); as text) {
                <p class="muted small" aria-live="polite">{{ text }}</p>
              }
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="trip-date">{{ i18n.t('trips.date') }}</label>
                  <input
                    id="trip-date"
                    type="date"
                    required
                    [min]="mine.earliestDate"
                    [max]="mine.date"
                    [value]="date()"
                    (input)="date.set($any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="trip-purpose">{{
                    i18n.t('trips.purpose')
                  }}</label>
                  <select id="trip-purpose" (change)="purpose.set($any($event.target).value)">
                    <option value="" [selected]="purpose() === ''">
                      {{ i18n.t('common.none') }}
                    </option>
                    @for (option of purposes; track option) {
                      <option [value]="option" [selected]="option === purpose()">
                        {{ i18n.t(purposeKey(option)) }}
                      </option>
                    }
                  </select>
                </div>
              </div>
              @if (sites().length > 0 && date() === mine.date) {
                <div class="field">
                  <label class="field-label" for="trip-site">{{ i18n.t('trips.site') }}</label>
                  <select id="trip-site" (change)="siteId.set($any($event.target).value)">
                    <option value="" [selected]="siteId() === ''">
                      {{ i18n.t('common.none') }}
                    </option>
                    @for (site of sites(); track site.id) {
                      <option [value]="site.id" [selected]="site.id === siteId()">
                        {{ site.label }}
                      </option>
                    }
                  </select>
                </div>
              }
              <div class="row-actions">
                <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
                  {{ i18n.t('trips.record') }}
                </button>
                <button type="button" class="btn btn-secondary" (click)="close()">
                  {{ i18n.t('common.cancel') }}
                </button>
              </div>
            </form>
          }
          @if (message(); as message) {
            <p
              id="trip-notice"
              tabindex="-1"
              class="notice"
              [class.notice-error]="message.error"
              role="status"
            >
              {{ message.text }}
            </p>
          }
        </section>
      }
    }
  `,
})
export class TripCard implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly outbox = inject(Outbox);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  /** Today's sites, to link a trip to one of them. */
  readonly day = input<MyDay | null>(null);

  protected readonly purposes = TRIP_PURPOSES;
  protected readonly mine = signal<MyVehicles | null>(null);
  protected readonly vehicleId = signal('');
  protected readonly start = signal('');
  protected readonly end = signal('');
  protected readonly date = signal('');
  protected readonly purpose = signal<TripPurpose | ''>('');
  protected readonly siteId = signal('');
  protected readonly busy = signal(false);
  /** The form stays closed until the worker asks for it; most days have no trip to enter. */
  protected readonly entering = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** One id per trip being recorded, so a retried send is recognised as the same trip. */
  private mutationId = crypto.randomUUID();

  /** Trips on this phone; the sent ones count until the server's answer includes them. */
  private readonly own = computed(() =>
    this.outbox.actions().filter(({ path }) => path === TRIPS_PATH),
  );
  private readonly sent = computed(() =>
    this.outbox.confirmed().filter(({ path }) => path === TRIPS_PATH),
  );
  protected readonly waiting = computed(() =>
    this.own().filter(({ state }) => state === 'pending'),
  );
  protected readonly refused = computed(() =>
    this.own().filter(({ state }) => state === 'rejected'),
  );
  private readonly onOnline = (): void => {
    void this.again();
  };

  protected readonly vehicle = computed(
    () => this.mine()?.vehicles.find((vehicle) => vehicle.id === this.vehicleId()) ?? null,
  );
  /**
   * Until when each held vehicle's inspection certificate is valid, as the office typed it; empty
   * while the company choice is off or none is recorded (BC45). Advice only: a trip is recorded
   * either way.
   */
  protected readonly inspections = computed(() => {
    const mine = this.mine();
    return (mine?.vehicles ?? []).flatMap((vehicle) => {
      const until = vehicle.inspectionValidUntil ?? null;
      if (mine === null || until === null) return [];
      const ended = until < mine.date;
      const text = this.i18n.t(ended ? 'trips.inspectionEnded' : 'trips.inspectionUntil', {
        vehicle: vehicle.label,
        date: this.i18n.formatLocalDate(until),
      });
      return [{ id: vehicle.id, ended, text }];
    });
  });
  protected readonly sites = computed(
    () =>
      this.day()?.assignments.map((assignment) => ({
        id: assignment.worksite.id,
        label: assignment.worksite.label,
      })) ?? [],
  );
  private readonly readings = computed(() => {
    const start = Number(this.start());
    const end = Number(this.end());
    return this.start() === '' || this.end() === '' ? null : { start, end };
  });
  protected readonly complete = computed(() => {
    const readings = this.readings();
    return (
      this.vehicle() !== null &&
      this.date() !== '' &&
      readings !== null &&
      Number.isInteger(readings.start) &&
      Number.isInteger(readings.end) &&
      readings.end >= readings.start
    );
  });
  /** The distance as the worker types, and a warning before the server refuses. */
  protected readonly distanceText = computed(() => {
    const readings = this.readings();
    const unit = this.vehicle()?.unit ?? '';
    if (readings === null || !Number.isFinite(readings.start) || !Number.isFinite(readings.end))
      return null;
    if (readings.end < readings.start) return this.i18n.t('trips.error.before-start');
    return this.i18n.t('trips.distance', {
      distance: new Intl.NumberFormat(this.i18n.locale()).format(readings.end - readings.start),
      unit,
    });
  });

  constructor() {
    // Whatever sent the trips, this card or another, the last readings are read again.
    effect(() => {
      if (this.sent().length > 0) untracked(() => void this.load());
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.load();
    // Opened directly, for example after a restart, nothing else may have read what waits here.
    void this.outbox
      .load()
      .catch(() => undefined)
      .then(() => {
        if (this.waiting().length > 0) void this.outbox.sync();
      });
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
  }

  private async again(): Promise<void> {
    if (this.waiting().length > 0) await this.outbox.sync();
    await this.load();
  }

  private async load(): Promise<void> {
    try {
      const included = this.sent();
      const mine = await this.api.get<MyVehicles>('/me/vehicles');
      this.show(mine);
      this.outbox.clearConfirmed(included);
      await this.cache.put(CACHE, mine);
    } catch (error: unknown) {
      // Refused: the card stays as it is. Without a signal: the vehicles this phone read today.
      if (!(error instanceof ApiError) || error.status !== 0 || this.mine() !== null) return;
      const kept = await this.cache.get<MyVehicles>(CACHE);
      if (kept?.date === localToday(this.company.timeZone())) this.show(kept);
    }
  }

  private show(mine: MyVehicles): void {
    this.mine.set(mine);
    // What the worker is typing stays.
    if (this.entering()) return;
    this.date.set(mine.date);
    const chosen = this.vehicle() ?? mine.vehicles[0];
    if (chosen !== undefined) this.chooseVehicle(chosen.id);
  }

  /** "Van 1 (demo), 30 Nov 2026: 38 km", from what this phone kept with the trip. */
  protected describe({ body, meta }: OutboxAction): string {
    const distance = Number(body['endReading']) - Number(body['startReading']);
    const day = this.i18n.formatLocalDate(String(body['tripDate']));
    const length = new Intl.NumberFormat(this.i18n.locale()).format(distance);
    return `${meta['vehicle'] ?? ''}, ${day}: ${length} ${meta['unit'] ?? ''}`;
  }

  protected refusedText(action: OutboxAction): string {
    return this.i18n.t('waste.notSent', {
      name: this.describe(action),
      reason: this.i18n.t(tripErrorKey(new ApiError(409, action.reason, null))),
    });
  }

  protected throwAway({ id }: OutboxAction): void {
    void this.outbox.discard(id);
  }

  /** The highest reading known: the server's, or that of a trip still on this phone. */
  private lastReading(vehicleId: string): number | null {
    const stored = this.mine()?.vehicles.find(({ id }) => id === vehicleId)?.lastReading ?? null;
    const here = [...this.sent(), ...this.waiting()]
      .filter(({ body }) => body['vehicleId'] === vehicleId)
      .map(({ body }) => Number(body['endReading']));
    return stored === null && here.length === 0 ? null : Math.max(stored ?? 0, ...here);
  }

  /** Opens the form and moves to the end reading: the start is filled from the last trip. */
  protected open(): void {
    this.chooseVehicle(this.vehicleId());
    this.entering.set(true);
    this.message.set(null);
    afterPaint(() => {
      const first = this.start() === '' ? 'trip-start' : 'trip-end';
      document.getElementById(this.mine()?.vehicles.length === 1 ? first : 'trip-vehicle')?.focus();
    });
  }

  protected close(): void {
    this.entering.set(false);
    afterPaint(() => document.getElementById('trip-open')?.focus());
  }

  protected chooseVehicle(id: string): void {
    this.vehicleId.set(id);
    const last = this.lastReading(id);
    this.start.set(last === null ? '' : String(last));
    this.end.set('');
  }

  protected purposeKey(purpose: TripPurpose): MessageKey {
    return `trips.purpose.${purpose}`;
  }

  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    const readings = this.readings();
    const vehicle = this.vehicle();
    if (readings === null || vehicle === null) return;
    const restore = holdFocus(() => document.getElementById('trip-notice'));
    this.busy.set(true);
    this.message.set(null);
    try {
      // Kept on this phone first; a refusal while the worker looks stays in the form.
      const id = this.mutationId;
      await this.outbox.add(
        TRIPS_PATH,
        {
          id,
          vehicleId: vehicle.id,
          tripDate: this.date(),
          startReading: readings.start,
          endReading: readings.end,
          purpose: this.purpose() === '' ? null : this.purpose(),
          worksiteId:
            this.siteId() === '' || this.date() !== this.mine()?.date ? null : this.siteId(),
        },
        { vehicle: vehicle.label, unit: vehicle.unit },
      );
      this.mutationId = crypto.randomUUID();
      await this.outbox.sync();
      const left = this.outbox.actions().find((action) => action.id === id);
      if (left?.state === 'rejected') {
        await this.outbox.discard(id);
        throw new ApiError(409, left.reason, null);
      }
      this.message.set({
        text:
          left === undefined
            ? this.i18n.t('trips.recordedDone', {
                distance: new Intl.NumberFormat(this.i18n.locale()).format(
                  readings.end - readings.start,
                ),
                unit: vehicle.unit,
              })
            : this.i18n.t('waste.waiting'),
        error: false,
      });
      this.purpose.set('');
      this.siteId.set('');
      this.entering.set(false);
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(tripErrorKey(error)), error: true });
    } finally {
      this.busy.set(false);
      restore();
    }
  }
}
