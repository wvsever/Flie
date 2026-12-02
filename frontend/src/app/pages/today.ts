import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Api } from '../api/api';
import type { MyDay } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { AccountCache } from '../offline/account-cache';
import { HealthStatus } from '../health/health-status';
import { AdminCard } from './admin-card';
import { TimeCard } from './time-card';
import { TripCard } from './trip-card';
import { OfficialRegistration } from './official-registration';
import { MyWorkOrders } from './work-orders';
import { Overview } from './overview';
import { MySchedule } from './my-schedule';
import { MyAbsences } from './my-absences';
import { MyDuties } from './my-duties';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';

@Component({
  selector: 'flie-today',
  imports: [
    HealthStatus,
    MyAbsences,
    MyDuties,
    MySchedule,
    MyWorkOrders,
    AdminCard,
    OfficialRegistration,
    Overview,
    TimeCard,
    TripCard,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* Several sites: one line each for the name and its role, so the list stays short. */
    .site-compact .site-name {
      font-size: 1.0625rem;
    }
    .site-name .badge {
      margin-left: 0.25rem;
      font-weight: 600;
      vertical-align: 0.125rem;
    }
    .site-compact + .site-compact {
      margin-top: 0.5rem;
      padding-top: 0.5rem;
    }
    /* A worker's Today on a laptop: the day now, today's work, and requests side by side,
       so the whole day fits on one screen. Phones and tablets read the groups in order. */
    @media (min-width: 1024px) {
      .page-split.page-today {
        grid-template-columns: minmax(0, 1fr);
        max-width: 84rem;
        padding-bottom: 0;
      }
      .page-today > .page-header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 1rem;
      }
      .page-today > .today-groups {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        align-items: start;
      }
    }
    .page-header flie-health-status {
      flex-basis: 100%;
      margin-top: 0.25rem;
    }
    .page-header .build-note {
      flex-basis: 100%;
    }
    /* An administrator without a day of their own: figures beside the company shortcuts. */
    @media (min-width: 1024px) {
      .page-split.page-admin {
        grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
        max-width: 84rem;
      }
    }
    /* A supervisor's or administrator's Today on a wide laptop: their own day in three
       columns, with what needs attention in a fourth. Narrower screens keep two columns. */
    @media (min-width: 1440px) {
      .page-split.page-today-review {
        grid-template-columns: minmax(0, 3fr) minmax(0, 1.1fr);
        max-width: 120rem;
        padding-top: 1rem;
        padding-bottom: 0;
      }
      .page-today-review > .page-header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 0 1rem;
      }
      .page-today-review > .today-groups {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        align-items: start;
      }
    }
  `,
  template: `
    <div
      class="page page-split"
      [class.page-today]="!reviewer()"
      [class.page-today-review]="reviewer() && ownDay()"
      [class.page-admin]="!ownDay()"
    >
      <header class="page-header">
        <h1>{{ i18n.t('today.greeting', { name: firstName() }) }}</h1>
        <p class="muted">{{ i18n.t('today.date', { date: today() }) }}</p>
        <flie-health-status />
        <p class="muted small build-note">{{ i18n.t('app.devBuild') }}</p>
      </header>

      <!-- Phones read the groups in order. On a laptop they sit side by side: the day now,
           today's work, then the plan and requests, so the whole day fits on one screen. A
           supervisor's duties cover several sites, so theirs move to the second group, keeping
           the columns even. -->
      @if (ownDay()) {
        <div class="col col-main today-groups">
          <div class="col">
            <!-- A worker with one site sees it, with its address, in the working-time card below. -->
            @if (day(); as day) {
              @if (!singleCrewSite()) {
                <section class="card card-accent" aria-labelledby="site-heading">
                  <h2 id="site-heading">
                    {{
                      day.assignments.length > 1
                        ? i18n.t('today.sitesTitle')
                        : i18n.t('today.siteTitle')
                    }}
                  </h2>
                  @for (assignment of day.assignments; track assignment.assignmentId) {
                    <div class="site-today" [class.site-compact]="day.assignments.length > 1">
                      <p class="site-name">
                        {{ assignment.worksite.label }}
                        @if (assignment.siteRole === 'supervisor') {
                          <span class="badge">{{ i18n.t('today.supervising') }}</span>
                        }
                      </p>
                      @if (assignment.worksite.address) {
                        <p class="muted">{{ assignment.worksite.address }}</p>
                      }
                    </div>
                  } @empty {
                    <p>
                      {{ day.worker === null ? i18n.t('today.noWorker') : i18n.t('today.noSite') }}
                    </p>
                  }
                </section>
              }
            }

            <flie-time-card [day]="day()" [scannedSiteId]="scannedSiteId" />

            @if (day()?.worker) {
              <flie-official-registration [day]="day()" />
              @if (!reviewer()) {
                <flie-my-duties />
              }
            }
          </div>

          <div class="col">
            @if (day()?.worker) {
              @if (reviewer()) {
                <flie-my-duties />
              }
              <flie-my-work-orders />
            }
          </div>

          @if (day()?.worker) {
            <div class="col">
              <flie-my-schedule />
              <flie-my-absences />
              <flie-trip-card [day]="day()" />
            </div>
          }
        </div>
      }

      <!-- Supervisors and administrators also see what needs attention, beside their own day.
           An administrator without a worker record has no day of their own: the company's
           figures and shortcuts are the whole page. -->
      @if (reviewer()) {
        <div class="col" [class.col-side]="ownDay()" [class.col-main]="!ownDay()">
          <flie-overview />
          @if (session.isAdmin() && ownDay()) {
            <flie-admin-card />
          }
        </div>
        @if (session.isAdmin() && !ownDay()) {
          <div class="col col-side">
            <flie-admin-card [noWorker]="true" />
          </div>
        }
      }
    </div>
  `,
})
export class Today implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  /** Supervisors and administrators get the overview of what needs attention. */
  protected readonly reviewer = computed(() => {
    const role = this.session.user()?.role;
    return role === 'admin' || role === 'supervisor';
  });
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  protected readonly day = signal<MyDay | null>(null);
  /**
   * Whether this member has a working day of their own to show. An administrator whose day is
   * known to have no worker record does not: the time card would only say it cannot start. Until
   * the day is known (or offline without a copy) the card shows, so nobody loses Start work.
   */
  protected readonly ownDay = computed(
    () => !(this.session.isAdmin() && this.day() !== null && this.day()?.worker === null),
  );
  /** One site, as crew: the working-time card already names it, so no separate card. */
  protected readonly singleCrewSite = computed(() => {
    const day = this.day();
    return (
      day !== null &&
      day.worker !== null &&
      day.assignments.length === 1 &&
      day.assignments[0]?.siteRole === 'crew'
    );
  });

  /** Site id from a scanned QR code; read once, then removed from the address bar. */
  protected readonly scannedSiteId: string | null =
    inject(ActivatedRoute).snapshot.queryParamMap.get('site');
  private readonly router = inject(Router);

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

  protected readonly firstName = computed(
    () => (this.session.user()?.displayName ?? '').split(' ')[0] ?? '',
  );
  protected readonly today = computed(() =>
    this.i18n.formatDate(new Date(), this.company.timeZone()),
  );
}
