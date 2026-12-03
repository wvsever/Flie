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
import { planWarnings, type PlannedVisit, type SafetyWarning } from './safety-rules';
import { lacksText } from './safety-text';

/**
 * Safety qualification warnings on the Plan page (BC8, ADR 0039). For each planned worker, site
 * and day, the browser compares the kinds the company requires at that site with the worker's
 * records valid that day. A warning never blocks the plan, publishing or the hours worked. Shown
 * only once the company has required something on a site.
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
    .warning p {
      margin: 0;
    }
  `,
  template: `
    @if (safety().requirements.length > 0 || error() !== null) {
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
              <li class="warning">
                <p>
                  <strong>{{
                    i18n.t('planSafety.item', {
                      name: warning.workerName,
                      site: warning.worksiteLabel,
                      date: i18n.formatLocalDate(warning.date),
                    })
                  }}</strong>
                </p>
                <p class="small">{{ text(warning) }}</p>
              </li>
            }
          </ul>
          <p class="small">
            <a routerLink="/dossier">{{ i18n.t('planSafety.record') }}</a>
          </p>
        }
      </section>
    }
  `,
})
export class PlanSafety implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The week's planned shifts, as the Plan page shows them. */
  readonly shifts = input.required<readonly PlannedVisit[]>();

  protected readonly safety = signal<SafetyAnswer>({ qualifications: [], requirements: [] });
  protected readonly error = signal<string | null>(null);
  protected readonly warnings = computed(() => planWarnings(this.shifts(), this.safety()));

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

  protected text(warning: SafetyWarning): string {
    return lacksText(this.i18n, warning.lacks);
  }
}
