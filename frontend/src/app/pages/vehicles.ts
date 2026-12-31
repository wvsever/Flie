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
import type { OdometerUnit, VehicleView, Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { EndDate } from '../shared/end-date';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { downloadFirst, type TachographList } from './tachograph-rules';
import { LowEmissionZones } from './low-emission-zones';
import { VehicleEmissions } from './vehicle-emissions';
import { VehicleService } from './vehicle-service';
import { knownReading } from './vehicle-service-rules';
import type { PaperFiles } from './record-files';
import { VehiclePapers } from './vehicle-papers';
import type { VehiclePaper, VehiclePaperAnswer } from './vehicle-paper-rules';

const NO_PAPERS: readonly VehiclePaper[] = [];

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'overlapping-vehicle-assignment': 'vehicles.error.overlapping',
  'vehicle-assigned': 'vehicles.error.assigned',
  'vehicle-archived': 'vehicles.error.archived',
  'worker-inactive': 'error.worker-inactive',
  'already-ended': 'error.already-ended',
  'end-before-start': 'error.end-before-start',
  'endsOn:before-start': 'error.end-before-start',
  'label:length': 'vehicles.error.label',
  'plate:length': 'vehicles.error.plate',
};

/**
 * Company vehicles for administrators (E3, ADR 0021): register one with its odometer unit,
 * assign it to one worker over dates, end that to hand a shared vehicle to someone else, and
 * archive it once nobody holds it.
 */
