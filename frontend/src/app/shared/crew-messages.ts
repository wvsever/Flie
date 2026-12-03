/**
 * Crew messages (BC20, ADR 0034): what the API sends, and which version a reader sees. The phone
 * picks the version, so switching language shows another one at once, also offline. Nothing here
 * translates: a language without a version shows the original, marked as such, and a version the
 * sender's browser suggested is shown with that said.
 */
import type { Language } from '../i18n/messages';

export type CrewMessageKind = 'instruction' | 'safety';

export interface CrewMessageText {
  readonly language: Language;
  readonly body: string;
  /**
   * True when the sender's browser translator suggested this version and the sender checked it
   * (ADR 0034 amendment). Absent in lists cached before the amendment.
   */
  readonly suggested?: boolean;
}

export interface CrewMessage {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
  readonly kind: CrewMessageKind;
  readonly originalLanguage: Language;
  /** The original first. */
  readonly texts: readonly CrewMessageText[];
  readonly askConfirmation: boolean;
  readonly sentByName: string;
  readonly sentAt: string;
}

export interface MyCrewMessage extends CrewMessage {
  readonly confirmedAt: string | null;
}

export interface CrewMessageRecipient {
  readonly workerId: string;
  readonly workerName: string;
  readonly hasSignIn: boolean;
  readonly confirmedAt: string | null;
}

export interface SiteCrewMessage extends CrewMessage {
  readonly recipients: readonly CrewMessageRecipient[];
}

export interface ShownText {
  readonly language: Language;
  readonly body: string;
  /** True when the reader's language has no version and the original is shown instead. */
  readonly untranslated: boolean;
  /** True when this version was suggested by a translator and checked by the sender. */
  readonly suggested: boolean;
  /** The original, when a version in the reader's language is shown instead of it. */
  readonly original: CrewMessageText | null;
}

/** The version in the reader's language, or the original marked as untranslated. */
export function textFor(message: CrewMessage, language: Language): ShownText {
  const original = message.texts.find((text) => text.language === message.originalLanguage) ??
    message.texts[0] ?? { language: message.originalLanguage, body: '' };
  const own = message.texts.find((text) => text.language === language);
  if (own === undefined)
    return {
      language: original.language,
      body: original.body,
      untranslated: true,
      suggested: false,
      original: null,
    };
  return {
    language: own.language,
    body: own.body,
    untranslated: false,
    suggested: own.suggested === true && own.language !== original.language,
    original: own.language === original.language ? null : original,
  };
}

/**
 * What Today shows: today's and coming messages, and earlier ones still waiting for this worker's
 * confirmation. Coming days last, the soonest first; unconfirmed earlier ones before today's.
 */
export function messagesForToday(
  messages: readonly MyCrewMessage[],
  today: string,
  confirmedHere: ReadonlySet<string> = new Set(),
): MyCrewMessage[] {
  const open = (message: MyCrewMessage): boolean =>
    message.askConfirmation && message.confirmedAt === null && !confirmedHere.has(message.id);
  return messages
    .filter((message) => message.date >= today || open(message))
    .sort((a, b) =>
      a.date === b.date ? b.sentAt.localeCompare(a.sentAt) : a.date.localeCompare(b.date),
    );
}

/** How many of the workers who can read a message in Flie confirmed it. */
export function confirmationCount(message: SiteCrewMessage): {
  readonly confirmed: number;
  readonly reachable: number;
} {
  const reachable = message.recipients.filter((recipient) => recipient.hasSignIn);
  return {
    confirmed: reachable.filter((recipient) => recipient.confirmedAt !== null).length,
    reachable: reachable.length,
  };
}

/** The path a confirmation is sent to, also from the outbox. */
export function confirmationPath(messageId: string): string {
  return `/crew-messages/${messageId}/confirmations`;
}

const CONFIRMATION = /^\/crew-messages\/([^/]+)\/confirmations$/;

/** The message an outbox action confirms, or null for any other action. */
export function confirmedMessageId(path: string): string | null {
  return CONFIRMATION.exec(path)?.[1] ?? null;
}
