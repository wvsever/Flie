import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';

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
          @for (shift of s.shifts; track shift.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ day(shift.date) }}</span>
                <span class="row-meta"
                  >{{ shift.startsAt }}–{{ shift.endsAt }} · {{ shift.worksiteLabel }}</span
                >
              </div>
            </li>
          } @empty {
            <li class="muted">
              {{ s.revision === null ? i18n.t('schedule.none') : i18n.t('schedule.empty') }}
            </li>
          }
        </ul>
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

  protected day(date: string): string {
    return this.i18n.formatDate(`${date}T12:00:00Z`, 'UTC', 'short');
  }
}
