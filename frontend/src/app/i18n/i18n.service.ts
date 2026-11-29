import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import type { InvitationStatus, MemberStatus, RecordState, Role, SiteRole } from '../api/models';
import {
  ENGLISH,
  LANGUAGES,
  loadCatalogue,
  type Language,
  type MessageKey,
  type Messages,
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
  /** Catalogues loaded so far. Until a language arrives, English is shown. */
  private readonly loaded = signal<Partial<Record<Language, Messages>>>({ en: ENGLISH });
  private readonly messages = computed(() => this.loaded()[this.language()] ?? ENGLISH);
  private pending: Promise<void> = Promise.resolve();

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      if (this.loaded()[language] === undefined) this.pending = this.load(language);
    });
  }

  /** Resolves when the active language's messages are available. */
  ready(): Promise<void> {
    return this.pending;
  }

  private async load(language: Language): Promise<void> {
    try {
      const messages = await loadCatalogue(language);
      this.loaded.update((current) => ({ ...current, [language]: messages }));
    } catch {
      // Offline before the catalogue was cached: English stays in use.
    }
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
    return this.messages()[key].replace(/\{(\w+)\}/g, (match, name: string) => {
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
