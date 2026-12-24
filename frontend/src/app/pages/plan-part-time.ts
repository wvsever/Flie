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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import {
  hoursText,
  lastNoticeDay,
  newestHours,
  type PartTimeOverview,
  type PlannedHours,
} from '../shared/part-time';
import { localToday, shiftDays } from '../shared/today';

/** A shift of the draft plan, as far as this note needs it. */
interface DraftShift extends PlannedHours {
  readonly workerId: string;
  readonly date: string;
}

/**
 * Beside the plan (BC55, ADR 0124): for workers with a variable part-time schedule, the last day to
 * give notice of hours that are not published yet, or that the day has passed. Nothing shows while
 * the choice is off or everything is published. Advice only: the plan still publishes.
 */
@Component({
  selector: 'flie-plan-part-time',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="plan-part-time-heading" data-part-time>
        <h2 id="plan-part-time-heading">{{ i18n.t('planPartTime.title') }}</h2>
        <ul class="rows small">
          @for (line of lines(); track line.key) {
            <li class="row" [attr.data-late]="line.late">
              <span class="row-title">{{ line.text }}</span>
            </li>
          }
        </ul>
        <p class="muted small">
          {{ i18n.t('planPartTime.note') }}
          <a routerLink="/part-time">{{ i18n.t('partTime.title') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanPartTime {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly shifts = input.required<readonly DraftShift[]>();
  /** The Monday of the plan week. */
  readonly week = input.required<string>();
  /** Read again after a publication, when this changes. */
  readonly revision = input<number | null>(null);
  private readonly data = signal<{ week: string; read: PartTimeOverview } | null>(null);

  protected readonly lines = computed(() => {
    const [data, week] = [this.data(), this.week()];
    if (data?.week !== week || !data.read.enabled) return [];
    const { read } = data;
    const today = localToday(this.company.timeZone());
    return read.engagements
      .filter((row) => row.terms?.schedule === 'variable')
      .flatMap((row) =>
        [0, 1, 2, 3, 4, 5, 6].flatMap((offset) => {
          const date = shiftDays(week, offset);
          if (date < today || date < row.startsOn || (row.endsOn ?? date) < date) return [];
          const draft = hoursText(
            this.shifts().filter((s) => s.workerId === row.workerId && s.date === date),
          );
          const published = hoursText(
            newestHours(read.planned.find((d) => d.workerId === row.workerId && d.date === date)),
          );
          if (draft === published) return [];
          const last = lastNoticeDay(date, read.noticeDays, read.daysOff);
          const late = today > last;
          return [
            {
              key: `${row.engagementId} ${date}`,
              late,
              text: this.i18n.t(late ? 'planPartTime.late' : 'planPartTime.before', {
                name: row.workerName,
                date: this.i18n.formatLocalDate(date),
                last: this.i18n.formatLocalDate(last),
              }),
            },
          ];
        }),
      );
  });

  constructor() {
    effect(() => {
      const week = this.week();
      this.revision();
      if (week === '') return;
      void this.api
        .get<PartTimeOverview>(`/part-time?from=${week}&to=${shiftDays(week, 6)}`)
        .then((read) => {
          if (this.week() === week) this.data.set({ week, read });
        })
        .catch(() => undefined);
    });
  }
}
