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
import { localToday } from '../shared/today';
import type { RestOwed } from '../shared/working-time';
import { readCatchUp, type PlanAbsence } from './catch-up-ledger';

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
    try {
      const read = await readCatchUp(this.api, this.i18n, localToday(this.company.timeZone()));
      this.construction.set(read.construction);
      this.lines.set(read.lines);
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
