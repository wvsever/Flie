import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Trip, TripList, VehicleView } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { totalsByUnit, tripsCsv } from '../shared/trip-csv';
import { tripErrorKey } from '../shared/trip-errors';

/**
 * Trips over a period, as far as the reader may see them (E3, ADR 0021): every trip for
 * administrators, their own and their sites' for supervisors, their own for workers. Totals and
 * the CSV file are made here, on the device, from what the server returned. Administrators
 * correct readings with a reason, and drivers their own recent trips once the company chose it;
 * what was recorded stays visible. Administrators also record a trip a
 * worker missed, for that worker, with a reason (ADR 0021, amendment of 4 December 2026).
 */
@Component({
  selector: 'flie-trips',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('trips.title') }}</h1>
        <p class="muted">{{ i18n.t(scopeHint()) }}</p>
        @if (correctable().size > 0) {
          <p class="muted small">{{ i18n.t('trips.ownCorrections') }}</p>
        }
        @if (session.isAdmin()) {
          <p>
            <a routerLink="/vehicles">{{ i18n.t('vehicles.title') }}</a>
          </p>
        }
      </header>

      <!-- Laptops: the period on the left, its trips beside it. -->
      <div class="col col-side">
        <section class="card" aria-labelledby="trips-period-heading">
          <h2 id="trips-period-heading">{{ i18n.t('trips.period') }}</h2>
          <form class="form" (submit)="load($event)">
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="trips-from">{{ i18n.t('trips.from') }}</label>
                <input
                  id="trips-from"
                  type="date"
                  required
                  [value]="from()"
                  (input)="from.set($any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="trips-to">{{ i18n.t('trips.to') }}</label>
                <input
                  id="trips-to"
                  type="date"
                  required
                  [min]="from()"
                  [value]="to()"
                  (input)="to.set($any($event.target).value)"
                />
              </div>
            </div>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('trips.show') }}
              </button>
              <!-- The office downloads the file; a worker's own trips are in their personal data
                   export, so their page stays simple (decision of 6 December 2026). -->
              @if (session.user()?.role !== 'employee') {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy() || trips().length === 0"
                  (click)="download()"
                >
                  {{ i18n.t('trips.download') }}
                </button>
              }
            </div>
          </form>
          @if (message(); as message) {
            <p class="notice" [class.notice-error]="message.error" role="status">
              {{ message.text }}
            </p>
          }
        </section>
        @if (session.isAdmin()) {
          <section class="card" aria-labelledby="trips-missed-heading">
            <h2 id="trips-missed-heading">{{ i18n.t('trips.missedTitle') }}</h2>
            <p class="muted small">{{ i18n.t('trips.missedIntro') }}</p>
            <form class="form" (submit)="recordMissed($event)">
              <div class="field">
                <label class="field-label" for="missed-vehicle">{{
                  i18n.t('trips.vehicle')
                }}</label>
                <select
                  id="missed-vehicle"
                  required
                  (change)="missedVehicle.set($any($event.target).value); missedWorker.set('')"
                >
                  <option value="" [selected]="missedVehicle() === ''">—</option>
                  @for (vehicle of vehicles(); track vehicle.id) {
                    <option [value]="vehicle.id" [selected]="missedVehicle() === vehicle.id">
                      {{ vehicle.label }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="missed-worker">{{ i18n.t('trips.worker') }}</label>
                <select
                  id="missed-worker"
                  required
                  (change)="missedWorker.set($any($event.target).value)"
                >
                  <option value="" [selected]="missedWorker() === ''">—</option>
                  @for (holder of holders(); track holder.id) {
                    <option [value]="holder.id" [selected]="missedWorker() === holder.id">
                      {{ holder.name }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="missed-date">{{ i18n.t('trips.date') }}</label>
                <input
                  id="missed-date"
                  type="date"
                  required
                  [max]="today"
                  [value]="missedDate()"
                  (input)="missedDate.set($any($event.target).value)"
                />
              </div>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="missed-start">{{
                    i18n.t('trips.startReading')
                  }}</label>
                  <input
                    id="missed-start"
                    type="number"
                    inputmode="numeric"
                    min="0"
                    step="1"
                    required
                    [value]="missedStart()"
                    (input)="missedStart.set($any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="missed-end">{{
                    i18n.t('trips.endReading')
                  }}</label>
                  <input
                    id="missed-end"
                    type="number"
                    inputmode="numeric"
                    min="0"
                    step="1"
                    required
                    [value]="missedEnd()"
                    (input)="missedEnd.set($any($event.target).value)"
                  />
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="missed-reason">{{
                  i18n.t('trips.missedReason')
                }}</label>
                <input
                  id="missed-reason"
                  required
                  minlength="3"
                  maxlength="500"
                  [value]="missedReason()"
                  (input)="missedReason.set($any($event.target).value)"
                />
              </div>
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="busy() || !canRecordMissed()"
              >
                {{ i18n.t('trips.record') }}
              </button>
            </form>
          </section>
        }
      </div>

      <div class="col col-main">
        <section class="card" aria-labelledby="trips-list-heading">
          <h2 id="trips-list-heading">{{ i18n.t('trips.list') }}</h2>
          @if (totals().length > 0) {
            <p class="trip-totals" role="status">
              {{ i18n.t('trips.count', { count: trips().length }) }}
              @for (total of totals(); track total.unit) {
                · {{ distance(total.distance, total.unit) }}
              }
            </p>
          }
          <ul class="rows">
            @for (trip of trips(); track trip.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ i18n.formatLocalDate(trip.tripDate) }} · {{ trip.vehicleLabel }}
                    @if (trip.plate) {
                      ({{ trip.plate }})
                    }
                  </span>
                  <span class="row-meta">
                    {{ trip.workerName }} ·
                    {{
                      i18n.t('trips.readings', {
                        start: number(trip.startReading),
                        end: number(trip.endReading),
                      })
                    }}
                    · {{ distance(trip.endReading - trip.startReading, trip.unit) }}
                    @if (trip.purpose) {
                      · {{ i18n.t(purposeKey(trip.purpose)) }}
                    }
                    @if (trip.worksiteLabel) {
                      · {{ trip.worksiteLabel }}
                    }
                  </span>
                  @if (trip.lateReason) {
                    <span class="row-meta small">
                      {{ i18n.t('trips.recordedLate', { reason: trip.lateReason }) }}
                    </span>
                  }
                  @if (trip.corrections.length > 0) {
                    <span class="row-meta">
                      <span class="badge">{{ i18n.t('trips.corrected') }}</span>
                      {{
                        i18n.t('trips.recorded', {
                          start: number(trip.recordedStartReading),
                          end: number(trip.recordedEndReading),
                        })
                      }}
                    </span>
                    @for (correction of trip.corrections; track correction.id) {
                      <span class="row-meta small">
                        {{
                          i18n.t('trips.correctionBy', {
                            name: correction.correctedByName ?? '—',
                            reason: correction.reason,
                          })
                        }}
                      </span>
                    }
                  }
                </div>
                @if (session.isAdmin() || correctable().has(trip.id)) {
                  <div class="row-actions">
                    @if (editing()?.id === trip.id) {
                      <form class="form" (submit)="correct($event, trip)">
                        <div class="form-row">
                          <div class="field">
                            <label class="field-label" [for]="'fix-start-' + trip.id">{{
                              i18n.t('trips.startReading')
                            }}</label>
                            <input
                              [id]="'fix-start-' + trip.id"
                              type="number"
                              inputmode="numeric"
                              min="0"
                              step="1"
                              required
                              [value]="fixStart()"
                              (input)="fixStart.set($any($event.target).value)"
                            />
                          </div>
                          <div class="field">
                            <label class="field-label" [for]="'fix-end-' + trip.id">{{
                              i18n.t('trips.endReading')
                            }}</label>
                            <input
                              [id]="'fix-end-' + trip.id"
                              type="number"
                              inputmode="numeric"
                              min="0"
                              step="1"
                              required
                              [value]="fixEnd()"
                              (input)="fixEnd.set($any($event.target).value)"
                            />
                          </div>
                        </div>
                        <div class="field">
                          <label class="field-label" [for]="'fix-reason-' + trip.id">{{
                            i18n.t('trips.reason')
                          }}</label>
                          <input
                            [id]="'fix-reason-' + trip.id"
                            required
                            minlength="3"
                            maxlength="500"
                            [value]="fixReason()"
                            (input)="fixReason.set($any($event.target).value)"
                          />
                        </div>
                        <div class="row-actions">
                          <button
                            type="submit"
                            class="btn btn-primary"
                            [disabled]="busy() || fixReason().trim().length < 3"
                          >
                            {{ i18n.t('trips.saveCorrection') }}
                          </button>
                          <button
                            type="button"
                            class="btn btn-secondary"
                            (click)="editing.set(null)"
                          >
                            {{ i18n.t('common.cancel') }}
                          </button>
                        </div>
                      </form>
                    } @else {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="
                          i18n.t('trips.correctLabel', {
                            vehicle: trip.vehicleLabel,
                            date: i18n.formatLocalDate(trip.tripDate),
                          })
                        "
                        (click)="startCorrection(trip)"
                      >
                        {{ i18n.t('trips.correct') }}
                      </button>
                    }
                  </div>
                }
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('trips.none') }}</li>
            }
          </ul>
        </section>
      </div>
    </div>
  `,
})
export class Trips implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly today = localToday(this.company.timeZone());
  protected readonly from = signal(`${this.today.slice(0, 8)}01`);
  protected readonly to = signal(this.today);
  protected readonly trips = signal<readonly Trip[]>([]);
  protected readonly loaded = signal<TripList | null>(null);
  protected readonly correctable = computed(() => new Set(this.loaded()?.correctable ?? []));
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly editing = signal<Trip | null>(null);
  protected readonly fixStart = signal('');
  protected readonly fixEnd = signal('');
  protected readonly fixReason = signal('');
  protected readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly missedVehicle = signal('');
  protected readonly missedWorker = signal('');
  protected readonly missedDate = signal('');
  protected readonly missedStart = signal('');
  protected readonly missedEnd = signal('');
  protected readonly missedReason = signal('');
  /** Everyone who ever held the chosen vehicle; the server checks they held it on the day. */
  protected readonly holders = computed(() => {
    const vehicle = this.vehicles().find((v) => v.id === this.missedVehicle());
    const seen = new Map<string, string>();
    for (const a of vehicle?.assignments ?? []) seen.set(a.workerId, a.workerName);
    return [...seen].map(([id, name]) => ({ id, name }));
  });
  protected readonly canRecordMissed = computed(
    () =>
      this.missedVehicle() !== '' &&
      this.missedWorker() !== '' &&
      this.missedDate() !== '' &&
      this.missedStart() !== '' &&
      this.missedEnd() !== '' &&
      this.missedReason().trim().length >= 3,
  );

  protected readonly totals = computed(() => totalsByUnit(this.trips()));
  protected readonly scopeHint = computed<MessageKey>(() => {
    const role = this.session.user()?.role;
    return role === 'admin'
      ? 'trips.scopeAll'
      : role === 'supervisor'
        ? 'trips.scopeSupervisor'
        : 'trips.scopeOwn';
  });

  ngOnInit(): void {
    void this.fetch();
    if (this.session.isAdmin()) void this.loadVehicles();
  }

  private async loadVehicles(): Promise<void> {
    try {
      this.vehicles.set(
        (await this.api.get<{ vehicles: VehicleView[] }>('/vehicles')).vehicles.filter(
          (vehicle) => vehicle.state === 'active',
        ),
      );
    } catch {
      // The form stays empty; the trips list works on its own.
    }
  }

  /** Records a trip a worker missed, for that worker; the server keeps who and why. */
  protected async recordMissed(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.canRecordMissed()) return;
    const restore = holdFocus();
    this.busy.set(true);
    this.message.set(null);
    const name = this.holders().find((h) => h.id === this.missedWorker())?.name ?? '';
    try {
      await this.api.send('POST', '/trips', {
        id: crypto.randomUUID(),
        vehicleId: this.missedVehicle(),
        workerId: this.missedWorker(),
        tripDate: this.missedDate(),
        startReading: Number(this.missedStart()),
        endReading: Number(this.missedEnd()),
        reason: this.missedReason().trim(),
      });
      this.missedStart.set('');
      this.missedEnd.set('');
      this.missedReason.set('');
      await this.fetch();
      this.message.set({ text: this.i18n.t('trips.missedSaved', { name }), error: false });
    } catch (error: unknown) {
      const notHeld = error instanceof ApiError && error.reason === 'vehicle-not-assigned';
      this.message.set({
        text: this.i18n.t(notHeld ? 'trips.error.not-held' : tripErrorKey(error)),
        error: true,
      });
    } finally {
      this.busy.set(false);
      restore();
    }
  }

  protected async load(event: Event): Promise<void> {
    event.preventDefault();
    await this.fetch();
  }

  private async fetch(): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const list = await this.api.get<TripList>(`/trips?from=${this.from()}&to=${this.to()}`);
      this.loaded.set(list);
      this.trips.set(list.trips);
    } catch (error: unknown) {
      this.trips.set([]);
      this.message.set({ text: this.i18n.t(tripErrorKey(error)), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  /** Builds the CSV on the device and hands it to the browser as a download. */
  protected download(): void {
    const list = this.loaded();
    if (list === null) return;
    const blob = new Blob([tripsCsv(this.trips())], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-trips-${list.from}-${list.to}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
    this.message.set({ text: this.i18n.t('trips.downloaded'), error: false });
  }

  protected startCorrection(trip: Trip): void {
    this.fixStart.set(String(trip.startReading));
    this.fixEnd.set(String(trip.endReading));
    this.fixReason.set('');
    this.editing.set(trip);
  }

  protected async correct(event: Event, trip: Trip): Promise<void> {
    event.preventDefault();
    const restore = holdFocus();
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('POST', `/trips/${trip.id}/corrections`, {
        id: crypto.randomUUID(),
        version: trip.version,
        startReading: Number(this.fixStart()),
        endReading: Number(this.fixEnd()),
        reason: this.fixReason().trim(),
      });
      this.editing.set(null);
      await this.fetch();
      this.message.set({ text: this.i18n.t('trips.correctionSaved'), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(tripErrorKey(error)), error: true });
    } finally {
      this.busy.set(false);
      restore();
    }
  }

  protected purposeKey(purpose: string): MessageKey {
    return `trips.purpose.${purpose}` as MessageKey;
  }

  protected number(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale()).format(value);
  }

  protected distance(value: number, unit: string): string {
    return `${this.number(value)} ${unit}`;
  }
}
