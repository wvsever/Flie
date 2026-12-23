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
import type { AbsenceCategory } from '../shared/absences';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { replacedHolidayDates } from '../shared/replacement-days';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import {
  catchUpLedger,
  type RestDay,
  type RestOwed,
  type WeekTotals,
} from '../shared/working-time';

interface PlanAbsence {
  readonly workerId: string;
  readonly date: string;
  readonly category: AbsenceCategory | null;
  readonly catchUpRest?: boolean;
  /** Approved as construction catch-up rest (ADR 0024): not counted for Sunday or holiday work. */
  readonly constructionCatchUp?: boolean;
  readonly workerName: string;
}

/** Weeks of recorded time read: this one and the six before, the longest window (six weeks). */
const WEEKS_BACK = 6;
/** The plan endpoint takes at most 63 days in one request. */
const PLAN_SPAN = 62;

/**
 * The catch-up rest ledger for administrators (BC22, ADR 0044 amendment of 6 December 2026):
 * rest owed for Sunday and public-holiday work in the recorded time of the last six weeks, with
 * its due day and the rest day counted for it. Worked out in the browser; advice only.
 */
@Component({
  selector: 'flie-catch-up-rest',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/plan">← {{ i18n.t('catchUp.back') }}</a>
        </p>
        <h1>{{ i18n.t('catchUp.title') }}</h1>
        <p class="muted">{{ i18n.t('catchUp.intro') }}</p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      } @else if (lines(); as lines) {
        @if (counts(); as counts) {
          <p class="notice" role="status">
            {{ i18n.t('catchUp.summary', counts) }}
          </p>
        }
        <ul class="rows">
          @for (line of lines; track line.workerId + line.kind + line.date) {
            <li class="row" [attr.data-state]="line.state">
              <div class="row-main">
                <span class="row-title">{{ line.workerName }} · {{ worked(line) }}</span>
                <span class="row-meta">{{ owed(line) }}</span>
                @if (line.state !== 'granted' && line.state !== 'unsettled') {
                  <span class="row-meta">{{ i18n.t('catchUp.next') }}</span>
                }
              </div>
              <span class="badge" [attr.data-status]="line.state">{{ stateLabel(line) }}</span>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('catchUp.none') }}</li>
          }
        </ul>
        @if (construction().length > 0) {
          <section class="card" aria-labelledby="construction-rest" data-construction-rest>
            <h2 id="construction-rest">{{ i18n.t('catchUp.constructionTitle') }}</h2>
            <p class="small">{{ i18n.t('catchUp.constructionHint') }}</p>
            <ul class="small">
              @for (rest of construction(); track rest.workerId + rest.date) {
                <li>{{ rest.workerName }} · {{ day(rest.date) }}</li>
              }
            </ul>
          </section>
        }
        <p class="muted small">{{ i18n.t('catchUp.source') }}</p>
      } @else {
        <p class="muted">{{ i18n.t('catchUp.loading') }}</p>
      }
    </div>
  `,
})
export class CatchUpRestPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly lines = signal<RestOwed[] | null>(null);
  /** Days of construction catch-up rest, named apart from the rest the ledger counts. */
  protected readonly construction = signal<PlanAbsence[]>([]);
  protected readonly error = signal<string | null>(null);
  protected readonly counts = computed(() => {
    const lines = this.lines() ?? [];
    const count = (state: RestOwed['state']): number =>
      lines.filter((line) => line.state === state).length;
    return lines.length === 0
      ? null
      : { overdue: count('overdue'), open: count('open'), granted: count('granted') };
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    const today = localToday(this.company.timeZone());
    const thisMonday = mondayOf(today);
    const first = shiftDays(thisMonday, -7 * WEEKS_BACK);
    // Rest days from the first week read to six weeks after today, the latest a due day can be.
    const last = shiftDays(today, 42);
    const spans: [string, string][] = [];
    for (let from = first; from <= last; from = shiftDays(from, PLAN_SPAN + 1)) {
      const to = shiftDays(from, PLAN_SPAN);
      spans.push([from, to < last ? to : last]);
    }
    try {
      const [weeks, plans, calendar] = await Promise.all([
        Promise.all(
          Array.from({ length: WEEKS_BACK + 1 }, (_, i) => shiftDays(first, 7 * i)).map(
            async (monday): Promise<WeekTotals> => ({
              monday,
              rows: (
                await this.api.get<{ timesheets: TimesheetRow[] }>(`/timesheets?week=${monday}`)
              ).timesheets,
            }),
          ),
        ),
        Promise.all(
          spans.map(([from, to]) =>
            this.api.get<{ absences: PlanAbsence[] }>(`/plan?from=${from}&to=${to}`),
          ),
        ),
        // About two months either side, so a replacement day outside the weeks read still shows
        // that a holiday in them is replaced.
        this.api.get<{ entries: CalendarEntry[] }>(
          `/calendar?from=${shiftDays(first, -62)}&to=${shiftDays(thisMonday, 6 + 62)}`,
        ),
      ]);
      const holidays = new Map<string, string>();
      for (const year of new Set([first.slice(0, 4), today.slice(0, 4)]))
        for (const { holiday, date } of belgianPublicHolidays(Number(year)))
          holidays.set(date, this.i18n.t(`calendar.holiday.${holiday}`));
      for (const entry of calendar.entries) {
        if (entry.kind !== 'public-holiday') continue;
        for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1))
          holidays.set(day, entry.name);
      }
      const absences = plans.flatMap((plan) => plan.absences);
      const construction = absences.filter((a) => a.constructionCatchUp === true);
      this.construction.set(
        [...new Map(construction.map((a) => [`${a.workerId} ${a.date}`, a])).values()].sort(
          (a, b) => a.date.localeCompare(b.date) || a.workerName.localeCompare(b.workerName),
        ),
      );
      const restDays: RestDay[] = absences
        .filter(
          (a) =>
            a.catchUpRest === true ||
            (a.category === 'compensatory-rest' && a.constructionCatchUp !== true),
        )
        .map((a) => ({ workerId: a.workerId, date: a.date }));
      // A rest day split in parts is one day.
      const unique = [...new Map(restDays.map((r) => [`${r.workerId} ${r.date}`, r])).values()];
      const years = new Set([Number(first.slice(0, 4)), Number(today.slice(0, 4))]);
      const replacedHolidays = replacedHolidayDates(years, calendar.entries);
      this.lines.set(catchUpLedger({ weeks, holidays, replacedHolidays, restDays: unique, today }));
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected day(date: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  private hours(ms: number): string {
    const minutes = Math.round(ms / 60_000);
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  protected worked(line: RestOwed): string {
    return line.kind === 'sunday'
      ? this.i18n.t('catchUp.workedSunday', {
          day: this.day(line.date),
          hours: this.hours(line.ms),
        })
      : this.i18n.t('catchUp.workedHoliday', {
          day: this.day(line.date),
          hours: this.hours(line.ms),
          name: line.holidayName ?? '',
        });
  }

  protected owed(line: RestOwed): string {
    if (line.state === 'unsettled') return this.i18n.t('workingTime.next.holidayReplaced');
    const params = { date: this.day(line.dueBy) };
    if (line.kind === 'sunday')
      return this.i18n.t(
        line.fullDay ? 'catchUp.owedSundayFull' : 'catchUp.owedSundayHalf',
        params,
      );
    return this.i18n.t(
      line.fullDay ? 'catchUp.owedHolidayFull' : 'catchUp.owedHolidayHalf',
      params,
    );
  }

  protected stateLabel(line: RestOwed): string {
    if (line.state === 'unsettled') return this.i18n.t('catchUp.unsettled');
    return line.grantedOn === null
      ? this.i18n.t(line.state === 'overdue' ? 'catchUp.overdue' : 'catchUp.open')
      : this.i18n.t('catchUp.granted', { date: this.i18n.formatLocalDate(line.grantedOn) });
  }
}
