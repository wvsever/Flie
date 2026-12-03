import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { LANGUAGES, type Language, type MessageKey } from '../i18n/messages';
import {
  confirmationCount,
  textFor,
  type CrewMessageKind,
  type ShownText,
  type SiteCrewMessage,
} from '../shared/crew-messages';
import { localToday, shiftDays } from '../shared/today';
import { browserTranslator, canSuggest, suggestTranslation } from '../shared/browser-translator';

/** Refusals the server explains in words of this page; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'no-crew': 'crewMessages.error.noCrew',
  'site-archived': 'crewMessages.error.siteArchived',
  'in-the-past': 'crewMessages.error.date',
  'too-far-ahead': 'crewMessages.error.date',
  'missing-original': 'crewMessages.error.original',
  required: 'crewMessages.error.original',
  'original-suggested': 'crewMessages.error.original',
};

/** As many days ahead as the server accepts. */
const DAYS_AHEAD = 14;

/**
 * A site's crew messages (BC20, ADR 0034), on the site page for administrators and the site's
 * supervisor: write a note to the crew of a day in one language, with versions in other languages
 * that a person wrote or checked, and see who confirmed reading it. Where the browser has a
 * built-in translator, it may suggest a version on the device, which the sender reads, corrects and
 * confirms before sending (ADR 0034 amendment); Flie itself translates nothing.
 */
