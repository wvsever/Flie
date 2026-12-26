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
import { I18n } from '../i18n/i18n.service';
import { shiftDays } from '../shared/today';
import { studentNotes, type StudentPlan } from './student-rules';

/** A shift of the draft plan, as far as these notes need it. */
interface NamedShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
}

/**
 * Beside the plan (BC90, ADR 0155): a student whose contract is missing or signed late, and what a
 * planned Saturday asks for. Nothing shows while the choice is off or there is nothing to say.
 * Advice only: the plan still publishes.
 */
@Component({
  selector: 'flie-plan-students',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="plan-students-heading" data-students>
        <h2 id="plan-students-heading">{{ i18n.t('studentWork.title') }}</h2>
        <ul class="rows small">
          @for (line of lines(); track line.key) {
            <li class="row" [attr.data-note]="line.kind">
              <span class="row-title">{{ line.text }}</span>
            </li>
          }
        </ul>
        <p class="muted small">
          {{ i18n.t('studentWork.planNote') }}
          <a routerLink="/plan/student-contracts">{{ i18n.t('studentWork.title') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanStudents {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly shifts = input.required<readonly NamedShift[]>();
  /** The Monday of the plan week. */
  readonly week = input.required<string>();
  private readonly data = signal<{ week: string; read: StudentPlan } | null>(null);

  protected readonly lines = computed(() => {
    const [data, shifts] = [this.data(), this.shifts()];
    if (data === null || data.week !== this.week() || !data.read.enabled) return [];
    const names = new Map(shifts.map((shift) => [shift.workerId, shift.workerName]));
    return studentNotes(data.read, shifts).map(({ workerId, kind, dates }) => ({
      key: `${workerId} ${kind}`,
      kind,
      text: this.i18n.t(`studentWork.plan.${kind}`, {
        name: names.get(workerId) ?? '',
        dates: dates.map((date) => this.i18n.formatLocalDate(date)).join(', '),
      }),
    }));
  });

  constructor() {
    effect(() => {
      const week = this.week();
      if (week === '') return;
      this.api
        .get<StudentPlan>(`/student-contracts/plan?from=${week}&to=${shiftDays(week, 6)}`)
        .then((read) => {
          if (this.week() === week) this.data.set({ week, read });
        })
        .catch(() => undefined);
    });
  }
}
