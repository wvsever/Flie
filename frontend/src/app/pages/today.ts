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
import { NO_WORKER_SCREENS, type MyDay } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { HealthStatus } from '../health/health-status';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Session } from '../session/session.service';
import { SignInMethodsService } from '../session/sign-in-methods.service';
import { AdminCard } from './admin-card';
import { CrewMessagesCard } from './crew-messages-card';
import { CrewPermits } from './crew-permits';
import { FirstAidCard } from './first-aid-card';
import { MyAbsences } from './my-absences';
import { MyDuties } from './my-duties';
import { MyCatchUpRest } from './my-catch-up-rest';
import { MySignRounds } from './my-sign-rounds';
import { MySupplementHours } from './my-supplement-hours';
import { MyHoursStatement } from './my-hours-statement';
import { MyTravel } from './my-travel';
import { MyWorkerItems } from './my-worker-items';
import { MyWeatherReturn } from './my-weather-return';
import { MyProductSheets } from './my-product-sheets';
import { SiteDocuments } from './site-documents';
import { MySafety } from './my-safety';
import { MySchedule } from './my-schedule';
import { OfficialRegistration } from './official-registration';
import { SnagsCard } from './snags-card';
import { Overview } from './overview';
import { TimeCard } from './time-card';
import { TodaySites } from './today-sites';
import { TripCard } from './trip-card';
import { ReceiptCard } from './receipt-card';
import { DeliveryCard } from './delivery-card';
import { MyWorkOrders } from './work-orders';

/**
 * The home page. Everyone sees their own day in three groups, in reading order on a phone:
 * now (sites, working time and today's duties), the work (work orders and mileage) and what
 * comes next (plan and time off). A supervisor's duties cover several sites, so theirs go with
 * the work and their mileage with the plan, keeping the columns even. Supervisors and administrators also see what needs their
 * attention after their own day; the obligations per site have their own page.
 */
