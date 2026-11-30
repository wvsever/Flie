import { ApprovalHistory } from './approval-history';
import { ActivatedRoute } from '@angular/router';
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

/** Weekly review for supervisors (their sites) and administrators (everyone). */
@Component({
  selector: 'flie-timesheets',
  imports: [ApprovalHistory, WeekCorrections],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page-wide">
      <header class="page-header">
        <h1>{{ i18n.t('timesheets.title') }}</h1>
        <p class="muted">
          {{ admin() ? i18n.t('timesheets.hintAdmin') : i18n.t('timesheets.hintSupervisor') }}
        </p>
      </header>

      <nav class="week-nav" [attr.aria-label]="i18n.t('timesheets.week')">
        <button type="button" class="btn btn-secondary" (click)="move(-7)">
          ← {{ i18n.t('timesheets.previous') }}
        </button>
        <p class="week-label">{{ weekLabel() }}</p>
        <button type="button" class="btn btn-secondary" (click)="move(7)">
          {{ i18n.t('timesheets.next') }} →
        </button>
      </nav>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (admin()) {
        <p>
          <a
            class="btn btn-secondary"
            [href]="'/api/v1/timesheets/export?week=' + week()"
            download
            >{{ i18n.t('timesheets.export') }}</a
          >
          <span class="muted small">{{ i18n.t('timesheets.exportHint') }}</span>
        </p>
      }

      @if (loaded() && rows().length === 0) {
        <p class="card muted">{{ i18n.t('timesheets.empty') }}</p>
      }

      <ul class="sheet-list">
        @for (row of rows(); track row.workerId) {
          <li class="card sheet">
            <div class="sheet-head">
              <div>
                <h2 class="sheet-name" tabindex="-1" [id]="'sheet-' + row.workerId">
                  {{ row.workerName }}
                </h2>
                <p class="muted small">{{ row.employerName ?? '' }}</p>
              </div>
              <span class="badge" [attr.data-status]="row.state">{{ stateLabel(row.state) }}</span>
            </div>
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
                      <td>{{ hours(ms) }}</td>
                    }
                    <td class="sheet-total">{{ hours(row.totalMs) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            @if (blocker(row); as reason) {
              <p class="small muted">{{ reason }}</p>
            }
            <div class="row-actions">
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
  }

  protected toggle(workerId: string): void {
    this.open.set(this.open() === workerId ? null : workerId);
  }

  protected async reload(): Promise<void> {
    await this.load();
  }

  protected async move(days: number): Promise<void> {
    this.open.set(null);
    this.week.set(shiftDays(this.week(), days));
    await this.load();
  }

  private async load(): Promise<void> {
    this.error.set(null);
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
