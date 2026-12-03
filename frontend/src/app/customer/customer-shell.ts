import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { CustomerSession } from '../session/customer-session';
import { LanguagePicker } from '../shell/language-picker';

/**
 * The customer's own small shell (ADR 0028): the company, the customer's name and signing out.
 * It has none of the staff shell's menus, roles or offline features.
 */
@Component({
  selector: 'flie-customer-shell',
  imports: [RouterOutlet, LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .customer-bar {
      flex-wrap: wrap;
    }

    .customer-account {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 0.5rem 0.75rem;
      min-width: 0;
    }

    .customer-name {
      margin: 0;
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    .customer-account .field {
      margin: 0;
    }

    .customer-account select {
      min-height: 44px;
    }
  `,
  template: `
    <a class="skip-link" href="#main">{{ i18n.t('app.skip') }}</a>
    <header class="topbar customer-bar">
      <span class="brand">
        <img src="icons/flie-icon-192.png" alt="" width="36" height="36" />
        <span class="brand-name">{{ company.name() }}</span>
      </span>
      <div class="customer-account">
        @if (session.customer(); as customer) {
          <p class="customer-name">
            <span class="visually-hidden">{{
              i18n.t('account.signedInAs', { name: customer.displayName })
            }}</span>
            <span aria-hidden="true">{{ customer.displayName }}</span>
          </p>
        }
        <flie-language-picker [hideLabel]="true" />
        @if (session.customer()) {
          <button type="button" class="btn btn-secondary" (click)="signOut()">
            {{ i18n.t('account.signOut') }}
          </button>
        }
      </div>
    </header>

    <main id="main" tabindex="-1" class="no-tabbar">
      @if (session.failure(); as failure) {
        <div class="page">
          <p class="notice notice-error" role="alert">{{ i18n.t(failure.messageKey()) }}</p>
          <button type="button" class="btn btn-secondary" (click)="retry()">
            {{ i18n.t('common.retry') }}
          </button>
        </div>
      } @else if (session.customer()) {
        <router-outlet />
      }
    </main>
  `,
})
export class CustomerShell {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly session = inject(CustomerSession);
  private readonly router = inject(Router);

  protected async retry(): Promise<void> {
    await this.session.refresh();
    if (this.session.customer() === null && this.session.failure() === null)
      await this.router.navigateByUrl('/sign-in');
  }

  protected async signOut(): Promise<void> {
    const ended = await this.session.signOut();
    await this.router.navigate(['/sign-in'], {
      queryParams: { signedOut: ended ? 1 : 'not-ended' },
    });
  }
}
