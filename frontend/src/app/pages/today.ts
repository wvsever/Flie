import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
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

      <section class="card card-accent" aria-labelledby="time-heading">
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
export class Today {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);

  protected readonly firstName = computed(
    () => (this.session.user()?.displayName ?? '').split(' ')[0] ?? '',
  );
  protected readonly today = computed(() =>
    this.i18n.formatDate(new Date(), this.company.timeZone()),
  );
}
