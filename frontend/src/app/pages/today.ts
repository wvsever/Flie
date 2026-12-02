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
import { AccountCache } from '../offline/account-cache';
import { HealthStatus } from '../health/health-status';
import { TimeCard } from './time-card';
import { TripCard } from './trip-card';
import { OfficialRegistration } from './official-registration';
import { MyWorkOrders } from './work-orders';
import { Overview } from './overview';
import { ComplianceCard } from './compliance-card';
import { MySchedule } from './my-schedule';
import { MyAbsences } from './my-absences';
import { MyDuties } from './my-duties';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';

@Component({
  selector: 'flie-today',
  imports: [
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
    TripCard,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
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
  `,
  template: `
    <div class="page page-split" [class.page-today]="!reviewer()">
      <header class="page-header">
        <h1>{{ i18n.t('today.greeting', { name: firstName() }) }}</h1>
        <p class="muted">{{ i18n.t('today.date', { date: today() }) }}</p>
      </header>

      <!-- Phones read the groups in order. On a laptop a worker sees them side by side: the day
           now, today's work, then requests and the rest, so the whole day fits on one screen. -->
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
                  <div class="site-today">
                    <p class="site-name">{{ assignment.worksite.label }}</p>
                    @if (assignment.worksite.address) {
                      <p class="muted">{{ assignment.worksite.address }}</p>
                    }
                    @if (assignment.siteRole === 'supervisor') {
                      <p class="small">
                        <span class="badge">{{ i18n.t('today.supervising') }}</span>
                      </p>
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
            <flie-my-duties />
          }
        </div>

        @if (day()?.worker) {
          <div class="col">
            <flie-my-work-orders />
            <flie-my-schedule />
          </div>
        }

        <div class="col">
          @if (day()?.worker) {
            <flie-my-absences />
            <flie-trip-card [day]="day()" />
          }
          <flie-health-status />
          <p class="muted small">{{ i18n.t('app.devBuild') }}</p>
        </div>
      </div>

      <!-- Supervisors and administrators also see what needs attention, beside their own day. -->
      @if (reviewer()) {
        <div class="col col-side">
          <flie-overview (refreshed)="compliance()?.load()" />

          @if (session.isAdmin()) {
            <section class="card" aria-labelledby="admin-heading">
              <h2 id="admin-heading">{{ i18n.t('today.adminTitle') }}</h2>
              <p>{{ i18n.t('today.adminBody') }}</p>
              <div class="row-actions">
                <a class="btn btn-primary" routerLink="/people">{{
                  i18n.t('today.managePeople')
                }}</a>
                <a class="btn btn-secondary" routerLink="/official-attendance">{{
                  i18n.t('officialDay.title')
                }}</a>
                <a class="btn btn-secondary" routerLink="/vehicles">{{
                  i18n.t('vehicles.title')
                }}</a>
              </div>
            </section>
          }
          <p class="small">
            <a routerLink="/trips">{{ i18n.t('trips.reviewLink') }}</a>
          </p>
        </div>

        <!-- Obligations per site are long; they take the full width below both columns. -->
        <flie-compliance-card />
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
  private readonly compliance = viewChild(ComplianceCard);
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
