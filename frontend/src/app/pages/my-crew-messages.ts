import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import {
  confirmationPath,
  confirmedMessageId,
  messagesForToday,
  textFor,
  type MyCrewMessage,
  type ShownText,
} from '../shared/crew-messages';
import { Icon } from '../shared/icon';
import { localToday, shiftDays } from '../shared/today';

/**
 * The worker's crew messages on Today (BC20, ADR 0034): each in the language this phone shows,
 * or the original marked as untranslated. The phone keeps them for offline reading, and a
 * confirmation waits in the outbox with the worker's other actions until there is a connection.
 */
@Component({
  selector: 'flie-my-crew-messages',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [
    CARD_HEAD_STYLES,
    `
      .messages {
        display: grid;
        gap: 0.875rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .message + .message {
        padding-top: 0.875rem;
        border-top: 1px solid var(--border);
      }
      .message p {
        margin: 0;
      }
      .meta {
        color: var(--muted);
        font-size: 0.8125rem;
      }
      .body {
        margin: 0.375rem 0 !important;
        white-space: pre-line;
        overflow-wrap: anywhere;
      }
      .safety {
        padding-left: 0.75rem;
        border-left: 3px solid var(--warn);
      }
      .untranslated {
        margin-bottom: 0.375rem !important;
        padding: 0.375rem 0.625rem;
        border-left: 3px solid var(--warn);
        border-radius: 4px;
        background: var(--warn-soft);
      }
      .original summary {
        min-height: 44px;
        display: flex;
        align-items: center;
        cursor: pointer;
      }
      .confirm {
        min-height: 44px;
        margin-top: 0.25rem;
      }
    `,
  ],
  template: `
    @if (shown().length > 0) {
      <section class="card" aria-labelledby="crew-messages-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="people" /></span>
          <h2 id="crew-messages-heading">{{ i18n.t('crewMessages.title') }}</h2>
        </div>
        @if (offline()) {
          <p class="small muted">{{ i18n.t('crewMessages.offline') }}</p>
        }
        <ul class="messages">
          @for (message of shown(); track message.id) {
            @if (textOf(message); as text) {
              <li class="message" [class.safety]="message.kind === 'safety'">
                <p class="meta">
                  <strong>{{ i18n.t(kindKey(message)) }}</strong> · {{ day(message.date) }} ·
                  {{ message.worksiteLabel }} ·
                  {{ i18n.t('crewMessages.from', { name: message.sentByName }) }}
                </p>
                @if (text.untranslated) {
                  <p class="small untranslated">
                    {{
                      i18n.t('crewMessages.untranslated', {
                        language: languageName(text.language),
                      })
                    }}
                  </p>
                }
                <p class="body" [attr.lang]="text.language">{{ text.body }}</p>
                @if (text.suggested) {
                  <p class="small muted">
                    {{ i18n.t('crewMessages.suggestedShown', { name: message.sentByName }) }}
                  </p>
                }
                @if (text.original; as original) {
                  <details class="original small">
                    <summary>
                      {{
                        i18n.t('crewMessages.showOriginal', {
                          language: languageName(original.language),
                        })
                      }}
                    </summary>
                    <p class="body" [attr.lang]="original.language">{{ original.body }}</p>
                  </details>
                }
                @if (message.askConfirmation) {
                  @if (message.confirmedAt; as at) {
                    <p class="small">
                      {{ i18n.t('crewMessages.confirmedAt', { time: when(at) }) }}
                    </p>
                  } @else if (sentHere().has(message.id)) {
                    <p class="small" role="status">{{ i18n.t('crewMessages.confirmSent') }}</p>
                  } @else if (waiting(message.id); as action) {
                    @if (action.state === 'rejected') {
                      <p class="small notice notice-error" role="alert">
                        {{ i18n.t('crewMessages.confirmRefused') }}
                      </p>
                      <button type="button" class="btn" (click)="discard(action)">
                        {{ i18n.t('crewMessages.discard') }}
                      </button>
                    } @else {
                      <p class="small" role="status">{{ i18n.t('crewMessages.confirmWaiting') }}</p>
                    }
                  } @else {
                    <button
                      type="button"
                      class="btn btn-primary confirm"
                      [disabled]="busy()"
                      (click)="confirm(message)"
                    >
                      {{ i18n.t('crewMessages.confirm') }}
                    </button>
                  }
                }
              </li>
            }
          }
        </ul>
      </section>
    }
  `,
})
export class MyCrewMessages implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly outbox = inject(Outbox);

  protected readonly messages = signal<MyCrewMessage[]>([]);
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);

  /** Confirmations still on this phone, waiting or refused, by message. */
  private readonly onPhone = computed(() => {
    const byMessage = new Map<string, OutboxAction>();
    for (const action of this.outbox.actions()) {
      const id = confirmedMessageId(action.path);
      if (id !== null) byMessage.set(id, action);
    }
    return byMessage;
  });

  /** Confirmations the server took since the messages were last read. */
  protected readonly sentHere = computed(
    () =>
      new Set(
        this.outbox
          .confirmed()
          .map((action) => confirmedMessageId(action.path))
          .filter((id): id is string => id !== null),
      ),
  );

  protected readonly shown = computed(() =>
    messagesForToday(
      this.messages(),
      localToday(this.company.timeZone()),
      new Set([...this.onPhone().keys(), ...this.sentHere()]),
    ),
  );

  constructor() {
    // Read the messages again once a confirmation left the phone: sent, or discarded after a
    // refusal. A refusal itself keeps it on the phone, so it does not read them again.
    let before = 0;
    effect(() => {
      const kept = this.onPhone().size;
      if (kept < before) void untracked(() => this.load());
      before = kept;
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.load();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
  }

  private readonly onOnline = (): void => {
    void this.outbox.sync();
  };

  async load(): Promise<void> {
    try {
      const answer = await this.api.get<{ messages: MyCrewMessage[] }>('/me/crew-messages');
      this.messages.set(answer.messages);
      this.offline.set(false);
      await this.cache.put('crewMessages', answer.messages);
    } catch {
      // Offline: the messages this phone saw last, said to be so.
      const cached = await this.cache.get<MyCrewMessage[]>('crewMessages');
      if (cached !== undefined) {
        this.messages.set(cached);
        this.offline.set(true);
      }
    }
  }

  protected textOf(message: MyCrewMessage): ShownText {
    return textFor(message, this.i18n.language());
  }

  protected waiting(id: string): OutboxAction | null {
    return this.onPhone().get(id) ?? null;
  }

  protected kindKey(message: MyCrewMessage): MessageKey {
    return `crewMessages.kind.${message.kind}`;
  }

  protected languageName(language: string): string {
    return this.i18n.t(`crewMessages.language.${language}` as MessageKey);
  }

  /** "Today", "Tomorrow", or the weekday with the date. */
  protected day(date: string): string {
    const today = localToday(this.company.timeZone());
    if (date === today) return this.i18n.t('schedule.today');
    if (date === shiftDays(today, 1)) return this.i18n.t('schedule.tomorrow');
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  protected when(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  /** The confirmation waits on the phone and goes with the worker's other actions. */
  protected async confirm(message: MyCrewMessage): Promise<void> {
    this.busy.set(true);
    try {
      await this.outbox.add(confirmationPath(message.id), { mutationId: crypto.randomUUID() });
      void this.outbox.sync();
    } finally {
      this.busy.set(false);
    }
  }

  protected async discard(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
  }
}
