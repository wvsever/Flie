import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { InvitationStatus, Role, SignInMethods, SignInProvider } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { LanguagePicker } from '../shell/language-picker';

interface Preview {
  readonly displayName: string;
  readonly role: Role;
  readonly status: InvitationStatus;
}

/**
 * Invitation landing page. The token is read from the URL fragment, which
 * browsers never send to servers or in Referer headers, and is removed from
 * the address bar straight away.
 */
@Component({
  selector: 'flie-invite',
  imports: [LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main id="main" class="center-page">
      <div class="auth-card">
        <img class="auth-logo" src="icons/flie-icon-192.png" alt="" width="72" height="72" />
        <h1>{{ i18n.t('invite.title') }}</h1>
        @if (preview(); as preview) {
          <p>
            {{
              i18n.t('invite.body', {
                company: company.name(),
                name: preview.displayName,
                role: i18n.role(preview.role),
              })
            }}
          </p>
          @if (preview.status === 'pending') {
            <div class="stack">
              @for (provider of providers(); track provider.id) {
                <button
                  type="button"
                  class="btn btn-primary btn-block btn-large"
                  (click)="accept(provider)"
                  [disabled]="busy()"
                >
                  {{
                    provider.name === null
                      ? i18n.t('invite.accept')
                      : i18n.t('invite.acceptWith', { name: provider.name })
                  }}
                </button>
              } @empty {
                <p class="notice">{{ i18n.t('signIn.notConfigured') }}</p>
              }
            </div>
          } @else {
            <p class="notice notice-error" role="alert">
              {{ i18n.t('invite.unusable', { status: i18n.invitationStatus(preview.status) }) }}
            </p>
          }
        } @else if (invalid()) {
          <p class="notice notice-error" role="alert">{{ i18n.t('invite.invalid') }}</p>
        } @else {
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
export class Invite implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);

  private token = '';
  protected readonly preview = signal<Preview | null>(null);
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
      const preview = await this.api.send<Preview>('POST', '/invitations/preview', {
        token: this.token,
      });
      if (preview.status === 'pending') {
        this.providers.set((await this.api.get<SignInMethods>('/auth/methods')).providers);
      }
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
      const { authorizationUrl } = await this.api.send<{ authorizationUrl: string }>(
        'POST',
        '/auth/login',
        { invitationToken: this.token, provider: provider.id },
      );
      window.location.assign(authorizationUrl);
    } catch (error: unknown) {
      const notConfigured = error instanceof ApiError && error.reason === 'sign-in-not-configured';
      this.error.set(
        this.i18n.t(
          notConfigured
            ? 'signIn.notConfigured'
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
