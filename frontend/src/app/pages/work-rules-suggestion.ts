import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { readPlanShifts } from '../shared/plan-reads';
import { localToday } from '../shared/today';
import { hoursLabel, weekdayName } from '../shared/work-rules';
import {
  pastRanges,
  suggestFramework,
  type PastShift,
  type SuggestedFramework,
} from './work-rules-suggestion-rules';

/**
 * On request, the days and hours the plan of the last 26 weeks fits (BC41, ADR 0063 amendment of
 * 23 December 2026), which the office may put in the form and correct. No names, nothing stored.
 */
@Component({
  selector: 'flie-work-rules-suggestion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('workRules.suggest.title')">
      <h2>{{ i18n.t('workRules.suggest.title') }}</h2>
      <p class="muted small">{{ i18n.t('workRules.suggest.hint') }}</p>
      <div class="row-actions">
        <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="look()">
          {{ i18n.t('workRules.suggest.look') }}
        </button>
      </div>
      <div role="status">
        @if (error(); as error) {
          <p class="notice notice-error small">{{ error }}</p>
        }
        @if (empty()) {
          <p class="small">{{ i18n.t('workRules.suggest.none') }}</p>
        }
        @if (found(); as found) {
          <p class="small" data-suggested="days">
            {{ i18n.t('workRules.suggest.days', { count: found.shifts, days: dayCounts(found) }) }}
          </p>
          <p class="small" data-suggested="hours">
            {{
              i18n.t('workRules.suggest.hours', {
                start: found.windowStart,
                end: found.windowEnd,
                min: hours(found.minDailyMinutes),
                max: hours(found.maxDailyMinutes),
                week: hours(found.maxWeeklyMinutes),
              })
            }}
          </p>
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="taken.emit(found)">
              {{ i18n.t('workRules.suggest.take') }}
            </button>
          </div>
        }
      </div>
    </section>
  `,
})
export class WorkRulesSuggestion {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly taken = output<SuggestedFramework>();

  protected readonly hours = hoursLabel;
  protected readonly busy = signal(false);
  protected readonly empty = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly found = signal<SuggestedFramework | null>(null);

  protected async look(): Promise<void> {
    this.busy.set(true);
    this.empty.set(false);
    this.error.set(null);
    this.found.set(null);
    try {
      const shifts = await readPlanShifts(
        pastRanges(localToday(this.company.timeZone())),
        (range) => this.api.get<{ shifts: PastShift[] }>(`/plan?from=${range.from}&to=${range.to}`),
      );
      const found = suggestFramework(shifts);
      this.found.set(found);
      this.empty.set(found === null);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }

  /** "Monday 24, Tuesday 25, Saturday 1" */
  protected dayCounts(found: SuggestedFramework): string {
    return found.days
      .map(({ day, shifts }) => `${weekdayName(this.i18n.locale(), day)} ${String(shifts)}`)
      .join(', ');
  }
}
