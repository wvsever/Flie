import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { CrewEmployers, CrewMessageKind, SentCrewMessage } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { PageKey } from '../i18n/messages';
import {
  MAX_TRANSLATIONS,
  MESSAGE_BODY_MAX,
  MESSAGE_LANGUAGES,
  confirmationCount,
  formatMoment,
  isMessageLanguage,
  languageName,
  type MessageLanguage,
} from '../shared/crew-messages';
import { browserTranslator, canSuggest, suggestTranslation } from '../shared/browser-translator';
import { localToday, shiftDays } from '../shared/today';
import { afterPaint } from '../shared/focus';
import { takeCrewMessageDraft } from '../shared/crew-message-draft';
import { formatVisitDate } from '../shared/visit-format';
import { CrewMessageSites, type MessageSites } from './crew-message-sites';
import { instructionsNote } from './instructions-note';

interface Draft {
  readonly key: number;
  readonly language: MessageLanguage;
  readonly body: string;
  /** Filled in by the browser's translator; the sender still reads and corrects it. */
  readonly suggested: boolean;
}

/** Refusals this section words itself; anything else uses the shared messages. */
const OWN_REASONS: Readonly<Record<string, PageKey>> = {
  'no-crew': 'crewMessages.error.no-crew',
  'too-many-messages': 'crewMessages.error.too-many-messages',
};

/**
 * Crew messages on the site page (BC20, ADR 0034): administrators and the site's supervisors
 * send an instruction or safety note to the crew of today or tomorrow, with versions in other
 * languages they type themselves or that the browser's built-in translator suggests on the device
 * for them to check (ADR 0034 amendment), and see who confirmed in which language. Hidden from
 * anyone the server refuses. When the day's crew includes another company's workers and the
 * site's chain records no instructions clause, the form shows the art. 31 note once before
 * sending (BC26, ADR 0047 amendment of 7 December 2026); it never blocks the message. The same
 * message can go to the crews of further sites (ADR 0034 amendment of 2 January 2027): each site
 * gets a message of its own, and one that could not be sent stays ticked for another try.
 */
