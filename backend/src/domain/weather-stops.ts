/**
 * Weather stops (BC6, ADR 0091): bad weather stopped a crew that had started. Pure rules only.
 * Flie keeps who was stopped, when, by which weather and when the work resumed; the browser works
 * out the hours lost against the plan. Nothing here decides a wage or blocks other work.
 */
import type { LocalDate } from './dates';
import type { TimeRange } from './planning';
import { isWritableDay } from './site-diary';

/** The site diary's list without "dry". */
export const STOP_WEATHER = ['rain', 'wind', 'frost', 'snow', 'heat'] as const;
export type StopWeather = (typeof STOP_WEATHER)[number];

/**
 * What the weather did (ADR 0091 amendment of 24 December 2026). `stopped`: the work had started.
 * The two others are a whole day not worked, recorded only while the company's choice is on: the
 * crew was told beforehand not to come, or arrived and could not start.
 */
export const STOP_KINDS = ['stopped', 'told-not-to-come', 'could-not-start'] as const;
export type StopKind = (typeof STOP_KINDS)[number];

export const STOP_ACTIONS = ['resume', 'keep-available', 'withdraw'] as const;
export type StopAction = (typeof STOP_ACTIONS)[number];

export const STOPS_PER_SITE_DAY = 20;
export const CREW_PER_STOP = 200;
/** A phone's clock may run a little ahead of the server's. */
const CLOCK_SKEW_MS = 5 * 60_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/;

export interface NewStopFields {
  readonly date: LocalDate;
  readonly kind: StopKind;
  readonly weather: StopWeather;
  /** For a whole day not worked, the start of that local day. */
  readonly stoppedAt: string;
  readonly keptAvailable: boolean;
  /** Null when the phone had no crew list (offline all day): the server takes the plan's crew. */
  readonly workerIds: readonly string[] | null;
}

export type StopRefusal = { readonly field: string; readonly reason: string };
type Read<T> =
  { readonly ok: true; readonly value: T } | { readonly ok: false; readonly refusal: StopRefusal };
const refuse = (field: string, reason: string): Read<never> => ({
  ok: false,
  refusal: { field, reason },
});

/** An instant of the stop's own day, not in the future, in the one format times are stored in. */
function readInstant(
  value: unknown,
  field: string,
  date: LocalDate,
  now: number,
  localDate: (iso: string) => LocalDate,
): Read<string> {
  if (typeof value !== 'string' || !INSTANT.test(value) || Number.isNaN(Date.parse(value)))
    return refuse(field, 'instant');
  if (Date.parse(value) > now + CLOCK_SKEW_MS) return refuse(field, 'future');
  if (localDate(value) !== date) return refuse(field, 'other-day');
  return { ok: true, value: new Date(value).toISOString() };
}

/** Whether a stop may still be recorded or changed for a day: today or the six days before. */
export const isStopDay = isWritableDay;

/**
 * Reads a new stop; `date` was checked with the caller's access to the site on that day, and
 * `dayStart` is when that local day starts. A phone from before the kinds sends none: `stopped`.
 */
export function readNewStop(
  body: Readonly<Record<string, unknown>>,
  date: LocalDate,
  now: number,
  localDate: (iso: string) => LocalDate,
  dayStart: string,
): Read<NewStopFields> {
  const kind = body['kind'] ?? 'stopped';
  if (!(STOP_KINDS as readonly unknown[]).includes(kind)) return refuse('kind', 'unknown');
  const wholeDay = kind !== 'stopped';
  const weather = body['weather'];
  if (!(STOP_WEATHER as readonly unknown[]).includes(weather)) return refuse('weather', 'unknown');
  const stoppedAt: Read<string> = wholeDay
    ? { ok: true, value: dayStart }
    : readInstant(body['stoppedAt'], 'stoppedAt', date, now, localDate);
  if (!stoppedAt.ok) return stoppedAt;
  const kept = body['keptAvailable'] ?? false;
  if (typeof kept !== 'boolean') return refuse('keptAvailable', 'boolean');
  const ids = body['workerIds'];
  let workerIds: string[] | null = null;
  if (ids !== undefined && ids !== null) {
    if (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string' && UUID.test(id)))
      return refuse('workerIds', 'uuid');
    workerIds = [...new Set(ids as string[])].sort();
    if (workerIds.length === 0) return refuse('workerIds', 'required');
    if (workerIds.length > CREW_PER_STOP) return refuse('workerIds', 'too-many');
  }
  return {
    ok: true,
    value: {
      date,
      kind: kind as StopKind,
      weather: weather as StopWeather,
      stoppedAt: stoppedAt.value,
      keptAvailable: kept && !wholeDay,
      workerIds,
    },
  };
}

export interface StopState {
  readonly date: LocalDate;
  readonly stoppedAt: string;
  readonly resumedAt: string | null;
  readonly keptAvailable: boolean;
  readonly withdrawn: boolean;
}

/** The stop after an action; a later "resume" corrects an earlier one. */
export function applyStopAction(
  stop: StopState,
  body: Readonly<Record<string, unknown>>,
  now: number,
  localDate: (iso: string) => LocalDate,
): Read<{ readonly action: StopAction; readonly next: StopState }> {
  const action = body['action'];
  switch (action) {
    case 'resume': {
      const at = readInstant(body['resumedAt'], 'resumedAt', stop.date, now, localDate);
      if (!at.ok) return at;
      if (at.value <= stop.stoppedAt) return refuse('resumedAt', 'before-stop');
      return { ok: true, value: { action, next: { ...stop, resumedAt: at.value } } };
    }
    case 'keep-available': {
      const kept = body['keptAvailable'];
      if (typeof kept !== 'boolean') return refuse('keptAvailable', 'boolean');
      return { ok: true, value: { action, next: { ...stop, keptAvailable: kept } } };
    }
    case 'withdraw':
      return { ok: true, value: { action, next: { ...stop, withdrawn: true } } };
    default:
      return refuse('action', 'unknown');
  }
}

/** A worker's planned times at the site on the day, in order, from the published plan. */
export function plannedAt(
  shifts: readonly (TimeRange & {
    readonly workerId: string;
    readonly worksiteId: string;
    readonly date: string;
  })[],
  worksiteId: string,
  date: LocalDate,
): Map<string, TimeRange[]> {
  const byWorker = new Map<string, TimeRange[]>();
  for (const shift of shifts) {
    if (shift.worksiteId !== worksiteId || shift.date !== date) continue;
    const list = byWorker.get(shift.workerId) ?? [];
    list.push({ startsAt: shift.startsAt, endsAt: shift.endsAt });
    byWorker.set(shift.workerId, list);
  }
  for (const list of byWorker.values()) list.sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  return byWorker;
}
