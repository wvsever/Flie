import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  hoursStatement,
  type HoursStatement,
  type NoBalance,
  type StatementDay,
  type StatementDayOff,
} from '../shared/hours-statement';
import { clockHours } from './recovery-worksheet-rules';

const OFF: Readonly<Record<StatementDayOff, MessageKey>> = {
  'public-holiday': 'hoursStatement.off.publicHoliday',
  'rest-day': 'hoursStatement.off.restDay',
  'building-holiday': 'hoursStatement.off.buildingHoliday',
  rest: 'hoursStatement.off.rest',
  economic: 'hoursStatement.off.economic',
  leave: 'hoursStatement.off.leave',
  other: 'hoursStatement.off.other',
  weather: 'hoursStatement.off.weather',
  'weather-stopped': 'hoursStatement.off.weatherStopped',
};
const WHY: Readonly<Record<NoBalance, MessageKey>> = {
  'no-employment': 'hoursStatement.why.noEmployment',
  'part-time': 'hoursStatement.why.partTime',
  'not-over': 'hoursStatement.why.notOver',
  waiting: 'hoursStatement.why.waiting',
  'no-time': 'hoursStatement.why.noTime',
};

/** Hours above or below normal, with their sign: +8:00, −4:00 or 0:00. */
export const signedHours = (ms: number): string =>
  `${ms > 0 ? '+' : ms < 0 ? '−' : ''}${clockHours(Math.abs(ms))}`;

/** One worker's statement of hours on paper (BC125, ADR 0244). */
@Component({
  selector: 'flie-hours-statement-paper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    td:not(:last-child) {
      white-space: nowrap;
    }
    .blank {
      margin-top: 1.25rem;
    }
  `,
  template: `
    <h2>{{ i18n.t('hoursStatement.paper') }}</h2>
    <p>
      {{ company.name() }}<br />
      <strong>{{ statement().workerName }}</strong><br />
      {{
        i18n.t('hoursStatement.period', {
          from: date(statement().from),
          to: date(statement().to),
        })
      }}
    </p>
    @if (result().why; as why) {
      <p data-no-balance>
        <strong>{{ i18n.t('hoursStatement.noBalance') }}</strong> {{ i18n.t(whys[why]) }}
        @if (why === 'waiting') {
          {{ i18n.t('hoursStatement.weeks', { weeks: list(result().waiting) }) }}
        }
      </p>
    }
    @if (result().balance; as balance) {
      <ul data-balance>
        <li>{{ i18n.t('hoursStatement.before', { hours: signed(balance.beforeMs) }) }}</li>
        <li>
          <strong>{{ i18n.t('hoursStatement.after', { hours: signed(balance.afterMs) }) }}</strong>
        </li>
        <li>
          @if (balance.highest; as highest) {
            {{
              i18n.t('hoursStatement.highest', {
                hours: signed(highest.ms),
                date: date(highest.date),
              })
            }}
          } @else {
            {{ i18n.t('hoursStatement.neverAbove') }}
          }
        </li>
      </ul>
      @if (balance.restMs > 0) {
        <p class="small" data-rest-note>
          {{ i18n.t('hoursStatement.restNote', { hours: hours(balance.restMs) }) }}
        </p>
      }
      <p class="small">{{ i18n.t('hoursStatement.overtimeNote') }}</p>
    }
    @if (rows().length > 0) {
      <table>
        <thead>
          <tr>
            <th scope="col">{{ i18n.t('hoursStatement.day') }}</th>
            <th scope="col">{{ i18n.t('hoursStatement.worked') }}</th>
            <th scope="col">{{ i18n.t('hoursStatement.normal') }}</th>
            <th scope="col">{{ i18n.t('hoursStatement.remark') }}</th>
          </tr>
        </thead>
        <tbody>
          @for (day of rows(); track day.date) {
            <tr [attr.data-day]="day.date">
              <td>{{ weekday(day.date) }}</td>
              <td>{{ day.workedMs === null ? '–' : hours(day.workedMs) }}</td>
              <td>{{ hours(day.normalMs) }}</td>
              <td>{{ remark(day) }}</td>
            </tr>
          }
          <tr data-total>
            <th scope="row">{{ i18n.t('hoursStatement.total') }}</th>
            <td>{{ hours(result().workedMs) }}</td>
            <td>{{ hours(result().normalMs) }}</td>
            <td>
              @if (result().creditMs > 0) {
                {{ i18n.t('hoursStatement.credit', { hours: hours(result().creditMs) }) }}
              }
            </td>
          </tr>
        </tbody>
      </table>
    }
    @if (result().balance !== null && result().countedFrom; as from) {
      <p class="small" data-counted-from>
        {{ i18n.t('hoursStatement.countedFrom', { date: date(from) }) }}
      </p>
    }
    @if (result().checkBefore.length > 0) {
      <p class="small" data-check-before>
        {{
          i18n.t('hoursStatement.checkBefore', {
            count: result().checkBefore.length,
            days: list(result().checkBefore.slice(0, 5)),
          })
        }}
      </p>
    }
    <p class="small blank">{{ i18n.t('hoursStatement.restBefore') }} ……………………</p>
    <p class="small" data-rest-given>
      {{ i18n.t('hoursStatement.restGiven', { hours: hours(result().restMs) }) }}
    </p>
    <p class="small blank">{{ i18n.t('hoursStatement.restDue') }} ……………………</p>
    <p class="small">{{ i18n.t('hoursStatement.keep') }}</p>
  `,
})
export class HoursStatementPaper {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly statement = input.required<HoursStatement>();
  protected readonly whys = WHY;
  protected readonly hours = clockHours;
  protected readonly signed = signedHours;
  protected readonly result = computed(() => hoursStatement(this.statement()));
  /** A free Saturday or Sunday says nothing, and would push the paper over to a second page. */
  protected readonly rows = computed(() =>
    this.result().days.filter(
      ({ workedMs, normalMs, off }) => normalMs > 0 || (workedMs ?? 0) > 0 || off.length > 0,
    ),
  );

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }
  protected list(days: readonly string[]): string {
    return days.map((day) => this.date(day)).join('; ');
  }
  protected weekday(day: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    }).format(new Date(`${day}T12:00:00Z`));
  }
  protected remark(day: StatementDay): string {
    return [
      ...day.off.map((kind) =>
        kind === 'rest' && day.restMs > 0
          ? this.i18n.t('hoursStatement.restHours', { hours: clockHours(day.restMs) })
          : this.i18n.t(OFF[kind]),
      ),
      ...(day.creditMs > 0
        ? [this.i18n.t('hoursStatement.credit', { hours: clockHours(day.creditMs) })]
        : []),
      ...(day.check ? [this.i18n.t('hoursStatement.check')] : []),
    ].join('. ');
  }
}
