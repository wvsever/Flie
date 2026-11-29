import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { MyDay } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { HealthStatus } from '../health/health-status';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';

@Component({
  selector: 'flie-today',
  imports: [HealthStatus, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('today.greeting', { name: firstName() }) }}</h1>
        <p class="muted">{{ i18n.t('today.date', { date: today() }) }}</p>
      </header>

      @if (day(); as day) {
        <section class="card card-accent" aria-labelledby="site-heading">
          <h2 id="site-heading">
            {{
              day.assignments.length > 1 ? i18n.t('today.sitesTitle') : i18n.t('today.siteTitle')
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
            <p>{{ day.worker === null ? i18n.t('today.noWorker') : i18n.t('today.noSite') }}</p>
          }
        </section>
      }

      <section class="card" aria-labelledby="time-heading">
        <h2 id="time-heading">{{ i18n.t('today.timeTitle') }}</h2>
        <p>{{ i18n.t('today.timeComing') }}</p>
      </section>

      @if (session.isAdmin()) {
        <section class="card" aria-labelledby="admin-heading">
          <h2 id="admin-heading">{{ i18n.t('today.adminTitle') }}</h2>
          <p>{{ i18n.t('today.adminBody') }}</p>
          <a class="btn btn-primary" routerLink="/people">{{ i18n.t('today.managePeople') }}</a>
        </section>
      }

      <flie-health-status />
      <p class="muted small">{{ i18n.t('app.devBuild') }}</p>
    </div>
  `,
})
export class Today implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly day = signal<MyDay | null>(null);

  ngOnInit(): void {
    // Offline or failed: the card is simply not shown; the connection card explains why.
    this.api.get<MyDay>('/me/day').then(
      (day) => {
        this.day.set(day);
      },
      () => undefined,
    );
  }

  protected readonly firstName = computed(
    () => (this.session.user()?.displayName ?? '').split(' ')[0] ?? '',
  );
  protected readonly today = computed(() =>
    this.i18n.formatDate(new Date(), this.company.timeZone()),
  );
}
