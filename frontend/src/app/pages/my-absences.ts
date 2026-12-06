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
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import {
  ABSENCE_CATEGORIES,
  requestDates,
  requestDetail,
  requestedDays,
  workerMayCancel,
  type AbsenceCategory,
  type AbsenceRequest,
  type DecisionReason,
} from '../shared/absences';
import type { DayOff } from '../shared/calendar';
import { afterPaint, holdFocus } from '../shared/focus';
import { notHolidayDays, type NamedDay } from '../shared/holiday-days';
import { localToday, shiftDays } from '../shared/today';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

/** With asking switched off, decided requests stay listed while their last day is this recent. */
export const DECIDED_SHOWN_DAYS = 60;

/** Reasons the server gives for days it cannot accept, with their own wording. */
const DAY_PROBLEMS: Readonly<Record<string, MessageKey>> = {
  'nonexistent-time': 'absence.nonexistentTime',
  'in-the-past': 'absence.inThePast',
  'too-far-ahead': 'absence.tooFarAhead',
  'too-many': 'absence.tooLong',
};

/**
 * The worker asks for time off and follows their requests (E2, ADR 0024). Asking needs a
 * connection: nothing is queued on the phone, so a request is never sent days later.
 */
@Component({
  selector: 'flie-my-absences',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .ask {
        margin-top: 0.5rem;
      }
      .ask .form-row .field {
        flex: 1 1 8rem;
        min-width: 0;
      }
      .ask input:not([type='radio']),
      .ask select {
        width: 100%;
      }
      .ask input[type='date'] {
        min-width: 0;
      }
      .length {
        margin: 0;
        padding: 0;
        border: 0;
      }
      .length legend {
        padding: 0;
        font-weight: 600;
        font-size: 0.9375rem;
      }
      .choices {
        display: flex;
        flex-wrap: wrap;
        gap: 0 1.25rem;
      }
      .holiday-notes p {
        margin: 0.25rem 0;
      }
    `,
  ],
  template: `
    @if (canAsk() || shown().length > 0) {
      <section class="card" aria-labelledby="absence-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="leave" /></span>
          <h2 id="absence-heading">{{ i18n.t('absence.title') }}</h2>
        </div>

        @if (notice(); as notice) {
          <p
            id="absence-notice"
            tabindex="-1"
            class="notice"
            [class.notice-error]="notice.error"
            [attr.role]="notice.error ? 'alert' : 'status'"
          >
            {{ notice.text }}
          </p>
        }

        <ul class="rows">
          @for (request of shown(); track request.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">
                  {{ category(request.category) }} · {{ dates(request) }}
                </span>
                <span class="row-meta">
                  <span class="badge" [attr.data-status]="request.state">{{
                    state(request.state)
                  }}</span>
                  {{ detail(request) }}
                  @if (request.decisionReason; as reason) {
                    · {{ reasonLabel(reason) }}
                  }
                </span>
              </div>
              @if (mayCancel(request)) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy() || !online()"
                  [attr.aria-label]="i18n.t('absence.cancelFor', { dates: dates(request) })"
                  (click)="cancel(request)"
                >
                  {{ i18n.t('absence.cancel') }}
                </button>
              }
            </li>
          } @empty {
            <li class="muted small">{{ i18n.t('absence.none') }}</li>
          }
        </ul>

        @if (!canAsk()) {
          <!-- The company does not take time-off requests in Flie: nothing to ask here. -->
        } @else if (!asking()) {
          <div>
            <button id="absence-open" type="button" class="btn btn-secondary" (click)="open()">
              {{ i18n.t('absence.ask') }}
            </button>
          </div>
        } @else {
          <form id="absence-form" class="form ask" (submit)="$event.preventDefault(); send()">
            <h3 class="small">{{ i18n.t('absence.ask') }}</h3>
            <p class="muted small">{{ i18n.t('absence.intro') }}</p>
            <div class="field">
              <label class="field-label" for="absence-category">{{
                i18n.t('absence.category')
              }}</label>
              <select id="absence-category" (change)="chosen.set($any($event.target).value)">
                @for (option of categories; track option) {
                  <option [value]="option" [selected]="option === chosen()">
                    {{ category(option) }}
                  </option>
                }
              </select>
              <p class="muted small">{{ i18n.t('absence.noSickness') }}</p>
            </div>
            <div class="form-row">
              <div class="field">
                <label class="field-label" for="absence-from">{{ i18n.t('absence.from') }}</label>
                <input
                  id="absence-from"
                  type="date"
                  required
                  [min]="today"
                  [value]="from()"
                  (input)="setFrom($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="absence-to">{{ i18n.t('absence.to') }}</label>
                <input
                  id="absence-to"
                  type="date"
                  required
                  [min]="from()"
                  [value]="to()"
                  (input)="to.set($any($event.target).value)"
                />
              </div>
            </div>
            <fieldset class="length">
              <legend>{{ i18n.t('absence.length') }}</legend>
              <div class="choices">
                <label class="choice">
                  <input
                    type="radio"
                    name="absence-length"
                    value="whole"
                    [checked]="!partDay()"
                    (change)="partDay.set(false)"
                  />
                  {{ i18n.t('absence.wholeDays') }}
                </label>
                <label class="choice">
                  <input
                    type="radio"
                    name="absence-length"
                    value="part"
                    [checked]="partDay()"
                    (change)="partDay.set(true)"
                  />
                  {{ i18n.t('absence.partDay') }}
                </label>
              </div>
            </fieldset>
            @if (partDay()) {
              <div class="form-row">
                <div class="field">
                  <label class="field-label" for="absence-start">{{
                    i18n.t('absence.startsAt')
                  }}</label>
                  <input
                    id="absence-start"
                    type="time"
                    required
                    [value]="startsAt()"
                    (input)="startsAt.set($any($event.target).value)"
                  />
                </div>
                <div class="field">
                  <label class="field-label" for="absence-end">{{
                    i18n.t('absence.endsAt')
                  }}</label>
                  <input
                    id="absence-end"
                    type="time"
                    required
                    [value]="endsAt()"
                    (input)="endsAt.set($any($event.target).value)"
                  />
                </div>
              </div>
            }
            @if (days().length === 0) {
              <p class="small muted">{{ i18n.t('absence.tooLong') }}</p>
            }
            @if (chosen() === 'holiday') {
              <!-- Advice only (ADR 0024, amendment of 5 December 2026): nothing here holds the request back. -->
              <div id="absence-holiday-notes" class="holiday-notes">
                @if (named().length > 0) {
                  <p class="notice">{{ i18n.t('absence.namedDays', { days: namedText() }) }}</p>
                }
                <p class="muted small">{{ i18n.t('absence.notHolidayDays') }}</p>
                @if (partDay()) {
                  <p class="notice">{{ i18n.t('absence.halfDays') }}</p>
                }
                <p class="muted small">{{ i18n.t('absence.illnessDuringHoliday') }}</p>
              </div>
            }
            @if (!online()) {
              <p class="notice notice-error" role="status">{{ i18n.t('absence.offline') }}</p>
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !canSend()">
                {{ i18n.t('absence.send') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="close()">
                {{ i18n.t('common.cancel') }}
              </button>
            </div>
          </form>
        }
      </section>
    }
  `,
})
export class MyAbsences implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  protected readonly categories = ABSENCE_CATEGORIES;
  protected readonly today = localToday(this.company.timeZone());

  protected readonly requests = signal<AbsenceRequest[]>([]);
  /**
   * Whether the worker may ask for time off here: the company's choice for workers (off by
   * default), always for supervisors and administrators.
   */
  readonly canAsk = input(true);
  /**
   * The requests shown: all of them while asking is on; with it off, open requests and those
   * decided for days in the last 60 days, so a worker still sees what happened to theirs.
   */
  protected readonly shown = computed(() => {
    if (this.canAsk()) return this.requests();
    const since = shiftDays(this.today, -DECIDED_SHOWN_DAYS);
    return this.requests().filter(
      (request) => request.state === 'pending' || request.lastDate >= since,
    );
  });
  /** The company's days off from today to the last day a request can reach. */
  protected readonly daysOff = signal<readonly DayOff[]>([]);
  protected readonly busy = signal(false);
  protected readonly online = signal(navigator.onLine);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  /** The request form stays closed until asked for, so the list of requests stays short. */
  protected readonly asking = signal(false);
  protected readonly chosen = signal<AbsenceCategory>('holiday');
  protected readonly from = signal(shiftDays(this.today, 1));
  protected readonly to = signal(shiftDays(this.today, 1));
  protected readonly partDay = signal(false);
  protected readonly startsAt = signal('08:00');
  protected readonly endsAt = signal('12:00');
  protected readonly days = computed(() =>
    requestedDays(
      this.from(),
      this.to(),
      this.partDay() ? { startsAt: this.startsAt(), endsAt: this.endsAt() } : null,
    ),
  );
  /** Public holidays and collective rest days inside a holiday asked for; never a block. */
  protected readonly named = computed((): NamedDay[] =>
    this.chosen() === 'holiday'
      ? notHolidayDays(
          this.days().map((day) => day.date),
          this.daysOff(),
        )
      : [],
  );
  protected readonly namedText = computed(() =>
    this.named()
      .map((day) =>
        this.i18n.t(`absence.namedDay.${day.kind}`, {
          date: this.i18n.formatLocalDate(day.date),
          name: day.name,
        }),
      )
      .join('; '),
  );
  protected readonly canSend = computed(
    () =>
      this.online() &&
      this.days().length > 0 &&
      this.from() >= this.today &&
      (!this.partDay() || this.startsAt() < this.endsAt()),
  );

  private readonly onOnline = (): void => {
    this.online.set(true);
    void this.load();
  };
  private readonly onOffline = (): void => {
    this.online.set(false);
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
    void this.load();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  /** The server's list, or the one this phone saw last when offline, for reading only. */
  private async load(): Promise<void> {
    try {
      const { requests, daysOff } = await this.api.get<{
        requests: AbsenceRequest[];
        daysOff?: DayOff[];
      }>('/me/absence-requests');
      this.requests.set(requests);
      this.daysOff.set(daysOff ?? []);
      await this.cache.put('absence-requests', requests);
      await this.cache.put('absence-days-off', daysOff ?? []);
    } catch {
      const cached = await this.cache.get<AbsenceRequest[]>('absence-requests');
      if (cached !== undefined) this.requests.set(cached);
      const daysOff = await this.cache.get<DayOff[]>('absence-days-off');
      if (daysOff !== undefined) this.daysOff.set(daysOff);
    }
  }

  /** Opens the request form and moves to its first field. */
  protected open(): void {
    this.asking.set(true);
    afterPaint(() => document.getElementById('absence-category')?.focus());
  }

  protected close(): void {
    this.asking.set(false);
    afterPaint(() => document.getElementById('absence-open')?.focus());
  }

  protected setFrom(value: string): void {
    this.from.set(value);
    if (this.to() < value) this.to.set(value);
  }

  protected category(value: string): string {
    return this.i18n.t(`absence.category.${value as AbsenceCategory}`);
  }

  protected reasonLabel(value: DecisionReason): string {
    return this.i18n.t(`absence.reason.${value}`);
  }

  protected state(value: AbsenceRequest['state']): string {
    return this.i18n.t(`absence.state.${value}`);
  }

  protected dates(request: AbsenceRequest): string {
    return requestDates(this.i18n, request);
  }

  protected detail(request: AbsenceRequest): string {
    return requestDetail(this.i18n, request);
  }

  protected mayCancel(request: AbsenceRequest): boolean {
    return workerMayCancel(request, this.today);
  }

  protected async send(): Promise<void> {
    if (!this.canSend()) return;
    await this.run(async () => {
      await this.api.send('POST', '/me/absence-requests', {
        id: crypto.randomUUID(),
        category: this.chosen(),
        days: this.days(),
      });
      this.asking.set(false);
      return 'absence.sent';
    });
  }

  protected async cancel(request: AbsenceRequest): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', `/absence-requests/${request.id}/actions`, {
        action: 'cancel',
        mutationId: crypto.randomUUID(),
        version: request.version,
      });
      return 'absence.cancelled';
    });
  }

  private async run(action: () => Promise<MessageKey>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('absence-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: this.i18n.t(await action()), error: false });
    } catch (error: unknown) {
      const key =
        error instanceof ApiError
          ? ((error.field === 'days' ? DAY_PROBLEMS[error.reason ?? ''] : undefined) ??
            error.messageKey())
          : 'error.generic';
      this.notice.set({ text: this.i18n.t(key), error: true });
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }
}