@Component({
  selector: 'flie-site-crew-messages',
  imports: [CrewMessageSites, RouterLink],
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
    .message {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }
    .message:first-child {
      border-top: 0;
    }
    .message p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .body {
      white-space: pre-line;
    }
    .recipients {
      display: grid;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .translation {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem;
      border-radius: 8px;
      background: var(--surface-2);
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
    }
  `,
  template: `
    @if (allowed()) {
      <section class="card" aria-labelledby="site-messages-heading">
        <h2 id="site-messages-heading">{{ i18n.t('crewMessages.siteTitle') }}</h2>
        <p class="muted small">{{ i18n.t('crewMessages.intro') }}</p>
        @if (error(); as error) {
          <p class="notice notice-error" role="alert">{{ error }}</p>
        }
        @if (notice(); as notice) {
          <p class="notice" role="status">{{ notice }}</p>
        }
        @if (results().length > 0) {
          <div role="status">
            <ul class="small" data-results>
              @for (line of results(); track line) {
                <li>{{ line }}</li>
              }
            </ul>
          </div>
        }
        @if (loaded() && messages().length === 0) {
          <p class="muted">{{ i18n.t('crewMessages.none') }}</p>
        }
        <ul class="rows">
          @for (message of messages(); track message.id) {
            <li class="message">
              <p class="small muted">
                <span
                  class="badge"
                  [attr.data-status]="message.kind === 'safety' ? 'pending' : null"
                  >{{ i18n.t(kindKey(message.kind)) }}</span
                >
                · {{ day(message.date) }} · {{ message.senderName }} · {{ moment(message.sentAt) }}
              </p>
              <p class="body" [attr.lang]="message.originalLanguage">
                {{ message.versions[0]?.body }}
              </p>
              <p class="small muted">
                {{ i18n.t('crewMessages.versions', { languages: versionNames(message) }) }}
              </p>
              @if (message.requiresConfirmation) {
                <p class="small">
                  <strong>{{ i18n.t('crewMessages.confirmedCount', counted(message)) }}</strong>
                </p>
              }
              <ul class="recipients small">
                @for (recipient of message.recipients; track recipient.workerId) {
                  <li>
                    {{ recipient.workerName }} —
                    @if (!recipient.canRead) {
                      <span class="muted">{{ i18n.t('crewMessages.noLogin') }}</span>
                    } @else if (recipient.confirmedAt; as at) {
                      {{
                        i18n.t('crewMessages.readAt', {
                          time: moment(at),
                          language: inline(recipient.confirmedLanguage ?? ''),
                        })
                      }}
                    } @else if (message.requiresConfirmation) {
                      <span class="muted">{{ i18n.t('crewMessages.notYet') }}</span>
                    } @else {
                      <span class="muted">{{ i18n.t('crewMessages.sentTo') }}</span>
                    }
                  </li>
                }
              </ul>
            </li>
          }
        </ul>

        @if (older()) {
          <p class="small">
            <a [routerLink]="['/sites', siteId(), 'messages']">{{
              i18n.t('siteMessages.title')
            }}</a>
          </p>
        }
        @if (siteActive()) {
          <form class="form" (submit)="send($event)" aria-labelledby="site-messages-new">
            <h3 id="site-messages-new">{{ i18n.t('crewMessages.new') }}</h3>
            <fieldset>
              <legend class="field-label">{{ i18n.t('crewMessages.day') }}</legend>
              <label class="choice">
                <input
                  type="radio"
                  name="crew-message-day"
                  [checked]="!tomorrow()"
                  (change)="tomorrow.set(false)"
                />
                {{ i18n.t('crewMessages.today') }}
              </label>
              <label class="choice">
                <input
                  type="radio"
                  name="crew-message-day"
                  [checked]="tomorrow()"
                  (change)="tomorrow.set(true)"
                />
                {{ i18n.t('crewMessages.tomorrow') }}
              </label>
            </fieldset>
            <div class="form-row">
              <div class="field">
                <label class="field-label" for="crew-message-kind">{{
                  i18n.t('crewMessages.kind')
                }}</label>
                <select id="crew-message-kind" (change)="setKind($any($event.target).value)">
                  @for (option of kinds; track option) {
                    <option [value]="option" [selected]="option === kind()">
                      {{ i18n.t(kindKey(option)) }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="crew-message-original">{{
                  i18n.t('crewMessages.writtenIn')
                }}</label>
                <select
                  id="crew-message-original"
                  (change)="setOriginal($any($event.target).value)"
                >
                  @for (language of languages; track language) {
                    <option [value]="language" [selected]="language === original()">
                      {{ name(language) }}
                    </option>
                  }
                </select>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="crew-message-body">{{
                i18n.t('crewMessages.text')
              }}</label>
              <textarea
                id="crew-message-body"
                rows="3"
                required
                [attr.maxlength]="bodyMax"
                [attr.lang]="original()"
                [value]="body()"
                (input)="setBody($any($event.target).value)"
              ></textarea>
            </div>
            @for (draft of translations(); track draft.key; let index = $index) {
              <div class="translation">
                <div class="field">
                  <label class="field-label" [for]="'crew-translation-language-' + draft.key">{{
                    i18n.t('crewMessages.translationLanguage', { number: index + 1 })
                  }}</label>
                  <select
                    [id]="'crew-translation-language-' + draft.key"
                    (change)="updateDraft(draft.key, { language: $any($event.target).value })"
                  >
                    @for (language of languages; track language) {
                      <option [value]="language" [selected]="language === draft.language">
                        {{ name(language) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field">
                  <label class="field-label" [for]="'crew-translation-body-' + draft.key">{{
                    i18n.t('crewMessages.translationText', { language: inline(draft.language) })
                  }}</label>
                  <textarea
                    [id]="'crew-translation-body-' + draft.key"
                    rows="3"
                    required
                    [attr.maxlength]="bodyMax"
                    [attr.lang]="draft.language"
                    [value]="draft.body"
                    (input)="updateDraft(draft.key, { body: $any($event.target).value })"
                  ></textarea>
                  @if (draft.suggested) {
                    <p class="small muted">{{ i18n.t('crewMessages.suggestedNote') }}</p>
                  }
                </div>
                <div class="row-actions">
                  @if (suggestable().includes(draft.language)) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="suggesting() !== null || body().trim() === ''"
                      (click)="suggest(draft.key)"
                    >
                      {{
                        i18n.t(
                          suggesting() === draft.key
                            ? 'crewMessages.suggesting'
                            : 'crewMessages.suggest'
                        )
                      }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="
                      i18n.t('crewMessages.removeTranslationFor', {
                        language: inline(draft.language),
                      })
                    "
                    (click)="removeDraft(draft.key)"
                  >
                    {{ i18n.t('crewMessages.removeTranslation') }}
                  </button>
                </div>
              </div>
            }
            @if (problem(); as problem) {
              <p class="small notice notice-error">{{ i18n.t(problem) }}</p>
            }
            <p class="small muted">{{ i18n.t('crewMessages.translateHint') }}</p>
            <p class="small muted">{{ i18n.t('crewMessages.dutch') }}</p>
            @if (translations().length < maxTranslations) {
              <div class="row-actions">
                <button type="button" class="btn btn-secondary" (click)="addDraft()">
                  {{ i18n.t('crewMessages.addTranslation') }}
                </button>
              </div>
            }
            <flie-crew-message-sites
              [siteId]="siteId()"
              [date]="sendDay()"
              [chosen]="sites()"
              (chosenChange)="sites.set($event)"
            />
            @if (sites().has(siteId()) && instructions(); as note) {
              <p class="notice small" role="note" data-testid="instructions-note">
                {{
                  i18n.t('crewMessages.instructionsNote', {
                    count: note.workers,
                    employers: note.employers.join(', '),
                  })
                }}
              </p>
            }
            <label class="choice">
              <input
                type="checkbox"
                [checked]="requiresConfirmation()"
                (change)="requiresConfirmation.set($any($event.target).checked)"
              />
              {{ i18n.t('crewMessages.askConfirmation') }}
            </label>
            <div class="form-row">
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="
                  busy() || body().trim() === '' || problem() !== null || sites().size === 0
                "
              >
                {{ i18n.t('crewMessages.send') }}
              </button>
            </div>
          </form>
        }
      </section>
    }
  `,
})
export class SiteCrewMessages {
  readonly siteId = input.required<string>();
  readonly siteActive = input(true);
  /** Administrators also look up older messages. */
  readonly older = input(false);

  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);

  protected readonly kinds: readonly CrewMessageKind[] = ['instruction', 'safety'];
  protected readonly languages = MESSAGE_LANGUAGES;
  protected readonly bodyMax = MESSAGE_BODY_MAX;
  protected readonly maxTranslations = MAX_TRANSLATIONS;

  /** False once the server refused this person the site's messages: the section hides. */
  protected readonly allowed = signal(true);
  protected readonly loaded = signal(false);
  protected readonly messages = signal<SentCrewMessage[]>([]);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly notice = signal<string | null>(null);

  protected readonly tomorrow = signal(false);
  protected readonly kind = signal<CrewMessageKind>('instruction');
  protected readonly original = signal<MessageLanguage>(this.appLanguage());
  protected readonly body = signal('');
  protected readonly translations = signal<Draft[]>([]);
  /** On for a safety note, off for an instruction, until the sender changes it (ADR 0034 amendment). */
  protected readonly requiresConfirmation = signal(false);
  private nextKey = 1;
  private readonly translator = browserTranslator();
  /** The languages this browser can suggest a translation into, from the original's language. */
  protected readonly suggestable = signal<readonly MessageLanguage[]>([]);
  /** The draft being translated on the device. */
  protected readonly suggesting = signal<number | null>(null);
  /** The languages of the latest message on this site, offered first for a new version. */
  private readonly lastLanguages = computed<readonly MessageLanguage[]>(() =>
    (this.messages()[0]?.versions ?? [])
      .map((version) => version.language)
      .filter((language): language is MessageLanguage => isMessageLanguage(language)),
  );
  /** Where the message goes: this site, unless the sender ticks others or unticks it. */
  protected readonly sites = signal<MessageSites>(new Map());
  /** What happened per site, when the message went to others than this one. */
  protected readonly results = signal<readonly string[]>([]);
  /** One id per site, kept until that site has the message, so a second try never sends twice. */
  private readonly sendIds = new Map<string, string>();
  protected readonly sendDay = computed(() => {
    const today = localToday(this.company.timeZone());
    return this.tomorrow() ? shiftDays(today, 1) : today;
  });
  /** The crew the chosen day's message would reach, with employers; null until read or refused. */
  private readonly crew = signal<CrewEmployers | null>(null);
  /** The art. 31 note, worked out in the browser (ADR 0047 amendment of 7 December 2026). */
  protected readonly instructions = computed(() => instructionsNote(this.crew()));

  /** A language given twice, or an empty translation: shown before sending, checked again by the server. */
  protected readonly problem = computed<PageKey | null>(() => {
    const languages = [this.original(), ...this.translations().map((draft) => draft.language)];
    if (new Set(languages).size !== languages.length) return 'crewMessages.duplicateLanguage';
    if (this.translations().some((draft) => draft.body.trim() === ''))
      return 'crewMessages.emptyTranslation';
    return null;
  });

  constructor() {
    // Another page can start a message here; the sender finishes and sends it.
    const draft = takeCrewMessageDraft();
    if (draft !== null) {
      this.setKind(draft.kind ?? 'safety');
      this.tomorrow.set(draft.tomorrow);
      this.body.set(draft.body);
      if (draft.language !== undefined) this.original.set(draft.language);
      this.translations.set(
        (draft.translations ?? []).map((one) => ({ ...one, key: this.nextKey++, suggested: true })),
      );
      // The site page is long: go to the message instead of leaving the sender at its top.
      afterPaint(() => document.querySelector<HTMLElement>('#crew-message-body')?.focus());
    }
    effect(() => {
      const siteId = this.siteId();
      untracked(() => {
        this.onlyHere();
        void this.load(siteId);
      });
    });
    effect(() => {
      const siteId = this.siteId();
      const tomorrow = this.tomorrow();
      untracked(() => void this.loadCrew(siteId, tomorrow));
    });
    // Ask the browser which translations it could suggest; one without a translator offers none.
    effect(() => {
      const from = this.original();
      void Promise.all(
        MESSAGE_LANGUAGES.map(async (to) =>
          (await canSuggest(this.translator, from, to)) ? to : null,
        ),
      ).then((found) => {
        if (this.original() === from)
          this.suggestable.set(found.filter((to): to is MessageLanguage => to !== null));
      });
    });
  }

  private onlyHere(): void {
    this.sites.set(new Map([[this.siteId(), this.i18n.t('crewMessages.thisSite')]]));
  }

  private appLanguage(): MessageLanguage {
    const language = this.i18n.language();
    return isMessageLanguage(language) ? language : 'en';
  }

  private async load(siteId: string = this.siteId()): Promise<void> {
    try {
      const list = await this.api.get<{ messages: SentCrewMessage[] }>(
        `/worksites/${siteId}/crew-messages`,
      );
      this.messages.set(list.messages);
      this.loaded.set(true);
    } catch (error: unknown) {
      if (error instanceof ApiError && (error.status === 403 || error.status === 404))
        this.allowed.set(false);
    }
  }

  /** Reads the crew of the chosen day; a refusal or failure shows no note, as advice only. */
  private async loadCrew(siteId: string, tomorrow: boolean): Promise<void> {
    this.crew.set(null);
    const today = localToday(this.company.timeZone());
    const date = tomorrow ? shiftDays(today, 1) : today;
    try {
      const read = await this.api.get<CrewEmployers>(
        `/worksites/${siteId}/crew-messages/crew?date=${date}`,
      );
      if (this.siteId() === siteId && this.tomorrow() === tomorrow) this.crew.set(read);
    } catch {
      // Nothing to say: the note is advice, and the send itself is checked by the server.
    }
  }

  protected counted(message: SentCrewMessage): { confirmed: number; total: number } {
    const readers = message.recipients.filter((recipient) => recipient.canRead);
    return confirmationCount({ recipients: readers });
  }

  protected kindKey(kind: CrewMessageKind): `crewMessages.kind.${CrewMessageKind}` {
    return `crewMessages.kind.${kind}`;
  }

  protected name(code: string): string {
    return languageName(code, this.i18n.locale());
  }

  /** A language's name inside a sentence. */
  protected inline(code: string): string {
    return languageName(code, this.i18n.locale(), true);
  }

  protected versionNames(message: SentCrewMessage): string {
    return message.versions.map((version) => this.name(version.language)).join(', ');
  }

  protected day(date: string): string {
    return formatVisitDate(date, this.i18n.locale(), { year: false });
  }

  protected moment(iso: string): string {
    return formatMoment(iso, this.i18n.locale(), this.company.timeZone());
  }

  protected setOriginal(value: string): void {
    if (isMessageLanguage(value)) this.original.set(value);
  }

  protected setKind(value: string): void {
    if (value !== 'instruction' && value !== 'safety') return;
    this.kind.set(value);
    // Only a safety note asks each person to confirm by default; the sender can still change it.
    this.requiresConfirmation.set(value === 'safety');
  }

  protected setBody(value: string): void {
    this.body.set(value);
  }

  /** Fills in a translation suggested by the browser, on the device, from the sender's tap. */
  protected async suggest(key: number): Promise<void> {
    const draft = this.translations().find((candidate) => candidate.key === key);
    if (draft === undefined) return;
    this.suggesting.set(key);
    this.error.set(null);
    try {
      const text = await suggestTranslation(
        this.translator,
        this.body(),
        this.original(),
        draft.language,
      );
      if (text === null) this.error.set(this.i18n.t('crewMessages.suggestFailed'));
      else this.updateDraft(key, { body: text, suggested: true });
    } finally {
      this.suggesting.set(null);
    }
  }

  protected addDraft(): void {
    const used = new Set([this.original(), ...this.translations().map((d) => d.language)]);
    // The languages used last on this site first, so the usual crew's languages come up at once.
    const language =
      [...this.lastLanguages(), ...MESSAGE_LANGUAGES].find((candidate) => !used.has(candidate)) ??
      'en';
    this.translations.update((list) => [
      ...list,
      { key: this.nextKey++, language, body: '', suggested: false },
    ]);
  }

  protected updateDraft(key: number, change: Partial<Omit<Draft, 'key'>>): void {
    if (change.language !== undefined && !isMessageLanguage(change.language)) return;
    this.translations.update((list) =>
      list.map((draft) => {
        if (draft.key !== key) return draft;
        const next = { ...draft, ...change };
        // A suggestion stops being one when emptied, or when its language changes under it.
        const keep =
          change.suggested ??
          (draft.suggested && next.body.trim() !== '' && next.language === draft.language);
        return { ...next, suggested: keep };
      }),
    );
  }

  protected removeDraft(key: number): void {
    this.translations.update((list) => list.filter((draft) => draft.key !== key));
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    const targets = [...this.sites()];
    if (this.problem() !== null || targets.length === 0) return;
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    this.results.set([]);
    try {
      const [first] = targets;
      if (targets.length === 1 && first?.[0] === this.siteId()) await this.sendHere();
      else await this.sendToSites(targets);
    } finally {
      this.busy.set(false);
    }
  }

  private async post(siteId: string): Promise<SentCrewMessage> {
    const id = this.sendIds.get(siteId) ?? crypto.randomUUID();
    this.sendIds.set(siteId, id);
    const sent = await this.api.send<SentCrewMessage>(
      'POST',
      `/worksites/${siteId}/crew-messages`,
      {
        id,
        date: this.sendDay(),
        kind: this.kind(),
        originalLanguage: this.original(),
        body: this.body(),
        requiresConfirmation: this.requiresConfirmation(),
        translations: this.translations().map(({ language, body, suggested }) => ({
          language,
          body,
          suggested,
        })),
      },
    );
    this.sendIds.delete(siteId);
    return sent;
  }

  private refusal(error: unknown): string {
    const own =
      error instanceof ApiError && error.reason !== null ? OWN_REASONS[error.reason] : undefined;
    return this.i18n.t(own ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'));
  }

  private clear(): void {
    this.body.set('');
    this.translations.set([]);
    this.onlyHere();
  }

  private async sendHere(): Promise<void> {
    try {
      const sent = await this.post(this.siteId());
      this.clear();
      this.notice.set(this.i18n.t('crewMessages.sentNotice', { count: sent.recipients.length }));
      await this.load();
    } catch (error: unknown) {
      this.error.set(this.refusal(error));
    }
  }

  /**
   * One site after the other. A site that got the message loses its tick; so does one where nobody
   * is planned, once another got it. The text stays as long as a site is still ticked.
   */
  private async sendToSites(targets: readonly (readonly [string, string])[]): Promise<void> {
    const lines: string[] = [];
    const left = new Map<string, string>();
    const empty = new Map<string, string>();
    for (const [id, site] of targets) {
      try {
        const sent = await this.post(id);
        lines.push(this.i18n.t('crewMessages.siteSent', { site, count: sent.recipients.length }));
      } catch (error: unknown) {
        const noCrew = error instanceof ApiError && error.reason === 'no-crew';
        (noCrew ? empty : left).set(id, site);
        lines.push(
          noCrew
            ? this.i18n.t('crewMessages.siteNobody', { site })
            : this.i18n.t('crewMessages.siteFailed', { site, reason: this.refusal(error) }),
        );
      }
    }
    this.results.set(lines);
    const sentSomewhere = left.size + empty.size < targets.length;
    if (sentSomewhere && left.size === 0) this.clear();
    else this.sites.set(sentSomewhere ? left : new Map(targets));
    if (left.size > 0) this.error.set(this.i18n.t('crewMessages.sitesLeft'));
    if (sentSomewhere) await this.load();
  }
}
