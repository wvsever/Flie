import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { DevMember, SignInMethods, SignInProvider } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Session } from '../session/session.service';
import { SignInMethodsService } from '../session/sign-in-methods.service';
import { LanguagePicker } from '../shell/language-picker';

const KNOWN_ERRORS = new Set([
  'forbidden',
  'sign-in-expired',
  'unauthenticated',
  'invitation-unusable',
  'not-configured',
]);

@Component({
  selector: 'flie-sign-in',
  imports: [LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main id="main" class="center-page">
      <div class="auth-card">
        <img class="auth-logo" src="icons/flie-icon-192.png" alt="" width="72" height="72" />
        <p class="eyebrow">{{ company.name() }}</p>
        <h1>{{ i18n.t('signIn.title') }}</h1>
        <p class="muted">{{ i18n.t('signIn.intro') }}</p>

        @if (notice(); as notice) {
          <p class="notice" [class.notice-error]="notice.error" role="alert">{{ notice.text }}</p>
        }

        @if (methods()?.oidc) {
          <div class="stack">
            @for (provider of methods()?.providers; track provider.id) {
              <button
                type="button"
                class="btn btn-primary btn-block btn-large"
                (click)="signInWithProvider(provider)"
                [disabled]="busy()"
              >
                {{
                  provider.name === null
                    ? i18n.t('signIn.button')
                    : i18n.t('signIn.with', { name: provider.name })
                }}
              </button>
            }
          </div>
        } @else if (methods() && !methods()?.development && !methods()?.demo) {
          <p class="notice">{{ i18n.t('signIn.notConfigured') }}</p>
        }

        @if (methods()?.development || methods()?.demo) {
          <section class="dev-accounts" aria-labelledby="dev-heading">
            <h2 id="dev-heading">
              {{ i18n.t(methods()?.demo ? 'signIn.demoTitle' : 'signIn.devTitle') }}
            </h2>
            <p class="muted small">
              {{ i18n.t(methods()?.demo ? 'signIn.demoHint' : 'signIn.devHint') }}
            </p>
            <ul class="stack">
              @for (member of devMembers(); track member.id) {
                <li>
                  <button
                    type="button"
                    class="btn btn-choice btn-block"
                    (click)="devSignIn(member)"
                    [disabled]="busy()"
                  >
                    <span class="choice-main">{{
                      i18n.t('signIn.continueAs', { name: member.displayName })
                    }}</span>
                    <span class="badge" [attr.data-role]="member.role">{{
                      i18n.role(member.role)
                    }}</span>
                  </button>
                </li>
              }
            </ul>
          </section>
        }

        <flie-language-picker />
      </div>
    </main>
  `,
})
export class SignIn implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly signInMethods = inject(SignInMethodsService);
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly methods = signal<SignInMethods | null>(null);
  protected readonly devMembers = signal<DevMember[]>([]);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.initialise();
  }

  private async initialise(): Promise<void> {
    const query = this.route.snapshot.queryParamMap;
    const error = query.get('error');
    if (error !== null) {
      const key = (
        KNOWN_ERRORS.has(error) ? `signIn.error.${error}` : 'error.generic'
      ) as MessageKey;
      this.notice.set({ text: this.i18n.t(key, { company: this.company.name() }), error: true });
    } else if (this.session.offline()) {
      // The session cannot be confirmed without a connection; say so instead of implying a sign-out.
      this.notice.set({ text: this.i18n.t('error.offline'), error: true });
    } else if (query.get('signedOut') !== null) {
      this.notice.set({ text: this.i18n.t('signIn.signedOut'), error: false });
    }
    try {
      const methods = await this.signInMethods.load();
      this.methods.set(methods);
      if (methods.development || methods.demo) {
        this.devMembers.set((await this.api.get<{ members: DevMember[] }>('/dev/members')).members);
      }
    } catch (error: unknown) {
      if (!this.session.offline()) this.showError(error);
    }
  }

  protected async signInWithProvider(provider: SignInProvider): Promise<void> {
    await this.run(async () => {
      const { authorizationUrl } = await this.api.send<{ authorizationUrl: string }>(
        'POST',
        '/auth/login',
        { provider: provider.id },
      );
      window.location.assign(authorizationUrl);
    });
  }

  protected async devSignIn(member: DevMember): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', '/dev/sign-in', { userId: member.id });
      await this.session.reload();
      await this.router.navigateByUrl('/');
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    try {
      await action();
    } catch (error: unknown) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  private showError(error: unknown): void {
    const key = error instanceof ApiError ? error.messageKey() : 'error.generic';
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
