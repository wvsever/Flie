import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Icon } from '../shared/icon';
import type { CalendarKind, DayOff } from '../shared/calendar';
import { localToday, shiftDays } from '../shared/today';
import { AGENDA_STYLES, CARD_HEAD_STYLES } from '../shared/card-styles';

interface ScheduleShift {
  readonly id: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly worksiteLabel: string;
  readonly worksiteId?: string;
}
interface SiteDayOff extends DayOff {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
}
interface Schedule {
  readonly revision: { readonly number: number; readonly publishedAt: string } | null;
  readonly shifts: ScheduleShift[];
  readonly changes: {
    readonly kind: 'added' | 'removed' | 'changed';
    readonly shift: ScheduleShift;
    readonly worksiteLabel: string;
  }[];
  /** The company's days off of the next 60 days (BC12); absent from a plan cached before it. */
  readonly daysOff?: DayOff[];
  /** Days off of the worker's own sites (ADR 0033, 2 January 2027); absent from an older cache. */
  readonly siteDaysOff?: SiteDayOff[];
}

/** How far ahead a worker's Today lists the company's days off. */
export const DAYS_OFF_COMPACT = 42;

/**
 * The worker's published shifts for the next two weeks. The phone keeps the
 * last plan it saw; when a newer revision arrives it says so and lists what changed.
 */
