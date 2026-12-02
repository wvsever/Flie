import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';

/** Shortcuts for an administrator on Today: people, official attendance and vehicles. */
@Component({
  selector: 'flie-admin-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="admin-heading">
      <h2 id="admin-heading">{{ i18n.t('today.adminTitle') }}</h2>
      <p>{{ i18n.t('today.adminBody') }}</p>
      <div class="row-actions">
        <a class="btn btn-primary" routerLink="/people">{{ i18n.t('today.managePeople') }}</a>
        <a class="btn btn-secondary" routerLink="/official-attendance">{{
          i18n.t('officialDay.title')
        }}</a>
        <a class="btn btn-secondary" routerLink="/vehicles">{{ i18n.t('vehicles.title') }}</a>
      </div>
    </section>
  `,
})
export class AdminCard {
  protected readonly i18n = inject(I18n);
}
