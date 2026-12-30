import {
  ChangeDetectionStrategy,
  Component,
  computed,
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
import { DossierReminder } from './dossier-reminder';
import { ProposalsReminder } from './proposals-reminder';
import { ObligationsSummary } from './obligations-summary';
import { InstallerNoticesReminder } from './installer-notices-reminder';
import { RecognitionReminder } from './recognition-reminder';
import { HandoverReminder } from './handover-reminder';
import { PublicTermReminder } from './public-term-reminder';
import { TenderReminder } from './tender-reminder';
import { ReadyReminder } from './ready-reminder';
import { PumpingReminder } from './pumping-reminder';
import { StreetReminder } from './street-reminder';
import { TachographReminder } from './tachograph-reminder';
import { SignRoundReminder } from './sign-round-reminder';
import { SitePaperworkReminder } from './site-paperwork-reminder';
import { SitePermitReminder } from './site-permit-reminder';
import { OfficeReminder } from './office-reminder';
import { PeopleReminders } from './people-reminders';
import { VehicleLetterReminder } from './vehicle-letter-reminder';
import { OfficeDue } from './office-due';
import { VehiclePaperReminder } from './vehicle-paper-reminder';

/** What needs attention now, for supervisors and administrators. Every figure is as of one time. */
@Component({
  selector: 'flie-overview',
  imports: [
    DossierReminder,
    Icon,
    ObligationsSummary,
    ProposalsReminder,
    ReadyReminder,
    PumpingReminder,
    StreetReminder,
    TachographReminder,
    SignRoundReminder,
    SitePaperworkReminder,
    InstallerNoticesReminder,
    RecognitionReminder,
    TenderReminder,
    PublicTermReminder,
    HandoverReminder,
    RouterLink,
    SitePermitReminder,
    PeopleReminders,
    VehicleLetterReminder,
    OfficeReminder,
    OfficeDue,
    VehiclePaperReminder,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .card-meta .link-button {
        min-height: 32px;
        font-size: inherit;
      }
      /* Four counts at a glance: two by two on a phone, one row when there is room. The label
       comes first for screen readers ("Working now 2"); the number is drawn above it. */
      .tiles {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      @container overview (min-width: 34rem) {
        .tiles {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
      .tile {
        display: flex;
        flex-direction: column-reverse;
        justify-content: flex-end;
        gap: 0.125rem;
        min-height: 4.75rem;
        padding: 0.625rem 0.75rem;
        border-radius: 10px;
        background: var(--surface-2);
      }
      .tile .label {
        margin: 0;
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1.25;
        color: var(--muted);
        overflow-wrap: anywhere;
        hyphens: auto;
      }
      .tile .count {
        font-size: 1.75rem;
        font-weight: 700;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      .tile[data-attention] {
        background: var(--accent-soft);
      }
      .tile[data-attention] .label,
      .tile[data-attention] .count {
        color: var(--accent);
      }
      .details {
        display: grid;
        gap: 1rem;
        margin-top: 1rem;
      }
      @container overview (min-width: 40rem) {
        .details {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .details h3 {
        margin: 0 0 0.25rem;
        font-size: 1rem;
      }
      /* Rows divided by a line rather than bullets, so long names wrap cleanly. */
      .rows {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .rows li {
        overflow-wrap: anywhere;
        padding: 0.5rem 0;
        border-top: 1px solid var(--border);
      }
      .rows li:last-child {
        padding-bottom: 0;
      }
      .rows .who {
        font-weight: 600;
      }
      .rows .muted {
        display: block;
        font-size: 0.875rem;
      }
      .rows a {
        display: block;
        font-weight: 600;
      }
      .all-clear {
        margin: 1rem 0 0;
      }
      .overview-foot {
        margin-top: 1rem;
        padding-top: 0.75rem;
        border-top: 1px solid var(--border);
      }
      .overview-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem 1rem;
        margin: 0.75rem 0 0;
      }
      :host {
        display: block;
        container: overview / inline-size;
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
      @if (session.isAdmin()) {
        <flie-proposals-reminder />
        <flie-dossier-reminder />
        <flie-site-permit-reminder />
        <flie-vehicle-paper-reminder />
        <flie-vehicle-letter-reminder />
        <flie-office-reminder />
        <flie-office-due />
        <flie-people-reminders />
        <flie-recognition-reminder />
        <flie-installer-notices-reminder />
        <flie-tender-reminder />
        <flie-public-term-reminder />
        <flie-handover-reminder />
      }
      <flie-ready-reminder />
      @if (!session.isAdmin()) {
        <flie-site-paperwork-reminder />
      }
      <flie-sign-round-reminder />
      <flie-pumping-reminder />
      <flie-street-reminder />
      <flie-tachograph-reminder />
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
        <ul class="tiles">
          <li class="tile">
            <span class="label">{{ i18n.t('overview.working') }}</span>
            <span class="count">{{ f.workingNow.length }}</span>
          </li>
          <li class="tile" [attr.data-attention]="f.pendingSites.length > 0 ? '' : null">
            <span class="label">{{ i18n.t('overview.pendingSites') }}</span>
            <span class="count">{{ f.pendingSites.length }}</span>
          </li>
          <li class="tile" [attr.data-attention]="f.awaitingApproval.length > 0 ? '' : null">
            <span class="label">{{ i18n.t('overview.approvals') }}</span>
            <span class="count">{{ f.awaitingApproval.length }}</span>
          </li>
          <li class="tile" [attr.data-attention]="f.awaitingAcceptance.length > 0 ? '' : null">
            <span class="label">{{ i18n.t('overview.toAccept') }}</span>
            <span class="count">{{ f.awaitingAcceptance.length }}</span>
          </li>
        </ul>

        <!-- Only the figures with something in them get a list; a zero says enough. -->
        @if (allClear()) {
          <p class="all-clear muted">{{ i18n.t('overview.allClear') }}</p>
        } @else {
          <div class="details">
            @if (f.workingNow.length > 0) {
              <section aria-labelledby="overview-working-heading">
                <h3 id="overview-working-heading">{{ i18n.t('overview.working') }}</h3>
                <ul class="rows">
                  @for (row of f.workingNow; track row.workerId) {
                    <li>
                      <span class="who">{{ row.workerName }}</span>&ngsp;
                      <span class="muted"
                        >{{ row.worksiteLabel ?? i18n.t('overview.sitePending') }} ·
                        {{
                          row.state === 'on-break'
                            ? i18n.t('overview.onBreakSince', { time: clock(row.since) })
                            : i18n.t('overview.since', { time: clock(row.since) })
                        }}</span
                      >
                    </li>
                  }
                </ul>
              </section>
            }
            @if (f.pendingSites.length > 0) {
              <section aria-labelledby="overview-pending-heading">
                <h3 id="overview-pending-heading">{{ i18n.t('overview.pendingSites') }}</h3>
                <ul class="rows">
                  @for (row of f.pendingSites; track row.workerId + row.startedAt) {
                    <li>
                      <span class="who">{{ row.workerName }}</span>&ngsp;
                      <span class="muted"
                        >{{ i18n.formatDate(row.startedAt, company.timeZone(), 'short') }}
                        {{ clock(row.startedAt) }}</span
                      >
                    </li>
                  }
                </ul>
              </section>
            }
            @if (f.awaitingApproval.length > 0) {
              <section aria-labelledby="overview-approvals-heading">
                <h3 id="overview-approvals-heading">{{ i18n.t('overview.approvals') }}</h3>
                <ul class="rows">
                  @for (row of f.awaitingApproval; track row.workerId + row.week) {
                    <li>
                      <a routerLink="/timesheets" [queryParams]="{ week: row.week }">
                        {{ row.workerName }}&ngsp;
                        <span class="muted">{{
                          i18n.t('overview.week', { date: i18n.formatLocalDate(row.week) })
                        }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </section>
            }
            @if (f.awaitingAcceptance.length > 0) {
              <section aria-labelledby="overview-accept-heading">
                <h3 id="overview-accept-heading">{{ i18n.t('overview.toAccept') }}</h3>
                <ul class="rows">
                  @for (row of f.awaitingAcceptance; track row.id) {
                    <li>
                      <a [routerLink]="['/sites', row.worksiteId]">
                        {{ row.title }}&ngsp;
                        <span class="muted">{{ row.worksiteLabel }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </section>
            }
          </div>
        }

        <div class="overview-foot">
          <flie-obligations-summary />
          <p class="small overview-links">
            <a routerLink="/obligations">{{ i18n.t('compliance.openPage') }}</a>
            <a routerLink="/trips">{{ i18n.t('trips.reviewLink') }}</a>
            <a routerLink="/expense-receipts">{{ i18n.t('expenseReceipts.reviewLink') }}</a>
            <a routerLink="/purchases">{{ i18n.t('purchases.title') }}</a>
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
  protected readonly session = inject(Session);
  protected readonly figures = signal<Dashboard | null>(null);
  /** Shown only when a limit was hit in the last day; administrators only. */
  protected readonly refusals = signal<RateLimitAlerts | null>(null);
  protected readonly error = signal<string | null>(null);
  private readonly obligations = viewChild(ObligationsSummary);
  private readonly ready = viewChild(ReadyReminder);
  /** Nobody working and nothing waiting: one sentence instead of four empty lists. */
  protected readonly allClear = computed(() => {
    const f = this.figures();
    return (
      f !== null &&
      f.workingNow.length === 0 &&
      f.pendingSites.length === 0 &&
      f.awaitingApproval.length === 0 &&
      f.awaitingAcceptance.length === 0
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  /** Reloads every figure, today's obligations included. */
  protected refresh(): void {
    void this.load();
    void this.obligations()?.load();
    void this.ready()?.load();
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
