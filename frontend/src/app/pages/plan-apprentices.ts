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
import { apprenticeNotes, type Apprentice, type ApprenticeShift } from './apprentice-rules';

/** A shift of the draft plan, as far as these notes need it. */
interface NamedShift extends ApprenticeShift {
  readonly workerName: string;
}

/**
 * Beside the plan (BC75, ADR 0144): apprentices and young workers planned on a school day, without
 * their mentor, outside their agreement or beyond what the Labour Act allows a minor. Nothing
 * shows while the choice is off or there is nothing to say. Advice only: the plan still publishes.
 */
@Component({
  selector: 'flie-plan-apprentices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="plan-apprentices-heading" data-apprentices>
        <h2 id="plan-apprentices-heading">{{ i18n.t('apprentices.title') }}</h2>
        <ul class="rows small">
          @for (line of lines(); track line.key) {
            <li class="row" [attr.data-note]="line.kind">
              <span class="row-title">{{ line.text }}</span>
            </li>
          }
        </ul>
        <p class="muted small">
          {{ i18n.t('apprentices.planNote') }}
          <a routerLink="/plan/apprentices">{{ i18n.t('apprentices.title') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanApprentices implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly shifts = input.required<readonly NamedShift[]>();
  private readonly records = signal<readonly Apprentice[]>([]);
  protected readonly lines = computed(() => {
    const names = new Map(this.shifts().map((shift) => [shift.workerId, shift.workerName]));
    return apprenticeNotes(this.records(), this.shifts()).map(({ workerId, kind, dates }) => ({
      key: `${workerId} ${kind}`,
      kind,
      text: this.i18n.t(`apprentices.note.${kind}`, {
        name: names.get(workerId) ?? '',
        dates: dates.map((date) => this.i18n.formatLocalDate(date)).join(', '),
      }),
    }));
  });

  ngOnInit(): void {
    void this.api
      .get<{ records: Apprentice[] }>('/apprentices')
      .then(({ records }) => {
        this.records.set(records);
      })
      .catch(() => undefined);
  }
}
