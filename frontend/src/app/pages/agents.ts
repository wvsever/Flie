import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';

/** One of `GET /agents` (ADR 0071). */
export interface AgentRow {
  readonly id: string;
  readonly displayName: string;
  readonly companyPapers: boolean;
  readonly workerPapers: boolean;
  readonly state: 'active' | 'paused' | 'expired' | 'revoked';
  /** The address of an assistant connected by signing in (ADR 0076); null for one with a key. */
  readonly connectedWith: string | null;
  readonly keyExpiresAt: string;
  readonly createdByName: string;
  readonly lastUsedAt: string | null;
  readonly version: number;
}

interface AgentList {
  readonly agents: AgentRow[];
  /** The web address an assistant connects to. */
  readonly address: string;
  /** Whether an assistant may connect by signing in here. */
  readonly signIn: boolean;
}

interface AgentWithKey {
  readonly agent: AgentRow;
  readonly key: string | null;
}

const KEY_DAYS = [30, 90, 180, 365] as const;
const DEFAULT_KEY_DAYS = 90;

/**
 * The company's own agents (ADR 0071), a sub-page of Settings for administrators: make one with
 * its own key, give it a new key or revoke it. A key is shown once and never stored by the app.
 */
@Component({
  selector: 'flie-agents',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* A long label beside it must not squeeze the box. */
    .choice input {
      flex: none;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('agents.back') }}</a>
        </p>
        <h1>{{ i18n.t('agents.title') }}</h1>
        <p class="muted">{{ i18n.t('agents.intro') }}</p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (shown(); as shown) {
        <div class="card" role="status">
          <p>{{ i18n.t('agents.keyReady') }}</p>
          <div class="form-row">
            <input
              class="grow mono"
              readonly
              autocomplete="off"
              [value]="shown.key"
              [attr.aria-label]="i18n.t('agents.key', { name: shown.name })"
              (focus)="$any($event.target).select()"
            />
            <button type="button" class="btn btn-secondary" (click)="copy(shown.key)">
              {{ copied() === shown.key ? i18n.t('common.copied') : i18n.t('agents.copy') }}
            </button>
          </div>
        </div>
      }
      <section class="card" aria-labelledby="agents-heading">
        <h2 id="agents-heading">{{ i18n.t('agents.list') }}</h2>
        <ul class="rows">
          @for (agent of agents(); track agent.id) {
            <li class="row" [class.row-inactive]="agent.state === 'revoked'">
              <div class="row-main">
                <span class="row-title">{{ agent.displayName }}</span>
                <span class="row-meta">{{ describe(agent) }}</span>
              </div>
              @if (agent.state !== 'revoked') {
                <div class="row-actions">
                  @if (agent.connectedWith === null) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('agents.replaceFor', { name: agent.displayName })"
                      (click)="replace(agent)"
                    >
                      {{ i18n.t('agents.replace') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-danger"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('agents.revokeFor', { name: agent.displayName })"
                    (click)="revoke(agent)"
                  >
                    {{ i18n.t('agents.revoke') }}
                  </button>
                </div>
              }
            </li>
          } @empty {
            @if (loaded()) {
              <li class="muted">{{ i18n.t('agents.none') }}</li>
            }
          }
        </ul>
      </section>
      @if (address(); as address) {
        <section class="card" aria-labelledby="agent-address-heading">
          <h2 id="agent-address-heading">{{ i18n.t('agents.address') }}</h2>
          <p>{{ i18n.t(signIn() ? 'agents.addressSignIn' : 'agents.addressKey') }}</p>
          <div class="form-row">
            <input
              class="grow mono"
              readonly
              autocomplete="off"
              [value]="address"
              [attr.aria-label]="i18n.t('agents.address')"
              (focus)="$any($event.target).select()"
            />
            <button type="button" class="btn btn-secondary" (click)="copy(address)">
              {{ copied() === address ? i18n.t('common.copied') : i18n.t('agents.copyAddress') }}
            </button>
          </div>
          <p class="notice">{{ i18n.t('agents.addressShared') }}</p>
        </section>
      }
      <form
        class="card form"
        aria-labelledby="agent-new-heading"
        (submit)="$event.preventDefault(); create()"
      >
        <h2 id="agent-new-heading">{{ i18n.t('agents.new') }}</h2>
        <div class="field">
          <label class="field-label" for="agent-name">{{ i18n.t('agents.name') }}</label>
          <input
            id="agent-name"
            type="text"
            required
            maxlength="60"
            autocomplete="off"
            aria-describedby="agent-name-hint"
            [value]="name()"
            (input)="name.set($any($event.target).value)"
          />
          <span id="agent-name-hint" class="muted small">{{ i18n.t('agents.nameHint') }}</span>
        </div>
        <div class="field" role="group" aria-labelledby="agent-may">
          <span id="agent-may" class="field-label">{{ i18n.t('agents.may') }}</span>
          <label class="choice">
            <input
              type="checkbox"
              name="companyPapers"
              aria-describedby="agent-company-hint"
              [checked]="companyPapers()"
              (change)="companyPapers.set($any($event.target).checked)"
            />
            <span>{{ i18n.t('agents.company') }}</span>
          </label>
          <span id="agent-company-hint" class="muted small">{{
            i18n.t('agents.companyShares')
          }}</span>
          <label class="choice">
            <input
              type="checkbox"
              name="workerPapers"
              aria-describedby="agent-worker-hint"
              [checked]="workerPapers()"
              (change)="workerPapers.set($any($event.target).checked)"
            />
            <span>{{ i18n.t('agents.worker') }}</span>
          </label>
          <span id="agent-worker-hint" class="muted small">{{
            i18n.t('agents.workerShares')
          }}</span>
        </div>
        <div class="field">
          <label class="field-label" for="agent-days">{{ i18n.t('agents.days') }}</label>
          <select id="agent-days" (change)="days.set(+$any($event.target).value)">
            @for (option of dayOptions; track option) {
              <option [value]="option" [selected]="option === days()">
                {{ i18n.t('agents.daysOption', { days: option }) }}
              </option>
            }
          </select>
        </div>
        <label class="choice">
          <input
            type="checkbox"
            name="sharingConfirmed"
            [checked]="confirmed()"
            (change)="confirmed.set($any($event.target).checked)"
          />
          <span>{{ i18n.t('agents.confirm') }}</span>
        </label>
        <button type="submit" class="btn btn-primary" [disabled]="busy() || !canCreate()">
          {{ i18n.t('agents.create') }}
        </button>
      </form>
    </div>
  `,
})
export class Agents implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly dayOptions = KEY_DAYS;
  protected readonly agents = signal<readonly AgentRow[]>([]);
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly address = signal<string | null>(null);
  protected readonly signIn = signal(false);
  /** What was copied last. */
  protected readonly copied = signal<string | null>(null);
  /** The key just made: shown once, never stored. */
  protected readonly shown = signal<{ name: string; key: string } | null>(null);

  protected readonly name = signal('');
  protected readonly companyPapers = signal(false);
  protected readonly workerPapers = signal(false);
  protected readonly days = signal<number>(DEFAULT_KEY_DAYS);
  protected readonly confirmed = signal(false);
  /** A convenience check; the server decides. */
  protected readonly canCreate = computed(
    () =>
      this.name().trim() !== '' &&
      (this.companyPapers() || this.workerPapers()) &&
      this.confirmed(),
  );
  /** Kept until the agent is made, so a retry after a lost answer is the same request. */
  private createId = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(() => this.load());
  }

  protected describe(agent: AgentRow): string {
    const date = (iso: string): string => this.i18n.formatDate(iso, this.company.timeZone());
    return [
      this.i18n.t(`agents.${agent.state}`),
      ...(agent.companyPapers ? [this.i18n.t('agents.company')] : []),
      ...(agent.workerPapers ? [this.i18n.t('agents.worker')] : []),
      ...(agent.connectedWith === null
        ? []
        : [this.i18n.t('agents.connectedWith', { host: agent.connectedWith })]),
      ...(agent.state === 'active'
        ? [
            this.i18n.t(agent.connectedWith === null ? 'agents.until' : 'agents.connectedUntil', {
              date: date(agent.keyExpiresAt),
            }),
          ]
        : []),
      agent.lastUsedAt === null
        ? this.i18n.t('agents.neverUsed')
        : this.i18n.t('agents.lastUsed', { date: date(agent.lastUsedAt) }),
      this.i18n.t('agents.madeBy', { name: agent.createdByName }),
    ].join(' · ');
  }

  private async load(): Promise<void> {
    const list = await this.api.get<AgentList>('/agents');
    this.agents.set(list.agents);
    this.address.set(list.address);
    this.signIn.set(list.signIn);
    this.loaded.set(true);
  }

  private show({ agent, key }: AgentWithKey): void {
    this.copied.set(null);
    this.shown.set(key === null ? null : { name: agent.displayName, key });
    // A repeated request: the agent was made, but the answer with its key was lost.
    if (key === null) this.error.set(this.i18n.t('agents.keyLost'));
  }

  protected async create(): Promise<void> {
    if (!this.canCreate()) return;
    await this.run(async () => {
      const made = await this.api.send<AgentWithKey>('POST', '/agents', {
        id: this.createId,
        displayName: this.name().trim(),
        companyPapers: this.companyPapers(),
        workerPapers: this.workerPapers(),
        keyDays: this.days(),
        sharingConfirmed: this.confirmed(),
      });
      this.createId = crypto.randomUUID();
      this.show(made);
      this.name.set('');
      this.companyPapers.set(false);
      this.workerPapers.set(false);
      this.days.set(DEFAULT_KEY_DAYS);
      this.confirmed.set(false);
      await this.load();
    });
  }

  protected async replace(agent: AgentRow): Promise<void> {
    if (!window.confirm(this.i18n.t('agents.confirmReplace', { name: agent.displayName }))) return;
    await this.run(async () => {
      this.show(
        await this.api.send<AgentWithKey>('POST', `/agents/${agent.id}/key`, {
          version: agent.version,
          keyDays: DEFAULT_KEY_DAYS,
        }),
      );
      await this.load();
    });
  }

  protected async revoke(agent: AgentRow): Promise<void> {
    if (!window.confirm(this.i18n.t('agents.confirmRevoke', { name: agent.displayName }))) return;
    await this.run(async () => {
      await this.api.send('POST', `/agents/${agent.id}/revoke`, {});
      this.shown.set(null);
      await this.load();
    });
  }

  protected async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(text);
    } catch {
      // Clipboard can be blocked; the read-only field remains selectable.
    }
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(
        this.i18n.t(
          error instanceof ApiError
            ? error.reason === 'too-many-agents'
              ? 'agents.tooMany'
              : error.messageKey()
            : 'error.generic',
        ),
      );
      if (error instanceof ApiError && error.status === 409)
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }
}
