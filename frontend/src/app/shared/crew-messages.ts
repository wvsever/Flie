/**
 * Crew messages on the phone (BC20, ADR 0034). The server sends every version; the phone picks
 * the one in the reader's message language, a choice kept only on this device.
 */
import type { CrewMessageVersion, ReceivedCrewMessage } from '../api/models';

/** The same fixed list the server accepts, in the order the sender's menu offers them. */
export const MESSAGE_LANGUAGES = [
  'nl',
  'fr',
  'de',
  'en',
  'pl',
  'ro',
  'pt',
  'es',
  'it',
  'bg',
  'tr',
  'uk',
] as const;
export type MessageLanguage = (typeof MESSAGE_LANGUAGES)[number];

export const MESSAGE_BODY_MAX = 1000;
export const MAX_TRANSLATIONS = 5;

const STORAGE_KEY = 'flie.messageLanguage';

export function isMessageLanguage(value: unknown): value is MessageLanguage {
  return typeof value === 'string' && (MESSAGE_LANGUAGES as readonly string[]).includes(value);
}

/** The language messages are shown in on this device, or null to follow the app's language. */
export function storedMessageLanguage(): MessageLanguage | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isMessageLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** Remembers the choice on this device only; null follows the app's language again. */
export function storeMessageLanguage(language: MessageLanguage | null): void {
  try {
    if (language === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage refused: the choice lasts until the page reloads.
  }
}

export interface ShownVersion {
  readonly version: CrewMessageVersion;
  /** False when no version is in the reader's language and the original is shown instead. */
  readonly translated: boolean;
}

/**
 * The version to show a reader: theirs when there is one, otherwise the original. `chosen` is a
 * version the reader opened by hand, which wins while it exists.
 */
export function pickVersion(
  message: Pick<ReceivedCrewMessage, 'versions' | 'originalLanguage'>,
  readerLanguage: string,
  chosen: string | null = null,
): ShownVersion {
  const find = (language: string | null): CrewMessageVersion | undefined =>
    language === null ? undefined : message.versions.find((v) => v.language === language);
  const picked = find(chosen);
  if (picked !== undefined) return { version: picked, translated: true };
  const own = find(readerLanguage);
  if (own !== undefined) return { version: own, translated: true };
  const original = find(message.originalLanguage) ??
    message.versions[0] ?? { language: message.originalLanguage, body: '' };
  return { version: original, translated: false };
}

/**
 * A language's name in the reader's locale, from the browser; the code when it has none. On its
 * own (a menu, a button) it starts with a capital; in a sentence it is written as the locale
 * writes it, so French says « en français ».
 */
export function languageName(code: string, locale: string, inSentence = false): string {
  try {
    const name = new Intl.DisplayNames([locale], { type: 'language' }).of(code);
    if (name === undefined || name === code) return code;
    return inSentence ? name : name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
  } catch {
    return code;
  }
}

/** Messages still waiting for the reader's confirmation first, then the newest first. */
export function sortReceived(messages: readonly ReceivedCrewMessage[]): ReceivedCrewMessage[] {
  const waiting = (m: ReceivedCrewMessage): number =>
    m.requiresConfirmation && m.confirmedAt === null ? 0 : 1;
  return [...messages].sort(
    (a, b) =>
      waiting(a) - waiting(b) ||
      (a.date === b.date ? b.sentAt.localeCompare(a.sentAt) : b.date.localeCompare(a.date)),
  );
}

/** How many of the recipients who were asked have confirmed. */
export function confirmationCount(message: {
  readonly recipients: readonly { readonly confirmedAt: string | null }[];
}): { readonly confirmed: number; readonly total: number } {
  return {
    confirmed: message.recipients.filter((r) => r.confirmedAt !== null).length,
    total: message.recipients.length,
  };
}

/** A day and time, e.g. "3 Dec, 09:12", in the company's time zone. */
export function formatMoment(iso: string, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(new Date(iso));
}