@Component({
  selector: 'flie-today',
  imports: [
    AdminCard,
    CrewMessagesCard,
    CrewPermits,
    FirstAidCard,
    HealthStatus,
    MyAbsences,
    MyProductSheets,
    SiteDocuments,
    MySafety,
    MyDuties,
    MySchedule,
    MyCatchUpRest,
    MyWeatherReturn,
    MyWorkerItems,
    MyHoursStatement,
    MyTravel,
    MySupplementHours,
    MySignRounds,
    MyWorkOrders,
    OfficialRegistration,
    Overview,
    SnagsCard,
    TimeCard,
    TodaySites,
    TripCard,
    ReceiptCard,
    DeliveryCard,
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

    .today-layout,
    .today-own {
      display: grid;
      gap: 1rem;
      min-width: 0;
    }

    /* The plan pushes the cards below it down when it comes: a tap at that moment would miss. */
    flie-my-schedule.waiting ~ * {
      visibility: hidden;
    }

    .today-footer {
      margin: 0;
      text-align: center;
    }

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

      /* A worker: working time and the work on the left, the plan and time off on the right. */
      .today-worker .today-own {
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

      /* A supervisor or administrator: their own day in one column, what needs attention
         beside it. */
      .today-review .today-layout {
        grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
        align-items: start;
      }

      .today-review .today-own > * {
        grid-area: auto;
      }
    }

    /* An administrator without a day of their own: what needs attention first, the company
       shortcuts after it, side by side on a laptop. */
    .today-admin .today-team {
      order: -1;
    }

    @media (min-width: 1024px) {
      .today-review.today-admin {
        max-width: 84rem;
      }

      .today-review.today-admin .today-layout {
        grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      }

      .today-review.today-admin .today-own {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    /* Wide screens, a worker: the three groups side by side, so the whole day fits on one
       screen. */
    @media (min-width: 1280px) {
      .today-worker {
        max-width: 86rem;
      }

      .today-worker .today-own {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: auto;
        grid-template-areas: 'now work plan';
      }
    }

    /* Wide screens, a supervisor or administrator: their own day in three columns, with what
       needs attention in a fourth. */
    @media (min-width: 1440px) {
      .today-review {
        max-width: 120rem;
      }

      .today-review .today-layout {
        grid-template-columns: minmax(0, 3.4fr) minmax(0, 1fr);
      }

      .today-review .today-own {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        align-items: start;
      }
    }
  `,
  template: `
    <div
      class="page today"
      [class.today-worker]="!reviewer()"
      [class.today-review]="reviewer()"
      [class.today-admin]="adminWithoutWorker()"
    >
      <header class="today-header">
        <div class="today-greeting">
          <h1>{{ i18n.t('today.greeting', { name: firstName() }) }}</h1>
          <p class="muted">{{ i18n.t('today.date', { date: today() }) }}</p>
        </div>
        <flie-health-status />
      </header>

      <div class="today-layout">
        <div class="today-own">
          <!-- An administrator known to have no worker record has no working time of their own:
               a time card could only say they cannot start, so the shortcuts explain it. -->
          @if (!adminWithoutWorker()) {
            <div class="col today-now">
              <flie-today-sites [day]="day()" />
              <flie-time-card
                [day]="day()"
                [dayKnown]="dayKnown()"
                [scannedSiteId]="scannedSiteId"
              />
              @if (hasWorker()) {
                <!-- Today's official duties and registration come straight after the time card:
                     registering at the moment itself is a duty from 1 January 2027. A
                     supervisor's duties cover several sites; they go with the work instead. -->
                @if (!reviewer()) {
                  <flie-my-duties />
                }
                <flie-official-registration [day]="day()" />
                <!-- Messages to the person's crew; the card stays hidden while there are none. -->
                <flie-crew-messages />
                <!-- The permits of today's sites, as the office recorded them (BC16). -->
                <flie-crew-permits [day]="day()" />
                <!-- The company's first-aid card (BC44), only where the company switched it on. -->
                @if (day()?.firstAidCard; as card) {
                  <flie-first-aid-card [card]="card" />
                }
              }
            </div>
          }

          @if (hasWorker() || adminWithoutWorker()) {
            <div class="col today-work">
              @if (hasWorker()) {
                @if (reviewer()) {
                  <flie-my-duties />
                }
                <!-- A worker's extra cards follow the company's choices (ADR 0045 amendment of
                     6 December 2026), all off by default; supervisors keep every card. -->
                <flie-my-work-orders
                  [materials]="reviewer() || screens().materials"
                  [signature]="reviewer() || screens().signature"
                  [insulationSites]="day()?.energyPhotoSites ?? []"
                />
                <!-- Snag lists of today's sites (BC19); each opens on request. -->
                @if (reviewer()) {
                  <flie-snags-card [day]="day()" />
                } @else if (screens().snags) {
                  <flie-snags-card [day]="day()" [openOnly]="true" />
                }
                <!-- A supervisor's duties make this group long; their mileage goes with the plan. -->
                @if (!reviewer() && screens().trips) {
                  <flie-trip-card [day]="day()" />
                }
                <!-- Expense receipts by photo (BC14): the page loads only when opened. A worker
                     keeps the way to receipts still waiting or rejected with the choice off. -->
                <flie-receipt-card
                  [shown]="reviewer() || screens().expenseReceipts || receiptsToFollow() > 0"
                />
                <!-- Recording what arrived for the site (BC13); the page loads when opened. -->
                <flie-delivery-card [shown]="reviewer() || screens().deliveries === true" />
              } @else {
                <!-- An administrator without a worker record has no day of their own here. -->
                <flie-admin-card [noWorker]="true" />
              }
            </div>
          }

          @if (hasWorker()) {
            <div class="col today-plan">
              <flie-my-schedule [compact]="!reviewer()" />
              <flie-my-absences [canAsk]="reviewer() || screens().timeOff" />
              <flie-my-weather-return />
              <flie-my-catch-up-rest />
              <flie-my-safety />
              <flie-my-sign-rounds />
              <flie-my-product-sheets />
              <flie-site-documents />
              <flie-my-worker-items />
              <flie-my-travel />
              <flie-my-supplement-hours />
              <flie-my-hours-statement />
              @if (reviewer()) {
                <flie-trip-card [day]="day()" />
              }
            </div>
          }
        </div>

        <!-- Supervisors and administrators also see what needs attention, beside their own day. -->
        @if (reviewer()) {
          <div class="col today-team">
            <flie-overview />
            @if (session.isAdmin() && hasWorker()) {
              <flie-admin-card />
            }
          </div>
        }
      </div>

      <!-- Only where the data is synthetic: a development build or a demo installation. -->
      @if (methods.development() || methods.demo()) {
        <p class="muted small today-footer">{{ i18n.t('app.devBuild') }}</p>
      }
    </div>
  `,
})
export class Today implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  protected readonly methods = inject(SignInMethodsService);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly router = inject(Router);

  /** Site id from a scanned QR code; read once, then removed from the address bar. */
  protected readonly scannedSiteId: string | null =
    inject(ActivatedRoute).snapshot.queryParamMap.get('site');

  protected readonly day = signal<MyDay | null>(null);
  /** True once today's plan is answered, from the server or this device's copy, or not at all. */
  protected readonly dayKnown = signal(false);
  protected readonly hasWorker = computed(() => (this.day()?.worker ?? null) !== null);
  protected readonly adminWithoutWorker = computed(
    () => this.session.isAdmin() && this.day() !== null && !this.hasWorker(),
  );

  /** What a worker's Today shows, as the company chose; all off until the day says otherwise. */
  protected readonly screens = computed(() => this.day()?.workerScreens ?? NO_WORKER_SCREENS);
  protected readonly receiptsToFollow = computed(() => this.day()?.receiptsToFollow ?? 0);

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
    } finally {
      this.dayKnown.set(true);
    }
  }
}
