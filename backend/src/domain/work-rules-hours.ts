/**
 * The hours the company's work rules state, from a date (BC41, ADR 0063). Since 1 June 2026 the
 * work rules may state a framework instead of fixed hours: the days of the week, a daily window,
 * minimum and maximum daily hours, and normal and maximum weekly hours (Work Rules Act, art. 6,
 * § 1, 1°, as replaced by the Act of 18 May 2026, art. 2). A company setting, never a fact about
 * one person. The browser checks planned shifts against it and shows notes; nothing reads it to
 * refuse a shift, a publication or a time record.
 */
import { isLocalDate } from './dates';

/** The hours of one weekday that differ from the general window (a shorter Friday, for example). */
export interface DayWindow {
  readonly day: number;
  readonly windowStart: string;
  readonly windowEnd: string;
}

/** The framework the work rules state. Fixed hours are a framework with one window. */
export interface WorkRulesFramework {
  /** ISO weekdays, 1 Monday to 7 Sunday, ascending and without repeats. */
  readonly days: readonly number[];
  /** The daily window, HH:MM in the company's time zone; the end is after the start. */
  readonly windowStart: string;
  readonly windowEnd: string;
  /** Days with another window, ascending; empty when every day has the general one. */
  readonly dayWindows: readonly DayWindow[];
  readonly minDailyMinutes: number | null;
  readonly maxDailyMinutes: number | null;
  readonly normalWeeklyMinutes: number | null;
  readonly maxWeeklyMinutes: number | null;
}

export interface WorkRulesHours {
  readonly id: string;
  readonly startsOn: string;
  /** Null records that, from this date, the company states no hours in Flie. */
  readonly hours: WorkRulesFramework | null;
  /** Where the work rules are kept, as a person named it. */
  readonly reference: string | null;
}

export const MAX_DAILY_MINUTES = 24 * 60;
export const MAX_WEEKLY_MINUTES = 7 * 24 * 60;
export const MAX_REFERENCE = 160;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const CLOCK = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;

type MinutesField =
  'minDailyMinutes' | 'maxDailyMinutes' | 'normalWeeklyMinutes' | 'maxWeeklyMinutes';

export type WorkRulesProblem =
  | { readonly field: 'id'; readonly reason: 'uuid' }
  | { readonly field: 'startsOn'; readonly reason: 'date' }
  | { readonly field: 'hours'; readonly reason: 'format' }
  | { readonly field: 'days' | 'dayWindows'; readonly reason: 'format' }
  | { readonly field: 'windowStart' | 'windowEnd'; readonly reason: 'format' }
  | { readonly field: 'windowEnd'; readonly reason: 'before-start' }
  | { readonly field: MinutesField; readonly reason: 'range' }
  | { readonly field: 'maxDailyMinutes' | 'maxWeeklyMinutes'; readonly reason: 'below-minimum' }
  | { readonly field: 'reference'; readonly reason: 'format' | 'too-long' };

const record = (input: unknown): Readonly<Record<string, unknown>> | null =>
  typeof input === 'object' && input !== null && !Array.isArray(input)
    ? (input as Readonly<Record<string, unknown>>)
    : null;

function readDays(value: unknown): number[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 7) return null;
  const days: number[] = [];
  for (const day of value as unknown[]) {
    if (typeof day !== 'number' || !Number.isInteger(day) || day < 1 || day > 7) return null;
    if (days.length > 0 && day <= (days[days.length - 1] ?? 0)) return null;
    days.push(day);
  }
  return days;
}

/** One entry per day at most, ascending, only for days the work rules name; absent means none. */
function readDayWindows(value: unknown, days: readonly number[]): DayWindow[] | null {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) return null;
  const windows: DayWindow[] = [];
  for (const item of value as unknown[]) {
    const { day, windowStart, windowEnd } = record(item) ?? {};
    if (typeof day !== 'number' || !days.includes(day)) return null;
    if (day <= (windows[windows.length - 1]?.day ?? 0)) return null;
    if (typeof windowStart !== 'string' || !CLOCK.test(windowStart)) return null;
    if (typeof windowEnd !== 'string' || !CLOCK.test(windowEnd)) return null;
    if (windowEnd <= windowStart) return null;
    windows.push({ day, windowStart, windowEnd });
  }
  return windows;
}

function readMinutes(value: unknown, max: number): number | null | 'bad' {
  if (value === undefined || value === null) return null;
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= max
    ? value
    : 'bad';
}

