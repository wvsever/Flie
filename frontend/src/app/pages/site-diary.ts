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
import type { Assignment, PurchaseList, WorkOrder } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { PageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { refusalError } from '../offline/refusal';
import { formatMoment } from '../shared/crew-messages';
import { deliveriesOn, lineText } from '../shared/purchases';
import {
  DAY_MEASURES,
  DIARY_NOTE_MAX,
  DIARY_WEATHER,
  clockTime,
  formatWorked,
  isDayMark,
  isDiaryWeather,
  materialsByOrder,
  summarize,
  type DayMark,
  type DayMeasure,
  type DiaryEntry,
  type DiarySummary,
  type DiaryWeather,
  type SiteDiaryDay,
} from '../shared/site-diary';
import type { SiteSnags } from '../shared/snags';
import { localToday, shiftDays } from '../shared/today';
import { SiteDiaryPrint } from './site-diary-print';

/** Refusals this page words itself; anything else uses the shared messages. */
const OWN_REASONS: Readonly<Record<string, PageKey>> = {
  'stale-version': 'diary.error.stale',
  'diary-window': 'diary.error.window',
};

/** Days a note can still be written for, today included, as the server allows. */
const WRITABLE_DAYS = 7;

/** What the phone keeps of a site's diary: the notes of the last days, never anyone's hours. */
interface KeptDiary {
  readonly siteLabel: string;
  readonly canWrite: boolean;
  readonly temperatureList: boolean;
  readonly entries: Readonly<Record<string, DiaryEntry | null>>;
}
/** What a person fills in for a day. */
type Written = Pick<DiaryEntry, 'weather' | 'note' | 'dayMark' | 'measures'>;
/** The same, from what waits on this phone. */
const written = ({ body }: OutboxAction): Written => ({
  weather: isDiaryWeather(body['weather']) ? body['weather'] : null,
  note: typeof body['note'] === 'string' ? body['note'] : '',
  dayMark: isDayMark(body['dayMark']) ? body['dayMark'] : null,
  measures: (body['measures'] ?? []) as DayMeasure[],
});

const same = (a: Written | null, b: Written | null): boolean => {
  const text = (one: Written | null): string =>
    JSON.stringify([
      one?.weather ?? null,
      (one?.note ?? '').trim(),
      one?.dayMark ?? null,
      [...(one?.measures ?? [])].sort(),
    ]);
  return text(a) === text(b);
};

const read = async <T>(promise: Promise<T>): Promise<T | null> => {
  try {
    return await promise;
  } catch {
    return null;
  }
};

/**
 * The site diary (BC7 first slice, ADR 0051): one site's day as Flie recorded it, for the site's
 * supervisor and the office. The browser assembles hours, crew, work orders, photos and snags
 * from the routes they already read and says plainly what was not recorded; the server keeps
 * only the day's weather and note. Advice only: it is not an official site journal and blocks
 * nothing. Opened from the site page. Without a signal the day's weather and note can still be
 * written: they wait on the phone, and when somebody else wrote meanwhile the person chooses (ADR
 * 0175).
 */
@Component({
  selector: 'flie-site-diary',
  imports: [RouterLink, SiteDiaryPrint],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .diary-message {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    textarea {
      width: 100%;
      padding: 0.5rem 0.75rem;
      font: inherit;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
    }
    /* The day on its own row, then the previous and next day side by side, on any width. */
    .day-nav {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
      max-width: 28rem;
    }
    .day-nav .field {
      grid-column: 1 / -1;
      order: -1;
      margin: 0;
    }
    .note {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    .ticks {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .tick {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      min-height: 2.75rem;
    }
    .tick input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      margin-top: 0.25rem;
    }
    .facts {
      display: grid;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('diary.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('diary.title') }}</h1>
        <p class="muted">{{ siteLabel() }}</p>
      </header>

      <nav class="day-nav" [attr.aria-label]="i18n.t('diary.dayNav')">
        <button type="button" class="btn" (click)="move(-1)" [disabled]="busy()">
          ← {{ i18n.t('diary.previous') }}
        </button>
        <div class="field">
          <label class="field-label" for="diary-date">{{ i18n.t('diary.day') }}</label>
          <input
            id="diary-date"
            type="date"
            [max]="today()"
            [value]="day()"
            (change)="choose($any($event.target).value)"
          />
        </div>
        <button type="button" class="btn" (click)="move(1)" [disabled]="busy() || day() >= today()">
          {{ i18n.t('diary.next') }} →
        </button>
      </nav>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (offline()) {
        <p class="notice small" data-offline>
          {{ i18n.t('diary.offline') }}
          @if (!known()) {
            {{ i18n.t('diary.offlineUnknown') }}
          }
        </p>
      }
      @if (otherDays().length > 0) {
        <div class="notice small">
          <p>{{ i18n.t('diary.otherDays') }}</p>
          @for (other of otherDays(); track other) {
            <button type="button" class="link-button" (click)="choose(other)">
              {{ i18n.formatLocalDate(other) }}
            </button>
          }
        </div>
      }
      @if (refused(); as refused) {
        <div class="notice notice-error" role="alert" data-refused>
          <p>{{ refusedText(refused) }}</p>
          <p class="note">{{ line(refused) }}</p>
          <div class="row-actions">
            @if (diary()?.canWrite) {
              <button type="button" class="btn btn-secondary" (click)="useMine(refused)">
                {{ i18n.t('diary.useMine') }}
              </button>
            }
            <button type="button" class="btn btn-secondary" (click)="throwAway(refused)">
              {{ i18n.t('diary.throwAway') }}
            </button>
          </div>
        </div>
      }

      @if (diary(); as diary) {
        <section class="card" aria-labelledby="diary-entry-heading">
          <h2 id="diary-entry-heading">{{ i18n.t('diary.entryTitle') }}</h2>
          @if (diary.canWrite) {
            <form class="form" (submit)="save($event)">
              <div class="field">
                <label class="field-label" for="diary-weather">{{ i18n.t('diary.weather') }}</label>
                <select id="diary-weather" (change)="setWeather($any($event.target).value)">
                  <option value="" [selected]="weather() === null">
                    {{ i18n.t('diary.notRecorded') }}
                  </option>
                  @for (option of weathers; track option) {
                    <option [value]="option" [selected]="weather() === option">
                      {{ weatherLabel(option) }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="diary-note">{{ i18n.t('diary.note') }}</label>
                <textarea
                  id="diary-note"
                  rows="4"
                  [attr.maxlength]="noteMax"
                  [value]="note()"
                  (input)="note.set($any($event.target).value)"
                  aria-describedby="diary-note-hint"
                ></textarea>
                <p id="diary-note-hint" class="small muted">{{ i18n.t('diary.noteHint') }}</p>
              </div>
              @if (diary.temperatureList) {
                <div class="field">
                  <label class="field-label" for="diary-mark">{{ i18n.t('diary.mark') }}</label>
                  <select id="diary-mark" (change)="setMark($any($event.target).value)">
                    <option value="" [selected]="mark() === null">
                      {{ i18n.t('diary.mark.none') }}
                    </option>
                    @for (option of marks; track option) {
                      <option [value]="option" [selected]="mark() === option">
                        {{ i18n.t(markKey(option)) }}
                      </option>
                    }
                  </select>
                </div>
                @if (mark(); as mark) {
                  <fieldset class="ticks" aria-describedby="diary-measures-hint">
                    <legend class="field-label">{{ i18n.t('diary.measures') }}</legend>
                    @for (measure of list(mark); track measure) {
                      <label class="tick">
                        <input
                          type="checkbox"
                          [name]="measure"
                          [checked]="ticked().has(measure)"
                          (change)="tick(measure, $any($event.target).checked)"
                        />
                        <span>{{ i18n.t(measureKey(mark, measure)) }}</span>
                      </label>
                    }
                    <p id="diary-measures-hint" class="small muted">
                      {{ i18n.t('diary.measuresHint') }}
                    </p>
                  </fieldset>
                }
              }
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !changed()">
                {{ i18n.t('diary.save') }}
              </button>
              @if (waiting() !== null) {
                <p class="notice" role="status" data-waiting>{{ i18n.t('diary.waiting') }}</p>
              } @else if (saved()) {
                <p class="notice" role="status">{{ i18n.t('diary.saved') }}</p>
              }
            </form>
          } @else {
            <ul class="facts">
              <li>{{ i18n.t('diary.weather') }}: {{ storedWeather(diary.entry) }}</li>
              <li class="note">
                @if (diary.entry?.note; as note) {
                  {{ note }}
                } @else {
                  <span class="muted">{{ i18n.t('diary.noNote') }}</span>
                }
              </li>
            </ul>
            <p class="small muted">{{ i18n.t('diary.readOnly') }}</p>
          }
          @if (!diary.canWrite || !diary.temperatureList) {
            @if (storedMeasures(diary.entry); as line) {
              <p>{{ line }}</p>
            }
          }
          @if (diary.entry; as entry) {
            <p class="small muted">
              {{
                i18n.t('diary.lastChanged', {
                  name: entry.updatedByName,
                  when: moment(entry.updatedAt),
                })
              }}
            </p>
          }
        </section>

        @if (summary(); as summary) {
          <section class="card" aria-labelledby="diary-crew-heading">
            <h2 id="diary-crew-heading">{{ i18n.t('diary.crewTitle') }}</h2>
            @if (summary.crew.length === 0) {
              <p class="muted">{{ i18n.t('diary.noTime') }}</p>
            } @else {
              <p>
                {{
                  i18n.t('diary.total', {
                    people: summary.crew.length,
                    hours: hours(summary.totalMs),
                  })
                }}
              </p>
              <ul class="facts">
                @for (group of summary.byEmployer; track group.employerName) {
                  <li class="small muted">
                    {{ group.employerName ?? i18n.t('diary.noEmployer') }}:
                    {{
                      i18n.t('diary.employerLine', {
                        people: group.people,
                        hours: hours(group.workedMs),
                      })
                    }}
                  </li>
                }
              </ul>
              <ul class="rows">
                @for (line of summary.crew; track line.workerId) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ line.workerName }}</span>
                      <span class="row-meta">
                        {{ line.employerName ?? i18n.t('diary.noEmployer') }} ·
                        {{ clock(line.firstStart) }}–{{
                          line.lastEnd ? clock(line.lastEnd) : '…'
                        }}
                        · {{ hours(line.workedMs) }}
                        @if (line.open) {
                          ·
                          <span class="badge" data-status="pending">{{
                            i18n.t('diary.notCheckedOut')
                          }}</span>
                        }
                      </span>
                    </div>
                  </li>
                }
              </ul>
            }
            @if (summary.planned !== null) {
              <p class="small muted">
                {{
                  summary.planned === 0
                    ? i18n.t('diary.plannedNone')
                    : i18n.t('diary.planned', { people: summary.planned })
                }}
              </p>
            }
            @if (summary.plannedWithoutTime.length > 0) {
              <p class="small muted">
                {{
                  i18n.t('diary.plannedWithoutTime', {
                    names: summary.plannedWithoutTime.join(', '),
                  })
                }}
              </p>
            }
            @if (summary.assignedWithoutTime.length > 0) {
              <p class="small muted">
                {{
                  i18n.t('diary.assignedWithoutTime', {
                    names: summary.assignedWithoutTime.join(', '),
                  })
                }}
              </p>
            }
          </section>

          <section class="card" aria-labelledby="diary-work-heading">
            <h2 id="diary-work-heading">{{ i18n.t('diary.workTitle') }}</h2>
            @if (summary.workOrders === null) {
              <p class="muted">{{ i18n.t('diary.workOrdersUnread') }}</p>
            } @else if (summary.workOrders.length === 0) {
              <p class="muted">{{ i18n.t('diary.noWorkOrders') }}</p>
            } @else {
              <ul class="rows">
                @for (order of summary.workOrders; track $index) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ order.title }}</span>
                      <span class="row-meta">{{ i18n.t(stateKey(order.state)) }}</span>
                    </div>
                  </li>
                }
              </ul>
            }
            <ul class="facts">
              <li>{{ photosLine(summary) }}</li>
              <li>{{ snagsLine(summary) }}</li>
              @if (deliveries(); as lines) {
                @for (line of lines; track $index) {
                  <li>{{ line }}</li>
                } @empty {
                  <li class="muted">{{ i18n.t('diary.noDeliveries') }}</li>
                }
              } @else {
                <li class="muted">{{ i18n.t('diary.deliveriesUnread') }}</li>
              }
              @if (materials(); as lines) {
                @for (line of lines; track $index) {
                  <li>{{ line }}</li>
                } @empty {
                  <li class="muted">{{ i18n.t('diary.noMaterials') }}</li>
                }
              } @else {
                <li class="muted">{{ i18n.t('diary.materialsUnread') }}</li>
              }
            </ul>
          </section>

          @if (diary.messages; as messages) {
            <section class="card" aria-labelledby="diary-messages-heading">
              <h2 id="diary-messages-heading">{{ i18n.t('crewMessages.siteTitle') }}</h2>
              <ul class="rows">
                @for (message of messages; track $index) {
                  <li class="row">
                    <div class="row-main">
                      <span class="diary-message">{{ message.text }}</span>
                      <span class="row-meta">
                        {{
                          i18n.t(
                            message.kind === 'safety'
                              ? 'crewMessages.kind.safety'
                              : 'crewMessages.kind.instruction'
                          )
                        }}
                        · {{ moment(message.sentAt) }}
                        @if (message.requiresConfirmation) {
                          ·
                          {{
                            i18n.t('crewMessages.confirmedCount', {
                              confirmed: message.confirmed,
                              total: message.recipients,
                            })
                          }}
                        }
                      </span>
                    </div>
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('diary.noMessages') }}</li>
                }
              </ul>
            </section>
          }

          <flie-site-diary-print
            [siteLabel]="diary.siteLabel"
            [date]="diary.date"
            [unsaved]="changed() || waiting() !== null"
            [about]="[
              i18n.t('diary.weather') + ': ' + storedWeather(diary.entry),
              storedMeasures(diary.entry),
            ]"
            [note]="diary.entry?.note ?? ''"
            [summary]="summary"
            [work]="work()"
          />
        }

        <p class="small muted">{{ i18n.t('diary.advice') }}</p>
      }
    </div>
  `,
})
export class SiteDiary implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly company = inject(CompanyProfile);
  private readonly outbox = inject(Outbox);
  private readonly cache = inject(AccountCache);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();
  /** Bound from the `date` query parameter; today when absent. */
  readonly date = input<string | undefined>(undefined);

  protected readonly weathers = DIARY_WEATHER;
  protected readonly marks: readonly DayMark[] = ['cold', 'hot'];
  protected readonly noteMax = DIARY_NOTE_MAX;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly day = signal('');
  protected readonly diary = signal<SiteDiaryDay | null>(null);
  protected readonly summary = signal<DiarySummary | null>(null);
  /** What arrived that day, a line each (BC13); null when it could not be read. */
  protected readonly deliveries = signal<readonly string[] | null>(null);
  /** What was booked that day, a line per work order; null when it could not be read. */
  protected readonly materials = computed(() => {
    const materials = this.diary()?.materials;
    return materials === undefined
      ? null
      : materialsByOrder(materials).map(({ title, lines }) =>
          this.i18n.t('diary.material', {
            order: title,
            items: lines.map((line) => lineText(this.i18n, line)).join(', '),
          }),
        );
  });
  protected readonly siteLabel = computed(() => this.diary()?.siteLabel ?? '');
  protected readonly weather = signal<DiaryWeather | null>(null);
  protected readonly note = signal('');
  protected readonly mark = signal<DayMark | null>(null);
  protected readonly ticked = signal<ReadonlySet<DayMeasure>>(new Set());
  protected readonly busy = signal(false);
  protected readonly saved = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly offline = signal(false);
  /** Whether this phone read the day before, when there is no signal now. */
  protected readonly known = signal(true);
  /** What the form started from: the note on the server, or the one that waits on this phone. */
  private readonly start = signal<Written | null>(null);
  private readonly path = computed(() => `/worksites/${this.id()}/diary`);
  /** This site's notes that the server does not have. */
  private readonly unsent = computed(() =>
    this.outbox.actions().filter((action) => action.path === this.path()),
  );
  private readonly ofDay = computed(() =>
    this.unsent().filter((action) => action.body['date'] === this.day()),
  );
  protected readonly waiting = computed(
    () =>
      this.ofDay()
        .filter((action) => action.state === 'pending')
        .at(-1) ?? null,
  );
  protected readonly refused = computed(
    () =>
      this.ofDay()
        .filter((action) => action.state === 'rejected')
        .at(-1) ?? null,
  );
  protected readonly otherDays = computed(() =>
    [...new Set(this.unsent().map((action) => String(action.body['date'])))]
      .filter((day) => day !== this.day())
      .sort(),
  );
  protected readonly changed = computed(
    () =>
      !same(this.start(), {
        weather: this.weather(),
        note: this.note(),
        dayMark: this.mark(),
        measures: [...this.ticked()],
      }),
  );

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly onOnline = (): void => {
    void this.reconnected(3);
  };

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  /** The connection often returns in steps, so what still fails is tried a few more times. */
  private async reconnected(attempts: number): Promise<void> {
    const outcome = this.unsent().length > 0 ? await this.outbox.sync() : 'idle';
    if (this.changed()) await this.keepTyping();
    else if (!this.busy()) await this.load(true);
    if ((outcome !== 'offline' && !this.offline()) || attempts === 0) return;
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => void this.reconnected(attempts - 1), (4 - attempts) * 3000);
  }

  /**
   * What is being typed stays, against the version it was typed on; a newer version is taken over
   * only when it holds exactly what the form started from, such as the note this phone just sent.
   */
  private async keepTyping(): Promise<void> {
    const day = this.day();
    const now = await read(this.api.get<SiteDiaryDay>(`${this.path()}?date=${day}`));
    if (now === null || this.day() !== day) return;
    this.offline.set(false);
    if (!same(now.entry, this.start())) return;
    this.diary.set(now);
    this.start.set(now.entry);
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    const asked = this.date();
    const today = this.today();
    this.day.set(
      asked !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(asked) && asked <= today ? asked : today,
    );
    // Opened directly, for example after a restart, nothing else has read what waits here.
    void this.outbox
      .load()
      .catch(() => undefined)
      .then(() => this.load());
  }

  protected move(days: number): void {
    this.choose(shiftDays(this.day(), days));
  }

  protected choose(value: string): void {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value > this.today() || value === this.day()) return;
    this.day.set(value);
    void this.router.navigate([], { queryParams: { date: value }, replaceUrl: true });
    void this.load();
  }

  /** `again`: the same day in the background, which must not take away what is typed meanwhile. */
  private async load(again = false): Promise<void> {
    const site = this.id();
    const day = this.day();
    // Another day's form goes at once, so nobody types in it while the new day is read.
    if (this.diary()?.date !== day) this.diary.set(null);
    this.busy.set(true);
    this.error.set(null);
    this.saved.set(false);
    try {
      if (this.unsent().some((action) => action.state === 'pending')) await this.outbox.sync();
      const [diary, assignments, orders, snags, purchases] = await Promise.all([
        this.api.get<SiteDiaryDay>(`/worksites/${site}/diary?date=${day}`),
        read(this.api.get<{ assignments: Assignment[] }>(`/worksites/${site}/assignments`)),
        read(this.api.get<{ workOrders: WorkOrder[] }>(`/worksites/${site}/work-orders`)),
        read(this.api.get<SiteSnags>(`/worksites/${site}/snags`)),
        read(this.api.get<PurchaseList>(`/purchases?from=${day}&to=${day}&worksiteId=${site}`)),
      ]);
      const dayOrders = (orders?.workOrders ?? []).filter((order) => order.plannedOn === day);
      const photoLists = await Promise.all(
        dayOrders.map((order) =>
          read(
            this.api.get<{ photos: { createdAt: string }[] }>(`/work-orders/${order.id}/photos`),
          ),
        ),
      );
      const photos = photoLists.some((list) => list === null)
        ? null
        : new Map(
            dayOrders.map((order, index) => [
              order.id,
              (photoLists[index]?.photos ?? []).map((photo) => photo.createdAt),
            ]),
          );
      if (this.day() !== day) return;
      this.offline.set(false);
      if (again && this.changed()) {
        await this.keepTyping();
        return;
      }
      this.showDay(diary);
      await this.keep(diary);
      this.deliveries.set(
        purchases === null ? null : deliveriesOn(purchases.orders, day, this.i18n),
      );
      this.summary.set(
        summarize({
          day: diary,
          assignments: assignments?.assignments ?? [],
          workOrders: orders?.workOrders ?? null,
          photos,
          snags: snags?.snags ?? null,
          timeZone: this.company.timeZone(),
        }),
      );
    } catch (error: unknown) {
      if (this.day() !== day) return;
      this.summary.set(null);
      if (error instanceof ApiError && error.status === 0) {
        if (again && this.changed()) return;
        await this.showKept(day);
        return;
      }
      this.diary.set(null);
      const notFound = error instanceof ApiError && (error.status === 404 || error.status === 403);
      this.error.set(
        this.i18n.t(
          notFound
            ? 'notFound.title'
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }

  /** The day with, in the form, what the person already wrote on this phone. */
  private showDay(diary: SiteDiaryDay): void {
    this.diary.set(diary);
    const waiting = this.waiting();
    this.showEntry(waiting === null ? diary.entry : written(waiting));
  }

  private name(): string {
    return `diary:${this.id()}`;
  }

  private firstDay(): string {
    return shiftDays(this.today(), 1 - WRITABLE_DAYS);
  }

  private async keep(diary: SiteDiaryDay): Promise<void> {
    if (diary.date < this.firstDay()) return;
    const kept = await this.cache.get<KeptDiary>(this.name());
    await this.cache.put(this.name(), {
      siteLabel: diary.siteLabel,
      canWrite: diary.canWrite,
      temperatureList: diary.temperatureList === true,
      entries: Object.fromEntries(
        Object.entries({ ...kept?.entries, [diary.date]: diary.entry }).filter(
          ([day]) => day >= this.firstDay(),
        ),
      ),
    } satisfies KeptDiary);
  }

  /** Without a signal: the day as this phone knows it, open to write; the server decides later. */
  private async showKept(day: string): Promise<void> {
    const kept = await this.cache.get<KeptDiary>(this.name());
    if (this.day() !== day) return;
    this.offline.set(true);
    this.known.set(kept !== undefined && day in kept.entries);
    this.deliveries.set(null);
    this.showDay({
      worksiteId: this.id(),
      siteLabel: kept?.siteLabel ?? '',
      date: day,
      entry: kept?.entries[day] ?? null,
      sessions: [],
      canWrite: (kept?.canWrite ?? true) && day >= this.firstDay(),
      temperatureList: kept?.temperatureList ?? false,
    });
  }

  protected refusedText(action: OutboxAction): string {
    const own = OWN_REASONS[action.reason ?? ''];
    return this.i18n.t('diary.notSent', {
      reason: this.i18n.t(own ?? refusalError(action.reason).messageKey()),
    });
  }

  /** What the person wrote, in one text, so nothing is lost when it is refused. */
  protected line(action: OutboxAction): string {
    const { weather, note, dayMark, measures } = written(action);
    return [
      weather === null ? null : this.weatherLabel(weather),
      note === '' ? null : note,
      this.storedMeasures({ dayMark, measures }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  /** Puts the refused text in the form, to save against the day as it is now. */
  protected useMine(action: OutboxAction): void {
    this.fill(written(action));
  }

  protected async throwAway(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
  }

  private showEntry(entry: Written | null): void {
    this.start.set(entry);
    this.fill(entry);
  }

  private fill(entry: Written | null): void {
    this.weather.set(entry?.weather ?? null);
    this.note.set(entry?.note ?? '');
    this.mark.set(entry?.dayMark ?? null);
    this.ticked.set(new Set(entry?.measures ?? []));
  }

  protected setWeather(value: string): void {
    this.weather.set(isDiaryWeather(value) ? value : null);
  }

  /** Another mark has another list, so its ticks start empty. */
  protected setMark(value: string): void {
    this.mark.set(isDayMark(value) ? value : null);
    this.ticked.set(new Set());
  }

  protected tick(measure: DayMeasure, on: boolean): void {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      if (on) next.add(measure);
      else next.delete(measure);
      return next;
    });
  }

  protected list(mark: DayMark): readonly DayMeasure[] {
    return DAY_MEASURES[mark];
  }

  protected markKey(mark: DayMark): PageKey {
    return `diary.mark.${mark}`;
  }

  protected measureKey(mark: DayMark, measure: DayMeasure): PageKey {
    return `diary.measure.${mark}.${measure}` as PageKey;
  }

  /** The day's mark and ticks in words; null when nobody marked the day. */
  protected storedMeasures(entry: Pick<DiaryEntry, 'dayMark' | 'measures'> | null): string | null {
    const mark = entry?.dayMark ?? null;
    if (mark === null) return null;
    const measures = (entry?.measures ?? []).map((one) => this.i18n.t(this.measureKey(mark, one)));
    return `${this.i18n.t(this.markKey(mark))}: ${
      measures.length === 0 ? this.i18n.t('diary.noMeasures') : measures.join(' · ')
    }`;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const diary = this.diary();
    if (diary === null || !this.changed()) return;
    this.busy.set(true);
    this.error.set(null);
    this.saved.set(false);
    try {
      const replaced = this.ofDay();
      const { id } = await this.outbox.put(this.path(), {
        date: diary.date,
        version: diary.entry?.version ?? 0,
        weather: this.weather(),
        note: this.note().trim(),
        ...(diary.temperatureList === true
          ? { dayMark: this.mark(), measures: [...this.ticked()] }
          : {}),
      });
      // One text per day waits; the newer one holds everything the form showed.
      for (const action of replaced) await this.outbox.discard(action.id);
      await this.outbox.sync();
      const left = this.outbox.actions().find((action) => action.id === id);
      if (left?.state === 'pending') this.showEntry(written(left));
      else {
        const now = await this.api.get<SiteDiaryDay>(`${this.path()}?date=${diary.date}`);
        if (this.day() !== diary.date) return;
        this.showDay(now);
        await this.keep(now);
        this.saved.set(left === undefined);
      }
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }

  protected weatherLabel(weather: DiaryWeather): string {
    return this.i18n.t(`diary.weather.${weather}`);
  }

  protected storedWeather(entry: DiaryEntry | null): string {
    return entry?.weather ? this.weatherLabel(entry.weather) : this.i18n.t('diary.notRecorded');
  }

  protected stateKey(state: WorkOrder['state']): `workOrderState.${WorkOrder['state']}` {
    return `workOrderState.${state}`;
  }

  protected hours(ms: number): string {
    return formatWorked(ms);
  }

  protected clock(iso: string): string {
    return clockTime(iso, this.i18n.locale(), this.company.timeZone());
  }

  protected moment(iso: string): string {
    return formatMoment(iso, this.i18n.locale(), this.company.timeZone());
  }

  /** The work of the day on paper: the same lines as on the page. */
  protected readonly work = computed((): readonly string[] => {
    const summary = this.summary();
    if (summary === null) return [];
    const orders =
      summary.workOrders === null
        ? [this.i18n.t('diary.workOrdersUnread')]
        : summary.workOrders.length === 0
          ? [this.i18n.t('diary.noWorkOrders')]
          : summary.workOrders.map(
              (order) => `${order.title}: ${this.i18n.t(this.stateKey(order.state))}`,
            );
    const list = (lines: readonly string[] | null, none: PageKey, unread: PageKey): string[] =>
      lines === null
        ? [this.i18n.t(unread)]
        : lines.length === 0
          ? [this.i18n.t(none)]
          : [...lines];
    return [
      ...orders,
      this.photosLine(summary),
      this.snagsLine(summary),
      ...list(this.deliveries(), 'diary.noDeliveries', 'diary.deliveriesUnread'),
      ...list(this.materials(), 'diary.noMaterials', 'diary.materialsUnread'),
    ];
  });

  protected photosLine(summary: DiarySummary): string {
    if (summary.photos === null) return this.i18n.t('diary.photosUnread');
    return summary.photos === 0
      ? this.i18n.t('diary.noPhotos')
      : this.i18n.t('diary.photos', { count: summary.photos });
  }

  protected snagsLine(summary: DiarySummary): string {
    if (summary.snagsRecorded === null) return this.i18n.t('diary.snagsUnread');
    return summary.snagsRecorded === 0
      ? this.i18n.t('diary.noSnags')
      : this.i18n.t('diary.snags', { count: summary.snagsRecorded });
  }
}
