import {
  ChangeDetectionStrategy,
  Component,
  inject,
  viewChild,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Dashboard, RateLimitAlerts } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { ObligationsSummary } from './obligations-summary';

/** What needs attention now, for supervisors and administrators. Every figure is as of one time. */
@Component({
  selector: 'flie-overview',
  imports: [ObligationsSummary, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .overview-grid {
      display: grid;
      gap: 0.75rem;
    }
    .overview-grid h3 {
      margin: 0 0 0.25rem;
      font-size: 1rem;
    }
    .overview-grid ul {
      margin: 0;
      padding-left: 1.1rem;
    }
    .count {
      font-weight: 700;
    }
    .overview-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem 1rem;
      margin: 0;
    }
  `,
  template: `
    <section class="card" aria-labelledby="overview-heading">
      <h2 id="overview-heading">{{ i18n.t('overview.title') }}</h2>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (refusals(); as alerts) {
        <div class="notice" role="status" aria-labelledby="rate-limit-heading">
          <h3 id="rate-limit-heading">{{ i18n.t('overview.rateLimits') }}</h3>
          <ul>
            @for (row of alerts.refusals; track row.kind + (row.userId ?? '')) {
              <li>
                {{
                  i18n.t(
                    row.kind === 'auth' ? 'overview.rateLimitSignIn' : 'overview.rateLimitMember',
                    {
                      name: row.memberName ?? '',
                      minutes: row.minutes,
                      time: clock(row.lastAt),
                    }
                  )
                }}
              </li>
            }
          </ul>
          <p class="small">{{ i18n.t('overview.rateLimitHint') }}</p>
        </div>
      }
      @if (figures(); as f) {
        <p class="muted small">
          {{ i18n.t('overview.asOf', { time: clock(f.asOf) }) }}
          <button type="button" class="link-button" (click)="refresh()">
            {{ i18n.t('overview.refresh') }}
          </button>
        </p>
        <div class="overview-grid">
          <div>
            <h3>
              {{ i18n.t('overview.working') }} <span class="count">{{ f.workingNow.length }}</span>
            </h3>
            <ul>
              @for (row of f.workingNow; track row.workerId) {
                <li>
                  {{ row.workerName }} · {{ row.worksiteLabel ?? i18n.t('overview.sitePending') }} ·
                  {{
                    row.state === 'on-break'
                      ? i18n.t('overview.onBreakSince', { time: clock(row.since) })
                      : i18n.t('overview.since', { time: clock(row.since) })
                  }}
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('overview.nobody') }}</li>
              }
            </ul>
          </div>
          <div>
            <h3>
              {{ i18n.t('overview.pendingSites') }}
              <span class="count">{{ f.pendingSites.length }}</span>
            </h3>
            <ul>
              @for (row of f.pendingSites; track row.workerId + row.startedAt) {
                <li>
                  {{ row.workerName }} ·
                  {{ i18n.formatDate(row.startedAt, company.timeZone(), 'short') }}
                  {{ clock(row.startedAt) }}
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('overview.none') }}</li>
              }
            </ul>
          </div>
          <div>
            <h3>
              {{ i18n.t('overview.approvals') }}
              <span class="count">{{ f.awaitingApproval.length }}</span>
            </h3>
            <ul>
              @for (row of f.awaitingApproval; track row.workerId + row.week) {
                <li>
                  <a routerLink="/timesheets" [queryParams]="{ week: row.week }">
                    {{ row.workerName }} ·
                    {{ i18n.t('overview.week', { date: i18n.formatLocalDate(row.week) }) }}
                  </a>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('overview.none') }}</li>
              }
            </ul>
          </div>
          <div>
            <h3>
              {{ i18n.t('overview.toAccept') }}
              <span class="count">{{ f.awaitingAcceptance.length }}</span>
            </h3>
            <ul>
              @for (row of f.awaitingAcceptance; track row.id) {
                <li>
                  <a [routerLink]="['/sites', row.worksiteId]"
                    >{{ row.title }} · {{ row.worksiteLabel }}</a
                  >
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('overview.none') }}</li>
              }
            </ul>
          </div>
          <flie-obligations-summary />
          <p class="small overview-links">
            <a routerLink="/obligations">{{ i18n.t('compliance.openPage') }}</a>
            <a routerLink="/trips">{{ i18n.t('trips.reviewLink') }}</a>
          </p>
        </div>
      }
    </section>
  `,
})
export class Overview implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  protected readonly figures = signal<Dashboard | null>(null);
  /** Shown only when a limit was hit in the last day; administrators only. */
  protected readonly refusals = signal<RateLimitAlerts | null>(null);
  protected readonly error = signal<string | null>(null);
  private readonly obligations = viewChild(ObligationsSummary);

  ngOnInit(): void {
    void this.load();
  }

  /** Reloads every figure, today's obligations included. */
  protected refresh(): void {
    void this.load();
    void this.obligations()?.load();
  }

  protected async load(): Promise<void> {
    if (this.session.isAdmin()) void this.loadRefusals();
    try {
      this.figures.set(await this.api.get<Dashboard>('/dashboard'));
      this.error.set(null);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  /** A failure here leaves the alert out; the rest of the overview does not depend on it. */
  private async loadRefusals(): Promise<void> {
    try {
      const alerts = await this.api.get<RateLimitAlerts>('/rate-limit-alerts');
      this.refusals.set(alerts.refusals.length > 0 ? alerts : null);
    } catch {
      this.refusals.set(null);
    }
  }

  protected clock(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }
}
