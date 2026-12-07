import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import {
  hoursInWeek,
  hoursLabel,
  isoWeekday,
  planWeekNotes,
  type PlannedShift,
  type WorkRulesHours,
  type WorkRulesNote,
  weekdayName,
} from '../shared/work-rules';

/**
 * Notes on the Plan page from the hours the company's work rules state (BC41, ADR 0054). Worked
 * out in the browser: a shift on a day the work rules leave out, starting before or ending after
 * the daily window, a day above the daily maximum and a week above the weekly maximum. Advice
 * only: the plan still publishes, and Flie judges no work rules and decides no derogation. With
 * no hours entered for the week, nothing is shown.
 */
@Component({
  selector: 'flie-plan-work-rules',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown()) {
      <section class="card" aria-labelledby="plan-work-rules-heading" data-work-rules>
        <h2 id="plan-work-rules-heading">{{ i18n.t('planWorkRules.title') }}</h2>
        @if (lines().length === 0) {
          <p>{{ i18n.t('planWorkRules.allClear') }}</p>
        } @else {
          <ul class="rows small">
            @for (line of lines(); track line.key) {
              <li class="row" [attr.data-note]="line.kind">
                <span class="row-title">{{ line.text }}</span>
              </li>
            }
          </ul>
          <p class="small">{{ i18n.t('planWorkRules.next') }}</p>
        }
        <p class="muted small">{{ i18n.t('planWorkRules.reminder') }}</p>
        <p class="muted small">
          {{ i18n.t('planWorkRules.planned') }}
          <a routerLink="/settings/work-rules">{{ i18n.t('planWorkRules.settingsLink') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanWorkRules implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly shifts = input.required<readonly PlannedShift[]>();
  /** The Monday of the plan week. */
  readonly week = input.required<string>();
  private readonly values = signal<readonly WorkRulesHours[]>([]);

  protected readonly shown = computed(() => hoursInWeek(this.values(), this.week()));

  protected readonly lines = computed(() =>
    planWeekNotes(this.values(), this.week(), this.shifts()).map((note, index) => ({
      key: `${note.kind}-${String(index)}`,
      kind: note.kind,
      text: this.text(note),
    })),
  );

  ngOnInit(): void {
    // Read once; without the values (an older server, offline) the section stays hidden.
    void this.api
      .get<{ workRules: WorkRulesHours[] }>('/working-time/work-rules')
      .then(({ workRules }) => {
        this.values.set(workRules);
      })
      .catch(() => undefined);
  }

  private text(note: WorkRulesNote): string {
    const name = note.workerName;
    switch (note.kind) {
      case 'day':
      case 'early':
      case 'late': {
        const at = {
          name,
          date: this.i18n.formatLocalDate(note.date),
          time: `${note.startsAt}–${note.endsAt}`,
        };
        if (note.kind === 'day')
          return this.i18n.t('planWorkRules.day', {
            ...at,
            weekday: weekdayName(this.i18n.locale(), isoWeekday(note.date)),
          });
        return this.i18n.t(note.kind === 'early' ? 'planWorkRules.early' : 'planWorkRules.late', {
          ...at,
          limit: note.limit,
        });
      }
      case 'daily-max':
        return this.i18n.t('planWorkRules.dailyMax', {
          name,
          date: this.i18n.formatLocalDate(note.date),
          hours: hoursLabel(note.minutes),
          limit: hoursLabel(note.limitMinutes),
        });
      case 'weekly-max':
        return this.i18n.t('planWorkRules.weeklyMax', {
          name,
          hours: hoursLabel(note.minutes),
          limit: hoursLabel(note.limitMinutes),
        });
    }
  }
}
