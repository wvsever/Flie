/**
 * Crew messages in each worker's language (BC20, ADR 0034). A message goes to the workers
 * assigned to one site on one day, in an original language with optional versions in others,
 * each typed by a person or suggested by the sender's own browser translator and checked by them
 * (ADR 0034 amendment). Pure rules only; nothing here translates.
 */
import { isLocalDate, type LocalDate } from './dates';

export const MESSAGE_KINDS = ['instruction', 'safety'] as const;
export type MessageKind = (typeof MESSAGE_KINDS)[number];

/**
 * The languages a version may be in, as ISO 639-1 codes. A fixed list, so a code is never free
 * text; the browser names each one in the reader's language.
 */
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
/** Versions besides the original. */
export const MAX_TRANSLATIONS = 5;
export const MAX_MESSAGES_PER_SITE_DAY = 20;
/** Workers and senders see messages from this many days ago onwards. */
export const MESSAGE_HISTORY_DAYS = 14;

export interface MessageVersion {
  readonly language: MessageLanguage;
  readonly body: string;
  /**
   * True when the sender's browser translator suggested this translation and the sender checked
   * it. Never true for the original, which is always what the sender wrote.
   */
  readonly suggested: boolean;
}

export interface MessageContent {
  readonly kind: MessageKind;
  readonly originalLanguage: MessageLanguage;
  readonly requiresConfirmation: boolean;
  /** The original first, then the translations in the order given. */
  readonly versions: readonly MessageVersion[];
}

export function isMessageLanguage(value: unknown): value is MessageLanguage {
  return typeof value === 'string' && (MESSAGE_LANGUAGES as readonly string[]).includes(value);
}

export function isMessageKind(value: unknown): value is MessageKind {
  return typeof value === 'string' && (MESSAGE_KINDS as readonly string[]).includes(value);
}

export type ContentRefusal =
  | { readonly field: 'kind'; readonly reason: 'unknown' }
  | { readonly field: 'originalLanguage'; readonly reason: 'unknown' }
  | { readonly field: 'requiresConfirmation'; readonly reason: 'boolean' }
  | { readonly field: 'body'; readonly reason: 'required' | 'too-long' }
  | {
      readonly field: 'translations';
      readonly reason:
        'list' | 'too-many' | 'unknown-language' | 'duplicate-language' | 'suggested-boolean';
    }
  | { readonly field: 'translations'; readonly reason: 'required' | 'too-long' };

type Body = Readonly<Record<string, unknown>>;
const asBody = (value: unknown): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : {};

/** A version's text: trimmed, required, at most MESSAGE_BODY_MAX characters. */
function readBody(
  value: unknown,
): { ok: true; body: string } | { ok: false; reason: 'required' | 'too-long' } {
  if (typeof value !== 'string' || value.trim() === '') return { ok: false, reason: 'required' };
  const body = value.trim();
  return body.length > MESSAGE_BODY_MAX ? { ok: false, reason: 'too-long' } : { ok: true, body };
}

/**
 * Reads a message's content from a request body: `kind`, `originalLanguage`, `body`,
 * `requiresConfirmation` and `translations`, a list of `{ language, body }`. Each language
 * appears once, the original's included.
 */
export function readMessageContent(
  input: unknown,
):
  | { readonly ok: true; readonly content: MessageContent }
  | { readonly ok: false; readonly refusal: ContentRefusal } {
  const body = asBody(input);
  const kind = body['kind'];
  if (!isMessageKind(kind)) return { ok: false, refusal: { field: 'kind', reason: 'unknown' } };
  const originalLanguage = body['originalLanguage'];
  if (!isMessageLanguage(originalLanguage))
    return { ok: false, refusal: { field: 'originalLanguage', reason: 'unknown' } };
  const requiresConfirmation = body['requiresConfirmation'];
  if (typeof requiresConfirmation !== 'boolean')
    return { ok: false, refusal: { field: 'requiresConfirmation', reason: 'boolean' } };
  const original = readBody(body['body']);
  if (!original.ok) return { ok: false, refusal: { field: 'body', reason: original.reason } };

  const raw = body['translations'] ?? [];
  if (!Array.isArray(raw)) return { ok: false, refusal: { field: 'translations', reason: 'list' } };
  if (raw.length > MAX_TRANSLATIONS)
    return { ok: false, refusal: { field: 'translations', reason: 'too-many' } };
  const versions: MessageVersion[] = [
    { language: originalLanguage, body: original.body, suggested: false },
  ];
  for (const item of raw as readonly unknown[]) {
    const translation = asBody(item);
    const language = translation['language'];
    if (!isMessageLanguage(language))
      return { ok: false, refusal: { field: 'translations', reason: 'unknown-language' } };
    if (versions.some((version) => version.language === language))
      return { ok: false, refusal: { field: 'translations', reason: 'duplicate-language' } };
    const text = readBody(translation['body']);
    if (!text.ok) return { ok: false, refusal: { field: 'translations', reason: text.reason } };
    const suggested = translation['suggested'] ?? false;
    if (typeof suggested !== 'boolean')
      return { ok: false, refusal: { field: 'translations', reason: 'suggested-boolean' } };
    versions.push({ language, body: text.body, suggested });
  }
  return { ok: true, content: { kind, originalLanguage, requiresConfirmation, versions } };
}

/** Whether two contents are the same message, for answering a repeated send. */
export function sameContent(a: MessageContent, b: MessageContent): boolean {
  if (
    a.kind !== b.kind ||
    a.originalLanguage !== b.originalLanguage ||
    a.requiresConfirmation !== b.requiresConfirmation ||
    a.versions.length !== b.versions.length
  )
    return false;
  const byLanguage = new Map(b.versions.map((version) => [version.language, version]));
  return a.versions.every((version) => {
    const other = byLanguage.get(version.language);
    return other?.body === version.body && other.suggested === version.suggested;
  });
}

/** The local date `days` days after `date` (negative for before). */
export function addDays(date: LocalDate, days: number): LocalDate {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

/** A message goes to today's or tomorrow's crew. */
export function isMessageDay(value: unknown, today: LocalDate): value is LocalDate {
  return isLocalDate(value) && (value === today || value === addDays(today, 1));
}

/** The longest period an administrator looks up at once (ADR 0034 amendment of 2 January 2027). */
export const MESSAGE_PERIOD_DAYS = 92;

/** The first day whose messages are still listed on `today`. */
export function historyStart(today: LocalDate): LocalDate {
  return addDays(today, -MESSAGE_HISTORY_DAYS);
}
