import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { PublicHoliday } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import type { WorkRulesHours } from '../shared/work-rules';
import type { Arrangement } from '../shared/working-time';
import {
  localNow,
  noticeState,
  planNotes,
  siteDays,
  type PlanCalendar,
  type PlanNote,
  type WeekendNotice,
  type WeekendShift,
} from '../shared/weekend-work';
import { dayTitle, stateText } from './weekend-work-text';

interface Group {
  readonly next: string;
  readonly lines: string[];
}

/**
 * Working time in the planned week, before the work is done (BC22, ADR 0044 amendment of
 * 23 December 2026): the letter due for weekend and public-holiday work, and per worker the
 * ceilings, the rest between two days, Sunday, holiday and night work. Worked out in the browser
 * from the plan on the page; the letters are read only in a week that has such work. Advice only:
 * the plan still publishes.
 */
@Component({
  selector: 'flie-plan-working-time',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (notices().length > 0 || groups().length > 0) {
      <section class="card" aria-labelledby="plan-working-time-heading" data-plan-working-time>
        <h2 id="plan-working-time-heading">{{ i18n.t('planTime.title') }}</h2>
        @if (notices().length > 0) {
          <ul class="rows small">
            @for (line of notices(); track line.key) {
              <li class="row" [attr.data-notice]="line.state">
                <div class="row-main">
                  <span class="row-title">{{ line.title }}</span>
                  <span class="row-meta">{{ line.text }}</span>
                </div>
              </li>
            }
          </ul>
          <p class="small">
            <a routerLink="/plan/weekend-work">{{ i18n.t('planTime.letterLink') }}</a>
          </p>
        }
        @if (groups().length > 0) {
          <details>
            <summary>{{ i18n.t('planTime.workers', { n: count() }) }}</summary>
            @for (group of groups(); track group.next) {
              <ul class="small">
                @for (line of group.lines; track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              <p class="muted small">{{ group.next }}</p>
            }
          </details>
        }
        <p class="muted small">{{ i18n.t('planTime.source') }}</p>
      </section>
    }
  `,
})
export class PlanWorkingTime {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly plan = input.required<(PlanCalendar & { shifts: readonly WeekendShift[] }) | null>();
  readonly sites = input<readonly Pick<Worksite, 'id' | 'region'>[]>([]);
  /** The Monday of the plan week. */
  readonly week = input.required<string>();

  /** What the letters and the work rules say; null until read, or when they cannot be read. */
  private readonly known = signal<{
    readonly notices: WeekendNotice[];
    readonly arrangements: Arrangement[];
    readonly workRules: WorkRulesHours[];
  } | null>(null);

  private readonly holidayName = (holiday: PublicHoliday): string =>
    this.i18n.t(`calendar.holiday.${holiday}`);

  private readonly days = computed(() => {
    const plan = this.plan();
    if (plan === null) return [];
    const regions = new Map(this.sites().map((site) => [site.id, site.region]));
    return siteDays(plan.shifts, plan, this.holidayName, (id) => regions.get(id) ?? null);
  });

  protected readonly notices = computed(() => {
    const known = this.known();
    if (known === null) return [];
    const now = localNow(this.company.timeZone());
    return this.days().flatMap((day) => {
      const state = noticeState(day, { ...known, now });
      if (state.state === 'covered') return [];
      return [
        {
          key: `${day.date} ${day.worksiteId}`,
          state: state.state,
          title: dayTitle(this.i18n, day),
          text: stateText(this.i18n, state),
        },
      ];
    });
  });

  private readonly notes = computed(() => {
    const plan = this.plan();
    return plan === null
      ? []
      : planNotes(plan.shifts, this.week(), plan.calendar, this.holidayName);
  });
  protected readonly count = computed(
    () => new Set(this.notes().map(({ workerId }) => workerId)).size,
  );
  /** The lines that share a next step, so it is said once. */
  protected readonly groups = computed<Group[]>(() => {
    const groups = new Map<string, Group>();
    for (const { workerName, note } of this.notes()) {
      const next = this.next(note);
      const group = groups.get(next) ?? { next, lines: [] };
      group.lines.push(`${workerName} · ${this.text(note)}`);
      groups.set(next, group);
    }
    return [...groups.values()];
  });

  constructor() {
    effect(() => {
      if (this.days().length > 0) void this.read(this.week());
    });
  }

  private async read(week: string): Promise<void> {
    try {
      const [{ notices }, { arrangements }, { workRules }] = await Promise.all([
        this.api.get<{ notices: WeekendNotice[] }>(
          `/working-time/weekend-notices?from=${week}&to=${shiftDays(week, 6)}`,
        ),
        this.api.get<{ arrangements: Arrangement[] }>('/working-time/arrangements'),
        this.api.get<{ workRules: WorkRulesHours[] }>('/working-time/work-rules'),
      ]);
      if (week === this.week()) this.known.set({ notices, arrangements, workRules });
    } catch {
      // Without them (offline, an older server) no letter is said to be due.
      this.known.set(null);
    }
  }

  private hours(ms: number): string {
    const minutes = Math.round(ms / 60_000);
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  private day(date: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  private text(note: PlanNote): string {
    const { i18n } = this;
    switch (note.kind) {
      case 'day-ceiling':
        return i18n.t('workingTime.dayCeiling', {
          day: this.day(note.date),
          hours: this.hours(note.ms),
        });
      case 'week-ceiling':
        return i18n.t('workingTime.weekCeiling', { hours: this.hours(note.ms) });
      case 'short-rest':
        return i18n.t('workingTime.shortRest', {
          day: this.day(note.date),
          hours: this.hours(note.restMs),
        });
      case 'sunday':
        return i18n.t('workingTime.sunday', {
          day: this.day(note.date),
          hours: this.hours(note.ms),
        });
      case 'public-holiday':
        return i18n.t('workingTime.holiday', {
          day: this.day(note.date),
          hours: this.hours(note.ms),
          name: note.name,
        });
      case 'night':
        return i18n.t('workingTime.night', {
          days: note.dates.map((date) => this.day(date)).join(', '),
        });
    }
  }

  private next(note: PlanNote): string {
    const { i18n } = this;
    switch (note.kind) {
      case 'day-ceiling':
      case 'week-ceiling':
        return i18n.t('planTime.next.ceiling');
      case 'short-rest':
        return i18n.t('workingTime.next.derogation');
      case 'sunday':
        return i18n.t(
          note.fullDay ? 'workingTime.next.sundayFull' : 'workingTime.next.sundayHalf',
          { date: this.day(note.restBy) },
        );
      case 'public-holiday':
        return note.replaced === true
          ? i18n.t('workingTime.next.holidayReplaced')
          : i18n.t('workingTime.next.holiday', { date: i18n.formatLocalDate(note.restBy) });
      case 'night':
        return i18n.t('workingTime.next.night');
    }
  }
}
