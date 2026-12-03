import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { Router } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { ROLES, type DevMember, type Role } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { PersonaList } from '../shared/persona-list';
import { AuthHero } from '../shared/auth-hero';
import { LanguagePicker } from '../shell/language-picker';

interface PersonasResponse {
  readonly personas: readonly DevMember[];
  readonly current: string | null;
  readonly personaVersion: number;
}

/** People shown per role before "Show all". */
const SHORT_LIST = 5;
/** Like Today's site chooser: a name search only for more than eight people. */
const SEARCH_ABOVE = 8;

/**
 * The authenticated shared demo's persona picker (DEMO-AUTH). A signed-in reviewer chooses
 * which synthetic person to act as, and comes back here to switch. The server checks that the
 * person is active and reads their role; this page only offers the choice. Changes still
 * waiting on this device were made as the current person, so switching waits until they are
 * sent or discarded: they are never sent as someone else.
 */
@Component({
  selector: 'flie-persona',
  imports: [PersonaList, AuthHero, LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped, as the frame's styles must be; every selector here is persona-page only.
  encapsulation: ViewEncapsulation.None,
  // The frame shared with the other page before the app; unscoped like this page's own styles.
  styleUrls: ['../shared/auth-layout.css'],
  styles: `
    /* Role tabs: one role at a time keeps the list short on a phone. */
    .persona-tabs {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.25rem;
      margin: 0;
      padding: 0.25rem;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-2);
    }

    .persona-tabs label {
      display: grid;
      place-items: center;
      min-height: 44px;
      padding: 0 0.125rem;
      border-radius: 9px;
      cursor: pointer;
      font-size: 0.8125rem;
      text-align: center;
      line-height: 1.15;
      hyphens: auto;
    }

    .persona-tabs label:has(input:checked) {
      background: var(--surface);
      color: var(--accent);
      font-weight: 700;
      box-shadow: 0 1px 2px rgb(0 0 0 / 12%);
    }

    .persona-tabs label:has(input:focus-visible) {
      outline: 2px solid var(--accent);
      outline-offset: 1px;
    }

    .persona-tabs input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
    }

    .persona-role-hint {
      margin: 0.5rem 0 0.75rem;
      font-size: 0.875rem;
    }

    .persona-search {
      margin-bottom: 0.75rem;
    }

    .persona-search input {
      min-height: 44px;
    }

    .persona-show-all {
      margin-top: 0.625rem;
      min-height: 44px;
    }

    .persona-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.5rem 1rem;
      margin-top: 1rem;
    }

    .persona-actions .btn-link {
      min-height: 44px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--accent);
      font: inherit;
      font-weight: 600;
      text-decoration: underline;
      cursor: pointer;
    }

    .persona-pending .btn {
      min-height: 44px;
    }

    .persona-pending-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
  `,
  template: `
    <main id="main" class="sign-in-page">
      <flie-auth-hero />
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

        <div class="sign-in-main sign-in-main-top">
          <div class="auth-card sign-in-card">
            <header class="auth-header">
              <!-- On a phone the card names the company; on a wide screen the brand panel does. -->
              <p class="auth-brand">
                <img src="icons/flie-icon-192.png" alt="" width="40" height="40" />
                <span>{{ company.name() }}</span>
              </p>
              <h1 id="persona-heading">{{ i18n.t('persona.title') }}</h1>
              <p class="muted">{{ i18n.t('persona.intro', { company: company.name() }) }}</p>
            </header>

            @if (notice(); as notice) {
              <p class="notice notice-error" role="alert">{{ notice }}</p>
            }

            @if (waiting() > 0) {
              <div class="notice persona-pending" role="status">
                <p>
                  {{ i18n.t('persona.pending', { count: waiting(), name: currentName() }) }}
                </p>
                <div class="persona-pending-actions">
                  <button
                    type="button"
                    class="btn btn-primary"
                    (click)="sendWaiting()"
                    [disabled]="busy()"
                  >
                    {{ i18n.t('persona.sendNow') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    (click)="discardWaiting()"
                    [disabled]="busy()"
                  >
                    {{ i18n.t('persona.discard') }}
                  </button>
                </div>
              </div>
            }

            <fieldset class="persona-tabs">
              <legend class="visually-hidden">{{ i18n.t('persona.filter') }}</legend>
              @for (option of roles; track option) {
                <label>
                  <input
                    type="radio"
                    name="persona-role"
                    [value]="option"
                    [checked]="role() === option"
                    (change)="pickRole(option)"
                  />
                  {{ i18n.role(option) }}
                </label>
              }
            </fieldset>
            <p class="muted persona-role-hint">{{ i18n.t(roleHint()) }}</p>

            @if (inRole().length > searchAbove) {
              <label class="field persona-search">
                <span class="visually-hidden">{{ i18n.t('persona.search') }}</span>
                <input
                  type="search"
                  autocomplete="off"
                  [attr.placeholder]="i18n.t('persona.search')"
                  [attr.aria-label]="i18n.t('persona.search')"
                  [value]="query()"
                  (input)="query.set($any($event.target).value)"
                />
              </label>
            }

            @if (loaded() && matching().length === 0) {
              <p class="muted">{{ i18n.t('persona.none') }}</p>
            }

            <section aria-labelledby="persona-heading">
              <flie-persona-list
                [members]="shown()"
                [roleTitles]="false"
                [busy]="busy() || waiting() > 0"
                [pendingId]="pendingId()"
                [currentId]="currentId()"
                (choose)="choose($event)"
              />
              @if (hidden() > 0) {
                <button
                  type="button"
                  class="btn btn-secondary btn-block persona-show-all"
                  (click)="showAll.set(true)"
                >
                  {{ i18n.t('signIn.showEveryone', { n: matching().length }) }}
                </button>
              }
            </section>

            <div class="persona-actions">
              @if (session.user(); as user) {
                <button
                  type="button"
                  class="btn-link"
                  (click)="continueAsCurrent()"
                  [disabled]="busy()"
                >
                  {{ i18n.t('persona.back', { name: user.displayName }) }}
                </button>
              }
              <button type="button" class="btn-link" (click)="signOut()" [disabled]="busy()">
                {{ i18n.t('persona.signOut') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class PersonaPicker implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  private readonly outbox = inject(Outbox);
  private readonly router = inject(Router);

  protected readonly roles = ROLES;
  protected readonly searchAbove = SEARCH_ABOVE;
  protected readonly personas = signal<readonly DevMember[]>([]);
  protected readonly loaded = signal(false);
  /** The role tab shown; until the reviewer picks one, the current person's role, else workers. */
  private readonly pickedRole = signal<Role | null>(null);
  protected readonly role = computed<Role>(
    () => this.pickedRole() ?? this.session.user()?.role ?? 'employee',
  );
  protected readonly query = signal('');
  protected readonly showAll = signal(false);
  protected readonly busy = signal(false);
  protected readonly pendingId = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);

  protected readonly currentId = computed(() => this.session.user()?.id ?? null);
  protected readonly currentName = computed(() => this.session.user()?.displayName ?? '');
  /** Changes made as the current person that this device has not sent yet. */
  protected readonly waiting = computed(() => this.outbox.actions().length);

  protected readonly roleHint = computed<MessageKey>(() => `signIn.roleHint.${this.role()}`);
  protected readonly inRole = computed(() =>
    this.personas().filter((persona) => persona.role === this.role()),
  );
  protected readonly matching = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    return query === ''
      ? this.inRole()
      : this.inRole().filter((persona) => persona.displayName.toLocaleLowerCase().includes(query));
  });
  /** A short list first; the current person is always in it. */
  protected readonly shown = computed(() => {
    const matching = this.matching();
    if (this.showAll() || this.query().trim() !== '' || matching.length <= SHORT_LIST)
      return matching;
    const first = matching.slice(0, SHORT_LIST);
    const current = matching.find((persona) => persona.id === this.currentId());
    return current === undefined || first.includes(current)
      ? first
      : [...first.slice(0, SHORT_LIST - 1), current];
  });
  protected readonly hidden = computed(() => this.matching().length - this.shown().length);

  protected pickRole(role: Role): void {
    this.pickedRole.set(role);
    this.query.set('');
    this.showAll.set(false);
  }

  ngOnInit(): void {
    if (this.session.personaChanged()) this.notice.set(this.i18n.t('persona.changed'));
    void this.outbox.load().catch(() => undefined);
    void this.loadPersonas();
  }

  private async loadPersonas(): Promise<void> {
    try {
      const response = await this.api.get<PersonasResponse>('/demo/personas');
      this.personas.set(response.personas);
      // Another tab may have chosen meanwhile; the server's version wins.
      if (response.personaVersion !== this.session.demo()?.personaVersion)
        await this.session.reload();
    } catch (error: unknown) {
      await this.failed(error);
    } finally {
      this.loaded.set(true);
    }
  }

  protected async choose(persona: DevMember): Promise<void> {
    if (this.waiting() > 0) return;
    this.busy.set(true);
    this.pendingId.set(persona.id);
    this.notice.set(null);
    try {
      await this.session.selectPersona(persona.id);
      await this.router.navigateByUrl('/');
    } catch (error: unknown) {
      if (error instanceof ApiError && error.reason === 'persona-changed') {
        // Another tab chose first: show its choice and let the reviewer decide again.
        await this.session.reload();
        this.notice.set(this.i18n.t('persona.changed'));
      } else {
        await this.failed(error);
      }
    } finally {
      this.busy.set(false);
      this.pendingId.set(null);
    }
  }

  protected async sendWaiting(): Promise<void> {
    this.busy.set(true);
    try {
      const outcome = await this.outbox.sync();
      if (outcome === 'offline') this.notice.set(this.i18n.t('error.offline'));
    } finally {
      this.busy.set(false);
    }
  }

  protected async discardWaiting(): Promise<void> {
    const count = this.waiting();
    if (!window.confirm(this.i18n.t('persona.discardConfirm', { count }))) return;
    for (const action of this.outbox.actions()) await this.outbox.discard(action.id);
  }

  protected async continueAsCurrent(): Promise<void> {
    await this.router.navigateByUrl('/');
  }

  protected async signOut(): Promise<void> {
    const result = await this.session.signOut();
    if (result === 'offline') {
      this.notice.set(this.i18n.t('account.signOutOffline'));
      return;
    }
    await this.router.navigate(['/sign-in'], {
      queryParams: { signedOut: result === 'ended' ? 1 : 'not-ended' },
    });
  }

  private async failed(error: unknown): Promise<void> {
    if (error instanceof ApiError && error.status === 401) {
      // The reviewer session ended (sign-out elsewhere, expiry or the nightly reset).
      await this.session.reload();
      await this.router.navigate(['/sign-in'], { queryParams: { error: 'session-ended' } });
      return;
    }
    const key = error instanceof ApiError ? error.messageKey() : 'error.generic';
    this.notice.set(this.i18n.t(key));
  }
}
