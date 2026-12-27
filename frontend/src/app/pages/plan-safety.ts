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
import { Api, ApiError } from '../api/api';
import type { SafetyAnswer } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import {
  anyRequired,
  isAdvice,
  planWarnings,
  trainingNotes,
  type PlannedVisit,
  type SafetyWarning,
  type TrainingNote,
} from './safety-rules';
import { lacksText } from './safety-text';

/**
 * Safety qualification warnings on the Plan page (BC8, ADR 0039). For each planned worker, site
 * and day, the browser compares the kinds the company requires at that site with the worker's
 * records valid that day, and says each gap once for the days it covers, with a link to that
 * worker in the dossier (amendment of 4 December 2026). A warning never blocks the plan,
 * publishing or the hours worked. Shown only once the company has required something on a site.
 * Basic safety training missing in a worker's first month on a construction site is shown as due
 * by a day, not as a gap (amendment of 5 December 2026). A second card asks about the training for
 * diisocyanates where a product with them is in use (BC49, ADR 0114).
 */
@Component({
  selector: 'flie-plan-safety',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .warnings {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0.75rem;
    }
    .warning {
      border-left: 4px solid var(--danger);
      padding: 0.25rem 0 0.25rem 0.75rem;
    }
    .warning.due {
      border-left-color: var(--warn);
    }
    .warning p {
      margin: 0;
    }
  `,
  template: `
    @if (required() || error() !== null) {
      <section class="card" aria-labelledby="plan-safety-heading">
        <h2 id="plan-safety-heading">{{ i18n.t('planSafety.title') }}</h2>
        <p class="muted small">{{ i18n.t('planSafety.hint') }}</p>
        @if (error(); as error) {
          <p class="notice notice-error small" role="alert">{{ error }}</p>
        }
        @if (warnings().length === 0) {
          <p>{{ i18n.t('planSafety.allClear') }}</p>
        } @else {
          <ul class="warnings">
            @for (warning of warnings(); track warning.key) {
              <li class="warning" [class.due]="dueOnly(warning)">
                <p>
                  <strong>{{ title(warning) }}</strong>
                </p>
                <p class="small">{{ text(warning) }}</p>
                <p class="small">
                  <a routerLink="/dossier" [fragment]="'worker-' + warning.workerId">{{
                    i18n.t('planSafety.open', { name: warning.workerName })
                  }}</a>
                </p>
              </li>
            }
          </ul>
        }
      </section>
    }
    @if (notes().length > 0) {
      <section class="card" aria-labelledby="plan-training-heading">
        <h2 id="plan-training-heading">{{ i18n.t('planTraining.title') }}</h2>
        <p class="muted small">{{ i18n.t('planTraining.hint') }}</p>
        <ul class="warnings">
          @for (note of notes(); track note.key) {
            <li class="warning due" data-training>
              <p>
                <strong>{{ title(note) }}</strong>
              </p>
              <p class="small">{{ i18n.t('planTraining.text', { products: note.products }) }}</p>
              <p class="small">
                <a routerLink="/dossier" [fragment]="'worker-' + note.workerId">{{
                  i18n.t('planSafety.open', { name: note.workerName })
                }}</a>
              </p>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class PlanSafety implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The week's planned shifts, as the Plan page shows them. */
  readonly shifts = input.required<readonly PlannedVisit[]>();

  protected readonly safety = signal<SafetyAnswer>({
    qualifications: [],
    requirements: [],
    temporaryMobile: [],
    firstSiteDays: [],
    profiles: [],
  });
  protected readonly required = computed(() => anyRequired(this.safety()));
  protected readonly error = signal<string | null>(null);
  protected readonly warnings = computed(() => planWarnings(this.shifts(), this.safety()));
  protected readonly notes = computed(() => trainingNotes(this.shifts(), this.safety()));

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.safety.set(await this.api.get<SafetyAnswer>('/safety'));
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  /** The worker and site, with the day, or the first and last of the planned days. */
  protected title(
    warning: Pick<
      SafetyWarning & TrainingNote,
      'workerName' | 'worksiteLabel' | 'days' | 'from' | 'to'
    >,
  ): string {
    const date = (day: string): string => this.i18n.formatLocalDate(day);
    return warning.days === 1
      ? this.i18n.t('planSafety.item', {
          name: warning.workerName,
          site: warning.worksiteLabel,
          date: date(warning.from),
        })
      : this.i18n.t('planSafety.itemDays', {
          name: warning.workerName,
          site: warning.worksiteLabel,
          days: warning.days,
          from: date(warning.from),
          to: date(warning.to),
        });
  }

  /** Only basic safety training still due in the worker's first month: advice, not a gap. */
  protected dueOnly(warning: SafetyWarning): boolean {
    return warning.lacks.every(isAdvice);
  }

  protected text(warning: SafetyWarning): string {
    return lacksText(this.i18n, warning.lacks);
  }
}
