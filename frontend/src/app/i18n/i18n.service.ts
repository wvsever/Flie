import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import type { InvitationStatus, MemberStatus, RecordState, Role, SiteRole } from '../api/models';
import {
  ENGLISH,
  LANGUAGES,
  loadCatalogue,
  loadPages,
  preloadedPages,
  type CoreMessages,
  type Language,
  type MessageKey,
  type PageMessages,
} from './messages';

const STORAGE_KEY = 'flie.language';

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}

/** Runtime translation with signals, so switching language needs no reload. */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);
  /** The member's explicit choice on this device, if any. */
  private readonly chosen = signal<Language | null>(readStoredLanguage());
  /** The company default, applied when the member has not chosen. */
  private readonly companyDefault = signal<Language>('en');

  readonly language = computed<Language>(() => this.chosen() ?? this.companyDefault());
  /** Core catalogues loaded so far. Until a language arrives, English is shown. */
  private readonly cores = signal<Partial<Record<Language, CoreMessages>>>({ en: ENGLISH });
  /** Page catalogues loaded so far; they load once a signed-in page is about to open. */
  private readonly pages = signal<Partial<Record<Language, PageMessages>>>(preloadedPages());
  private readonly pagesWanted = signal(false);
  /** Every key the active language can show, falling back to English per key. */
  private readonly table = computed<Partial<Record<MessageKey, string>>>(() => {
    const language = this.language();
    return {
      ...ENGLISH,
      ...this.pages().en,
      ...this.cores()[language],
      ...this.pages()[language],
    };
  });
  private readonly inFlight = new Map<string, Promise<void>>();
  private pending: Promise<void> = Promise.resolve();

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      const jobs = [this.loadCore(language)];
      if (this.pagesWanted())
        jobs.push(this.loadPageMessages('en'), this.loadPageMessages(language));
      this.pending = Promise.all(jobs).then(() => undefined);
    });
  }

  /** Resolves when the active language's messages are available. */
  ready(): Promise<void> {
    return this.pending;
  }

  /** Loads the signed-in pages' messages (English as fallback and the active language); false when the
   * active language's did not arrive. */
  async loadPages(): Promise<boolean> {
    this.pagesWanted.set(true);
    const language = this.language();
    await Promise.all([this.loadPageMessages('en'), this.loadPageMessages(language)]);
    return language in this.pages();
  }

  private loadCore(language: Language): Promise<void> {
    if (this.cores()[language] !== undefined) return Promise.resolve();
    return this.once(`core:${language}`, async () => {
      const messages = await loadCatalogue(language);
      this.cores.update((current) => ({ ...current, [language]: messages }));
    });
  }

  private loadPageMessages(language: Language): Promise<void> {
    if (this.pages()[language] !== undefined) return Promise.resolve();
    return this.once(`pages:${language}`, async () => {
      const messages = await loadPages(language);
      this.pages.update((current) => ({ ...current, [language]: messages }));
    });
  }

  /** Runs a load at most once at a time; a failure (offline, not cached) leaves the fallback in use. */
  private once(key: string, load: () => Promise<void>): Promise<void> {
    const running = this.inFlight.get(key);
    if (running !== undefined) return running;
    const job = load()
      .catch(() => undefined)
      .finally(() => this.inFlight.delete(key));
    this.inFlight.set(key, job);
    return job;
  }

  setCompanyDefault(language: string): void {
    if (isLanguage(language)) this.companyDefault.set(language);
  }

  choose(language: Language): void {
    this.chosen.set(language);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit.
    }
  }

  t(key: MessageKey, params: Readonly<Record<string, string | number>> = {}): string {
    // A key whose page messages have not loaded yet shows as the key, never as an error.
    const text = this.table()[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name: string) => {
      const value = params[name];
      return value === undefined ? match : String(value);
    });
  }

  role(role: Role): string {
    return this.t(`role.${role}`);
  }

  siteRole(role: SiteRole): string {
    return this.t(`siteRole.${role}`);
  }

  recordState(state: RecordState): string {
    return this.t(`state.${state}`);
  }

  /** A short local date, e.g. 5 Jan 2026, for a YYYY-MM-DD value. */
  formatLocalDate(date: string): string {
    const [year, month, day] = date.split('-').map(Number);
    return new Intl.DateTimeFormat(this.locale(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1)));
  }

  memberStatus(status: MemberStatus): string {
    return this.t(`status.${status}`);
  }

  invitationStatus(status: InvitationStatus): string {
    return this.t(`invitation.${status}`);
  }

  formatDate(iso: string | Date, timeZone: string, style: 'long' | 'short' = 'long'): string {
    const date = typeof iso === 'string' ? new Date(iso) : iso;
    const options: Intl.DateTimeFormatOptions =
      style === 'long'
        ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
        : { day: 'numeric', month: 'short' };
    return new Intl.DateTimeFormat(this.locale(), { ...options, timeZone }).format(date);
  }

  /** Belgian conventions for Dutch and French; English stays generic. */
  locale(): string {
    return { en: 'en-GB', nl: 'nl-BE', fr: 'fr-BE' }[this.language()];
  }
}

function readStoredLanguage(): Language | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}
