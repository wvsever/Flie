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
    .auth-footer {
      margin-top: 1.5rem;
      padding-top: 0.25rem;
      border-top: 1px solid var(--border);
    }

    .auth-footer .field {
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 0.75rem;
    }

    .auth-footer .field-label {
      color: var(--muted);
      font-size: 0.875rem;
    }

    .auth-footer select {
      min-height: 40px;
    }

    .auth-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin: 0 0 1.25rem;
      font-weight: 700;
      font-size: 1.0625rem;
      overflow-wrap: anywhere;
    }

    .auth-card:has(.dev-accounts-only) {
      padding-top: 1.25rem;
    }

    .center-page:has(.dev-accounts-only) {
      padding-top: 1rem;
    }

    .auth-header:has(h1.visually-hidden) {
      margin-bottom: 1rem;
    }

    .auth-header:has(h1.visually-hidden) .auth-brand {
      margin-bottom: 0;
    }

    .auth-header:has(h1.visually-hidden) .muted {
      font-size: 0.875rem;
    }

    .auth-brand img {
      flex: none;
      border-radius: 10px;
    }

    .auth-header {
      margin-bottom: 1.25rem;
    }

    .auth-header .muted {
      margin: 0.5rem 0 0;
    }

    .auth-header h1 {
      margin: 0;
    }

    .dev-accounts {
      margin-top: 1.5rem;
      padding-top: 1rem;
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
    <main id="main" class="center-page">
      <div class="auth-card">
        <header class="auth-header">
          <p class="auth-brand">
            <img src="icons/flie-icon-192.png" alt="" width="40" height="40" />
            <span>{{ company.name() }}</span>
          </p>
          <!-- In a demo the logo, company name and role cards say enough; the heading stays for screen readers. -->
          <h1 id="sign-in-heading" [class.visually-hidden]="demoOnly()">
            {{ i18n.t(heading()) }}
          </h1>
          <!-- In a demo the role cards explain themselves; a real sign-in says what it is for. -->
          <p class="muted">{{ i18n.t(intro()) }}</p>
        </header>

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
        } @else if (methods() && !methods()?.development && !oneClick() && !devReviewer()) {
          <p class="notice">{{ i18n.t('signIn.notConfigured') }}</p>
        }

        @if (devReviewer()) {
          <!-- Loopback development of the authenticated demo: the persona flow without a provider. -->
          <section class="dev-accounts" aria-labelledby="dev-reviewer-heading">
            <h2 id="dev-reviewer-heading">{{ i18n.t('signIn.devTitle') }}</h2>
            <p class="muted small">{{ i18n.t('signIn.devReviewerHint') }}</p>
            <button
              type="button"
              class="btn btn-secondary btn-block"
              (click)="devReviewerSignIn()"
              [disabled]="busy()"
            >
              {{ i18n.t('signIn.devReviewer') }}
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

        <footer class="auth-footer">
          <flie-language-picker />
        </footer>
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
        ? 'signIn.reviewerTitle'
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
