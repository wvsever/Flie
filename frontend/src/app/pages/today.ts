import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { MyDay } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { HealthStatus } from '../health/health-status';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Session } from '../session/session.service';
import { AdminShortcuts } from './admin-shortcuts';
import { ComplianceCard } from './compliance-card';
import { MyAbsences } from './my-absences';
import { MyDuties } from './my-duties';
import { MySchedule } from './my-schedule';
import { OfficialRegistration } from './official-registration';
import { Overview } from './overview';
import { TimeCard } from './time-card';
import { TodaySites } from './today-sites';
import { TripCard } from './trip-card';
import { MyWorkOrders } from './work-orders';

/**
 * The home page. Everyone sees their own day in three groups, in reading order on a phone:
 * now (sites, working time and today's duties), the work (work orders and mileage) and what
 * comes next (plan and time off). Supervisors and administrators also see what needs their
 * attention, at the top of the third group, and the obligations per site below everything.
 */
@Component({
  selector: 'flie-today',
  imports: [
    AdminShortcuts,
    ComplianceCard,
    HealthStatus,
    MyAbsences,
    MyDuties,
    MySchedule,
    MyWorkOrders,
    OfficialRegistration,
    Overview,
    RouterLink,
    TimeCard,
    TodaySites,
    TripCard,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .today {
      max-width: 44rem;
    }

    .today-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 1.5rem;
    }

    .today-header h1 {
      margin: 0;
      font-size: 1.875rem;
      letter-spacing: -0.01em;
    }

    .today-header .muted {
      margin: 0.125rem 0 0;
    }

    .today-grid {
      display: grid;
      gap: 1rem;
    }

    .today-footer {
      margin: 0;
      text-align: center;
    }

    .team-link {
      margin: 0;
      padding-inline: 0.25rem;
    }

    /* Laptops: today's own day on the left, what comes next (and, for supervisors and
       administrators, what needs attention) on the right. */
    @media (min-width: 1024px) {
      .today {
        max-width: 76rem;
        padding-inline: 1.5rem;
      }

      /* The greeting and the date share one line, beside the connection. */
      .today-greeting {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 1rem;
      }

      .today-grid {
        grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
        grid-template-rows: auto 1fr;
        grid-template-areas:
          'now plan'
          'work plan';
        align-items: start;
      }

      .today-now {
        grid-area: now;
      }

      .today-work {
        grid-area: work;
      }

      .today-plan {
        grid-area: plan;
      }
    }

    /* Wide screens, a worker: the three groups side by side, so the whole day fits on one
       screen. */
    @media (min-width: 1280px) {
      .today-worker {
        max-width: 86rem;
      }

      .today-worker .today-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: auto;
        grid-template-areas: 'now work plan';
      }
    }
  `,
  template: `
    <div class="page today" [class.today-worker]="!reviewer()">
      <header class="today-header">
        <div class="today-greeting">
          <h1>{{ i18n.t('today.greeting', { name: firstName() }) }}</h1>
          <p class="muted">{{ i18n.t('today.date', { date: today() }) }}</p>
        </div>
        <flie-health-status />
      </header>

      <div class="today-grid">
        <div class="col today-now">
          <flie-today-sites [day]="day()" />
          <flie-time-card [day]="day()" [scannedSiteId]="scannedSiteId" />
          @if (hasWorker()) {
            <flie-official-registration [day]="day()" />
            <flie-my-duties />
          }
        </div>

        @if (hasWorker()) {
          <div class="col today-work">
            <flie-my-work-orders />
            <flie-trip-card [day]="day()" />
          </div>
        }

        <div class="col today-plan">
          @if (reviewer()) {
            <flie-overview (refreshed)="compliance()?.load()" />
            @if (session.isAdmin()) {
              <flie-admin-shortcuts />
            }
            <p class="small team-link">
              <a routerLink="/trips">{{ i18n.t('trips.reviewLink') }}</a>
            </p>
          }
          @if (hasWorker()) {
            <flie-my-schedule />
            <flie-my-absences />
          }
        </div>
      </div>

      <!-- Obligations per site are long; they take the full width below the groups. -->
      @if (reviewer()) {
        <flie-compliance-card />
      }

      <p class="muted small today-footer">{{ i18n.t('app.devBuild') }}</p>
    </div>
  `,
})
export class Today implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly router = inject(Router);
  private readonly compliance = viewChild(ComplianceCard);

  /** Site id from a scanned QR code; read once, then removed from the address bar. */
  protected readonly scannedSiteId: string | null =
    inject(ActivatedRoute).snapshot.queryParamMap.get('site');

  protected readonly day = signal<MyDay | null>(null);
  protected readonly hasWorker = computed(() => (this.day()?.worker ?? null) !== null);

  /** Supervisors and administrators get the overview of what needs attention. */
  protected readonly reviewer = computed(() => {
    const role = this.session.user()?.role;
    return role === 'admin' || role === 'supervisor';
  });

  protected readonly firstName = computed(
    () => (this.session.user()?.displayName ?? '').split(' ')[0] ?? '',
  );
  protected readonly today = computed(() =>
    this.i18n.formatDate(new Date(), this.company.timeZone()),
  );

  ngOnInit(): void {
    if (this.scannedSiteId !== null)
      void this.router.navigate([], { queryParams: {}, replaceUrl: true });
    void this.loadDay();
  }

  /** Today's sites from the server, or the copy this device saw last when offline. */
  private async loadDay(): Promise<void> {
    try {
      const day = await this.api.get<MyDay>('/me/day');
      this.day.set(day);
      await this.cache.put('day', day);
    } catch {
      const cached = await this.cache.get<MyDay>('day');
      if (cached !== undefined) this.day.set(cached);
    }
  }
}
