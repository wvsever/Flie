import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import type { InvitationStatus, MemberStatus, Role } from '../api/models';
import { CATALOGUES, LANGUAGES, type Language, type MessageKey } from './messages';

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
  private readonly messages = computed(() => CATALOGUES[this.language()]);

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.language();
    });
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
