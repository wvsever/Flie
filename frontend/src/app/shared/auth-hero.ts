import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';

/**
 * The brand panel beside sign-in and the demo's persona picker on wide screens; hidden on a
 * phone. Its styles are in auth-layout.css, which both pages include.
 */
@Component({
  selector: 'flie-auth-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'sign-in-hero', 'aria-hidden': 'true' },
  template: `
    <!-- Decoration for wide screens: the card repeats the name, so readers skip it. -->
    <p class="hero-brand">
      <img src="icons/flie-icon-192.png" alt="" width="44" height="44" />
      <span>{{ company.name() }}</span>
    </p>
    <div class="hero-body">
      <p class="hero-title">{{ i18n.t('signIn.heroTitle') }}</p>
      <ul class="hero-points">
        <li>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2.5 2.5M9 2h6" />
          </svg>
          <span>{{ i18n.t('signIn.roleHint.employee') }}</span>
        </li>
        <li>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4m-7 8 2 2 4-4" />
          </svg>
          <span>{{ i18n.t('signIn.roleHint.supervisor') }}</span>
        </li>
        <li>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4 6h10m4 0h2M4 12h4m4 0h8M4 18h12" />
            <circle cx="16" cy="6" r="2" />
            <circle cx="10" cy="12" r="2" />
            <circle cx="18" cy="18" r="2" />
          </svg>
          <span>{{ i18n.t('signIn.roleHint.admin') }}</span>
        </li>
      </ul>
    </div>
  `,
})
export class AuthHero {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
}
