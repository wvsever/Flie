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

/**
 * The cold and heat tick list (BC37, ADR 0051 amendment): the measures the Code of well-being at
 * work names, book V, title 1 (arts. V.1-4, V.1-6, V.1-11 and V.1-12), by the day's mark. A tick
 * says a measure was taken; no tick says nothing. Flie measures nothing and knows no temperature.
 */
export const DAY_MEASURES = {
  cold: ['heating', 'heating-on', 'clothing', 'warm-drinks', 'less-exposure'],
  hot: ['cool-drinks', 'rest', 'sun-shelter', 'sun-gear', 'clothing', 'lighter-work'],
} as const;
export type DayMark = keyof typeof DAY_MEASURES;
export type DayMeasure = (typeof DAY_MEASURES)[DayMark][number];

export interface DayMeasures {
  readonly dayMark: DayMark | null;
  /** In the list's order; empty without a mark. */
  readonly measures: readonly DayMeasure[];
}
export const NO_MEASURES: DayMeasures = { dayMark: null, measures: [] };

export interface DiaryContent extends DayMeasures {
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

const isDayMark = (value: unknown): value is DayMark => value === 'cold' || value === 'hot';

/** The mark and its ticks; null when they are not a known mark with measures from its own list. */
function readMeasures(mark: unknown, ticked: unknown): DayMeasures | null {
  if (!Array.isArray(ticked)) return null;
  const chosen = new Set<unknown>(ticked);
  if (mark === null) return chosen.size === 0 ? NO_MEASURES : null;
  if (!isDayMark(mark)) return null;
  const measures = (DAY_MEASURES[mark] as readonly DayMeasure[]).filter((one) => chosen.has(one));
  return measures.length === chosen.size ? { dayMark: mark, measures } : null;
}

/**
 * Reads the entry from a request; the note is trimmed at both ends. A body without `dayMark`, from
 * a page that does not show the tick list, keeps the `current` mark and measures.
 */
export function readDiaryContent(
  body: Readonly<Record<string, unknown>>,
  current: DayMeasures = NO_MEASURES,
): { ok: true; content: DiaryContent } | { ok: false; refusal: DiaryRefusal } {
  const weather = body['weather'] ?? null;
  if (weather !== null && !isDiaryWeather(weather))
    return { ok: false, refusal: { field: 'weather', reason: 'unknown' } };
  const raw = body['note'] ?? '';
  if (typeof raw !== 'string') return { ok: false, refusal: { field: 'note', reason: 'text' } };
  const note = raw.trim();
  if (note.length > DIARY_NOTE_MAX)
    return { ok: false, refusal: { field: 'note', reason: 'too-long' } };
  const kept = body['dayMark'] === undefined;
  const day = readMeasures(
    kept ? current.dayMark : body['dayMark'],
    kept ? current.measures : (body['measures'] ?? []),
  );
  if (day === null) return { ok: false, refusal: { field: 'measures', reason: 'unknown' } };
  return {
    ok: true,
    content: { weather, note, dayMark: day.dayMark, measures: day.measures },
  };
}

export const sameDiaryContent = (a: DiaryContent, b: DiaryContent): boolean =>
  a.weather === b.weather &&
  a.note === b.note &&
  a.dayMark === b.dayMark &&
  a.measures.join() === b.measures.join();

export const isEmptyDiary = (content: DiaryContent): boolean =>
  content.weather === null && content.note === '' && content.dayMark === null;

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
