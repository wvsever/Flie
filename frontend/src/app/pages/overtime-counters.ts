import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { pc124FitOn, type WorkerCategories } from '../shared/joint-committee';
import {
  INTERNAL_LIMIT_MS,
  NORMAL_DAY_MS,
  VOLUNTARY_FIRST_YEAR,
  VOLUNTARY_NEW_AGREEMENTS,
  VOLUNTARY_YEAR_MS,
  overtimeCounts,
  recoveryYearOf,
  type Arrangement,
  type OvertimeCount,
  type RecoveryYear,
  type WeekTotals,
} from '../shared/working-time';
import { isCatchUpRest, readAbsences, type PlanAbsence } from './catch-up-ledger';
import type { CompanyChoices } from './company-choices';
import { RecoveryWorksheet } from './recovery-worksheet';
import { clockHours } from './recovery-worksheet-rules';
import { mondaysBetween, readWeeks } from './week-reads';

/** What the yearly page read for the chosen year; null arrangements could not be read. */
export interface YearRead {
  readonly year: number;
  readonly weeks: readonly WeekTotals[];
  readonly arrangements: readonly Arrangement[] | null;
}

interface CounterData {
  readonly weeks: readonly WeekTotals[];
  readonly absences: readonly PlanAbsence[];
  readonly period: RecoveryYear;
}

/** One worker's line for the recovery year: two figures side by side, never subtracted. */
interface RecoveryLine extends OvertimeCount {
  readonly given: number;
  readonly planned: number;
  readonly construction: number;
  readonly unsure: boolean;
}

/**
 * Two counters below the yearly hours (BC22, ADR 0168), for administrators: the hours above the
 * limits while a voluntary overtime agreement ran, beside 360 a calendar year (Labour Act,
 * art. 25bis), and the PC 124 recovery year's hours above the limits beside the catch-up rest
 * days. It reads only the weeks the page has not read yet, the rest days and the company's choice
 * of recovery year. Worked out in the browser; nothing is stored, refused, paid or filed.
 */
