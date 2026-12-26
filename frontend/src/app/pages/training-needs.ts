import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { SafetyAnswer, SafetyQualification } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { safetyKindKey } from './safety-text';
import { NEEDED_AHEAD, trainingNeeds } from './training-links';

/** What the form of a new training starts with. */
export interface TrainingIdea {
  readonly title: string;
  readonly people: number;
}

/**
 * Whose safety qualifications end soon (BC74 with BC8, ADR 0180), read when the office asks for it,
 * with a start for a training. Advice only: Flie does not say that a training is due.
 */
@Component({
  selector: 'flie-training-needs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 id="training-needs">{{ i18n.t('trainings.needs') }}</h2>
    <p class="small">{{ i18n.t('trainings.needsHint', { days: ahead }) }}</p>
    @if (error(); as error) {
      <p class="notice notice-error" role="alert">{{ error }}</p>
    }
    @if (records() === null) {
      <button type="button" class="btn btn-secondary" (click)="read()">
        {{ i18n.t('trainings.needsShow') }}
      </button>
    } @else {
      <ul class="rows" data-needs>
        @for (row of rows(); track row.title) {
          <li class="row">
            <div class="row-main">
              <span class="row-title">{{ row.title }}</span>
              <span class="row-meta">{{ row.people }}</span>
            </div>
            <button
              type="button"
              class="btn btn-secondary"
              [attr.aria-label]="i18n.t('trainings.needsPlanOne', { title: row.title })"
              (click)="planned.emit({ title: row.title, people: row.count })"
            >
              {{ i18n.t('trainings.needsPlan') }}
            </button>
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('trainings.needsNone') }}</li>
        }
      </ul>
    }
  `,
})
export class TrainingNeeds {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly today = input.required<string>();
  /** The active workers by id. */
  readonly workers = input.required<ReadonlyMap<string, string>>();
  readonly planned = output<TrainingIdea>();
  protected readonly ahead = NEEDED_AHEAD;
  protected readonly records = signal<readonly SafetyQualification[] | null>(null);
  protected readonly error = signal<string | null>(null);

  protected readonly rows = computed(() => {
    const [workers, today] = [this.workers(), this.today()];
    return trainingNeeds(this.records() ?? [], new Set(workers.keys()), today)
      .map(({ kind, label, people }) => ({
        title: label ?? this.i18n.t(safetyKindKey(kind)),
        count: people.length,
        people: people
          .map(({ workerId, endsOn }) =>
            this.i18n.t(endsOn < today ? 'trainings.needsEnded' : 'trainings.needsEnds', {
              name: workers.get(workerId) ?? '',
              date: this.i18n.formatLocalDate(endsOn),
            }),
          )
          .join('; '),
      }))
      .sort((a, b) => a.title.localeCompare(b.title));
  });

  protected async read(): Promise<void> {
    this.error.set(null);
    try {
      this.records.set((await this.api.get<SafetyAnswer>('/safety')).qualifications);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }
}
