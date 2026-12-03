import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { MyDay, MyOfficialStatus, OfficialSubmission, SubmissionState } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import { CARD_HEAD_STYLES } from '../shared/card-styles';

/** Refusals the server explains in words; its checks are the ones that count. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'too-old': 'official.tooOld',
  'official-not-planned': 'official.notPlanned',
  'official-provider-not-enabled': 'official.notEnabled',
};

interface Pending {
  readonly body: {
    readonly id: string;
    readonly workerId: string;
    readonly worksiteId: string;
    readonly action: 'in' | 'out';
    readonly occurredAt: string;
  };
}

/**
 * An official arrival or departure, as a separate and explicit action (BE2, ADR 0017). It is
 * shown only where the server says an enabled provider applies, which today is only the local
 * mock, so nothing appears in a deployment. It never touches internal time, is never queued
 * offline, and says "received" only with the provider's receipt.
 */
@Component({
  selector: 'flie-official-registration',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      .official-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
    `,
  ],
  template: `
    @if (status(); as status) {
      @if (status.sites.length > 0) {
        <section class="card" aria-labelledby="official-heading">
          <div class="card-head">
            <span class="card-icon"><flie-icon name="official" /></span>
            <h2 id="official-heading">{{ i18n.t('official.title') }}</h2>
          </div>
          <p class="notice">{{ i18n.t('official.mock') }}</p>
          <p class="muted small">{{ i18n.t('official.separate') }}</p>
          @for (site of status.sites; track site.worksiteId) {
            <div class="site-today">
              <p class="site-name">{{ label(site.worksiteId) }}</p>
              <div class="official-actions">
                @for (action of site.actions; track action) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy() || !online()"
                    (click)="register(site.worksiteId, action)"
                  >
                    {{
                      action === 'in' ? i18n.t('official.arrival') : i18n.t('official.departure')
                    }}
                  </button>
                }
              </div>
            </div>
          }
          @if (!online()) {
            <p class="notice notice-error" role="status">{{ i18n.t('official.offline') }}</p>
          }
          @if (message(); as message) {
            <p class="notice" [class.notice-error]="message.error" role="status">
              {{ message.text }}
            </p>
          }
          @if (pending() !== null) {
            <button type="button" class="btn btn-primary" [disabled]="busy()" (click)="retry()">
              {{ i18n.t('official.retry') }}
            </button>
          }
          @if (status.submissions.length > 0) {
            <h3 class="small">{{ i18n.t('official.todayList') }}</h3>
            <ul class="rows official-list">
              @for (submission of status.submissions; track submission.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">
                      {{ actionLabel(submission) }} · {{ time(submission.occurredAt) }} ·
                      {{ label(submission.worksiteId) }}
                    </span>
                    <span class="row-meta" [attr.data-state]="submission.state">
                      {{ stateText(submission) }}
                    </span>
                  </div>
                </li>
              }
            </ul>
          }
        </section>
      }
    }
  `,
})
export class OfficialRegistration implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** Today's sites, for their names. */
  readonly day = input<MyDay | null>(null);

  protected readonly status = signal<MyOfficialStatus | null>(null);
  protected readonly busy = signal(false);
  protected readonly online = signal(navigator.onLine);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** A request whose answer never arrived; sent again unchanged, so it cannot register twice. */
  protected readonly pending = signal<Pending | null>(null);
  private readonly labels = computed(
    () => new Map((this.day()?.assignments ?? []).map((a) => [a.worksite.id, a.worksite.label])),
  );
  private readonly onOnline = (): void => {
    this.online.set(true);
    void this.load();
  };
  private readonly onOffline = (): void => {
    this.online.set(false);
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
    void this.load();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  private async load(): Promise<void> {
    try {
      this.status.set(await this.api.get<MyOfficialStatus>('/me/official'));
    } catch {
      // Offline or unavailable: nothing official is offered, and nothing is kept for later.
    }
  }

  protected label(worksiteId: string): string {
    return this.labels().get(worksiteId) ?? '—';
  }

  protected actionLabel(submission: OfficialSubmission): string {
    return this.i18n.t(submission.action === 'out' ? 'official.departure' : 'official.arrival');
  }

  protected time(at: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(at));
  }

  protected stateText(submission: OfficialSubmission): string {
    const key: Record<SubmissionState, MessageKey> = {
      prepared: 'official.state.prepared',
      dispatching: 'official.state.dispatching',
      received: 'official.state.received',
      rejected: 'official.state.rejected',
      'outcome-unknown': 'official.state.outcome-unknown',
    };
    return this.i18n.t(key[submission.state], {
      reference: submission.receiptReference ?? '',
      codes: submission.problems.join(', '),
    });
  }

  protected async register(worksiteId: string, action: 'in' | 'out'): Promise<void> {
    const workerId = this.status()?.workerId ?? null;
    // Refused on the phone too: an official tap is never stored to send later.
    if (workerId === null || !navigator.onLine) {
      this.online.set(navigator.onLine);
      return;
    }
    await this.send({
      body: {
        id: crypto.randomUUID(),
        workerId,
        worksiteId,
        action,
        occurredAt: new Date().toISOString(),
      },
    });
  }

  protected async retry(): Promise<void> {
    const pending = this.pending();
    if (pending !== null) await this.send(pending);
  }

  private async send(request: Pending): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const submission = await this.api.send<OfficialSubmission>(
        'POST',
        '/official-submissions',
        request.body,
        { timeoutMs: 20_000 },
      );
      this.pending.set(null);
      this.message.set({
        text: `${this.actionLabel(submission)}: ${this.stateText(submission)}`,
        error: submission.state !== 'received',
      });
      await this.load();
    } catch (error: unknown) {
      const lost = error instanceof ApiError && (error.status === 0 || error.status >= 500);
      const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      // A lost answer may still have registered: the same request is offered again, never a new one.
      this.pending.set(lost && refusal === undefined ? request : null);
      this.message.set({
        text: this.i18n.t(
          refusal ??
            (lost
              ? 'official.noAnswer'
              : error instanceof ApiError
                ? error.messageKey()
                : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
