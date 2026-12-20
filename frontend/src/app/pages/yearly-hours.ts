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
import type { TimesheetRow } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import {
  EXTRA_YEAR_MS,
  SATURDAY_YEAR_MS,
  UNION_AGREEMENT_MS,
  yearlyCounts,
  type Arrangement,
  type WeekTotals,
  type YearlyCount,
} from '../shared/working-time';
import { pc124FitOn, type Pc124Fit, type WorkerCategories } from '../shared/joint-committee';

/** Weekly reads in flight at once, so a year of weeks does not flood the server. */
const PARALLEL_READS = 4;

/**
 * The yearly counts of royal decree no. 213, art. 7 for administrators (BC22, ADR 0044): per
 * worker, the Saturday hours against 96, the hours above the art. 19 limits with the Saturday
 * hours against 180, the hours above the art. 19 limits without them against 130,
 * and the days more than 1h30 above the day limit, from the recorded time of the chosen year.
 * Where a recorded 9-hour day makes it differ, the stricter count from 8 hours is shown too.
 * Worked out in the browser; advice only, nothing is refused, paid or filed.
 */
@Component({
  selector: 'flie-yearly-hours',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/timesheets">← {{ i18n.t('yearly.back') }}</a>
        </p>
        <h1>{{ i18n.t('yearly.title') }}</h1>
        <p class="muted">{{ i18n.t('yearly.intro') }}</p>
      </header>
      <div class="field">
        <label class="field-label" for="yearly-year">{{ i18n.t('yearly.year') }}</label>
        <select id="yearly-year" (change)="choose($any($event.target).value)">
          @for (option of years; track option) {
            <option [value]="option" [selected]="option === year()">{{ option }}</option>
          }
        </select>
      </div>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      } @else if (counts(); as counts) {
        @if (summary(); as summary) {
          <p class="notice" role="status">{{ i18n.t('yearly.summary', summary) }}</p>
        }
        @if (summaryFromEight(); as summary) {
          <p class="notice">{{ i18n.t('yearly.summaryFromEight', summary) }}</p>
        }
        @if (leftOut() > 0) {
          <p class="small muted" data-testid="pc124-left-out">
            {{ i18n.t('yearly.leftOut', { n: leftOut() }) }}
          </p>
        }
        <ul class="rows">
          @for (count of counts; track count.workerId) {
            <li class="row" [attr.data-worker]="count.workerId">
              <div class="row-main">
                <span class="row-title">{{ count.workerName }}</span>
                @if (fit(count.workerId) === 'if') {
                  <span class="row-meta" data-testid="pc124-if">{{ i18n.t('pc124.ifUnder') }}</span>
                }
                <span class="row-meta">{{
                  i18n.t('yearly.saturday', { hours: hours(count.saturdayMs) })
                }}</span>
                <span class="row-meta">{{
                  i18n.t(differs(count) ? 'yearly.countedFromNine' : 'yearly.counted', {
                    hours: hours(count.countedMs),
                  })
                }}</span>
                <!-- Owner decision, 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4): on a
                  recorded 9-hour day, the stricter count from 8 hours is shown as well. -->
                @if (differs(count)) {
                  <span class="row-meta">{{
                    i18n.t('yearly.fromEight', {
                      counted: hours(count.fromEight.countedMs),
                      extra: hours(count.fromEight.extraMs),
                    })
                  }}</span>
                }
                @if (count.saturdayMs > saturdayLimit) {
                  <span class="row-meta">{{ i18n.t('yearly.aboveSaturday') }}</span>
                }
                @if (count.countedMs > extraLimit) {
                  <span class="row-meta">{{ i18n.t('yearly.aboveExtra') }}</span>
                } @else if (count.fromEight.countedMs > extraLimit) {
                  <span class="row-meta">{{ i18n.t('yearly.aboveExtraFromEight') }}</span>
                }
                <!-- Art. 7 § 1, fifth para.: the agreement is needed in advance for the first 130
                  hours, so from the first extra hour; sixth para.: § 2 applies to the 50 beyond.
                  Saturday hours (§ 2) are not counted among the 130. -->
                @if (count.fromEight.extraMs > 0) {
                  <span class="row-meta">{{ i18n.t('yearly.firstUnion') }}</span>
                }
                @if (count.extraMs > unionLimit) {
                  <span class="row-meta">{{ i18n.t('yearly.aboveUnion') }}</span>
                } @else if (count.fromEight.extraMs > unionLimit) {
                  <span class="row-meta">{{ i18n.t('yearly.aboveUnionFromEight') }}</span>
                }
                @if (count.longDays.length > 0) {
                  <span class="row-meta">{{
                    i18n.t('yearly.longDays', { dates: dates(count.longDays) })
                  }}</span>
                }
                @if (onlyFromEight(count); as extraDays) {
                  <span class="row-meta">{{
                    i18n.t('yearly.longDaysFromEight', { dates: dates(extraDays) })
                  }}</span>
                }
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('yearly.none') }}</li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('yearly.source') }}</p>
      } @else {
        <p class="muted">{{ i18n.t('yearly.loading') }}</p>
      }
    </div>
  `,
})
export class YearlyHoursPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly today = localToday(this.company.timeZone());
  /** This year and the year before. */
  protected readonly years = [Number(this.today.slice(0, 4)), Number(this.today.slice(0, 4)) - 1];
  protected readonly year = signal(this.years[0] ?? 0);
  /** Every worker's counts; `counts` leaves out those the PC 124 notes do not fit (BC29). */
  private readonly allCounts = signal<YearlyCount[] | null>(null);
  /** Manual or not per engagement and the company's committee (ADR 0050 amendment). */
  private readonly categories = signal<WorkerCategories | null>(null);
  /** The day the fit is read on: the year's last day, or today for this year. */
  private readonly fitDay = computed(() => {
    const last = `${String(this.year())}-12-31`;
    return last < this.today ? last : this.today;
  });
  protected fit(workerId: string): Pc124Fit {
    return pc124FitOn(this.categories(), workerId, this.fitDay());
  }
  protected readonly counts = computed(() => {
    const counts = this.allCounts();
    return counts === null ? null : counts.filter((count) => this.fit(count.workerId) !== 'no');
  });
  /** Workers recorded as other staff, or under another committee: their counts are left out. */
  protected readonly leftOut = computed(
    () => (this.allCounts() ?? []).filter((count) => this.fit(count.workerId) === 'no').length,
  );
  protected readonly error = signal<string | null>(null);
  protected readonly saturdayLimit = SATURDAY_YEAR_MS;
  protected readonly extraLimit = EXTRA_YEAR_MS;
  protected readonly unionLimit = UNION_AGREEMENT_MS;
  protected readonly summary = computed(() => {
    const counts = this.counts() ?? [];
    return counts.length === 0
      ? null
      : {
          workers: counts.length,
          saturday: counts.filter((c) => c.saturdayMs > SATURDAY_YEAR_MS).length,
          extra: counts.filter((c) => c.countedMs > EXTRA_YEAR_MS).length,
          // The 130 hours count the § 1 extra hours only, not Saturday hours (art. 7 § 1, fifth
          // para., and § 2, second para., which deducts Saturday hours from the 180 only).
          union: counts.filter((c) => c.extraMs > UNION_AGREEMENT_MS).length,
        };
  });
  /** The stricter count from 8 hours, shown only where a recorded 9-hour day makes it differ. */
  protected readonly summaryFromEight = computed(() => {
    const counts = (this.counts() ?? []).filter((c) => this.differs(c));
    return counts.length === 0
      ? null
      : {
          extra: counts.filter((c) => c.fromEight.countedMs > EXTRA_YEAR_MS).length,
          union: counts.filter((c) => c.fromEight.extraMs > UNION_AGREEMENT_MS).length,
        };
  });
  /** Guards against an earlier year's reads finishing after a later choice. */
  private loads = 0;

  ngOnInit(): void {
    void this.load();
    // Manual or not and the company's committee (BC29); without them every row keeps "if this
    // worker is under PC 124". Read once, beside the weeks.
    void this.api
      .get<WorkerCategories>('/worker-categories')
      .then((categories) => {
        this.categories.set(categories);
      })
      .catch(() => undefined);
  }

  protected choose(value: string): void {
    this.year.set(Number(value));
    void this.load();
  }

  /** The Mondays of the weeks counted in a year: those whose Thursday is in it, up to this week. */
  private mondays(year: number): string[] {
    const first = mondayOf(`${String(year)}-01-01`);
    let last = mondayOf(`${String(year)}-12-31`);
    if (shiftDays(last, 3).slice(0, 4) !== String(year)) last = shiftDays(last, -7);
    const thisMonday = mondayOf(this.today);
    if (thisMonday < last) last = thisMonday;
    const mondays: string[] = [];
    for (let monday = first; monday <= last; monday = shiftDays(monday, 7)) mondays.push(monday);
    return mondays;
  }

  private async load(): Promise<void> {
    const load = ++this.loads;
    const year = this.year();
    this.allCounts.set(null);
    this.error.set(null);
    const mondays = this.mondays(year);
    const weeks: WeekTotals[] = [];
    let next = 0;
    let failed = false;
    // Stops after a failed read, or once a later choice of year started its own reads.
    const read = async (): Promise<void> => {
      while (next < mondays.length && !failed && load === this.loads) {
        const monday = mondays[next++] ?? '';
        try {
          const { timesheets } = await this.api.get<{ timesheets: TimesheetRow[] }>(
            `/timesheets?week=${monday}`,
          );
          weeks.push({ monday, rows: timesheets });
        } catch (error: unknown) {
          failed = true;
          throw error;
        }
      }
    };
    try {
      const [, arrangements] = await Promise.all([
        Promise.all(Array.from({ length: Math.min(PARALLEL_READS, mondays.length) }, read)),
        this.api
          .get<{ arrangements: Arrangement[] }>('/working-time/arrangements')
          .then((body) => body.arrangements)
          .catch((): Arrangement[] => []),
      ]);
      if (load !== this.loads) return;
      weeks.sort((a, b) => a.monday.localeCompare(b.monday));
      this.allCounts.set(yearlyCounts({ year, weeks, arrangements }));
    } catch (error: unknown) {
      if (load !== this.loads) return;
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  /** Whether the count from 8 hours differs from the count from 9 hours on 9-hour days. */
  protected differs(count: YearlyCount): boolean {
    return (
      count.fromEight.extraMs !== count.extraMs ||
      count.fromEight.longDays.length !== count.longDays.length
    );
  }

  /** Days above 9h30 that the count from 9 hours does not list; null when there are none. */
  protected onlyFromEight(count: YearlyCount): readonly string[] | null {
    const listed = new Set(count.longDays);
    const extra = count.fromEight.longDays.filter((date) => !listed.has(date));
    return extra.length === 0 ? null : extra;
  }

  protected hours(ms: number): string {
    const minutes = Math.round(ms / 60_000);
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  protected dates(dates: readonly string[]): string {
    return dates.map((date) => this.i18n.formatLocalDate(date)).join(', ');
  }
}
