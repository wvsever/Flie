import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { WorkOrder } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey, PageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { Session } from '../session/session.service';
import { hoursAndMinutes } from '../shared/payroll';
import { localToday } from '../shared/today';
import {
  absenceKind,
  clockOf,
  instantOn,
  leftBeforeResume,
  lostTime,
  STOP_KINDS,
  STOP_WEATHER,
  stopActionPath,
  stopIdOf,
  stopsPath,
  withQueuedStops,
  type ShownStop,
  type SiteStops,
  type StopAction,
  type StopCrewMember,
  type StopKind,
  type StopWeather,
  type StopWorker,
  type WeatherListActivity,
} from '../shared/weather-stops';

/** Refusals this page words itself; anything else uses the shared messages. */
const OWN_REASONS: Readonly<Record<string, PageKey>> = {
  'stale-version': 'weatherStop.error.stale',
  'diary-window': 'weatherStop.error.window',
  'not-at-site': 'weatherStop.error.notAtSite',
  'before-stop': 'weatherStop.error.beforeStop',
  required: 'weatherStop.error.noCrew',
  'choice-off': 'weatherStop.error.choiceOff',
};

/**
 * A site's weather stops of one day (BC6, ADR 0091), for its supervisor and the office. The page
 * fills in the crew from the plan and the time as now; recording, resuming and correcting wait in
 * the phone's outbox, so they work without a signal and are sent once. The hours lost are worked
 * out here. While the company's choice is on, the same form also takes who was told not to come or
 * could not start: a whole day, without hours. Advice only: no amount, no decision about wage, and nothing is blocked.
 */