@Component({
  selector: 'flie-my-schedule',
  // Today keeps the cards below it hidden until the plan is there: it would push them down.
  host: { '[class.waiting]': 'schedule() === null' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [
    CARD_HEAD_STYLES,
    AGENDA_STYLES,
    `
      .notice ul {
        margin: 0.25rem 0 0;
        padding-left: 1.25rem;
      }
      .notice p {
        margin: 0;
      }
      .notice {
        margin-bottom: 0.75rem;
      }
      .revision {
        margin: -0.5rem 0 0.75rem 2.75rem;
      }
      .more {
        min-height: 44px;
        margin-top: 0.75rem;
      }
      .days-off {
        margin: 1rem 0 0.25rem;
        font-size: 1rem;
      }
    `,
  ],
  template: `
    <section class="card" aria-labelledby="schedule-heading">
      <div class="card-head">
        <span class="card-icon"><flie-icon name="hours" /></span>
        <h2 id="schedule-heading">{{ i18n.t('schedule.title') }}</h2>
      </div>
      @if (compact()) {
        @if (offline()) {
          <p class="muted small revision">{{ i18n.t('schedule.offline') }}</p>
        }
      } @else if (schedule()?.revision; as revision) {
        <p class="muted small revision">
          {{
            i18n.t('schedule.revision', {
              n: revision.number,
              time: i18n.formatDate(revision.publishedAt, company.timeZone(), 'short'),
            })
          }}
          @if (offline()) {
            · {{ i18n.t('schedule.offline') }}
          }
        </p>
      }
      @if (schedule(); as s) {
        @if (newer(); as previous) {
          <div class="notice" role="status">
            <p>{{ i18n.t('schedule.changed', { from: previous }) }}</p>
            @if (s.changes.length > 0) {
              <ul>
                @for (change of s.changes; track change.shift.id + change.kind) {
                  <li>
                    {{ changeLabel(change.kind) }}: {{ day(change.shift.date) }}
                    {{ change.shift.startsAt }}–{{ change.shift.endsAt }} ·
                    {{ change.worksiteLabel }}
                  </li>
                }
              </ul>
            }
          </div>
        }
        @if (s.shifts.length > 0) {
          <ul class="agenda">
            @for (shift of all() ? s.shifts : s.shifts.slice(0, first()); track shift.id) {
              <li class="shift" [attr.data-today]="shift.date === todayDate() ? '' : null">
                <span class="agenda-day shift-day">{{ day(shift.date) }}</span>
                <span class="agenda-slot">
                  <span class="agenda-time">{{ shift.startsAt }}–{{ shift.endsAt }}</span>
                  <span class="agenda-what"
                    ><span class="visually-hidden"> · </span>{{ shift.worksiteLabel }}</span
                  >
                  @if (closedOn(shift); as off) {
                    <span class="agenda-what" data-closed
                      ><span class="visually-hidden"> · </span
                      >{{ i18n.t('schedule.closedThen', { name: off.name }) }}</span
                    >
                  }
                </span>
              </li>
            }
          </ul>
        } @else {
          <p class="muted">
            {{ s.revision === null ? i18n.t('schedule.none') : i18n.t('schedule.empty') }}
          </p>
        }
        @if (s.shifts.length > first()) {
          <button
            type="button"
            class="btn btn-secondary more"
            [attr.aria-expanded]="all()"
            (click)="all.set(!all())"
          >
            {{ all() ? i18n.t('schedule.fewer') : i18n.t('schedule.all', { n: s.shifts.length }) }}
          </button>
        }
        @if (daysOff().length > 0) {
          <h3 class="days-off" id="days-off-heading">
            {{ compact() ? i18n.t('schedule.daysOffSoon') : i18n.t('schedule.daysOff') }}
          </h3>
          <ul class="agenda" aria-labelledby="days-off-heading">
            @for (off of daysOff(); track off.id) {
              <li [attr.data-today]="off.startsOn <= todayDate() ? '' : null">
                <span class="agenda-day">{{ period(off) }}</span>
                <span class="agenda-slot">
                  <span class="agenda-time">{{ off.name }}</span>
                  <span class="agenda-what"
                    ><span class="visually-hidden"> · </span>{{ kindLabel(off.kind) }}</span
                  >
                </span>
              </li>
            }
          </ul>
        }
        @if (siteDaysOff().length > 0) {
          <h3 class="days-off" id="site-days-off-heading">
            {{ i18n.t('schedule.siteDaysOff') }}
          </h3>
          <ul class="agenda" aria-labelledby="site-days-off-heading" data-site-days-off>
            @for (off of siteDaysOff(); track off.id + off.worksiteId) {
              <li [attr.data-today]="off.startsOn <= todayDate() ? '' : null">
                <span class="agenda-day">{{ period(off) }}</span>
                <span class="agenda-slot">
                  <span class="agenda-time">{{ off.worksiteLabel }}</span>
                  <span class="agenda-what"
                    ><span class="visually-hidden"> · </span>{{ off.name }}</span
                  >
                </span>
              </li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('schedule.siteDaysOffHint') }}</p>
        }
      }
    </section>
  `,
})
export class MySchedule implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  protected readonly schedule = signal<Schedule | null>(null);
  /**
   * A worker's Today (decision of 6 December 2026): no revision line, the next three shifts and
   * the company's days off of about six weeks. The change notice stays.
   */
  readonly compact = input(false);
  /** The next few shifts answer "where am I going"; the rest is one tap away. */
  protected readonly first = computed(() => (this.compact() ? 3 : 5));
  /** The company's days off shown: all the server sent, or about six weeks on a worker's Today. */
  protected readonly daysOff = computed(() => this.soon(this.schedule()?.daysOff ?? []));
  protected readonly siteDaysOff = computed(() => this.soon(this.schedule()?.siteDaysOff ?? []));
  protected readonly all = signal(false);
  protected readonly offline = signal(false);
  /** The revision this phone last showed, when the server now has a newer one. */
  protected readonly newer = signal<number | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  private soon<T extends DayOff>(all: readonly T[]): readonly T[] {
    if (!this.compact()) return all;
    const until = shiftDays(this.todayDate(), DAYS_OFF_COMPACT);
    return all.filter((off) => off.startsOn <= until);
  }

  /** A day off of the shift's own site on its day: the plan still stands, so it only says so. */
  protected closedOn({ date, worksiteId }: ScheduleShift): SiteDayOff | undefined {
    return this.schedule()?.siteDaysOff?.find(
      (off) => off.worksiteId === worksiteId && off.startsOn <= date && date <= off.endsOn,
    );
  }

  private async load(): Promise<void> {
    const cached = await this.cache.get<Schedule>('schedule');
    if (cached !== undefined) this.schedule.set(cached);
    try {
      const fresh = await this.api.get<Schedule>('/me/schedule');
      const seen = cached?.revision?.number;
      if (seen !== undefined && fresh.revision !== null && fresh.revision.number > seen)
        this.newer.set(seen);
      this.schedule.set(fresh);
      this.offline.set(false);
      await this.cache.put('schedule', fresh);
    } catch {
      // Offline: keep showing the last plan this phone saw, and say so.
      this.offline.set(cached !== undefined);
      if (cached === undefined)
        this.schedule.set({ revision: null, shifts: [], changes: [], daysOff: [] });
    }
  }

  protected todayDate(): string {
    return localToday(this.company.timeZone());
  }

  protected kindLabel(kind: CalendarKind): string {
    return this.i18n.t(`calendar.kind.${kind}`);
  }

  /** One day, or the first and last day of a closure. */
  protected period(off: DayOff): string {
    return off.startsOn === off.endsOn
      ? this.day(off.startsOn)
      : `${this.day(off.startsOn)} – ${this.day(off.endsOn)}`;
  }

  protected changeLabel(kind: 'added' | 'removed' | 'changed'): string {
    return this.i18n.t(`schedule.change.${kind}`);
  }

  /** "Today", "Tomorrow", or the weekday with the date: a plan is read by day of the week. */
  protected day(date: string): string {
    const today = localToday(this.company.timeZone());
    if (date === today) return this.i18n.t('schedule.today');
    if (date === shiftDays(today, 1)) return this.i18n.t('schedule.tomorrow');
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }
}
