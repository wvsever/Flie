import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { type DevMember, type Role, type SignInMethods, type SignInProvider } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Session } from '../session/session.service';
import { SignInMethodsService } from '../session/sign-in-methods.service';
import { LanguagePicker } from '../shell/language-picker';
import { PersonaList, hiddenCount } from '../shared/persona-list';

/** Enough of each role to try every screen while the list fits on a phone. */
const DEMO_SHOWN: Record<Role, number> = { employee: 3, supervisor: 1, admin: 1 };

const KNOWN_ERRORS = new Set([
  'forbidden',
  'sign-in-expired',
  'unauthenticated',
  'invitation-unusable',
  'not-configured',
  'session-ended',
]);

@Component({
  selector: 'flie-sign-in',
  imports: [LanguagePicker, PersonaList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the footer can lay out the shared language picker; every selector is sign-in only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    /* The page fills the viewport below the demo banner without scrolling on its own account. */
    flie-root:has(.sign-in-page) {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      min-height: 100dvh;
    }

    flie-root:has(.sign-in-page) > flie-sign-in {
      display: flex;
      flex: 1;
    }

    .sign-in-page {
      flex: 1;
      display: grid;
      /* No tab bar here, so none of the space other pages keep free for it. */
      padding: 0;
      grid-template-columns: minmax(0, 1fr);
    }

    /* A brand panel beside the form on wide screens; on a phone the card says it all. */
    .sign-in-hero {
      display: none;
    }

    @media (min-width: 960px) {
      .sign-in-page {
        grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      }

      .sign-in-hero {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        padding: 3rem clamp(2rem, 5vw, 4.5rem);
        color: #fff;
        background:
          radial-gradient(circle at 15% 10%, rgb(255 255 255 / 12%), transparent 45%),
          radial-gradient(circle at 90% 95%, rgb(76 195 138 / 35%), transparent 50%),
          linear-gradient(160deg, #13724c 0%, #0f5e3f 45%, #0a3f2a 100%);
      }

      .sign-in-card .auth-brand {
        display: none;
      }

      /* The brand moved to the side panel, so the demo's heading is shown again. */
      .sign-in-card h1.visually-hidden {
        position: static;
        width: auto;
        height: auto;
        clip: auto;
        white-space: normal;
      }
    }

    .hero-brand {
      display: flex;
      align-items: center;
      gap: 0.875rem;
      margin: 0;
      font-weight: 700;
      font-size: 1.25rem;
      overflow-wrap: anywhere;
    }

    .hero-brand img {
      flex: none;
      border-radius: 12px;
      box-shadow: 0 0 0 1px rgb(255 255 255 / 25%);
    }

    .hero-body {
      max-width: 30rem;
      margin-block: auto;
    }

    .hero-title {
      margin: 0 0 1.75rem;
      font-size: clamp(1.75rem, 2.6vw, 2.375rem);
      font-weight: 700;
      line-height: 1.15;
      text-wrap: balance;
    }

    .hero-points {
      display: grid;
      gap: 1rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .hero-points li {
      display: grid;
      grid-template-columns: 2.25rem 1fr;
      align-items: center;
      gap: 0.875rem;
      font-size: 1.0625rem;
      line-height: 1.4;
    }

    .hero-points svg {
      width: 2.25rem;
      height: 2.25rem;
      padding: 0.5rem;
      border-radius: 10px;
      background: rgb(255 255 255 / 14%);
    }

    /* The form side: language in the corner, the card centred in the space that is left. */
    .sign-in-panel {
      display: flex;
      flex-direction: column;
      min-width: 0;
      padding: 1rem;
    }

    /* A small pill: globe, language name and the browser's own chevron. */
    .sign-in-lang {
      position: relative;
      align-self: flex-end;
      color: var(--muted);
    }

    .sign-in-lang svg {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      pointer-events: none;
    }

    .sign-in-lang .field {
      margin: 0;
    }

    .sign-in-lang select {
      width: auto;
      min-width: 0;
      min-height: 40px;
      padding: 0 0.5rem 0 2.25rem;
      font-size: 0.875rem;
      color: var(--muted);
      background: transparent;
      border-color: transparent;
      border-radius: 999px;
    }

    .sign-in-lang select:hover {
      color: var(--text);
      background: var(--surface);
      border-color: var(--border);
    }

    .sign-in-main {
      flex: 1;
      display: grid;
      place-items: center;
      padding: 1.5rem 0 2rem;
    }

    .sign-in-card {
      width: min(100%, 26rem);
      padding: 2rem 1.75rem;
    }

    @media (min-width: 960px) {
      .sign-in-panel {
        padding: 1.25rem 2rem;
      }

      /* Next to the brand panel the form needs no box of its own. */
      .sign-in-card {
        padding: 0;
        background: none;
        border: 0;
        box-shadow: none;
      }
    }

    @media (max-width: 480px) {
      .sign-in-main {
        place-items: start center;
        padding-top: 0.5rem;
      }

      .sign-in-card {
        padding: 1.5rem 1.25rem;
      }
    }

    .auth-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin: 0 0 1.5rem;
      font-weight: 700;
      font-size: 1.0625rem;
      overflow-wrap: anywhere;
    }

    .auth-brand img {
      flex: none;
      border-radius: 10px;
    }

    .auth-header {
      margin-bottom: 1.75rem;
    }

    .auth-header h1 {
      margin: 0;
      font-size: 1.75rem;
      line-height: 1.2;
    }

    .auth-header .muted {
      margin: 0.5rem 0 0;
      line-height: 1.5;
    }

    .sign-in-methods {
      display: grid;
      gap: 0.75rem;
    }

    /* Branded sign-in buttons, in the colours Google's and Microsoft's guidelines give. */
    .btn-brand {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      width: 100%;
      min-height: 48px;
      padding: 0 1rem;
      border-radius: 10px;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-brand svg {
      flex: none;
    }

    .btn-brand:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    .btn-brand-google {
      background: #fff;
      color: #1f1f1f;
      border: 1px solid #747775;
      font-family: Roboto, var(--font, system-ui), sans-serif;
    }

    .btn-brand-microsoft {
      background: #fff;
      color: #5e5e5e;
      border: 1px solid #8c8c8c;
      font-family: 'Segoe UI', var(--font, system-ui), sans-serif;
    }

    /* A one-time code by email: the app's own outlined button, so it sits with the two above. */
    .btn-email {
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--muted);
    }

    @media (prefers-color-scheme: dark) {
      .btn-brand-google {
        background: #131314;
        color: #e3e3e3;
        border-color: #8e918f;
      }

      .btn-brand-microsoft {
        background: #2f2f2f;
        color: #fff;
        border-color: #2f2f2f;
      }
    }

    .sign-in-or {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin: 0.25rem 0;
      color: var(--muted);
      font-size: 0.875rem;
    }

    .sign-in-or::before,
    .sign-in-or::after {
      content: '';
      flex: 1;
      border-top: 1px solid var(--border);
    }

    .dev-accounts {
      margin-top: 1.5rem;
      padding-top: 1.25rem;
      border-top: 1px dashed var(--border);
    }

    .dev-accounts.dev-accounts-only {
      margin-top: 0;
      padding-top: 0;
      border-top: 0;
    }

    .dev-accounts h2 {
      margin-bottom: 0.25rem;
    }

    .show-all {
      margin-top: 0.875rem;
      min-height: 44px;
    }
  `,
  template: `
    <main id="main" class="sign-in-page">
      <!-- Decoration for wide screens: the card below repeats the name, so readers skip it. -->
      <div class="sign-in-hero" aria-hidden="true">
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
      </div>

      <div class="sign-in-panel">
        <div class="sign-in-lang">
          <!-- A globe, so the control is recognisable in a language the visitor cannot read. -->
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path
              d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"
            />
          </svg>
          <flie-language-picker [hideLabel]="true" />
        </div>

        <div class="sign-in-main">
          <div class="auth-card sign-in-card">
            <header class="auth-header">
              <p class="auth-brand">
                <img src="icons/flie-icon-192.png" alt="" width="40" height="40" />
                <span>{{ company.name() }}</span>
              </p>
              <!-- In a demo the logo, company name and role cards say enough; the heading stays for screen readers. -->
              <h1 id="sign-in-heading" [class.visually-hidden]="demoOnly()">
                {{ i18n.t(heading()) }}
              </h1>
              <p class="muted">{{ i18n.t(intro()) }}</p>
            </header>

            @if (notice(); as notice) {
              <p class="notice" [class.notice-error]="notice.error" role="alert">
                {{ notice.text }}
              </p>
            }

            @if (methods()?.oidc) {
              <div class="sign-in-methods">
                @for (provider of providers(); track provider.id; let index = $index) {
                  @if (index === firstEmailCode() && index > 0) {
                    <p class="sign-in-or" aria-hidden="true">{{ i18n.t('signIn.or') }}</p>
                  }
                  @switch (provider.brand) {
                    <!-- Google's and Microsoft's own buttons, as their sign-in brand guidelines ask. -->
                    @case ('google') {
                      <button
                        type="button"
                        class="btn-brand btn-brand-google"
                        (click)="signInWithProvider(provider)"
                        [disabled]="busy()"
                      >
                        <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
                          <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                          />
                          <path
                            fill="#34A853"
                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          />
                        </svg>
                        <span>{{ i18n.t('signIn.with', { name: 'Google' }) }}</span>
                      </button>
                    }
                    @case ('microsoft') {
                      <button
                        type="button"
                        class="btn-brand btn-brand-microsoft"
                        (click)="signInWithProvider(provider)"
                        [disabled]="busy()"
                      >
                        <svg viewBox="0 0 21 21" width="21" height="21" aria-hidden="true">
                          <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                          <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                          <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                          <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                        </svg>
                        <span>{{ i18n.t('signIn.with', { name: 'Microsoft' }) }}</span>
                      </button>
                    }
                    @default {
                      @if (provider.kind === 'email-code') {
                        <button
                          type="button"
                          class="btn-brand btn-email"
                          (click)="signInWithProvider(provider)"
                          [disabled]="busy()"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="m3 7 9 6 9-6" />
                          </svg>
                          <span>{{ i18n.t('signIn.withEmailCode') }}</span>
                        </button>
                      } @else {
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
                    }
                  }
                }
              </div>
            } @else if (methods() && !methods()?.development && !oneClick() && !devReviewer()) {
              <p class="notice">{{ i18n.t('signIn.notConfigured') }}</p>
            }

            @if (devReviewer()) {
              <!-- Loopback development of the authenticated demo: the persona flow without a provider. -->
              <section class="dev-accounts" aria-labelledby="dev-reviewer-heading">
                <h2 id="dev-reviewer-heading">{{ i18n.t('signIn.devTitle') }}</h2>
                <p class="muted small">{{ i18n.t('signIn.devHint') }}</p>
                <button
                  type="button"
                  class="btn btn-secondary btn-block"
                  (click)="devReviewerSignIn()"
                  [disabled]="busy()"
                >
                  {{ i18n.t('signIn.button') }}
                </button>
              </section>
            }

            @if (methods()?.development || oneClick()) {
              <section
                class="dev-accounts"
                [class.dev-accounts-only]="demoOnly()"
                [attr.aria-labelledby]="demoOnly() ? 'sign-in-heading' : 'dev-heading'"
              >
                @if (!demoOnly()) {
                  <h2 id="dev-heading">
                    {{ i18n.t(oneClick() ? 'signIn.demoTitle' : 'signIn.devTitle') }}
                  </h2>
                  <p class="muted small">
                    {{ i18n.t(oneClick() ? 'signIn.demoHint' : 'signIn.devHint') }}
                  </p>
                }
                <!-- People grouped by role: each role says once what it does. -->
                <flie-persona-list
                  [members]="devMembers()"
                  [limit]="limit()"
                  [busy]="busy()"
                  [pendingId]="pendingId()"
                  [headingLevel]="demoOnly() ? 2 : 3"
                  (choose)="devSignIn($event)"
                />
                @if (hidden() > 0) {
                  <button
                    type="button"
                    class="btn btn-secondary btn-block show-all"
                    (click)="showAll.set(true)"
                  >
                    {{ i18n.t('signIn.showEveryone', { n: devMembers().length }) }}
                  </button>
                }
              </section>
            }
          </div>
        </div>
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
  protected readonly pendingId = signal<string | null>(null);
  protected readonly showAll = signal(false);
  protected readonly providers = computed(() => this.methods()?.providers ?? []);
  /** A code by email follows the account providers after an "or", like most sign-in pages. */
  protected readonly firstEmailCode = computed(() =>
    this.providers().findIndex((provider) => provider.kind === 'email-code'),
  );
  /** The one-click public demo: synthetic members without an identity provider. */
  protected readonly oneClick = computed(() => this.methods()?.demoSignIn === 'one-click');
  /** The authenticated shared demo: provider sign-in first, then a persona. */
  protected readonly reviewerDemo = computed(() => this.methods()?.demoSignIn === 'reviewer');
  protected readonly devReviewer = computed(() => this.methods()?.developmentReviewer === true);
  /** A public demo first shows a few people of each role. */
  protected readonly limit = computed(() =>
    this.oneClick() && !this.showAll() ? DEMO_SHOWN : null,
  );
  protected readonly hidden = computed(() => hiddenCount(this.devMembers(), this.limit()));
  /** A public demo without a real identity provider: the role choice is the whole page. */
  protected readonly demoOnly = computed(() => {
    const methods = this.methods();
    return methods !== null && this.oneClick() && !methods.oidc;
  });
  protected readonly heading = computed<MessageKey>(() =>
    this.demoOnly()
      ? 'signIn.demoTitle'
      : this.reviewerDemo()
        ? 'signIn.demoTitle'
        : 'signIn.title',
  );
  protected readonly intro = computed<MessageKey>(() =>
    this.demoOnly()
      ? 'signIn.demoHint'
      : this.reviewerDemo()
        ? 'signIn.reviewerHint'
        : 'signIn.intro',
  );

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
    } else if (query.get('signedOut') === 'not-ended') {
      this.notice.set({ text: this.i18n.t('signIn.signedOutNotEnded'), error: true });
    } else if (query.get('signedOut') !== null) {
      this.notice.set({ text: this.i18n.t('signIn.signedOut'), error: false });
    }
    try {
      const methods = await this.signInMethods.load();
      this.methods.set(methods);
      if (methods.development || methods.demoSignIn === 'one-click') {
        const { members } = await this.api.get<{ members: DevMember[] }>('/dev/members');
        this.devMembers.set(members);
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
    this.pendingId.set(member.id);
    await this.run(async () => {
      await this.api.send('POST', '/dev/sign-in', { userId: member.id });
      await this.session.reload();
      await this.router.navigateByUrl('/');
    });
  }

  /** Local development of the authenticated demo: a reviewer without a provider. */
  protected async devReviewerSignIn(): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', '/dev/reviewer');
      await this.session.reload();
      await this.router.navigateByUrl('/persona');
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
      this.pendingId.set(null);
    }
  }

  private showError(error: unknown): void {
    const key = error instanceof ApiError ? error.messageKey() : 'error.generic';
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
