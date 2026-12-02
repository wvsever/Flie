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
      [class.page-today-review]="reviewer()"
    >
      <header class="page-header">
        <h1>{{ i18n.t('today.greeting', { name: firstName() }) }}</h1>
        <p class="muted">{{ i18n.t('today.date', { date: today() }) }}</p>
      </header>

      <!-- Phones read the groups in order. On a laptop they sit side by side: the day now,
           today's work, then the plan and requests, so the whole day fits on one screen. A
           supervisor's duties cover several sites, so theirs move to the second group, keeping
           the columns even. -->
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
          <flie-health-status />
          <p class="muted small">{{ i18n.t('app.devBuild') }}</p>
          <!-- An administrator without a worker record has no day of their own here. -->
          @if (session.isAdmin() && day() !== null && !day()?.worker) {
            <flie-admin-card />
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

      <!-- Supervisors and administrators also see what needs attention, beside their own day. -->
      @if (reviewer()) {
        <div class="col col-side">
          <flie-overview />

          @if (session.isAdmin() && day()?.worker) {
            <flie-admin-card />
          }
        </div>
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