@Component({
  selector: 'flie-vehicles',
  imports: [EndDate, LowEmissionZones, RouterLink, VehicleEmissions, VehicleService, VehiclePapers],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .vehicle-row {
      align-items: flex-start;
    }
    .vehicle-row .row-main {
      gap: 0.5rem;
    }
    /* The worker list keeps its prompt readable; the date and button wrap below when needed. */
    .vehicle-row .grow {
      min-width: min(100%, 13.5rem);
    }
    .vehicle-assignments {
      display: grid;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .vehicle-assignments > li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem 0.75rem;
    }
    /* Laptops: the archive button stays at the top right, beside the vehicle's name. */
    @media (min-width: 1024px) {
      .vehicle-row {
        flex-wrap: nowrap;
      }
    }
  `,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('vehicles.title') }}</h1>
        <p class="muted">{{ i18n.t('vehicles.hint') }}</p>
        <p>
          <a routerLink="/trips">{{ i18n.t('trips.title') }}</a> ·
          <a routerLink="/vehicle-costs">{{ i18n.t('vehicleCosts.title') }}</a> ·
          <a routerLink="/tachographs">{{ i18n.t('tacho.title') }}</a> ·
          <a routerLink="/vehicle-letters">{{ i18n.t('vehicleLetters.title') }}</a> ·
          <a routerLink="/tools">{{ i18n.t('tools.title') }}</a> ·
          <a routerLink="/vehicle-loads">{{ i18n.t('loads.title') }}</a>
        </p>
      </header>

      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }

      <div class="col col-side col-sticky">
        <section class="card" aria-labelledby="new-vehicle-heading">
          <h2 id="new-vehicle-heading">{{ i18n.t('vehicles.add') }}</h2>
          <form class="form" (submit)="create($event)">
            <div class="field">
              <label class="field-label" for="vehicle-label">{{ i18n.t('vehicles.label') }}</label>
              <input
                id="vehicle-label"
                required
                maxlength="80"
                autocomplete="off"
                [value]="label()"
                (input)="label.set($any($event.target).value)"
              />
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="vehicle-plate">{{
                  i18n.t('vehicles.plate')
                }}</label>
                <input
                  id="vehicle-plate"
                  maxlength="20"
                  autocomplete="off"
                  autocapitalize="characters"
                  spellcheck="false"
                  [value]="plate()"
                  (input)="plate.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="vehicle-unit">{{ i18n.t('vehicles.unit') }}</label>
                <select
                  id="vehicle-unit"
                  aria-describedby="vehicle-unit-hint"
                  (change)="unit.set($any($event.target).value)"
                >
                  <option value="km" [selected]="unit() === 'km'">
                    {{ i18n.t('vehicles.km') }}
                  </option>
                  <option value="mi" [selected]="unit() === 'mi'">
                    {{ i18n.t('vehicles.mi') }}
                  </option>
                </select>
              </div>
            </div>
            <span id="vehicle-unit-hint" class="muted small">{{
              i18n.t('vehicles.unitHint')
            }}</span>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || label().trim() === ''"
            >
              {{ i18n.t('common.add') }}
            </button>
          </form>
        </section>
      </div>

      <div class="col col-main">
        <section class="card" aria-labelledby="vehicles-heading">
          <h2 id="vehicles-heading">{{ i18n.t('vehicles.list') }}</h2>
          <ul class="rows">
            @for (vehicle of vehicles(); track vehicle.id) {
              <li class="row vehicle-row" [class.row-inactive]="vehicle.state === 'archived'">
                <div class="row-main">
                  <span class="row-title">
                    {{ vehicle.label }}
                    @if (vehicle.plate) {
                      ({{ vehicle.plate }})
                    }
                  </span>
                  <span class="row-meta">
                    {{ i18n.t(vehicle.unit === 'km' ? 'vehicles.km' : 'vehicles.mi') }} ·
                    {{
                      vehicle.lastReading === null
                        ? i18n.t('vehicles.noReading')
                        : i18n.t('vehicles.lastReading', {
                            reading: number(vehicle.lastReading),
                            unit: vehicle.unit,
                          })
                    }}
                    @if (costReading(vehicle); as reading) {
                      ·
                      {{
                        i18n.t('vehicles.costReading', {
                          reading: number(reading),
                          unit: vehicle.unit,
                        })
                      }}
                    }
                    @if (vehicle.state === 'archived') {
                      ·
                      <span class="badge" data-status="deactivated">{{
                        i18n.t('vehicles.archived')
                      }}</span>
                    }
                  </span>
                  <flie-vehicle-emissions [vehicle]="vehicle" (saved)="reload()" />
                  <flie-vehicle-service [vehicle]="vehicle" (saved)="reload()" />
                  <flie-vehicle-papers
                    [vehicle]="vehicle"
                    [papers]="papersOf(vehicle.id)"
                    [reminderDays]="reminderDays()"
                    [files]="paperFiles()"
                    (saved)="reload()"
                  />
                  <ul class="vehicle-assignments">
                    @for (assignment of vehicle.assignments; track assignment.id) {
                      <li>
                        <span>{{ assignment.workerName }} · {{ period(assignment) }}</span>
                        @if (assignment.endsOn === null || assignment.endsOn >= today) {
                          <flie-end-date
                            [label]="
                              i18n.t('vehicles.endFor', {
                                vehicle: vehicle.label,
                                name: assignment.workerName,
                              })
                            "
                            [min]="assignment.startsOn"
                            [defaultDate]="today"
                            [disabled]="busy()"
                            (endConfirmed)="endAssignment(assignment, $event)"
                          />
                        }
                      </li>
                    } @empty {
                      <li class="muted small">{{ i18n.t('vehicles.unassigned') }}</li>
                    }
                  </ul>
                  @if (vehicle.state === 'active') {
                    @if (inUse(vehicle)) {
                      <p class="muted small" data-handover-hint>
                        {{ i18n.t('vehicles.handover') }}
                      </p>
                    }
                    <form class="form-row" (submit)="assign($event, vehicle)">
                      <div class="field grow">
                        <label class="field-label" [for]="'assign-worker-' + vehicle.id">{{
                          i18n.t('vehicles.assignTo', { vehicle: vehicle.label })
                        }}</label>
                        <select
                          [id]="'assign-worker-' + vehicle.id"
                          (change)="pick(vehicle.id, 'workerId', $any($event.target).value)"
                        >
                          <option value="" [selected]="draft(vehicle.id).workerId === ''">
                            {{ i18n.t('vehicles.chooseWorker') }}
                          </option>
                          @for (worker of activeWorkers(); track worker.id) {
                            <option
                              [value]="worker.id"
                              [selected]="worker.id === draft(vehicle.id).workerId"
                            >
                              {{ worker.displayName }}
                            </option>
                          }
                        </select>
                      </div>
                      <div class="field">
                        <label class="field-label" [for]="'assign-from-' + vehicle.id">{{
                          i18n.t('vehicles.startsOn')
                        }}</label>
                        <input
                          [id]="'assign-from-' + vehicle.id"
                          type="date"
                          required
                          [value]="draft(vehicle.id).startsOn"
                          (input)="pick(vehicle.id, 'startsOn', $any($event.target).value)"
                        />
                      </div>
                      <button
                        type="submit"
                        class="btn btn-primary"
                        [disabled]="busy() || draft(vehicle.id).workerId === ''"
                      >
                        {{ i18n.t('vehicles.assign') }}
                      </button>
                    </form>
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      (vehicle.state === 'active'
                        ? i18n.t('common.archive')
                        : i18n.t('common.restore')) +
                      ': ' +
                      vehicle.label
                    "
                    (click)="setState(vehicle)"
                  >
                    {{
                      vehicle.state === 'active'
                        ? i18n.t('common.archive')
                        : i18n.t('common.restore')
                    }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('vehicles.none') }}</li>
            }
          </ul>
        </section>
        <flie-low-emission-zones />
      </div>
    </div>
  `,
})
export class Vehicles implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly today = localToday(this.company.timeZone());
  protected readonly vehicles = signal<readonly VehicleView[]>([]);
  private readonly workers = signal<readonly Worker[]>([]);
  /** Every vehicle's papers (BC45, ADR 0049) and the reminder period they share with permits. */
  private readonly papers = signal<readonly VehiclePaper[]>([]);
  protected readonly paperFiles = signal<PaperFiles>({ files: [], ready: true });
  protected readonly reminderDays = signal(14);
  protected readonly activeWorkers = computed(() =>
    this.workers().filter((worker) => worker.active && !worker.erased),
  );
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly label = signal('');
  protected readonly plate = signal('');
  protected readonly unit = signal<OdometerUnit>('km');
  private readonly drafts = signal<
    Readonly<Record<string, { workerId: string; startsOn: string }>>
  >({});

  ngOnInit(): void {
    void this.load();
  }

  /** After a child card saved: show the new version, so the next save is not refused. */
  protected reload(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [{ vehicles }, { workers }, papers, paperFiles] = await Promise.all([
        this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<VehiclePaperAnswer>('/vehicle-papers'),
        this.api.get<PaperFiles>('/vehicle-paper-files'),
      ]);
      this.vehicles.set(vehicles);
      this.workers.set(workers);
      this.papers.set(papers.papers);
      this.paperFiles.set(paperFiles);
      this.reminderDays.set(papers.reminderDays);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private readonly papersByVehicle = computed(() => {
    const byVehicle = new Map<string, VehiclePaper[]>();
    for (const paper of this.papers())
      byVehicle.set(paper.vehicleId, [...(byVehicle.get(paper.vehicleId) ?? []), paper]);
    return byVehicle;
  });

  protected papersOf(vehicleId: string): readonly VehiclePaper[] {
    return this.papersByVehicle().get(vehicleId) ?? NO_PAPERS;
  }

  protected draft(vehicleId: string): { workerId: string; startsOn: string } {
    return this.drafts()[vehicleId] ?? { workerId: '', startsOn: this.today };
  }

  protected pick(vehicleId: string, field: 'workerId' | 'startsOn', value: string): void {
    this.drafts.update((all) => ({
      ...all,
      [vehicleId]: { ...this.draft(vehicleId), [field]: value },
    }));
  }

  /** A reading typed with the costs, when it is higher than the last trip's. */
  protected costReading(vehicle: VehicleView): number | null {
    const known = knownReading(vehicle);
    return known === vehicle.lastReading ? null : known;
  }

  protected inUse(vehicle: VehicleView): boolean {
    return vehicle.assignments.some(({ endsOn }) => endsOn === null || endsOn >= this.today);
  }

  protected period(assignment: { startsOn: string; endsOn: string | null }): string {
    const from = this.i18n.formatLocalDate(assignment.startsOn);
    return assignment.endsOn === null
      ? this.i18n.t('common.from', { date: from })
      : this.i18n.t('common.fromTo', { from, to: this.i18n.formatLocalDate(assignment.endsOn) });
  }

  protected number(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale()).format(value);
  }

  protected async create(event: Event): Promise<void> {
    event.preventDefault();
    await this.run('vehicles.added', async () => {
      await this.api.send('POST', '/vehicles', {
        label: this.label().trim(),
        plate: this.plate().trim() === '' ? null : this.plate().trim(),
        unit: this.unit(),
      });
      this.label.set('');
      this.plate.set('');
    });
  }

  protected async assign(event: Event, vehicle: VehicleView): Promise<void> {
    event.preventDefault();
    const draft = this.draft(vehicle.id);
    await this.run('vehicles.assigned', async () => {
      await this.api.send('POST', `/vehicles/${vehicle.id}/assignments`, {
        workerId: draft.workerId,
        startsOn: draft.startsOn,
        endsOn: null,
      });
      this.drafts.update((all) => ({
        ...all,
        [vehicle.id]: { workerId: '', startsOn: this.today },
      }));
    });
  }

  protected async endAssignment(
    assignment: { id: string; version: number },
    endsOn: string,
  ): Promise<void> {
    await this.run('vehicles.ended', () =>
      this.api.send('POST', `/vehicle-assignments/${assignment.id}/end`, {
        endsOn,
        version: assignment.version,
      }),
    );
  }

  /** Asks first when the vehicle's tachograph was not downloaded today (BC119, ADR 0248). */
  private async mayArchive(vehicle: VehicleView): Promise<boolean> {
    try {
      const { today, vehicles } = await this.api.get<TachographList>('/vehicle-tachographs');
      const line = vehicles.find(({ vehicleId }) => vehicleId === vehicle.id);
      return (
        !downloadFirst(line?.tachograph, today) ||
        window.confirm(this.i18n.t('tacho.archiveFirst', { vehicle: vehicle.label }))
      );
    } catch {
      return true; // A question only: without an answer the vehicle can still be archived.
    }
  }

  protected async setState(vehicle: VehicleView): Promise<void> {
    if (vehicle.state === 'active' && !(await this.mayArchive(vehicle))) return;
    await this.run(vehicle.state === 'active' ? 'vehicles.archivedDone' : 'vehicles.restored', () =>
      this.api.send('PATCH', `/vehicles/${vehicle.id}`, {
        state: vehicle.state === 'active' ? 'archived' : 'active',
        version: vehicle.version,
      }),
    );
  }

  private async run(done: MessageKey, action: () => Promise<unknown>): Promise<void> {
    const restore = holdFocus();
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.load();
      this.message.set({ text: this.i18n.t(done), error: false });
    } catch (error: unknown) {
      this.fail(error);
      await this.load();
    } finally {
      this.busy.set(false);
      restore();
    }
  }

  private fail(error: unknown): void {
    const refusal =
      error instanceof ApiError
        ? (REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`] ?? REFUSALS[error.reason ?? ''])
        : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
