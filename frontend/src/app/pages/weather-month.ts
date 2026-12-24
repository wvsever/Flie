import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { hoursAndMinutes, monthPeriod } from '../shared/payroll';
import { localToday } from '../shared/today';
import {
  absenceDays,
  lostDays,
  STOP_WEATHER,
  type AbsenceDay,
  type LostDay,
  type StopWeather,
  type WeatherStop,
} from '../shared/weather-stops';
import { WeatherNotice } from './weather-notice';
import { WeatherYear } from './weather-year';

interface WorkerMonth {
  readonly workerId: string;
  readonly workerName: string;
  readonly days: readonly LostDay[];
  /** Whole days not worked, told not to come or unable to start; they add no hours. */
  readonly absences: readonly AbsenceDay[];
  readonly minutes: number;
  /** Minutes per weather; a day with two kinds counts under the first stop's. */
  readonly byWeather: readonly { readonly weather: StopWeather; readonly minutes: number }[];
}

/**
 * The hours lost to weather stops in a month, per worker (BC6, ADR 0091), for administrators and
 * whoever fills in the month's papers. Worked out in the browser from the recorded stops. These
 * are days that started and were then stopped; whole days not worked are listed apart, while the
 * company records them. Nothing here is sent to the RVA or the fund.
 */
@Component({
  selector: 'flie-weather-month',
  imports: [RouterLink, WeatherNotice, WeatherYear],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/payroll">← {{ i18n.t('payroll.title') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('weatherMonth.title') }}</h1>
        <p class="muted">{{ i18n.t('weatherMonth.intro') }}</p>
      </header>
      <div class="field">
        <label class="field-label" for="weather-month">{{ i18n.t('payroll.monthField') }}</label>
        <input
          id="weather-month"
          type="month"
          [value]="month()"
          (change)="choose($any($event.target).value)"
        />
      </div>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (stops() !== null) {
        @for (worker of workers(); track worker.workerId) {
          <section class="card" [attr.aria-labelledby]="'weather-' + worker.workerId">
            <h2 [id]="'weather-' + worker.workerId">{{ worker.workerName }}</h2>
            @if (worker.days.length > 0) {
              <p>
                <strong>{{
                  i18n.t('weatherMonth.total', { hours: hours(worker.minutes) })
                }}</strong>
                @for (part of worker.byWeather; track part.weather) {
                  · {{ i18n.t(weatherKey(part.weather)) }} {{ hours(part.minutes) }}
                }
              </p>
            }
            <ul>
              @for (day of worker.days; track day.date) {
                <li>
                  {{ i18n.formatLocalDate(day.date) }}, {{ day.siteLabels.join(', ') }}:
                  {{ dayText(day) }}
                </li>
              }
              @for (day of worker.absences; track $index) {
                <li>
                  {{ i18n.formatLocalDate(day.date) }}, {{ day.siteLabel }}: {{ absenceText(day) }}
                </li>
              }
            </ul>
          </section>
        } @empty {
          <p class="muted">{{ i18n.t('weatherMonth.none') }}</p>
        }
        @if (absences(); as absences) {
          @if (absences.length > 0) {
            <flie-weather-notice [absences]="absences" />
            <flie-weather-year [month]="month()" />
          }
        }
      }
      <p class="small muted">{{ i18n.t('weatherStop.hoursHint') }}</p>
      <p class="small muted">{{ i18n.t('weatherMonth.note') }}</p>
    </div>
  `,
})
export class WeatherMonth implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly month = signal('');
  protected readonly stops = signal<readonly WeatherStop[] | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly absences = computed(() => absenceDays(this.stops() ?? []));
  protected readonly workers = computed<WorkerMonth[]>(() => {
    const days = lostDays(this.stops() ?? [], this.company.timeZone(), new Date().toISOString());
    const byWorker = new Map<string, LostDay[]>();
    for (const day of days)
      byWorker.set(day.workerId, [...(byWorker.get(day.workerId) ?? []), day]);
    const absences = this.absences();
    const names = new Map([...days, ...absences].map((day) => [day.workerId, day.workerName]));
    const people = [...names].sort(
      ([a, nameA], [b, nameB]) => nameA.localeCompare(nameB) || a.localeCompare(b),
    );
    return people.map(([workerId, workerName]) => {
      const list = byWorker.get(workerId) ?? [];
      return {
        workerId,
        workerName,
        days: list,
        absences: absences.filter((day) => day.workerId === workerId),
        minutes: list.reduce((sum, day) => sum + day.lost.lostMinutes, 0),
        byWeather: STOP_WEATHER.flatMap((weather) => {
          const minutes = list
            .filter((day) => day.weather[0] === weather)
            .reduce((sum, day) => sum + day.lost.lostMinutes, 0);
          return minutes > 0 ? [{ weather, minutes }] : [];
        }),
      };
    });
  });

  ngOnInit(): void {
    this.choose(localToday(this.company.timeZone()).slice(0, 7));
  }

  protected choose(month: string): void {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return;
    this.month.set(month);
    void this.load(month);
  }

  private async load(month: string): Promise<void> {
    this.error.set(null);
    this.stops.set(null);
    const { from, to } = monthPeriod(month);
    try {
      const { stops } = await this.api.get<{ stops: WeatherStop[] }>(
        `/weather-stops?from=${from}&to=${to}`,
      );
      if (this.month() === month) this.stops.set(stops);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected hours(minutes: number): string {
    return hoursAndMinutes(minutes);
  }

  protected weatherKey(weather: StopWeather): `diary.weather.${StopWeather}` {
    return `diary.weather.${weather}`;
  }

  protected absenceText({ kind, weather, planned, worked }: AbsenceDay): string {
    const times = planned.map((range) => `${range.startsAt}–${range.endsAt}`).join(', ');
    return [
      this.i18n.t(this.weatherKey(weather)),
      this.i18n.t(`weatherStop.day.${kind}`),
      times === ''
        ? this.i18n.t('weatherStop.notPlanned')
        : this.i18n.t('weatherStop.planned', { times }),
      ...(worked ? [this.i18n.t('weatherStop.absentWorked')] : []),
    ].join(', ');
  }

  protected dayText({ weather, lost }: LostDay): string {
    const kinds = weather.map((kind) => this.i18n.t(this.weatherKey(kind))).join(', ');
    if (lost.state === 'no-start') return `${kinds}, ${this.i18n.t('weatherStop.noStart')}`;
    if (lost.state === 'no-plan') return `${kinds}, ${this.i18n.t('weatherStop.noPlan')}`;
    return `${kinds}, ${this.i18n.t('weatherStop.lost', { hours: this.hours(lost.lostMinutes) })}`;
  }
}
