import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { localToday, shiftDays } from '../shared/today';

interface ScheduleShift {
  readonly id: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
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
}

/**
 * The worker's published shifts for the next two weeks. The phone keeps the
 * last plan it saw; when a newer revision arrives it says so and lists what changed.
 */
@Component({
  selector: 'flie-my-schedule',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .shift {
      display: flex;
      flex-wrap: wrap;
      gap: 0 0.75rem;
      padding: 0.5rem 0;
      border-top: 1px solid var(--border);
    }
    .shift:first-child {
      border-top: 0;
    }
    .shift-day {
      min-width: 5.5rem;
      font-weight: 600;
    }
    .shift-what {
      color: var(--muted);
    }
    .more {
      min-height: 40px;
      margin-top: 0.5rem;
    }
  `,
  template: `
    <section class="card" aria-labelledby="schedule-heading">
      <h2 id="schedule-heading">{{ i18n.t('schedule.title') }}</h2>
      @if (schedule(); as s) {
        @if (s.revision; as revision) {
          <p class="muted small">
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
        <ul class="rows">
          @for (shift of all() ? s.shifts : s.shifts.slice(0, FIRST); track shift.id) {
            <li class="shift">
              <span class="shift-day">{{ day(shift.date) }}</span>
              <span class="shift-what"
                >{{ shift.startsAt }}–{{ shift.endsAt }} · {{ shift.worksiteLabel }}</span
              >
            </li>
          } @empty {
            <li class="muted">
              {{ s.revision === null ? i18n.t('schedule.none') : i18n.t('schedule.empty') }}
            </li>
          }
        </ul>
        @if (s.shifts.length > FIRST) {
          <button
            type="button"
            class="btn btn-secondary more"
            [attr.aria-expanded]="all()"
            (click)="all.set(!all())"
          >
            {{ all() ? i18n.t('schedule.fewer') : i18n.t('schedule.all', { n: s.shifts.length }) }}
          </button>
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
  /** The next few shifts answer "where am I going"; the rest is one tap away. */
  protected readonly FIRST = 5;
  protected readonly all = signal(false);
  protected readonly offline = signal(false);
  /** The revision this phone last showed, when the server now has a newer one. */
  protected readonly newer = signal<number | null>(null);

  ngOnInit(): void {
    void this.load();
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
      if (cached === undefined) this.schedule.set({ revision: null, shifts: [], changes: [] });
    }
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
