import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';

/** The answer of `/payroll/travel-year`. */
export interface TravelYear {
  readonly year: number;
  readonly thresholdKilometres: number;
  readonly enabled: boolean;
  readonly workers: readonly { readonly workerId: string; readonly kilometres: number }[];
}

/** The first year with the 28,500 km threshold; the server refuses an earlier one. */
const FIRST_YEAR = 2026;

/**
 * Each worker's recorded kilometres of a year towards the PC 124 mobility day (BC35, ADR 0077
 * amendment). Shown only when the company switched the count on. Advice: it knows only the days
 * recorded in Flie, plans no day off and works out no amount.
 */
@Component({
  selector: 'flie-travel-year',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (error(); as error) {
      <p class="notice notice-error" role="alert">{{ error }}</p>
    }
    @if (shown(); as shown) {
      <section class="card" aria-labelledby="travel-year-heading">
        <h2 id="travel-year-heading">
          {{ i18n.t('travelYear.title', { year: '' + shown.year }) }}
        </h2>
        <p class="muted small">
          {{ i18n.t('travelYear.intro', { limit: km(shown.thresholdKilometres) }) }}
        </p>
        <ul class="rows">
          @for (worker of shown.workers; track worker.workerId) {
            <li class="row" [attr.data-year-worker]="worker.workerId">
              <div class="row-main">
                <span class="row-title">{{ nameOf()(worker.workerId) }}</span>
                <span class="row-meta">{{
                  i18n.t('travelYear.total', {
                    km: km(worker.kilometres),
                    limit: km(shown.thresholdKilometres),
                  })
                }}</span>
                @if (worker.kilometres >= shown.thresholdKilometres) {
                  <span class="small" data-reached>{{
                    i18n.t('travelYear.reached', { next: '' + (shown.year + 1) })
                  }}</span>
                }
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('travelYear.empty') }}</li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('travelYear.limits') }}</p>
      </section>
    }
  `,
})
export class TravelYearCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly year = input.required<number>();
  /** Goes up when a day was added or removed, so the totals are read again. */
  readonly revision = input(0);
  readonly nameOf = input.required<(workerId: string) => string>();
  private readonly answer = signal<TravelYear | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly shown = computed(() => {
    const answer = this.answer();
    return answer?.enabled === true && answer.year === this.year() ? answer : null;
  });

  constructor() {
    effect(() => {
      this.revision();
      void this.load(this.year());
    });
  }

  protected km(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(value);
  }

  private async load(year: number): Promise<void> {
    if (year < FIRST_YEAR) return;
    try {
      const answer = await this.api.get<TravelYear>(`/payroll/travel-year?year=${String(year)}`);
      if (this.year() !== year) return;
      this.answer.set(answer);
      this.error.set(null);
    } catch (error: unknown) {
      if (this.year() !== year) return;
      this.answer.set(null);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }
}
