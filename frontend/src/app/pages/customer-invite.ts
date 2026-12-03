import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CustomerApi } from '../api/customers';
import type { CustomerInvitationPreview, SignInMethods, SignInProvider } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { LanguagePicker } from '../shell/language-picker';

/**
 * A customer's invitation (ADR 0029). As for members, the token is read from the URL fragment,
 * which browsers never send to servers, and removed from the address bar straight away. The
 * customer signs in with any provider the company offers; the server binds that identity.
 */
@Component({
  selector: 'flie-customer-invite',
  imports: [LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main id="main" class="center-page">
      <div class="auth-card">
        <img class="auth-logo" src="icons/flie-icon-192.png" alt="" width="72" height="72" />
        <h1>{{ i18n.t('customerInvite.title', { company: company.name() }) }}</h1>
        @if (preview(); as preview) {
          <p>
            {{
              i18n.t('customerInvite.body', { company: company.name(), name: preview.displayName })
            }}
          </p>
          <p class="muted small">
            {{
              i18n.t('customerInvite.expires', {
                date: i18n.formatDate(preview.expiresAt, company.timeZone()),
              })
            }}
          </p>
          <div class="stack">
            @for (provider of providers(); track provider.id) {
              <button
                type="button"
                class="btn btn-primary btn-block btn-large"
                (click)="accept(provider)"
                [disabled]="busy()"
              >
                {{
                  provider.kind === 'email-code'
                    ? i18n.t('signIn.withEmailCode')
                    : provider.name === null
                      ? i18n.t('invite.accept')
                      : i18n.t('invite.acceptWith', { name: provider.name })
                }}
              </button>
            } @empty {
              <p class="notice">{{ i18n.t('signIn.notConfigured') }}</p>
            }
          </div>
        } @else if (invalid()) {
          <p class="notice notice-error" role="alert">
            {{ i18n.t('customerInvite.invalid', { company: company.name() }) }}
          </p>
        } @else if (!error()) {
          <p class="muted" role="status">{{ i18n.t('common.loading') }}</p>
        }
        @if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
        }
        <flie-language-picker />
      </div>
    </main>
  `,
})
export class CustomerInvite implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly customers = inject(CustomerApi);

  private token = '';
  protected readonly preview = signal<CustomerInvitationPreview | null>(null);
  protected readonly providers = signal<readonly SignInProvider[]>([]);
  protected readonly invalid = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    void this.initialise();
  }

  private async initialise(): Promise<void> {
    this.token = new URLSearchParams(window.location.hash.slice(1)).get('token') ?? '';
    // Keep the token out of history, screenshots and shared links.
    history.replaceState(history.state, '', window.location.pathname);
    if (this.token === '') {
      this.invalid.set(true);
      return;
    }
    try {
      const preview = await this.customers.previewInvitation(this.token);
      this.providers.set((await this.api.get<SignInMethods>('/auth/methods')).providers);
      this.preview.set(preview);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status === 404) this.invalid.set(true);
      else
        this.error.set(
          this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        );
    }
  }

  protected async accept(provider: SignInProvider): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      window.location.assign(await this.customers.startSignIn(this.token, provider.id));
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? error.reason : null;
      this.error.set(
        this.i18n.t(
          reason === 'sign-in-not-configured'
            ? 'signIn.notConfigured'
            : reason === 'invitation-unusable'
              ? 'signIn.error.invitation-unusable'
              : error instanceof ApiError
                ? error.messageKey()
                : 'error.generic',
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
