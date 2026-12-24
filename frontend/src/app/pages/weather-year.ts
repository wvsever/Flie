import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { pc124FitOn, type WorkerCategories } from '../shared/joint-committee';
import { absenceDays, type WeatherStop } from '../shared/weather-stops';
import {
  agreementCovers,
  monthsOfServiceYear,
  weatherYearCounts,
  type WeatherYearCount,
} from './weather-year-rules';

/**
 * Whole days not worked because of the weather since 1 October, per worker, against the 24 days of
 * the PC 124 allowances agreement (BC6, ADR 0091 amendment of 24 December 2026). Read only when
 * asked, a month at a time. It stores nothing, and works out no amount.
 */
@Component({
  selector: 'flie-weather-year',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="weather-year">
      <h2 id="weather-year">{{ i18n.t('weatherYear.title') }}</h2>
      <p class="small">
        {{
          i18n.t('weatherYear.intro', {
            from: i18n.formatLocalDate(period().from),
            to: i18n.formatLocalDate(period().to),
          })
        }}
      </p>
      @if (counts(); as counts) {
        <ul class="rows">
          @for (one of counts; track one.workerId) {
            <li class="row" [attr.data-weather-year]="one.workerId">
              <div class="row-main">
                <span class="row-title">{{ one.workerName }}</span>
                <span>{{ i18n.t('weatherYear.days', { days: one.days }) }}</span>
                @if (one.employers.length > 0) {
                  <span class="row-meta">{{ one.employers.join(', ') }}</span>
                }
                @if (one.above && covered()) {
                  <strong>{{ i18n.t('weatherYear.above') }}</strong>
                }
              </div>
            </li>
          } @empty {
            <li>{{ i18n.t('weatherYear.none') }}</li>
          }
        </ul>
        @if (!covered()) {
          <p class="small">{{ i18n.t('weatherYear.notCovered') }}</p>
        }
        @if (unsure()) {
          <p class="small">{{ i18n.t('weatherYear.unsure') }}</p>
        }
      } @else {
        @if (failed()) {
          <p class="notice notice-error" role="alert">{{ i18n.t('weatherYear.failed') }}</p>
        }
        <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="count()">
          {{ i18n.t('weatherYear.count') }}
        </button>
      }
      <p class="small muted">{{ i18n.t('weatherYear.limits') }}</p>
    </section>
  `,
})
export class WeatherYear {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The month shown, YYYY-MM; the component is created again for another month. */
  readonly month = input.required<string>();

  protected readonly busy = signal(false);
  protected readonly failed = signal(false);
  protected readonly counts = signal<readonly WeatherYearCount[] | null>(null);
  /** The workers' categories could not be read, so nobody was left out for them. */
  protected readonly unsure = signal(false);
  protected readonly covered = computed(() => agreementCovers(this.month()));
  private readonly months = computed(() => monthsOfServiceYear(this.month()));
  protected readonly period = computed(() => ({
    from: this.months()[0]?.from ?? '',
    to: this.months().at(-1)?.to ?? '',
  }));

  protected async count(): Promise<void> {
    this.busy.set(true);
    this.failed.set(false);
    try {
      const [categories, lists] = await Promise.all([
        this.api.get<WorkerCategories>('/worker-categories').catch(() => null),
        Promise.all(
          this.months().map(({ from, to }) =>
            this.api.get<{ stops: WeatherStop[] }>(`/weather-stops?from=${from}&to=${to}`),
          ),
        ),
      ]);
      this.unsure.set(categories === null);
      this.counts.set(
        weatherYearCounts(
          absenceDays(lists.flatMap(({ stops }) => stops)),
          (workerId, date) => pc124FitOn(categories, workerId, date) === 'no',
        ),
      );
    } catch {
      this.failed.set(true);
    } finally {
      this.busy.set(false);
    }
  }
}
