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
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { LeaveApp } from '../shared/leave-app';

/** `GET /agent-connections/pending` (ADR 0076). */
export interface AssistantRequest {
  readonly id: string;
  readonly clientName: string;
  readonly clientHost: string;
  readonly redirectHost: string;
  readonly local: boolean;
}

const REASONS: Readonly<Record<string, MessageKey>> = {
  'unknown-assistant': 'connect.unknown',
  'invalid-request': 'connect.invalid',
  'assistant-unreachable': 'connect.unreachable',
  'stale-version': 'connect.invalid',
  'too-many-agents': 'agents.tooMany',
};

/**
 * An assistant sent this browser to Flie to be connected (ADR 0076). The administrator sees who
 * asks, chooses what it may read and propose, and allows or refuses it.
 */
@Component({
  selector: 'flie-agent-connect',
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
          <a routerLink="/settings/agents">← {{ i18n.t('agents.title') }}</a>
        </p>
        <h1>{{ i18n.t('connect.title') }}</h1>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (request(); as request) {
        <form class="card form" (submit)="$event.preventDefault(); decide(true)">
          <p>
            <strong>{{ request.clientName }}</strong>
          </p>
          <p>{{ i18n.t('connect.asks', { host: request.clientHost }) }}</p>
          <p class="notice">
            {{
              request.local
                ? i18n.t('connect.local')
                : i18n.t('connect.returns', { host: request.redirectHost })
            }}
          </p>
          <div class="field" role="group" aria-labelledby="connect-may">
            <span id="connect-may" class="field-label">{{ i18n.t('agents.may') }}</span>
            <label class="choice">
              <input
                type="checkbox"
                name="companyPapers"
                aria-describedby="connect-company-hint"
                [checked]="companyPapers()"
                (change)="companyPapers.set($any($event.target).checked)"
              />
              <span>{{ i18n.t('agents.company') }}</span>
            </label>
            <span id="connect-company-hint" class="muted small">{{
              i18n.t('agents.companyShares')
            }}</span>
            <label class="choice">
              <input
                type="checkbox"
                name="workerPapers"
                aria-describedby="connect-worker-hint"
                [checked]="workerPapers()"
                (change)="workerPapers.set($any($event.target).checked)"
              />
              <span>{{ i18n.t('agents.worker') }}</span>
            </label>
            <span id="connect-worker-hint" class="muted small">{{
              i18n.t('agents.workerShares')
            }}</span>
          </div>
          <p class="muted small">{{ i18n.t('connect.ends') }}</p>
          <label class="choice">
            <input
              type="checkbox"
              name="sharingConfirmed"
              [checked]="confirmed()"
              (change)="confirmed.set($any($event.target).checked)"
            />
            <span>{{ i18n.t('agents.confirm') }}</span>
          </label>
          <div class="form-row">
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !canAllow()">
              {{ i18n.t('connect.allow') }}
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              (click)="decide(false)"
            >
              {{ i18n.t('connect.refuse') }}
            </button>
          </div>
        </form>
      }
    </div>
  `,
})
export class AgentConnect implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly leave = inject(LeaveApp);

  protected readonly request = signal<AssistantRequest | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly companyPapers = signal(false);
  protected readonly workerPapers = signal(false);
  protected readonly confirmed = signal(false);
  /** A convenience check; the server decides. */
  protected readonly canAllow = computed(
    () => (this.companyPapers() || this.workerPapers()) && this.confirmed(),
  );

  ngOnInit(): void {
    void this.run(async () => {
      this.request.set(await this.api.get<AssistantRequest>('/agent-connections/pending'));
    });
  }

  protected async decide(allow: boolean): Promise<void> {
    const request = this.request();
    if (request === null || (allow && !this.canAllow())) return;
    await this.run(async () => {
      const { redirectTo } = await this.api.send<{ redirectTo: string }>(
        'POST',
        '/agent-connections/pending',
        {
          id: request.id,
          allow,
          companyPapers: this.companyPapers(),
          workerPapers: this.workerPapers(),
          sharingConfirmed: this.confirmed(),
        },
      );
      // The server checked this address against the assistant's own description.
      this.request.set(null);
      this.leave.to(redirectTo);
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(this.explain(error)));
    } finally {
      this.busy.set(false);
    }
  }

  private explain(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    if (error.status === 404) return 'connect.none';
    return REASONS[error.reason ?? ''] ?? error.messageKey();
  }
}
