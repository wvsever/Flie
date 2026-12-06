import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { ReceivedCrewMessage } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import {
  MESSAGE_LANGUAGES,
  formatMoment,
  isMessageLanguage,
  languageName,
  pickVersion,
  sortReceived,
  storeMessageLanguage,
  storedMessageLanguage,
  type MessageLanguage,
  type ShownVersion,
} from '../shared/crew-messages';
import { Icon } from '../shared/icon';
import { formatVisitDate } from '../shared/visit-format';

/**
 * Messages sent to the signed-in person's crew (BC20, ADR 0034), each shown in the person's
 * message language when the sender wrote a version in it, otherwise in the original, marked.
 * The last list seen is kept on the phone to read offline; confirming needs a connection, so
 * the time recorded is the one Flie received it.
 */
@Component({
  selector: 'flie-crew-messages',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [
    CARD_HEAD_STYLES,
    `
      .message {
        display: grid;
        gap: 0.5rem;
        padding: 0.75rem 0;
        border-top: 1px solid var(--border);
      }
      .message:first-of-type {
        border-top: 0;
        padding-top: 0;
      }
      .message p {
        margin: 0;
        overflow-wrap: anywhere;
      }
      .body {
        white-space: pre-line;
      }
      .safety {
        padding-left: 0.75rem;
        border-left: 3px solid var(--warn);
      }
      .versions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem 0.75rem;
        align-items: baseline;
      }
      .link-button {
        padding: 0;
        border: 0;
        background: none;
        color: var(--accent);
        font: inherit;
        text-decoration: underline;
        cursor: pointer;
      }
      .link-button[aria-pressed='true'] {
        color: var(--text);
        font-weight: 700;
        text-decoration: none;
      }
      .language {
        margin-top: 0.75rem;
      }
    `,
  ],
  template: `
    @if (messages().length > 0) {
      <section class="card" aria-labelledby="crew-messages-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="language" /></span>
          <h2 id="crew-messages-heading">{{ i18n.t('crewMessages.title') }}</h2>
          @if (waiting() > 0) {
            <p class="card-meta">{{ i18n.t('crewMessages.waiting', { count: waiting() }) }}</p>
          }
        </div>
        @if (offline()) {
          <p class="small muted" role="status">{{ i18n.t('crewMessages.offline') }}</p>
        }
        @if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
        }
        @for (message of messages(); track message.id) {
          <article
            class="message"
            [class.safety]="message.kind === 'safety'"
            [attr.aria-labelledby]="'crew-message-' + message.id"
          >
            <p class="small muted" [id]="'crew-message-' + message.id">
              <span
                class="badge"
                [attr.data-status]="message.kind === 'safety' ? 'pending' : null"
                >{{ i18n.t(kindKey(message)) }}</span
              >
              · {{ message.siteLabel }} · {{ day(message.date) }} · {{ message.senderName }}
            </p>
            <p class="body" [attr.lang]="show(message).version.language">
              {{ show(message).version.body }}
            </p>
            @if (show(message).version.suggested) {
              <p class="small muted">
                {{ i18n.t('crewMessages.suggestedShown', { name: message.senderName }) }}
              </p>
            }
            @if (!show(message).translated) {
              <p class="small muted">
                {{
                  i18n.t('crewMessages.untranslated', {
                    language: inline(readerLanguage()),
                    original: inline(message.originalLanguage),
                  })
                }}
              </p>
            }
            @if (message.versions.length > 1) {
              <p class="small versions">
                <span class="muted">{{ i18n.t('crewMessages.otherVersions') }}</span>
                @for (version of message.versions; track version.language) {
                  <button
                    type="button"
                    class="link-button"
                    [attr.lang]="version.language"
                    [attr.aria-pressed]="version.language === show(message).version.language"
                    (click)="open(message, version.language)"
                  >
                    {{ name(version.language) }}
                  </button>
                }
              </p>
            }
            @if (message.requiresConfirmation) {
              @if (message.confirmedAt; as at) {
                <p class="small">
                  {{
                    i18n.t('crewMessages.confirmedAt', {
                      time: moment(at),
                      language: inline(message.confirmedLanguage ?? ''),
                    })
                  }}
                </p>
              } @else {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy() || offline()"
                    (click)="confirm(message, show(message).version.language)"
                  >
                    {{ i18n.t('crewMessages.confirm') }}
                  </button>
                </div>
                @if (offline()) {
                  <p class="small muted">{{ i18n.t('crewMessages.confirmOnline') }}</p>
                }
              }
            }
          </article>
        }
        <!-- Only worth choosing when a message has another language version. -->
        @if (translated()) {
          <div class="field language">
            <label class="field-label" for="crew-message-language">{{
              i18n.t('crewMessages.showIn')
            }}</label>
            <select id="crew-message-language" (change)="chooseLanguage($any($event.target).value)">
              <option value="" [selected]="chosenLanguage() === null">
                {{ i18n.t('crewMessages.appLanguage', { language: name(i18n.language()) }) }}
              </option>
              @for (language of languages; track language) {
                <option [value]="language" [selected]="language === chosenLanguage()">
                  {{ name(language) }}
                </option>
              }
            </select>
            <p class="small muted">{{ i18n.t('crewMessages.showInHint') }}</p>
          </div>
        }
      </section>
    }
  `,
})
export class CrewMessagesCard implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);

  protected readonly languages = MESSAGE_LANGUAGES;
  private readonly list = signal<ReceivedCrewMessage[]>([]);
  protected readonly messages = computed(() => sortReceived(this.list()));
  protected readonly waiting = computed(
    () => this.list().filter((m) => m.requiresConfirmation && m.confirmedAt === null).length,
  );
  /** Whether any message has a version in another language; the picker shows only then. */
  protected readonly translated = computed(() =>
    this.list().some((message) => message.versions.length > 1),
  );
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  /** The message language chosen on this device; null follows the app's language. */
  protected readonly chosenLanguage = signal<MessageLanguage | null>(storedMessageLanguage());
  protected readonly readerLanguage = computed(() => this.chosenLanguage() ?? this.i18n.language());
  /** Versions the reader opened by hand, per message, for this visit only. */
  private readonly opened = signal<Readonly<Record<string, string>>>({});

  private readonly onOnline = (): void => {
    void this.load();
  };
  private readonly onOffline = (): void => {
    this.offline.set(true);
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

  async load(): Promise<void> {
    const cached = await this.cache.get<ReceivedCrewMessage[]>('crewMessages');
    if (cached !== undefined) this.list.set(cached);
    try {
      const fresh = await this.api.get<{ messages: ReceivedCrewMessage[] }>('/me/crew-messages');
      this.list.set(fresh.messages);
      this.offline.set(false);
      await this.cache.put('crewMessages', fresh.messages);
    } catch (error: unknown) {
      this.offline.set(error instanceof ApiError && error.status === 0);
    }
  }

  /** The version each message shows, worked out once per change of list or language. */
  private readonly shown = computed(
    () =>
      new Map(
        this.list().map((message) => [
          message.id,
          pickVersion(message, this.readerLanguage(), this.opened()[message.id] ?? null),
        ]),
      ),
  );

  protected show(message: ReceivedCrewMessage): ShownVersion {
    return (
      this.shown().get(message.id) ??
      pickVersion(message, this.readerLanguage(), this.opened()[message.id] ?? null)
    );
  }

  protected open(message: ReceivedCrewMessage, language: string): void {
    this.opened.update((opened) => ({ ...opened, [message.id]: language }));
  }

  protected chooseLanguage(value: string): void {
    const language = isMessageLanguage(value) ? value : null;
    storeMessageLanguage(language);
    this.chosenLanguage.set(language);
    this.opened.set({});
  }

  protected name(code: string): string {
    return languageName(code, this.i18n.locale());
  }

  /** A language's name inside a sentence. */
  protected inline(code: string): string {
    return languageName(code, this.i18n.locale(), true);
  }

  protected moment(iso: string): string {
    return formatMoment(iso, this.i18n.locale(), this.company.timeZone());
  }

  protected day(date: string): string {
    return formatVisitDate(date, this.i18n.locale(), { year: false });
  }

  protected kindKey(message: ReceivedCrewMessage): `crewMessages.kind.${'instruction' | 'safety'}` {
    return `crewMessages.kind.${message.kind}`;
  }

  protected async confirm(message: ReceivedCrewMessage, language: string): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      const updated = await this.api.send<ReceivedCrewMessage>(
        'POST',
        `/me/crew-messages/${message.id}/confirm`,
        { language },
      );
      this.list.update((list) => list.map((m) => (m.id === updated.id ? updated : m)));
      await this.cache.put('crewMessages', this.list());
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status === 0) this.offline.set(true);
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }
}
