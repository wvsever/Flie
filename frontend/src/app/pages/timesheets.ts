import { ApprovalHistory } from './approval-history';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { TimesheetRow } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { holdFocus } from '../shared/focus';
import { Session } from '../session/session.service';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import { WeekCorrections } from './week-corrections';
import { WorkingTimeNotes } from './working-time-notes';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { arrangementsFor, totalsNotes, type Arrangement } from '../shared/working-time';
import { absenceDays, type AbsenceDay, type WeatherStop } from '../shared/weather-stops';
import { arrangementsWithWorkRules } from '../shared/work-rules';

/** Weekly review for supervisors (their sites) and administrators (everyone). */
@Component({
  selector: 'flie-timesheets',
  imports: [ApprovalHistory, RouterLink, WeekCorrections, WorkingTimeNotes],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['../shared/week-nav.css'],
  styles: `
    .sheet-list {
      display: grid;
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .sheet-name {
      margin: 0;
      font-size: 1.0625rem;
      /* A long name, or one with a long number in it, wraps instead of widening the card. */
      overflow-wrap: anywhere;
    }

    .sheet-total {
      font-weight: 700;
    }

    .sheet-scroll {
      overflow-x: auto;
    }

    /* Let a timesheet card shrink to the screen; its table then scrolls inside .sheet-scroll. */
    .sheet-list > *,
    .sheet,
    .sheet-scroll {
      min-width: 0;
    }

    .sheet-scroll:focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    .sheet-days {
      width: 100%;
      table-layout: fixed;
      margin: 0.75rem 0;
      border-collapse: collapse;
      font-variant-numeric: tabular-nums;
      text-align: center;
    }

    .sheet-days th {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--muted);
    }

    .sheet-days abbr {
      text-decoration: none;
    }

    .sheet-days td,
    .sheet-days th {
      padding: 0.25rem 0.125rem;
    }

    /* Seven equal day columns and a wider total, so the days line up from person to person. */
    @media (max-width: 1099px) {
      .sheet-days th:last-child {
        width: 3.5rem;
      }
      .sheet-days td {
        font-size: 0.875rem;
      }
    }

    /* At 320 CSS pixels (a phone at 200 % zoom) the eight columns still fit. */
    @media (max-width: 360px) {
      .sheet-days td,
      .sheet-days th {
        padding-left: 0.125rem;
        padding-right: 0.125rem;
        font-size: 0.8125rem;
      }
    }

    .page.page-wide {
      max-width: 80rem;
    }
    .sheet-toolbar {
      display: grid;
      gap: 0.75rem;
    }
    .sheet-exports {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    .sheet-exports .muted {
      flex-basis: 100%;
    }
    /* Laptops: the week on the left, the exports on the right, on one line. */
    @media (min-width: 1024px) {
      .sheet-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
      }
      .sheet-exports .muted {
        flex-basis: auto;
      }
    }
    .sheet {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0.25rem 0.75rem;
      align-items: start;
    }
    .sheet-who p {
      margin: 0;
    }
    .sheet-blocker {
      margin-top: 0.25rem;
    }
    .sheet-scroll,
    .sheet-actions,
    .sheet-detail {
      grid-column: 1 / -1;
    }
    .sheet-days {
      margin: 0.25rem 0;
    }
    .sheet-zero {
      color: var(--muted);
    }
    .sheet-columns {
      display: none;
    }
    /* Laptops: one aligned row per person, so a crew of twenty fits on about two screens. */
    @media (min-width: 1100px) {
      .sheet-list {
        gap: 0.375rem;
      }
      .sheet,
      .sheet-columns {
        grid-template-columns: minmax(10rem, 1fr) 28rem 8.5rem 17rem;
        gap: 0 1rem;
        align-items: center;
      }
      .sheet {
        padding: 0.5rem 1rem;
      }
      .sheet-columns {
        display: grid;
        padding: 0 1rem;
        margin-bottom: -0.5rem;
        color: var(--muted);
        font-size: 0.8125rem;
        font-weight: 600;
      }
      .sheet-columns-days {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        text-align: center;
      }
      .sheet-who {
        grid-column: 1;
        grid-row: 1;
      }
      .sheet-scroll {
        grid-column: 2;
        grid-row: 1;
      }
      .sheet-state {
        grid-column: 3;
        grid-row: 1;
        justify-self: start;
      }
      .sheet-actions {
        grid-column: 4;
        grid-row: 1;
        justify-content: flex-end;
      }
      .sheet-actions {
        flex-wrap: nowrap;
      }
      .sheet-actions .btn {
        min-height: 36px;
        padding: 0 0.75rem;
        font-size: 0.875rem;
      }
      .sheet-days {
        margin: 0;
      }
      /* The strip above the list names the columns; each table keeps its own header for screen readers. */
      .sheet-days thead {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }
      .sheet-detail {
        grid-column: 1 / -1;
        padding-bottom: 0.5rem;
      }
    }
  `,
  template: `
    <div class="page page-wide">
      <header class="page-header">
        <h1>{{ i18n.t('timesheets.title') }}</h1>
        <p class="muted">
          {{ admin() ? i18n.t('timesheets.hintAdmin') : i18n.t('timesheets.hintSupervisor') }}
        </p>
        @if (admin()) {
          <p class="small">
            <a routerLink="/yearly-hours">{{ i18n.t('timesheets.yearlyLink') }}</a>
          </p>
          <p class="small">
            <a routerLink="/part-time">{{ i18n.t('partTime.title') }}</a>
          </p>
        }
        <p class="small">
          <a routerLink="/economic-unemployment">{{ i18n.t('timesheets.economicDaysLink') }}</a>
        </p>
      </header>

      <div class="sheet-toolbar">
        <nav class="week-nav" [attr.aria-label]="i18n.t('timesheets.week')">
          <button type="button" class="btn btn-secondary" (click)="move(-7)">
            ← {{ i18n.t('timesheets.previous') }}
          </button>
          <p class="week-label">{{ weekLabel() }}</p>
          <button type="button" class="btn btn-secondary" (click)="move(7)">
            {{ i18n.t('timesheets.next') }} →
          </button>
        </nav>

        @if (admin()) {
          <div class="sheet-exports">
            <span class="muted small">{{ i18n.t('timesheets.exportHint') }}</span>
            <a
              class="btn btn-secondary"
              [href]="'/api/v1/timesheets/export?week=' + week()"
              download
              >{{ i18n.t('timesheets.export') }}</a
            >
            <a class="btn btn-secondary" routerLink="/payroll" [queryParams]="{ week: week() }">{{
              i18n.t('payroll.open')
            }}</a>
          </div>
        }
      </div>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (ready().length > 1) {
        <div class="row-actions">
          <button type="button" class="btn btn-primary" [disabled]="busy()" (click)="approveAll()">
            {{ i18n.t('timesheets.approveAll', { n: ready().length }) }}
          </button>
        </div>
      }
      @if (notice(); as notice) {
        <p class="notice" role="status">{{ notice }}</p>
      }

      @if (loaded() && rows().length === 0) {
        <p class="card muted">{{ i18n.t('timesheets.empty') }}</p>
      }

      <!-- On wide screens each person is one row; this strip labels the columns once.
           Every row keeps its own labelled table for screen readers. -->
      @if (rows().length > 0) {
        <div class="sheet-columns" aria-hidden="true">
          <span>{{ i18n.t('plan.worker') }}</span>
          <span class="sheet-columns-days">
            @for (day of days(); track day.date) {
              <span>{{ day.short }}</span>
            }
            <span>{{ i18n.t('timesheets.total') }}</span>
          </span>
        </div>
      }

      <ul class="sheet-list">
        @for (row of rows(); track row.workerId) {
          <li class="card sheet" [class.sheet-open]="open() === row.workerId">
            <div class="sheet-who">
              <h2 class="sheet-name" tabindex="-1" [id]="'sheet-' + row.workerId">
                {{ row.workerName }}
              </h2>
              <p class="muted small">{{ row.employerName ?? '' }}</p>
              @if (blocker(row); as reason) {
                <p class="small muted sheet-blocker">{{ reason }}</p>
              }
              @if (weatherDays(row); as days) {
                <p class="small sheet-blocker" data-testid="weather-day-hint">
                  {{ i18n.t('timesheets.weatherDay', { days }) }}
                </p>
              }
              @if (noteCount(row); as count) {
                <p class="small muted" data-testid="working-time-hint">
                  {{ i18n.t('workingTime.hint', { count }) }}
                </p>
              }
            </div>
            <span class="badge sheet-state" [attr.data-status]="row.state">{{
              stateLabel(row.state)
            }}</span>
            <!-- A wide table scrolls inside its box, never the page (WCAG 1.4.10 allows this for data tables). -->
            <div
              class="sheet-scroll"
              tabindex="0"
              role="region"
              [attr.aria-label]="i18n.t('timesheets.hoursFor', { name: row.workerName })"
            >
              <table class="sheet-days">
                <caption class="visually-hidden">
                  {{
                    i18n.t('timesheets.hoursFor', { name: row.workerName })
                  }}
                </caption>
                <thead>
                  <tr>
                    @for (day of days(); track day.date) {
                      <th scope="col">
                        <abbr [attr.title]="day.long">{{ day.short }}</abbr>
                      </th>
                    }
                    <th scope="col">{{ i18n.t('timesheets.total') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    @for (ms of row.dailyMs; track $index) {
                      <td [class.sheet-zero]="ms === 0">{{ hours(ms) }}</td>
                    }
                    <td class="sheet-total">{{ hours(row.totalMs) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="row-actions sheet-actions">
              @if (row.state !== 'approved') {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-expanded]="open() === row.workerId"
                  (click)="toggle(row.workerId)"
                >
                  {{ i18n.t('corrections.open') }}
                </button>
              }
              @if (row.state === 'approved') {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="reopen(row)"
                >
                  {{ i18n.t('timesheets.reopen') }}
                </button>
              } @else if (canApprove(row)) {
                <button
                  type="button"
                  class="btn btn-primary"
                  [disabled]="busy()"
                  (click)="approve(row)"
                >
                  {{ i18n.t('timesheets.approve') }}
                </button>
              }
            </div>
            @if (open() === row.workerId) {
              <div class="sheet-detail">
                <flie-working-time-notes
                  [workerId]="row.workerId"
                  [week]="week()"
                  [stamp]="row.revision"
                />
                <flie-week-corrections
                  [workerId]="row.workerId"
                  [week]="week()"
                  (changed)="reload()"
                />
                <flie-approval-history
                  [workerId]="row.workerId"
                  [week]="week()"
                  [canDownload]="admin()"
                  [stamp]="row.state + row.revision"
                />
              </div>
            }
          </li>
        }
      </ul>
    </div>
  `,
})
export class Timesheets implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);

  protected readonly admin = computed(() => this.session.isAdmin());
  /** A link may name the week (?week=YYYY-MM-DD); any day is moved to its Monday. */
  private readonly linkedWeek = inject(ActivatedRoute).snapshot.queryParamMap.get('week');
  protected readonly week = signal(
    mondayOf(
      this.linkedWeek !== null && /^\d{4}-\d{2}-\d{2}$/.test(this.linkedWeek)
        ? this.linkedWeek
        : localToday(this.company.timeZone()),
    ),
  );
  protected readonly rows = signal<TimesheetRow[]>([]);
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);
  /** The worker whose corrections panel is open. */
  protected readonly open = signal<string | null>(null);

  protected readonly days = computed(() =>
    [0, 1, 2, 3, 4, 5, 6].map((offset) => {
      const date = shiftDays(this.week(), offset);
      const instant = new Date(`${date}T12:00:00Z`);
      return {
        date,
        short: new Intl.DateTimeFormat(this.i18n.locale(), {
          weekday: 'short',
          timeZone: 'UTC',
        }).format(instant),
        long: new Intl.DateTimeFormat(this.i18n.locale(), {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          timeZone: 'UTC',
        }).format(instant),
      };
    }),
  );
  protected readonly weekLabel = computed(() =>
    this.i18n.t('timesheets.weekOf', {
      from: this.i18n.formatLocalDate(this.week()),
      to: this.i18n.formatLocalDate(shiftDays(this.week(), 6)),
    }),
  );

  ngOnInit(): void {
    void this.load();
    // The company's arrangements word the summary (a 9-hour day, the normal week); read once,
    // and without them the summary counts against the Act alone.
    // The work rules' normal weekly hours count as the company's normal week (BC41, ADR 0063).
    void arrangementsWithWorkRules(this.api)
      .then((arrangements) => {
        this.arrangements.set(arrangements);
      })
      .catch(() => undefined);
  }

  private readonly arrangements = signal<readonly Arrangement[]>([]);

  /** The statutory public holidays of the week, for the working-time summary (BC22). */
  private readonly holidays = computed(() => {
    const week = this.week();
    const sunday = shiftDays(week, 6);
    const map = new Map<string, string>();
    for (const year of new Set([week.slice(0, 4), sunday.slice(0, 4)]))
      for (const { holiday, date } of belgianPublicHolidays(Number(year)))
        if (date >= week && date <= sunday) map.set(date, holiday);
    return map;
  });

  /** How many working-time notes the daily totals give; the open week shows them all. */
  protected noteCount(row: TimesheetRow): number {
    return totalsNotes(
      this.week(),
      row.dailyMs,
      this.holidays(),
      arrangementsFor(this.arrangements(), row.workerId),
    ).length;
  }

  /** Whole days recorded as not worked because of the weather on which time was recorded too. */
  private readonly weather = signal<readonly AbsenceDay[]>([]);

  /** Those days of one person, named, or nothing: a contradiction to look at, never a refusal. */
  protected weatherDays(row: TimesheetRow): string {
    const dates = this.weather().filter(({ workerId }) => workerId === row.workerId);
    return [...new Set(dates.map(({ date }) => this.i18n.formatLocalDate(date)))].join(', ');
  }

  /** Beside the rows and never instead of them: without an answer the note is only missing. */
  private async loadWeather(): Promise<void> {
    const week = this.week();
    const path = `/weather-stops?from=${week}&to=${shiftDays(week, 6)}`;
    const days = await this.api
      .get<{ stops: WeatherStop[] }>(path)
      .then(({ stops }) => absenceDays(stops).filter(({ worked }) => worked))
      .catch(() => []);
    if (week === this.week()) this.weather.set(days);
  }

  protected toggle(workerId: string): void {
    this.open.set(this.open() === workerId ? null : workerId);
  }

  protected async reload(): Promise<void> {
    await this.load();
  }

  protected async move(days: number): Promise<void> {
    this.open.set(null);
    this.notice.set(null);
    this.week.set(shiftDays(this.week(), days));
    this.weather.set([]);
    await this.load();
  }

  private async load(): Promise<void> {
    this.error.set(null);
    void this.loadWeather();
    try {
      this.rows.set(
        (await this.api.get<{ timesheets: TimesheetRow[] }>(`/timesheets?week=${this.week()}`))
          .timesheets,
      );
    } catch (error: unknown) {
      this.rows.set([]);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.loaded.set(true);
    }
  }

  protected hours(ms: number): string {
    if (ms === 0) return '–';
    const minutes = Math.round(ms / 60_000);
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  protected stateLabel(state: TimesheetRow['state']): string {
    return this.i18n.t(`timesheets.state.${state}`);
  }

  /** The weeks that can be approved as they are: nothing open, pending or missing. */
  protected readonly ready = computed(() =>
    this.rows().filter((row) => row.state !== 'approved' && this.canApprove(row)),
  );

  /**
   * Approves every ready week with the same request as each row's button, one after the other,
   * so the server checks each week and its revision as always; a refused week stays as it was.
   */
  protected async approveAll(): Promise<void> {
    const weeks = this.ready();
    const week = this.week();
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    let approved = 0;
    for (const row of weeks) {
      try {
        await this.api.send('POST', '/timesheets/approve', {
          workerId: row.workerId,
          week,
          revision: row.revision,
        });
        approved++;
      } catch {
        // Counted below; the row keeps its state and says why after the reload.
      }
    }
    this.notice.set(
      approved === weeks.length
        ? this.i18n.t('timesheets.approvedAll', { n: approved })
        : this.i18n.t('timesheets.approvedSome', { n: approved, total: weeks.length }),
    );
    this.busy.set(false);
    await this.load();
  }

  protected canApprove(row: TimesheetRow): boolean {
    return this.blocker(row) === null && row.workerId !== '' && row.sessionCount > 0;
  }

  /** Why a week cannot be approved yet, in plain words, or null. */
  protected blocker(row: TimesheetRow): string | null {
    if (row.state === 'approved') return null;
    let key: MessageKey | null = null;
    if (row.sessionCount === 0) key = 'timesheets.noTime';
    else if (!row.complete) key = 'timesheets.outsideScope';
    else if (row.openSessions > 0) key = 'error.open-session';
    else if (row.pendingSiteSessions > 0) key = 'error.site-pending';
    return key === null ? null : this.i18n.t(key);
  }

  protected async approve(row: TimesheetRow): Promise<void> {
    await this.run(row, () =>
      this.api.send('POST', '/timesheets/approve', {
        workerId: row.workerId,
        week: this.week(),
        revision: row.revision,
      }),
    );
  }

  protected async reopen(row: TimesheetRow): Promise<void> {
    const reason = window.prompt(this.i18n.t('timesheets.reopenReason', { name: row.workerName }));
    if (reason === null || reason.trim().length < 3) return;
    await this.run(row, () =>
      this.api.send('POST', '/timesheets/reopen', {
        workerId: row.workerId,
        week: this.week(),
        reason: reason.trim(),
      }),
    );
  }

  /** Approving or reopening replaces the button pressed; focus then moves to the person's name. */
  private async run(row: TimesheetRow, action: () => Promise<unknown>): Promise<void> {
    const restore = holdFocus(() => document.getElementById(`sheet-${row.workerId}`));
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
      await this.load();
      restore();
    }
  }
}
