/**
 * Multilingual crew messages (BC20, ADR 0034). A site instruction or safety note for the crew of
 * one site on one day, written in one language, with versions in other languages that a person
 * wrote or checked. Nothing here translates; nothing here decides anything statutory. A version
 * may be marked as suggested by the sender's browser translator and checked by the sender
 * (ADR 0034 amendment); the server only keeps that mark.
 */
import { isLocalDate, type LocalDate } from './dates';
import { isLocale, type Locale } from './company';
import { addDays } from './timesheets';

export const CREW_MESSAGE_KINDS = ['instruction', 'safety'] as const;
export type CrewMessageKind = (typeof CREW_MESSAGE_KINDS)[number];

/** The longest text of one language: a short note, not a document. */
export const MAX_BODY = 1000;
/** A message may be prepared for up to two weeks ahead, never for a day that has passed. */
export const MAX_DAYS_AHEAD = 14;
/** Workers see on Today the messages of the past week and of the next two weeks. */
export const RECENT_DAYS = 6;
/** The site page lists the messages of the last 30 days and those ahead. */
export const SITE_HISTORY_DAYS = 30;

export interface CrewMessageText {
  readonly language: Locale;
  readonly body: string;
  /** True when the sender's browser suggested this version and the sender checked it. */
  readonly suggested: boolean;
}

export interface CrewMessageDraft {
  readonly id: string;
  readonly date: LocalDate;
  readonly kind: CrewMessageKind;
  readonly originalLanguage: Locale;
  /** The original first, then the other versions by language. */
  readonly texts: readonly CrewMessageText[];
  readonly askConfirmation: boolean;
}

export type DraftProblem =
  | { readonly field: 'id'; readonly reason: 'uuid' }
  | { readonly field: 'date'; readonly reason: 'date' | 'in-the-past' | 'too-far-ahead' }
  | { readonly field: 'kind'; readonly reason: 'unknown' }
  | { readonly field: 'originalLanguage'; readonly reason: 'unsupported' }
  | { readonly field: 'askConfirmation'; readonly reason: 'boolean' }
  | {
      readonly field: 'texts';
      readonly reason: 'list' | 'unsupported' | 'duplicate-language' | 'missing-original';
    }
  | {
      readonly field: `texts.${Locale}`;
      readonly reason: 'required' | 'too-long' | 'boolean' | 'original-suggested';
    };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export const isCrewMessageKind = (value: unknown): value is CrewMessageKind =>
  typeof value === 'string' && (CREW_MESSAGE_KINDS as readonly string[]).includes(value);

/**
 * Reads a message to send from an untrusted body, for a company whose today is `today`. Texts are
 * trimmed; an empty version is an error rather than silently dropped, so what the sender saw is
 * what the crew gets.
 */
export function readCrewMessage(
  input: unknown,
  today: LocalDate,
): { ok: true; draft: CrewMessageDraft } | { ok: false; problem: DraftProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return { ok: false, problem: { field: 'id', reason: 'uuid' } };
  const date = body['date'];
  if (!isLocalDate(date)) return { ok: false, problem: { field: 'date', reason: 'date' } };
  if (date < today) return { ok: false, problem: { field: 'date', reason: 'in-the-past' } };
  if (date > addDays(today, MAX_DAYS_AHEAD))
    return { ok: false, problem: { field: 'date', reason: 'too-far-ahead' } };
  const kind = body['kind'];
  if (!isCrewMessageKind(kind)) return { ok: false, problem: { field: 'kind', reason: 'unknown' } };
  const originalLanguage = body['originalLanguage'];
  if (!isLocale(originalLanguage))
    return { ok: false, problem: { field: 'originalLanguage', reason: 'unsupported' } };
  const askConfirmation = body['askConfirmation'];
  if (typeof askConfirmation !== 'boolean')
    return { ok: false, problem: { field: 'askConfirmation', reason: 'boolean' } };
  const list = body['texts'];
  if (!Array.isArray(list) || list.length === 0)
    return { ok: false, problem: { field: 'texts', reason: 'list' } };
  const texts: CrewMessageText[] = [];
  for (const item of list as unknown[]) {
    const entry =
      typeof item === 'object' && item !== null ? (item as Readonly<Record<string, unknown>>) : {};
    const language = entry['language'];
    if (!isLocale(language))
      return { ok: false, problem: { field: 'texts', reason: 'unsupported' } };
    if (texts.some((text) => text.language === language))
      return { ok: false, problem: { field: 'texts', reason: 'duplicate-language' } };
    const text = entry['body'];
    const trimmed = typeof text === 'string' ? text.trim() : '';
    if (trimmed === '')
      return { ok: false, problem: { field: `texts.${language}`, reason: 'required' } };
    if (trimmed.length > MAX_BODY)
      return { ok: false, problem: { field: `texts.${language}`, reason: 'too-long' } };
    const suggested = entry['suggested'] ?? false;
    if (typeof suggested !== 'boolean')
      return { ok: false, problem: { field: `texts.${language}`, reason: 'boolean' } };
    texts.push({ language, body: trimmed, suggested });
  }
  const original = texts.find((text) => text.language === originalLanguage);
  if (original === undefined)
    return { ok: false, problem: { field: 'texts', reason: 'missing-original' } };
  // The original is what the sender wrote; only another language can come from a translator.
  if (original.suggested)
    return {
      ok: false,
      problem: { field: `texts.${originalLanguage}`, reason: 'original-suggested' },
    };
  const others = texts
    .filter((text) => text.language !== originalLanguage)
    .sort((a, b) => a.language.localeCompare(b.language));
  return {
    ok: true,
    draft: { id, date, kind, originalLanguage, texts: [original, ...others], askConfirmation },
  };
}

/** True when a stored message is the one a repeated request describes. */
export function sameMessage(
  a: CrewMessageDraft & { readonly worksiteId: string },
  b: CrewMessageDraft & { readonly worksiteId: string },
): boolean {
  return (
    a.id === b.id &&
    a.worksiteId === b.worksiteId &&
    a.date === b.date &&
    a.kind === b.kind &&
    a.originalLanguage === b.originalLanguage &&
    a.askConfirmation === b.askConfirmation &&
    a.texts.length === b.texts.length &&
    a.texts.every((text) =>
      b.texts.some(
        (other) =>
          other.language === text.language &&
          other.body === text.body &&
          other.suggested === text.suggested,
      ),
    )
  );
}

/**
 * The crew of a site on a day: each worker assigned there that day once, without the sender's own
 * worker record. The assignments given are already those in effect on the day.
 */
export function crewOf(
  assignments: readonly { readonly worksiteId: string; readonly workerId: string }[],
  worksiteId: string,
  senderWorkerId: string | null,
): string[] {
  const ids = new Set<string>();
  for (const assignment of assignments)
    if (assignment.worksiteId === worksiteId && assignment.workerId !== senderWorkerId)
      ids.add(assignment.workerId);
  return [...ids].sort();
}
