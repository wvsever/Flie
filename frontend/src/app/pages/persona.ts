import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { ROLES, type DevMember, type Role } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { PersonaList } from '../shared/persona-list';
import { LanguagePicker } from '../shell/language-picker';

interface PersonasResponse {
  readonly personas: readonly DevMember[];
  readonly current: string | null;
  readonly personaVersion: number;
}

type RoleFilter = Role | 'all';

/** Above this many people, a name search helps more than scrolling. */
const SEARCH_FROM = 8;

/**
 * The authenticated shared demo's persona picker (DEMO-AUTH). A signed-in reviewer chooses
 * which synthetic person to act as, and comes back here to switch. The server checks that the
 * person is active and reads their role; this page only offers the choice. Changes still
 * waiting on this device were made as the current person, so switching waits until they are
 * sent or discarded: they are never sent as someone else.
 */
@Component({
  selector: 'flie-persona',
  imports: [PersonaList, LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .persona-filter {
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      margin: 0 0 1rem;
      padding: 0;
      border: 0;
    }

    .persona-filter legend {
      width: 100%;
      margin-bottom: 0.25rem;
      color: var(--muted);
      font-size: 0.875rem;
    }

    .persona-filter label {
      display: inline-flex;
      align-items: center;
      min-height: 40px;
      padding: 0 0.875rem;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      cursor: pointer;
      font-size: 0.9375rem;
    }

    .persona-filter label:has(input:checked) {
      border-color: var(--accent);
      background: var(--accent-soft);
      font-weight: 600;
    }

    .persona-filter label:has(input:focus-visible) {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .persona-filter input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
    }

    .persona-search {
      margin-bottom: 1rem;
    }

    .persona-actions {
      display: grid;
      gap: 0.5rem;
      margin-top: 1.25rem;
    }

    .persona-header .muted {
      margin: 0.5rem 0 0;
    }

    .persona-header {
      margin-bottom: 1rem;
    }

    .persona-pending .btn {
      min-height: 40px;
    }

    .persona-pending-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }

    .persona-footer {
      margin-top: 1.5rem;
      padding-top: 0.25rem;
      border-top: 1px solid var(--border);
    }
  `,
  template: `
    <main id="main" class="center-page">
      <div class="auth-card">
        <header class="persona-header">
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

        <fieldset class="persona-filter">
          <legend>{{ i18n.t('persona.filter') }}</legend>
          @for (option of filters; track option) {
            <label>
              <input
                type="radio"
                name="persona-role"
                [value]="option"
                [checked]="filter() === option"
                (change)="filter.set(option)"
              />
              {{ option === 'all' ? i18n.t('persona.filterAll') : i18n.role(option) }}
            </label>
          }
        </fieldset>

        @if (personas().length >= searchFrom) {
          <label class="field persona-search">
            <span class="field-label">{{ i18n.t('persona.search') }}</span>
            <input
              type="search"
              autocomplete="off"
              [value]="query()"
              (input)="query.set($any($event.target).value)"
            />
          </label>
        }

        @if (loaded() && shown().length === 0) {
          <p class="muted">{{ i18n.t('persona.none') }}</p>
        }

        <section aria-labelledby="persona-heading">
          <flie-persona-list
            [members]="shown()"
            [busy]="busy() || waiting() > 0"
            [pendingId]="pendingId()"
            [currentId]="currentId()"
            [headingLevel]="2"
            idPrefix="persona-role"
            (choose)="choose($event)"
          />
        </section>

        <div class="persona-actions">
          @if (session.user(); as user) {
            <button
              type="button"
              class="btn btn-secondary btn-block"
              (click)="continueAsCurrent()"
              [disabled]="busy()"
            >
              {{ i18n.t('persona.back', { name: user.displayName }) }}
            </button>
          }
          <button
            type="button"
            class="btn btn-secondary btn-block"
            (click)="signOut()"
            [disabled]="busy()"
          >
            {{ i18n.t('persona.signOut') }}
          </button>
        </div>

        <footer class="persona-footer">
          <flie-language-picker />
        </footer>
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

  protected readonly filters: readonly RoleFilter[] = ['all', ...ROLES];
  protected readonly searchFrom = SEARCH_FROM;
  protected readonly personas = signal<readonly DevMember[]>([]);
  protected readonly loaded = signal(false);
  protected readonly filter = signal<RoleFilter>('all');
  protected readonly query = signal('');
  protected readonly busy = signal(false);
  protected readonly pendingId = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);

  protected readonly currentId = computed(() => this.session.user()?.id ?? null);
  protected readonly currentName = computed(() => this.session.user()?.displayName ?? '');
  /** Changes made as the current person that this device has not sent yet. */
  protected readonly waiting = computed(() => this.outbox.actions().length);

  protected readonly shown = computed(() => {
    const filter = this.filter();
    const query = this.query().trim().toLocaleLowerCase();
    return this.personas().filter(
      (persona) =>
        (filter === 'all' || persona.role === filter) &&
        (query === '' || persona.displayName.toLocaleLowerCase().includes(query)),
    );
  });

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
