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
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import { ObligationsSummary } from './obligations-summary';

/** What needs attention now, for supervisors and administrators. Every figure is as of one time. */
@Component({
  selector: 'flie-overview',
  imports: [Icon, ObligationsSummary, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .overview-grid {
        display: grid;
      }
      /* Each group under a thin line; the obligations summary and the links follow the same rhythm. */
      .overview-grid > * {
        padding-block: 0.75rem;
      }
      .overview-grid > * + * {
        border-top: 1px solid var(--border);
      }
      .overview-grid > :first-child {
        padding-top: 0;
      }
      .overview-grid > :last-child {
        padding-bottom: 0;
      }
      .overview-grid h3 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin: 0 0 0.375rem;
        font-size: 0.9375rem;
      }
      .overview-grid ul {
        display: grid;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 0.9375rem;
      }
      .count {
        min-width: 1.75rem;
        padding: 0.0625rem 0.5rem;
        border-radius: 999px;
        background: var(--surface-2);
        font-size: 0.8125rem;
        font-weight: 700;
        text-align: center;
      }
      .count:not([data-zero]) {
        background: var(--accent-soft);
        color: var(--ok);
      }
      .card-meta .link-button {
        min-height: 32px;
        font-size: inherit;
      }
      .overview-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem 1rem;
        margin: 0;
      }
    `,
  ],
  template: `
    <section class="card" aria-labelledby="overview-heading">
      <div class="card-head">
        <span class="card-icon"><flie-icon name="overview" /></span>
        <h2 id="overview-heading">{{ i18n.t('overview.title') }}</h2>
        @if (figures(); as f) {
          <p class="card-meta">
            {{ i18n.t('overview.asOf', { time: clock(f.asOf) }) }}
            <button type="button" class="link-button" (click)="refresh()">
              {{ i18n.t('overview.refresh') }}
            </button>
          </p>
        }
      </div>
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
        <div class="overview-grid">
          <div>
            <h3>
              {{ i18n.t('overview.working') }}
              <span class="count" [attr.data-zero]="f.workingNow.length === 0 ? '' : null">{{
                f.workingNow.length
              }}</span>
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
              <span class="count" [attr.data-zero]="f.pendingSites.length === 0 ? '' : null">{{
                f.pendingSites.length
              }}</span>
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
              <span class="count" [attr.data-zero]="f.awaitingApproval.length === 0 ? '' : null">{{
                f.awaitingApproval.length
              }}</span>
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
              <span
                class="count"
                [attr.data-zero]="f.awaitingAcceptance.length === 0 ? '' : null"
                >{{ f.awaitingAcceptance.length }}</span
              >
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