@Component({
  selector: 'flie-overtime-counters',
  imports: [RecoveryWorksheet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: contents;
    }
  `,
  template: `
    @if (error(); as error) {
      <p class="notice notice-error" role="alert">{{ error }}</p>
    } @else if (data(); as data) {
      @if (read().year >= firstYear) {
        <section class="card" aria-labelledby="voluntary-heading" data-voluntary>
          <h2 id="voluntary-heading">
            {{ i18n.t('overtime.voluntary', { year: read().year }) }}
          </h2>
          @if (read().arrangements === null) {
            <p class="notice notice-error">{{ i18n.t('overtime.noArrangements') }}</p>
          } @else {
            <p class="small">{{ i18n.t('overtime.estimate') }}</p>
            @if (read().year === 2026) {
              <p class="small">{{ i18n.t('overtime.year2026') }}</p>
            }
            <ul class="rows">
              @for (count of voluntary(); track count.workerId) {
                <li class="row" [attr.data-voluntary-worker]="count.workerId">
                  <div class="row-main">
                    <span class="row-title">{{ count.workerName }}</span>
                    <span class="row-meta">{{
                      i18n.t('overtime.voluntaryHours', { hours: hours(count.agreedMs) })
                    }}</span>
                    @if (count.agreedCompanyWeekMs !== count.agreedMs) {
                      <span class="row-meta">{{
                        i18n.t('overtime.voluntaryCompanyWeek', {
                          hours: hours(count.agreedCompanyWeekMs),
                        })
                      }}</span>
                    }
                    @if (above(count)) {
                      <span class="row-meta" data-check>{{ i18n.t('overtime.above') }}</span>
                    }
                    @if (older(count)) {
                      <span class="row-meta">{{ i18n.t('overtime.older') }}</span>
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('overtime.noneAgreed') }}</li>
              }
            </ul>
            @if (withoutAgreement() > 0) {
              <p class="small muted" data-without>
                {{ i18n.t('overtime.without', { n: withoutAgreement() }) }}
              </p>
            }
          }
        </section>
      }
      <section class="card" aria-labelledby="recovery-heading" data-recovery>
        <h2 id="recovery-heading">{{ i18n.t('overtime.recovery', period()) }}</h2>
        <p class="small">{{ i18n.t('overtime.recoveryAbout') }}</p>
        @if (due(); as n) {
          <p class="notice" data-due>{{ i18n.t('overtime.due', { n, to: period().to }) }}</p>
        }
        <ul class="rows">
          @for (line of recovery(); track line.workerId) {
            <li class="row" [attr.data-recovery-worker]="line.workerId">
              <div class="row-main">
                <span class="row-title">{{ line.workerName }}</span>
                @if (line.unsure) {
                  <span class="row-meta">{{ i18n.t('pc124.ifUnder') }}</span>
                }
                <span class="row-meta">{{
                  read().arrangements === null
                    ? i18n.t('overtime.over', { hours: hours(line.overMs) })
                    : i18n.t('overtime.overAgreed', {
                        hours: hours(line.overMs),
                        agreed: hours(line.agreedMs),
                      })
                }}</span>
                <span class="row-meta">{{
                  i18n.t('overtime.rest', { given: line.given, planned: line.planned })
                }}</span>
                @if (line.construction > 0) {
                  <span class="row-meta">{{
                    i18n.t('overtime.construction', { n: line.construction })
                  }}</span>
                }
                @if (line.overMs >= internalLimit) {
                  <span class="row-meta" data-internal>{{ i18n.t('overtime.internal') }}</span>
                }
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('overtime.recoveryNone') }}</li>
          }
        </ul>
        <p class="small">{{ i18n.t('overtime.noSubtract') }}</p>
        <p class="small">{{ i18n.t('overtime.restBy', { to: period().to }) }}</p>
        @if (today() > data.period.to) {
          <p class="small" data-late>{{ i18n.t('overtime.late', { until: period().late }) }}</p>
        }
      </section>
      <p class="muted small">{{ i18n.t('overtime.source') }}</p>
      @if (recovery().length > 0) {
        <flie-recovery-worksheet
          [lines]="recovery()"
          [weeks]="data.weeks"
          [period]="data.period"
          [today]="today()"
        />
      }
    } @else {
      <p class="muted">{{ i18n.t('overtime.loading') }}</p>
    }
  `,
})
export class OvertimeCounters {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly read = input.required<YearRead>();
  readonly today = input.required<string>();
  /** Manual or not per engagement and the company's committee (ADR 0050 amendment). */
  readonly categories = input<WorkerCategories | null>(null);

  protected readonly firstYear = VOLUNTARY_FIRST_YEAR;
  protected readonly internalLimit = INTERNAL_LIMIT_MS;
  protected readonly data = signal<CounterData | null>(null);
  protected readonly error = signal<string | null>(null);
  /** Guards against an earlier year's reads finishing after a later choice. */
  private loads = 0;

  /** The last day counted: the year's last, or today for this year. */
  private readonly lastDay = computed(() => {
    const last = `${String(this.read().year)}-12-31`;
    return last < this.today() ? last : this.today();
  });

  private readonly yearCounts = computed(() => {
    const data = this.data();
    if (data === null) return [];
    return overtimeCounts({
      from: `${String(this.read().year)}-01-01`,
      to: this.lastDay(),
      weeks: data.weeks,
      arrangements: this.read().arrangements ?? [],
    });
  });
  /** Everyone with an agreement in the year, whatever their joint committee. */
  protected readonly voluntary = computed(() =>
    this.yearCounts().filter((count) => count.agreements.length > 0),
  );
  protected readonly withoutAgreement = computed(
    () =>
      this.yearCounts().filter((count) => count.agreements.length === 0 && count.overMs > 0).length,
  );

  /** The recovery year, for manual workers of PC 124 only. */
  protected readonly recovery = computed((): RecoveryLine[] => {
    const data = this.data();
    if (data === null) return [];
    const { from, to } = data.period;
    const today = this.today();
    const counts = new Map(
      overtimeCounts({
        from,
        to: to < today ? to : today,
        weeks: data.weeks,
        arrangements: this.read().arrangements ?? [],
      }).map((count) => [count.workerId, count]),
    );
    for (const { workerId, workerName } of data.absences)
      if (!counts.has(workerId))
        counts.set(workerId, {
          workerId,
          workerName,
          overMs: 0,
          agreedMs: 0,
          agreedCompanyWeekMs: 0,
          agreements: [],
        });
    // A rest day split in parts is one day.
    const days = (workerId: string, counted: (absence: PlanAbsence) => boolean): string[] => [
      ...new Set(
        data.absences.filter((a) => a.workerId === workerId && counted(a)).map((a) => a.date),
      ),
    ];
    return [...counts.values()]
      .flatMap((count) => {
        const fit = pc124FitOn(this.categories(), count.workerId, this.lastDay());
        if (fit === 'no') return [];
        const rest = days(count.workerId, isCatchUpRest);
        const given = rest.filter((date) => date <= today).length;
        const construction = days(count.workerId, (a) => a.constructionCatchUp === true).length;
        if (count.overMs === 0 && rest.length === 0 && construction === 0) return [];
        const planned = rest.length - given;
        return [{ ...count, given, planned, construction, unsure: fit === 'if' }];
      })
      .sort((a, b) => b.overMs - a.overMs || a.workerName.localeCompare(b.workerName));
  });

  /** The period's dates in words. */
  protected readonly period = computed(() => {
    const period = this.data()?.period;
    const day = (date: string | undefined): string =>
      date === undefined ? '' : this.i18n.formatLocalDate(date);
    return { from: day(period?.from), to: day(period?.to), late: day(period?.lateUntil) };
  });

  /** Workers with a day's worth of hours above the limits, in the recovery year's last months. */
  protected readonly due = computed(() => {
    const period = this.data()?.period;
    if (period === undefined || this.today() < period.remindFrom || this.today() > period.to)
      return 0;
    return this.recovery().filter((line) => line.overMs >= NORMAL_DAY_MS).length;
  });

  constructor() {
    effect(() => {
      const read = this.read();
      const today = this.today();
      untracked(() => void this.load(read, today, this.lastDay()));
    });
  }

  protected above(count: OvertimeCount): boolean {
    return Math.max(count.agreedMs, count.agreedCompanyWeekMs) > VOLUNTARY_YEAR_MS;
  }

  /** An agreement from before the act of 2026 may have ended without being renewed. */
  protected older(count: OvertimeCount): boolean {
    return count.agreements.some((a) => a.startsOn < VOLUNTARY_NEW_AGREEMENTS);
  }

  protected readonly hours = clockHours;

  private async load(read: YearRead, today: string, lastDay: string): Promise<void> {
    const load = ++this.loads;
    this.data.set(null);
    this.error.set(null);
    try {
      const { recoveryYearJuly } = await this.api.get<CompanyChoices>('/company-choices');
      const period = recoveryYearOf(lastDay, recoveryYearJuly ?? false);
      const known = new Set(read.weeks.map((week) => week.monday));
      const wanted = new Set([
        ...mondaysBetween(`${String(read.year)}-01-01`, lastDay),
        ...mondaysBetween(period.from, period.to < today ? period.to : today),
      ]);
      const [weeks, absences] = await Promise.all([
        readWeeks(
          this.api,
          [...wanted].filter((monday) => !known.has(monday)),
          () => load === this.loads,
        ),
        readAbsences(this.api, period.from, period.to),
      ]);
      if (load !== this.loads) return;
      this.data.set({
        weeks: [...read.weeks, ...weeks],
        absences: absences.filter((a) => isCatchUpRest(a) || a.constructionCatchUp === true),
        period,
      });
    } catch (error: unknown) {
      if (load !== this.loads) return;
      const key: MessageKey = error instanceof ApiError ? error.messageKey() : 'error.generic';
      this.error.set(this.i18n.t(key));
    }
  }
}