@Component({
  selector: 'flie-site-weather-stop',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    .choices {
      display: grid;
      gap: 0.25rem;
    }
    .choice {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 44px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: end;
    }
    .actions .field {
      margin: 0;
    }
    .crew {
      display: grid;
      gap: 0.375rem;
      margin: 0.5rem 0;
      padding: 0;
      list-style: none;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('diary.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('weatherStop.title') }}</h1>
        <p class="muted">{{ data()?.siteLabel }}</p>
      </header>

      <div class="field">
        <label class="field-label" for="weather-date">{{ i18n.t('diary.day') }}</label>
        <input
          id="weather-date"
          type="date"
          [max]="today()"
          [value]="day()"
          (change)="choose($any($event.target).value)"
        />
      </div>

      @if (offline()) {
        <p class="muted small">{{ i18n.t('weatherStop.offline') }}</p>
      }
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (saved()) {
        <p class="notice" role="status">{{ i18n.t('weatherStop.saved') }}</p>
      }
      @for (action of rejected(); track action.id) {
        <p class="notice notice-error" role="alert">
          {{ i18n.t('weatherStop.rejected', { reason: i18n.t(rejectedKey(action)) }) }}
          <button type="button" class="link-button" (click)="discard(action.id)">
            {{ i18n.t('photos.remove') }}
          </button>
        </p>
      }

      @for (stop of shown(); track stop.id; let n = $index) {
        <section class="card" [attr.aria-labelledby]="'stop-' + n">
          <h2 [id]="'stop-' + n">
            {{ i18n.t(weatherKey(stop.weather)) }},
            {{ spanText(stop) }}
          </h2>
          <p class="small muted">
            {{ i18n.t('weatherStop.recordedBy', { name: stop.recordedByName }) }}
            @if (stop.waiting) {
              · {{ i18n.t('weatherStop.waiting') }}
            }
          </p>
          @if (stop.withdrawn) {
            <p>{{ i18n.t('weatherStop.withdrawn') }}</p>
          } @else {
            @if (stop.workers.length === 0) {
              <p class="muted">{{ i18n.t('weatherStop.crewLater') }}</p>
            }
            <ul class="crew">
              @for (worker of stop.workers; track worker.workerId) {
                <li>
                  <strong>{{ worker.workerName }}</strong>:
                  {{ absent(stop) ? absentText(worker) : lostText(stop, worker) }}
                  @if (admin() && left(stop, worker)) {
                    <br /><span class="small">{{ i18n.t('weatherStop.left') }}</span>
                  }
                </li>
              }
            </ul>
            @if (canWrite() && absent(stop)) {
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="act(stop, 'withdraw', {})"
              >
                {{ i18n.t('weatherStop.withdraw') }}
              </button>
            } @else if (canWrite()) {
              <label class="choice">
                <input
                  type="checkbox"
                  [checked]="stop.keptAvailable"
                  [disabled]="busy()"
                  (change)="keep(stop, $any($event.target).checked)"
                />
                <span>{{ i18n.t('weatherStop.kept') }}</span>
              </label>
              <div class="actions">
                <div class="field">
                  <label class="field-label" [for]="'resume-' + n">{{
                    i18n.t('weatherStop.resumeTime')
                  }}</label>
                  <input
                    #resume
                    type="time"
                    [id]="'resume-' + n"
                    [value]="stop.resumedAt === null ? nowClock() : clock(stop.resumedAt)"
                  />
                </div>
                <button
                  type="button"
                  class="btn btn-primary"
                  [disabled]="busy()"
                  (click)="resumeAt(stop, resume.value)"
                >
                  {{
                    stop.resumedAt === null
                      ? i18n.t('weatherStop.resume')
                      : i18n.t('weatherStop.changeResume')
                  }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="act(stop, 'withdraw', {})"
                >
                  {{ i18n.t('weatherStop.withdraw') }}
                </button>
              </div>
            } @else if (stop.keptAvailable) {
              <p>{{ i18n.t('weatherStop.kept') }}</p>
            }
          }
        </section>
      }

      @if (stopped() && otherWork().length > 0) {
        <section class="card" aria-labelledby="weather-other-work">
          <h2 id="weather-other-work">{{ i18n.t('weatherStop.otherWork') }}</h2>
          <ul>
            @for (order of otherWork(); track order.id) {
              <li>{{ order.title }}</li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('weatherStop.otherWorkHint') }}</p>
        </section>
      }

      @if (canWrite()) {
        <section class="card" aria-labelledby="weather-new">
          <h2 id="weather-new">{{ i18n.t('weatherStop.new') }}</h2>
          <form class="form" (submit)="record($event)">
            @if (absences()) {
              <div class="field">
                <label class="field-label" for="stop-kind">{{ i18n.t('weatherStop.kind') }}</label>
                <select id="stop-kind" (change)="kind.set($any($event.target).value)">
                  @for (option of kinds; track option) {
                    <option [value]="option" [selected]="kind() === option">
                      {{ i18n.t(kindKey(option)) }}
                    </option>
                  }
                </select>
              </div>
            }
            <div class="field">
              <label class="field-label" for="stop-weather">{{ i18n.t('diary.weather') }}</label>
              <select id="stop-weather" (change)="weather.set($any($event.target).value)">
                @for (option of weathers; track option) {
                  <option [value]="option" [selected]="weather() === option">
                    {{ i18n.t(weatherKey(option)) }}
                  </option>
                }
              </select>
            </div>
            @if (!wholeDay()) {
              <div class="field">
                <label class="field-label" for="stop-time">{{ i18n.t('weatherStop.time') }}</label>
                <input
                  id="stop-time"
                  type="time"
                  required
                  [value]="time()"
                  (input)="time.set($any($event.target).value)"
                />
              </div>
            }
            @if (crew().length > 0) {
              <fieldset>
                <legend class="field-label">
                  {{ i18n.t(wholeDay() ? 'weatherStop.crewAbsent' : 'weatherStop.crew') }}
                </legend>
                <div class="choices">
                  @for (member of crew(); track member.workerId) {
                    <label class="choice">
                      <input
                        type="checkbox"
                        [checked]="chosen().has(member.workerId)"
                        (change)="pick(member.workerId, $any($event.target).checked)"
                      />
                      <span
                        >{{ member.workerName }}
                        <span class="small muted">{{ memberText(member) }}</span></span
                      >
                    </label>
                  }
                </div>
              </fieldset>
            } @else {
              <p class="muted">{{ i18n.t('weatherStop.crewLater') }}</p>
            }
            @if (!wholeDay()) {
              <label class="choice">
                <input
                  type="checkbox"
                  [checked]="kept()"
                  (change)="kept.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('weatherStop.kept') }}</span>
              </label>
            }
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || (crew().length > 0 && chosen().size === 0)"
            >
              {{ i18n.t(wholeDay() ? 'weatherStop.recordAbsent' : 'weatherStop.record') }}
            </button>
          </form>
        </section>
      }

      <p class="small muted">{{ i18n.t('weatherStop.hoursHint') }}</p>
      <p class="small muted">{{ i18n.t(lawKey()) }}</p>
      @if (absences()) {
        <p class="small muted">{{ i18n.t('weatherStop.absentHint') }}</p>
      }
    </div>
  `,
})
export class SiteWeatherStop implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly company = inject(CompanyProfile);
  private readonly cache = inject(AccountCache);
  private readonly outbox = inject(Outbox);
  private readonly session = inject(Session);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();
  /** Bound from the `date` query parameter; today when absent. */
  readonly date = input<string | undefined>(undefined);

  protected readonly weathers = STOP_WEATHER;
  protected readonly kinds = STOP_KINDS;
  protected readonly admin = this.session.isAdmin;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly day = signal('');
  protected readonly data = signal<SiteStops | null>(null);
  private readonly now = signal(new Date().toISOString());
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly saved = signal(false);
  protected readonly error = signal<string | null>(null);
  private readonly orders = signal<readonly WorkOrder[]>([]);
  private readonly listActivity = signal<WeatherListActivity | null>(null);

  protected readonly weather = signal<StopWeather>('rain');
  protected readonly kind = signal<StopKind>('stopped');
  protected readonly time = signal('');
  protected readonly kept = signal(false);
  protected readonly chosen = signal<ReadonlySet<string>>(new Set());

  protected readonly crew = computed(() => this.data()?.crew ?? []);
  /** Without an answer or a saved copy, the phone still takes a stop; the server checks it. */
  protected readonly canWrite = computed(() => this.data()?.canWrite ?? this.offline());
  /** Whether the company records whole days not worked (Settings, Company choices). */
  protected readonly absences = computed(() => this.data()?.absences ?? false);
  protected readonly wholeDay = computed(() => this.absences() && this.kind() !== 'stopped');
  private readonly stopActions = computed(() =>
    this.outbox.actions().filter((action) => stopIdOf(action) !== null),
  );
  protected readonly shown = computed<ShownStop[]>(() => {
    const pending = this.stopActions().filter((action) => action.state === 'pending');
    const waiting = new Set(pending.map((action) => stopIdOf(action)));
    const day = this.data() ?? {
      worksiteId: this.id(),
      siteLabel: '',
      date: this.day(),
      crew: [],
      stops: [],
    };
    // Changes the server confirmed since the list was read still show, but no longer as waiting.
    return withQueuedStops(
      day,
      [...this.outbox.confirmed(), ...pending],
      this.session.user()?.displayName ?? '',
    ).map((stop) => ({ ...stop, waiting: waiting.has(stop.id) }));
  });
  protected readonly rejected = computed(() =>
    this.stopActions().filter(
      (action) =>
        action.state === 'rejected' &&
        (action.path === stopsPath(this.id()) ||
          this.shown().some((stop) => stop.id === stopIdOf(action))),
    ),
  );
  /** Whether the work is stopped now: the time to look for a sheltered task (art. 3). */
  protected readonly stopped = computed(
    () =>
      this.day() === this.today() &&
      this.shown().some(
        (stop) => stop.resumedAt === null && !stop.withdrawn && absenceKind(stop) === null,
      ),
  );
  protected readonly otherWork = computed(() =>
    this.orders().filter((order) => order.state === 'assigned' || order.state === 'in-progress'),
  );

  private readonly onOnline = (): void => {
    void this.refresh();
  };

  ngOnInit(): void {
    const asked = this.date();
    const today = this.today();
    this.day.set(
      asked !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(asked) && asked <= today ? asked : today,
    );
    this.time.set(this.nowClock());
    window.addEventListener('online', this.onOnline);
    void this.load(true);
    void this.api
      .get<{ workOrders: WorkOrder[] }>(`/worksites/${this.id()}/work-orders`)
      .then(({ workOrders }) => {
        this.orders.set(workOrders);
      })
      .catch(() => undefined);
    void this.api
      .get<{ weatherListActivity?: WeatherListActivity | null }>('/company-choices')
      .then((choices) => {
        this.listActivity.set(choices.weatherListActivity ?? null);
      })
      .catch(() => undefined);
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
  }

  protected choose(value: string): void {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value > this.today() || value === this.day()) return;
    this.day.set(value);
    this.data.set(null);
    this.saved.set(false);
    void this.router.navigate([], { queryParams: { date: value }, replaceUrl: true });
    void this.load(true);
  }

  /** The server's day, or the copy this phone saw last when offline. */
  private async load(fill = false): Promise<void> {
    const day = this.day();
    const key = `weather-stops:${this.id()}:${day}`;
    const included = this.outbox.confirmed();
    this.error.set(null);
    let data: SiteStops | undefined;
    try {
      data = await this.api.get<SiteStops>(`${stopsPath(this.id())}?date=${day}`);
      if (this.day() !== day) return;
      this.outbox.clearConfirmed(included);
      this.offline.set(false);
      await this.cache.put(key, data);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status !== 0) {
        this.error.set(
          this.i18n.t(
            error.status === 404 || error.status === 403 ? 'notFound.title' : error.messageKey(),
          ),
        );
        return;
      }
      data = await this.cache.get<SiteStops>(key);
      if (this.day() !== day) return;
      this.offline.set(true);
    }
    if (data === undefined) return;
    this.now.set(new Date().toISOString());
    this.data.set(data);
    // Who is planned here today, or has already started here, is ticked; the foreman changes it.
    if (fill)
      this.chosen.set(
        new Set(
          data.crew
            .filter(
              (member) => member.planned.length > 0 || member.recorded.some((time) => time.here),
            )
            .map((member) => member.workerId),
        ),
      );
  }

  /** Sends what waits in the outbox, then reads the day again. */
  private async refresh(): Promise<void> {
    await this.outbox.sync();
    await this.load();
  }

  protected pick(workerId: string, on: boolean): void {
    const chosen = new Set(this.chosen());
    if (on) chosen.add(workerId);
    else chosen.delete(workerId);
    this.chosen.set(chosen);
  }

  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    const wholeDay = this.wholeDay();
    // A whole day not worked starts at midnight; the server sets it itself.
    const stoppedAt = instantOn(
      this.day(),
      wholeDay ? '00:00' : this.time(),
      this.company.timeZone(),
    );
    if (stoppedAt === null) return;
    const body = {
      id: crypto.randomUUID(),
      date: this.day(),
      weather: this.weather(),
      stoppedAt,
      keptAvailable: !wholeDay && this.kept(),
      ...(wholeDay ? { kind: this.kind() } : {}),
      // Without a crew list the server takes who is planned or has time at the site.
      ...(this.crew().length > 0 ? { workerIds: [...this.chosen()] } : {}),
    };
    await this.queue(stopsPath(this.id()), body);
    this.kept.set(false);
    this.kind.set('stopped');
  }

  protected async resumeAt(stop: ShownStop, time: string): Promise<void> {
    const resumedAt = instantOn(stop.date, time, this.company.timeZone());
    if (resumedAt === null) return;
    if (resumedAt <= stop.stoppedAt) {
      this.saved.set(false);
      this.error.set(this.i18n.t('weatherStop.error.beforeStop'));
      return;
    }
    await this.act(stop, 'resume', { resumedAt });
  }

  protected async keep(stop: ShownStop, keptAvailable: boolean): Promise<void> {
    await this.act(stop, 'keep-available', { keptAvailable });
  }

  protected async act(
    stop: ShownStop,
    action: StopAction,
    extra: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.queue(stopActionPath(stop.id), {
      mutationId: crypto.randomUUID(),
      action,
      version: stop.version,
      ...extra,
    });
  }

  /** Every change waits in the outbox first, so it survives a lost signal and is sent once. */
  private async queue(
    path: string,
    body: Record<string, unknown> & ({ id: string } | { mutationId: string }),
  ): Promise<void> {
    this.busy.set(true);
    this.saved.set(false);
    this.error.set(null);
    try {
      await this.outbox.add(path, body);
      this.saved.set(true);
    } finally {
      this.busy.set(false);
    }
    await this.refresh();
    if (this.rejected().length > 0) this.saved.set(false);
  }

  protected async discard(id: string): Promise<void> {
    await this.outbox.discard(id);
  }

  protected rejectedKey(action: OutboxAction): MessageKey {
    const own = action.reason === null ? undefined : OWN_REASONS[action.reason];
    return own ?? new ApiError(409, action.reason, null).messageKey();
  }

  protected weatherKey(weather: StopWeather): `diary.weather.${StopWeather}` {
    return `diary.weather.${weather}`;
  }

  protected kindKey(kind: StopKind): PageKey {
    return `weatherStop.kind.${kind}`;
  }

  protected absent(stop: ShownStop): boolean {
    return absenceKind(stop) !== null;
  }

  protected spanText(stop: ShownStop): string {
    const kind = absenceKind(stop);
    if (kind !== null) return this.i18n.t(`weatherStop.day.${kind}`);
    const from = this.clock(stop.stoppedAt);
    return stop.resumedAt === null
      ? this.i18n.t('weatherStop.since', { from })
      : this.i18n.t('weatherStop.between', { from, to: this.clock(stop.resumedAt) });
  }

  protected absentText(worker: StopWorker): string {
    const planned = this.plannedText(worker);
    return worker.recorded.length === 0
      ? planned
      : `${planned} · ${this.i18n.t('weatherStop.absentWorked')}`;
  }

  protected lawKey(): MessageKey {
    return `weatherStop.law.${this.listActivity() ?? 'unknown'}`;
  }

  protected clock(iso: string): string {
    return clockOf(iso, this.company.timeZone());
  }

  protected nowClock(): string {
    return this.clock(new Date().toISOString());
  }

  private plannedText(member: StopCrewMember): string {
    const times = member.planned.map((range) => `${range.startsAt}–${range.endsAt}`).join(', ');
    return times === ''
      ? this.i18n.t('weatherStop.notPlanned')
      : this.i18n.t('weatherStop.planned', { times });
  }

  protected memberText(member: StopCrewMember): string {
    const start = member.recorded.find((time) => time.here)?.startedAt;
    return [
      this.plannedText(member),
      start === undefined
        ? this.i18n.t('weatherStop.notStarted')
        : this.i18n.t('weatherStop.started', { time: this.clock(start) }),
    ].join(' · ');
  }

  protected lostText(stop: ShownStop, worker: StopWorker): string {
    const lost = lostTime([{ stop, worker }], this.company.timeZone(), this.now());
    if (lost.state === 'no-start') return this.i18n.t('weatherStop.noStart');
    if (lost.state === 'no-plan') return this.i18n.t('weatherStop.noPlan');
    const hours = this.i18n.t('weatherStop.lost', { hours: hoursAndMinutes(lost.lostMinutes) });
    return lost.workedDuringMinutes === 0
      ? hours
      : `${hours} · ${this.i18n.t('weatherStop.workedDuring', {
          hours: hoursAndMinutes(lost.workedDuringMinutes),
        })}`;
  }

  protected left(stop: ShownStop, worker: StopWorker): boolean {
    return leftBeforeResume(stop, worker);
  }
}
