import { ChangeDetectionStrategy, Component, inject, signal, type OnDestroy } from '@angular/core';
import { I18n } from '../i18n/i18n.service';

/**
 * The official Checkinatwork online service, as RSZ's Checkinatwork page links it
 * ("Checkinatwork - registreren", read 30 November 2026; docs/belgium-sources.md). The only
 * address this route ever opens: it is fixed here, never taken from data.
 */
export const CHECKINATWORK_URL = 'https://checkinatwork.socialsecurity.be/checkinatwork/';

/**
 * Where CIAW applies and no CIAW provider is enabled, which is every deployment (ADR 0020):
 * how to register each planned worker's daily presence through the official service. Flie
 * sends nothing there, stores no result and never shows a presence as registered.
 */
@Component({
  selector: 'flie-checkinatwork-route',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="notice checkinatwork-route">
      <p>{{ i18n.t('ciaw.instruction') }}</p>
      <p>
        <a [href]="url" target="_blank" rel="noopener noreferrer">{{ i18n.t('ciaw.open') }}</a>
      </p>
      <p class="muted small">
        {{ online() ? i18n.t('ciaw.note') : i18n.t('ciaw.offline') }}
      </p>
    </div>
  `,
})
export class CheckinatworkRoute implements OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly url = CHECKINATWORK_URL;
  protected readonly online = signal(navigator.onLine);
  private readonly update = (): void => {
    this.online.set(navigator.onLine);
  };

  constructor() {
    window.addEventListener('online', this.update);
    window.addEventListener('offline', this.update);
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.update);
    window.removeEventListener('offline', this.update);
  }
}
