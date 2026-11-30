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
import {
  ROLES,
  type DevMember,
  type Role,
  type SignInMethods,
  type SignInProvider,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Session } from '../session/session.service';
import { SignInMethodsService } from '../session/sign-in-methods.service';
import { LanguagePicker } from '../shell/language-picker';

/** Enough of each role to try every screen while the list fits on a phone. */
const DEMO_SHOWN: Record<Role, number> = { employee: 3, supervisor: 1, admin: 1 };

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

    .role-choice {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      min-height: 48px;
      padding: 0.25rem 0.625rem 0.25rem 0.375rem;
      font: inherit;
      text-align: left;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      cursor: pointer;
    }

    .role-choice:hover:not(:disabled) {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    .role-choice:disabled {
      cursor: not-allowed;
    }

    .role-choice:disabled:not([aria-busy='true']) {
      opacity: 0.55;
    }

    .role-avatar {
      display: grid;
      flex: none;
      place-items: center;
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 50%;
      font-weight: 700;
      font-size: 0.8125rem;
      background: var(--surface-2);
      color: var(--text);
    }

    .role-avatar[data-role='employee'] {
      background: var(--accent);
      color: var(--on-accent);
    }

    .role-avatar[data-role='supervisor'] {
      background: var(--accent-soft);
      color: var(--accent);
    }

    .role-name {
      flex: 1 1 auto;
      min-width: 0;
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    .role-group + .role-group {
      margin-top: 0.75rem;
    }

    .role-group-title {
      margin: 0 0 0.25rem;
      color: var(--muted);
      font-size: 0.8125rem;
      line-height: 1.35;
    }

    .role-group-title strong {
      color: var(--text);
    }

    .show-all {
      margin-top: 0.875rem;
      min-height: 44px;
    }

    .role-go {
      display: grid;
      flex: none;
      place-items: center;
      width: 1.5rem;
      color: var(--muted);
    }

    .spinner {
      width: 1.125rem;
      height: 1.125rem;
      border: 2px solid var(--border);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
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
            {{ i18n.t(demoOnly() ? 'signIn.demoTitle' : 'signIn.title') }}
          </h1>
          <!-- In a demo the role cards explain themselves; a real sign-in says what it is for. -->
          <p class="muted">{{ i18n.t(demoOnly() ? 'signIn.demoHint' : 'signIn.intro') }}</p>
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
        } @else if (methods() && !methods()?.development && !methods()?.demo) {
          <p class="notice">{{ i18n.t('signIn.notConfigured') }}</p>
        }

        @if (methods()?.development || methods()?.demo) {
          <section
            class="dev-accounts"
            [class.dev-accounts-only]="demoOnly()"
            [attr.aria-labelledby]="demoOnly() ? 'sign-in-heading' : 'dev-heading'"
          >
            @if (!demoOnly()) {
              <h2 id="dev-heading">
                {{ i18n.t(methods()?.demo ? 'signIn.demoTitle' : 'signIn.devTitle') }}
              </h2>
              <p class="muted small">
                {{ i18n.t(methods()?.demo ? 'signIn.demoHint' : 'signIn.devHint') }}
              </p>
            }
            <!-- People grouped by role: each role says once what it does. -->
            @for (group of groups(); track group.role) {
              <div class="role-group">
                <p
                  class="role-group-title"
                  role="heading"
                  [attr.aria-level]="demoOnly() ? 2 : 3"
                  [id]="'role-hint-' + group.role"
                >
                  <strong>{{ i18n.role(group.role) }}</strong> ·
                  {{ i18n.t(roleHint(group.role)) }}
                </p>
                <ul class="stack">
                  @for (member of group.members; track member.id) {
                    <li>
                      <button
                        type="button"
                        class="role-choice"
                        (click)="devSignIn(member)"
                        [disabled]="busy()"
                        [attr.aria-busy]="pendingId() === member.id"
                        [attr.aria-label]="
                          i18n.t('signIn.continueAs', { name: member.displayName }) +
                          ', ' +
                          i18n.role(member.role)
                        "
                      >
                        <span
                          class="role-avatar"
                          [attr.data-role]="member.role"
                          aria-hidden="true"
                          >{{ initials(member.displayName) }}</span
                        >
                        <span class="role-name">{{ member.displayName }}</span>
                        <span class="role-go" aria-hidden="true">
                          @if (pendingId() === member.id) {
                            <span class="spinner"></span>
                          } @else {
                            <svg viewBox="0 0 24 24" width="20" height="20">
                              <path
                                d="M9 6l6 6-6 6"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          }
                        </span>
                      </button>
                    </li>
                  }
                </ul>
              </div>
            }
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
  /** People per role, in the order they were added; a public demo first shows a few of each. */
  protected readonly groups = computed(() => {
    const limit = this.methods()?.demo === true && !this.showAll();
    return ROLES.map((role) => {
      const members = this.devMembers().filter((member) => member.role === role);
      return { role, members: limit ? members.slice(0, DEMO_SHOWN[role]) : members };
    }).filter((group) => group.members.length > 0);
  });
  protected readonly hidden = computed(
    () =>
      this.devMembers().length -
      this.groups().reduce((sum, group) => sum + group.members.length, 0),
  );
  /** A public demo without a real identity provider: the role choice is the whole page. */
  protected readonly demoOnly = computed(() => {
    const methods = this.methods();
    return methods !== null && methods.demo && !methods.oidc;
  });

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
      if (methods.development || methods.demo) {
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

  protected initials(name: string): string {
    const words = name
      .replace(/\(.*?\)/gu, '')
      .trim()
      .split(/\s+/u)
      .filter((word) => word !== '');
    return words
      .slice(0, 2)
      .map((word) => word.charAt(0).toLocaleUpperCase())
      .join('');
  }

  protected roleHint(role: Role): MessageKey {
    return `signIn.roleHint.${role}`;
  }

  protected async devSignIn(member: DevMember): Promise<void> {
    this.pendingId.set(member.id);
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
      this.pendingId.set(null);
    }
  }

  private showError(error: unknown): void {
    const key = error instanceof ApiError ? error.messageKey() : 'error.generic';
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
