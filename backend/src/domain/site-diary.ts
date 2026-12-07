/**
 * The site diary (BC7 first slice, ADR 0051). A day's diary for a site is assembled in the
 * browser from records Flie already keeps; the server stores only the day's weather, picked from
 * a fixed list, and a short note, and serves the day's time sessions at the site. Pure rules
 * only: advice, never a block and never a legal record.
 */
import { addDays } from './timesheets';
import { isLocalDate, type LocalDate } from './dates';
import type { Session } from './time';

export const DIARY_WEATHER = ['dry', 'rain', 'wind', 'frost', 'snow', 'heat'] as const;
export type DiaryWeather = (typeof DIARY_WEATHER)[number];

export const DIARY_NOTE_MAX = 1000;
/**
 * An entry may be written for today and the six days before it. Later, the diary still shows
 * the day but takes no new entry, so a note is written while the day is remembered; the time
 * Flie received it is always shown with it.
 */
export const DIARY_WRITE_DAYS = 7;

export interface DiaryContent {
  readonly weather: DiaryWeather | null;
  readonly note: string;
}

export type DiaryRefusal = { readonly field: string; readonly reason: string };

export const isDiaryWeather = (value: unknown): value is DiaryWeather =>
  typeof value === 'string' && (DIARY_WEATHER as readonly string[]).includes(value);

/** A day the diary can show: a real date, not after today. */
export function isDiaryDay(value: unknown, today: LocalDate): value is LocalDate {
  return isLocalDate(value) && value <= today;
}

/** Whether an entry may still be written for a day: today or the six days before. */
export function isWritableDay(day: LocalDate, today: LocalDate): boolean {
  return day <= today && day >= addDays(today, 1 - DIARY_WRITE_DAYS);
}

/** Reads the weather and note from a request; the note is trimmed at both ends. */
export function readDiaryContent(
  body: Readonly<Record<string, unknown>>,
): { ok: true; content: DiaryContent } | { ok: false; refusal: DiaryRefusal } {
  const weather = body['weather'] ?? null;
  if (weather !== null && !isDiaryWeather(weather))
    return { ok: false, refusal: { field: 'weather', reason: 'unknown' } };
  const raw = body['note'] ?? '';
  if (typeof raw !== 'string') return { ok: false, refusal: { field: 'note', reason: 'text' } };
  const note = raw.trim();
  if (note.length > DIARY_NOTE_MAX)
    return { ok: false, refusal: { field: 'note', reason: 'too-long' } };
  return { ok: true, content: { weather, note } };
}

export const sameDiaryContent = (a: DiaryContent, b: DiaryContent): boolean =>
  a.weather === b.weather && a.note === b.note;

export const isEmptyDiary = (content: DiaryContent): boolean =>
  content.weather === null && content.note === '';

/** A time session with the worker it belongs to and the site it was recorded at. */
export interface WorkerSession extends Session {
  readonly workerId: string;
}

/**
 * The sessions at one site that started within [fromIso, toIso): the day's sessions, as the
 * weekly review attributes them, a session belonging to the day it started.
 */
export function sessionsAtSite(
  sessions: readonly WorkerSession[],
  worksiteId: string,
  fromIso: string,
  toIso: string,
): WorkerSession[] {
  return sessions
    .filter(
      (session) =>
        session.worksiteId === worksiteId &&
        session.startedAt >= fromIso &&
        session.startedAt < toIso,
    )
    .sort((a, b) =>
      a.startedAt === b.startedAt
        ? a.workerId.localeCompare(b.workerId)
        : a.startedAt.localeCompare(b.startedAt),
    );
}