@Component({
  selector: 'flie-site-crew-messages',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    textarea {
      width: 100%;
      padding: 0.5rem 0.75rem;
      font: inherit;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
    }
    .messages {
      display: grid;
      gap: 1rem;
      margin: 0 0 1rem;
      padding: 0;
      list-style: none;
    }
    .message + .message {
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }
    .message p {
      margin: 0;
    }
    .body {
      margin: 0.375rem 0 !important;
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    .recipients {
      margin: 0.375rem 0 0;
      padding-left: 1.25rem;
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
    }
  `,
  template: `
    <section class="card" aria-labelledby="crew-messages-heading">
      <h2 id="crew-messages-heading">{{ i18n.t('crewMessages.siteTitle') }}</h2>
      <p class="muted small">{{ i18n.t('crewMessages.siteIntro') }}</p>

      <ul class="messages">
        @for (message of messages(); track message.id) {
          @if (textOf(message); as text) {
            <li class="message">
              <p class="small muted">
                <strong>{{ i18n.t(kindKey(message.kind)) }}</strong> ·
                {{ i18n.formatLocalDate(message.date) }} ·
                {{ i18n.t('crewMessages.from', { name: message.sentByName }) }}
              </p>
              @if (text.untranslated) {
                <p class="small muted">
                  {{
                    i18n.t('crewMessages.untranslated', { language: languageName(text.language) })
                  }}
                </p>
              }
              <p class="body" [attr.lang]="text.language">{{ text.body }}</p>
              @if (text.suggested) {
                <p class="small muted">
                  {{ i18n.t('crewMessages.suggestedShown', { name: message.sentByName }) }}
                </p>
              }
              <p class="small muted">
                {{ i18n.t('crewMessages.versions', { languages: versions(message) }) }}
              </p>
              @if (message.askConfirmation) {
                @if (counts(message); as count) {
                  <p class="small">
                    <strong>{{
                      i18n.t('crewMessages.confirmedCount', {
                        confirmed: count.confirmed,
                        total: count.reachable,
                      })
                    }}</strong>
                  </p>
                }
              }
              <ul class="recipients small">
                @for (recipient of message.recipients; track recipient.workerId) {
                  <li>
                    {{ recipient.workerName }}:
                    @if (!recipient.hasSignIn) {
                      {{ i18n.t('crewMessages.noSignIn') }}
                    } @else if (recipient.confirmedAt; as at) {
                      {{ i18n.t('crewMessages.recipientConfirmed', { time: when(at) }) }}
                    } @else if (message.askConfirmation) {
                      {{ i18n.t('crewMessages.recipientWaiting') }}
                    } @else {
                      {{ i18n.t('crewMessages.recipientSent') }}
                    }
                  </li>
                }
              </ul>
            </li>
          }
        } @empty {
          <li class="muted">{{ i18n.t('crewMessages.none') }}</li>
        }
      </ul>

      @if (siteActive()) {
        <form class="form" (submit)="send($event)">
          <h3 class="small">{{ i18n.t('crewMessages.write') }}</h3>
          <div class="form-row">
            <div class="field">
              <label class="field-label" for="crew-message-date">{{
                i18n.t('crewMessages.date')
              }}</label>
              <input
                id="crew-message-date"
                type="date"
                required
                [min]="today()"
                [max]="lastDay()"
                [value]="date()"
                (input)="edit(date, $any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="crew-message-kind">{{
                i18n.t('crewMessages.kind')
              }}</label>
              <select id="crew-message-kind" (change)="edit(kind, $any($event.target).value)">
                @for (option of kinds; track option) {
                  <option [value]="option" [selected]="option === kind()">
                    {{ i18n.t(kindKey(option)) }}
                  </option>
                }
              </select>
            </div>
            <div class="field">
              <label class="field-label" for="crew-message-language">{{
                i18n.t('crewMessages.originalLanguage')
              }}</label>
              <select
                id="crew-message-language"
                (change)="edit(original, $any($event.target).value)"
              >
                @for (option of languages; track option) {
                  <option [value]="option" [selected]="option === original()">
                    {{ languageName(option) }}
                  </option>
                }
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="crew-message-original">{{
              i18n.t('crewMessages.originalText', { language: languageName(original()) })
            }}</label>
            <textarea
              id="crew-message-original"
              rows="3"
              maxlength="1000"
              required
              [value]="bodies()[original()]"
              (input)="setBody(original(), $any($event.target).value)"
            ></textarea>
          </div>
          <fieldset>
            <legend class="small">{{ i18n.t('crewMessages.versionsLegend') }}</legend>
            <p class="muted small">{{ i18n.t('crewMessages.versionsHint') }}</p>
            @for (language of others(); track language) {
              <div class="field">
                <label class="field-label" [for]="'crew-message-' + language">{{
                  i18n.t('crewMessages.versionText', { language: languageName(language) })
                }}</label>
                <textarea
                  [id]="'crew-message-' + language"
                  rows="3"
                  maxlength="1000"
                  [value]="bodies()[language]"
                  (input)="setBody(language, $any($event.target).value)"
                ></textarea>
                @if (suggested()[language]) {
                  <p class="small muted">{{ i18n.t('crewMessages.suggestedNote') }}</p>
                }
                @if (suggestable().includes(language)) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="suggesting() !== null || bodies()[original()].trim() === ''"
                    (click)="suggest(language)"
                  >
                    {{
                      i18n.t(
                        suggesting() === language
                          ? 'crewMessages.suggesting'
                          : 'crewMessages.suggest'
                      )
                    }}
                  </button>
                }
              </div>
            }
          </fieldset>
          @if (hasSuggestions()) {
            <label class="choice">
              <input
                type="checkbox"
                name="checkedSuggestions"
                [checked]="checked()"
                (change)="edit(checked, $any($event.target).checked)"
              />
              <span>{{ i18n.t('crewMessages.checkSuggested') }}</span>
            </label>
          }
          <label class="choice">
            <input
              type="checkbox"
              name="askConfirmation"
              [checked]="ask()"
              (change)="edit(ask, $any($event.target).checked)"
            />
            <span>{{ i18n.t('crewMessages.ask') }}</span>
          </label>
          <p class="muted small">{{ i18n.t('crewMessages.recipientsHint') }}</p>
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('crewMessages.send') }}
          </button>
        </form>
      }
      @if (notice(); as notice) {
        <p
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
    </section>
  `,
})
export class SiteCrewMessages implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  readonly siteId = input.required<string>();
  readonly siteActive = input(true);

  protected readonly kinds: readonly CrewMessageKind[] = ['instruction', 'safety'];
  protected readonly languages = LANGUAGES;
  protected readonly messages = signal<SiteCrewMessage[]>([]);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly lastDay = computed(() => shiftDays(this.today(), DAYS_AHEAD));
  protected readonly date = signal('');
  protected readonly kind = signal<CrewMessageKind>('instruction');
  protected readonly original = signal<Language>(this.i18n.language());
  protected readonly bodies = signal<Record<Language, string>>({ en: '', nl: '', fr: '' });
  protected readonly ask = signal(true);
  protected readonly others = computed(() =>
    LANGUAGES.filter((language) => language !== this.original()),
  );
  /** Versions the browser's translator filled in, until the sender empties them. */
  protected readonly suggested = signal<Record<Language, boolean>>({
    en: false,
    nl: false,
    fr: false,
  });
  /** The languages this browser can suggest a version in, from the original's language. */
  protected readonly suggestable = signal<readonly Language[]>([]);
  protected readonly suggesting = signal<Language | null>(null);
  /** The sender read the suggested versions; asked again whenever the text changes. */
  protected readonly checked = signal(false);
  protected readonly hasSuggestions = computed(() =>
    this.others().some(
      (language) => this.suggested()[language] && this.bodies()[language].trim() !== '',
    ),
  );
  private readonly translator = browserTranslator();
  /**
   * The id of the message being sent, kept until it is sent so a retry after a lost answer is a
   * replay; any change to the message makes it a new one.
   */
  private sendingId: string | null = null;

  constructor() {
    // Ask the browser which versions it could suggest; a browser without a translator offers none.
    effect(() => {
      const from = this.original();
      const others = this.others();
      void Promise.all(
        others.map(async (to) => ((await canSuggest(this.translator, from, to)) ? to : null)),
      ).then((found) => {
        if (this.original() === from)
          this.suggestable.set(found.filter((to): to is Language => to !== null));
      });
    });
  }

  ngOnInit(): void {
    this.date.set(this.today());
    void this.load();
  }

  async load(): Promise<void> {
    try {
      const answer = await this.api.get<{ messages: SiteCrewMessage[] }>(
        `/worksites/${this.siteId()}/crew-messages`,
      );
      this.messages.set(answer.messages);
    } catch (error: unknown) {
      this.notice.set({ text: this.failure(error), error: true });
    }
  }

  protected edit<T>(field: { set(value: T): void }, value: T): void {
    field.set(value);
    this.sendingId = null;
  }

  protected setBody(language: Language, value: string): void {
    this.bodies.update((current) => ({ ...current, [language]: value }));
    if (value.trim() === '')
      this.suggested.update((current) => ({ ...current, [language]: false }));
    // A changed text, original or version, has to be checked again.
    this.checked.set(false);
    this.sendingId = null;
  }

  /** Fills in a version suggested by the browser, on the device, from the sender's tap. */
  protected async suggest(language: Language): Promise<void> {
    const from = this.original();
    this.suggesting.set(language);
    this.notice.set(null);
    try {
      const text = await suggestTranslation(this.translator, this.bodies()[from], from, language);
      if (text === null) {
        this.notice.set({ text: this.i18n.t('crewMessages.suggestFailed'), error: true });
        return;
      }
      this.setBody(language, text);
      this.suggested.update((current) => ({ ...current, [language]: true }));
    } finally {
      this.suggesting.set(null);
    }
  }

  protected textOf(message: SiteCrewMessage): ShownText {
    return textFor(message, this.i18n.language());
  }

  protected counts(message: SiteCrewMessage): ReturnType<typeof confirmationCount> {
    return confirmationCount(message);
  }

  protected versions(message: SiteCrewMessage): string {
    return message.texts.map((text) => this.languageName(text.language)).join(', ');
  }

  protected kindKey(kind: CrewMessageKind): MessageKey {
    return `crewMessages.kind.${kind}`;
  }

  protected languageName(language: string): string {
    return this.i18n.t(`crewMessages.language.${language}` as MessageKey);
  }

  protected when(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    const bodies = this.bodies();
    const original = this.original();
    if (bodies[original].trim() === '') {
      this.notice.set({ text: this.i18n.t('crewMessages.error.original'), error: true });
      return;
    }
    if (this.hasSuggestions() && !this.checked()) {
      this.notice.set({ text: this.i18n.t('crewMessages.error.checkSuggested'), error: true });
      return;
    }
    // Only the versions a person filled in or checked; the original is always the sender's own.
    const suggested = this.suggested();
    const texts = [original, ...this.others()]
      .filter((language) => bodies[language].trim() !== '')
      .map((language) => ({
        language,
        body: bodies[language],
        suggested: language !== original && suggested[language],
      }));
    this.sendingId ??= crypto.randomUUID();
    this.busy.set(true);
    this.notice.set(null);
    try {
      const sent = await this.api.send<{ recipients: number }>(
        'POST',
        `/worksites/${this.siteId()}/crew-messages`,
        {
          id: this.sendingId,
          date: this.date(),
          kind: this.kind(),
          originalLanguage: original,
          askConfirmation: this.ask(),
          texts,
        },
      );
      this.sendingId = null;
      this.bodies.set({ en: '', nl: '', fr: '' });
      this.suggested.set({ en: false, nl: false, fr: false });
      this.checked.set(false);
      this.notice.set({
        text: this.i18n.t('crewMessages.sent', { count: sent.recipients }),
        error: false,
      });
      await this.load();
    } catch (error: unknown) {
      this.notice.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  private failure(error: unknown): string {
    if (error instanceof ApiError) {
      const known = REFUSALS[error.reason ?? ''];
      return this.i18n.t(known ?? error.messageKey());
    }
    return this.i18n.t('error.generic');
  }
}
