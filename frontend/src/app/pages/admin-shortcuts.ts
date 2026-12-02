import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

/** An administrator's way into the company's people, official attendance and vehicles. */
@Component({
  selector: 'flie-admin-shortcuts',
  imports: [Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .shortcuts {
        display: grid;
        gap: 0.5rem;
      }
      .shortcuts .btn {
        justify-content: flex-start;
      }
    `,
  ],
  template: `
    <section class="card" aria-labelledby="admin-heading">
      <div class="card-head">
        <span class="card-icon"><flie-icon name="settings" /></span>
        <h2 id="admin-heading">{{ i18n.t('today.adminTitle') }}</h2>
      </div>
      <p class="muted small">{{ i18n.t('today.adminBody') }}</p>
      <div class="shortcuts">
        <a class="btn btn-primary" routerLink="/people">
          <flie-icon name="people" />{{ i18n.t('today.managePeople') }}
        </a>
        <a class="btn btn-secondary" routerLink="/official-attendance">
          <flie-icon name="official" />{{ i18n.t('officialDay.title') }}
        </a>
        <a class="btn btn-secondary" routerLink="/vehicles">
          <flie-icon name="vehicles" />{{ i18n.t('vehicles.title') }}
        </a>
      </div>
    </section>
  `,
})
export class AdminShortcuts {
  protected readonly i18n = inject(I18n);
}