function readFramework(
  input: unknown,
): { ok: true; hours: WorkRulesFramework } | { ok: false; problem: WorkRulesProblem } {
  const body = record(input);
  if (body === null) return { ok: false, problem: { field: 'hours', reason: 'format' } };
  const days = readDays(body['days']);
  if (days === null) return { ok: false, problem: { field: 'days', reason: 'format' } };
  const windowStart = body['windowStart'];
  if (typeof windowStart !== 'string' || !CLOCK.test(windowStart))
    return { ok: false, problem: { field: 'windowStart', reason: 'format' } };
  const windowEnd = body['windowEnd'];
  if (typeof windowEnd !== 'string' || !CLOCK.test(windowEnd))
    return { ok: false, problem: { field: 'windowEnd', reason: 'format' } };
  if (windowEnd <= windowStart)
    return { ok: false, problem: { field: 'windowEnd', reason: 'before-start' } };

  const dayWindows = readDayWindows(body['dayWindows'], days);
  if (dayWindows === null) return { ok: false, problem: { field: 'dayWindows', reason: 'format' } };

  const minutes: Partial<Record<MinutesField, number | null>> = {};
  const limits: [MinutesField, number][] = [
    ['minDailyMinutes', MAX_DAILY_MINUTES],
    ['maxDailyMinutes', MAX_DAILY_MINUTES],
    ['normalWeeklyMinutes', MAX_WEEKLY_MINUTES],
    ['maxWeeklyMinutes', MAX_WEEKLY_MINUTES],
  ];
  for (const [field, max] of limits) {
    const value = readMinutes(body[field], max);
    if (value === 'bad') return { ok: false, problem: { field, reason: 'range' } };
    minutes[field] = value;
  }
  const min = minutes.minDailyMinutes ?? null;
  const maxDay = minutes.maxDailyMinutes ?? null;
  const normal = minutes.normalWeeklyMinutes ?? null;
  const maxWeek = minutes.maxWeeklyMinutes ?? null;
  if (min !== null && maxDay !== null && maxDay < min)
    return { ok: false, problem: { field: 'maxDailyMinutes', reason: 'below-minimum' } };
  if (normal !== null && maxWeek !== null && maxWeek < normal)
    return { ok: false, problem: { field: 'maxWeeklyMinutes', reason: 'below-minimum' } };
  return {
    ok: true,
    hours: {
      days,
      windowStart,
      windowEnd,
      dayWindows,
      minDailyMinutes: min,
      maxDailyMinutes: maxDay,
      normalWeeklyMinutes: normal,
      maxWeeklyMinutes: maxWeek,
    },
  };
}

/**
 * Reads one dated value from an untrusted body. Absent or null hours record that no hours are
 * stated from this date; absent minutes mean the work rules state none.
 */
export function readWorkRulesHours(
  input: unknown,
): { ok: true; value: WorkRulesHours } | { ok: false; problem: WorkRulesProblem } {
  const body = record(input) ?? {};
  const fail = (problem: WorkRulesProblem): { ok: false; problem: WorkRulesProblem } => ({
    ok: false,
    problem,
  });
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return fail({ field: 'id', reason: 'uuid' });
  const startsOn = body['startsOn'];
  if (!isLocalDate(startsOn)) return fail({ field: 'startsOn', reason: 'date' });
  const rawHours = body['hours'] ?? null;
  let hours: WorkRulesFramework | null = null;
  if (rawHours !== null) {
    const read = readFramework(rawHours);
    if (!read.ok) return read;
    hours = read.hours;
  }
  const rawReference = body['reference'] ?? null;
  if (rawReference !== null && typeof rawReference !== 'string')
    return fail({ field: 'reference', reason: 'format' });
  const reference =
    rawReference === null || rawReference.trim() === '' ? null : rawReference.trim();
  if (reference !== null && reference.length > MAX_REFERENCE)
    return fail({ field: 'reference', reason: 'too-long' });
  return { ok: true, value: { id, startsOn, hours, reference } };
}

const dayWindowsKey = (hours: WorkRulesFramework): string =>
  hours.dayWindows.map((w) => `${String(w.day)} ${w.windowStart} ${w.windowEnd}`).join(',');

const sameHours = (a: WorkRulesFramework | null, b: WorkRulesFramework | null): boolean =>
  a === null || b === null
    ? a === b
    : a.days.join(',') === b.days.join(',') &&
      a.windowStart === b.windowStart &&
      a.windowEnd === b.windowEnd &&
      dayWindowsKey(a) === dayWindowsKey(b) &&
      a.minDailyMinutes === b.minDailyMinutes &&
      a.maxDailyMinutes === b.maxDailyMinutes &&
      a.normalWeeklyMinutes === b.normalWeeklyMinutes &&
      a.maxWeeklyMinutes === b.maxWeeklyMinutes;

export const sameWorkRulesHours = (a: WorkRulesHours, b: WorkRulesHours): boolean =>
  a.id === b.id &&
  a.startsOn === b.startsOn &&
  a.reference === b.reference &&
  sameHours(a.hours, b.hours);

/** The weekdays as a bit mask for storage: bit 0 is Monday. */
export const daysToMask = (days: readonly number[]): number =>
  days.reduce((mask, day) => mask | (1 << (day - 1)), 0);

export const maskToDays = (mask: number): number[] =>
  [1, 2, 3, 4, 5, 6, 7].filter((day) => (mask & (1 << (day - 1))) !== 0);
