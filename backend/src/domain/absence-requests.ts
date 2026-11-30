/**
 * Holiday and absence requests (ticket E2, first slice; ADR 0018). A worker asks for one or more
 * consecutive days, each whole or part of a day, in the company's time zone. The reason is one of
 * a fixed list and nothing else: no free text that could carry health or family details.
 */
import { localInstant, isLocalDate, type LocalDate } from './dates';
import { isClock, rangesOverlap, type TimeRange } from './planning';
import { addDays } from './timesheets';

/**
 * Sickness is deliberately not a category: it is not asked for and approved, and recording it
 * would be health data. Absence for sickness is handled outside Flie (ADR 0018).
 */
export const ABSENCE_CATEGORIES = [
  'holiday',
  'compensatory-rest',
  'unpaid-leave',
  'family-event',
  'training',
  'other-leave',
] as const;
export type AbsenceCategory = (typeof ABSENCE_CATEGORIES)[number];

/** Why an administrator refused or cancelled a request; optional for a refusal. */
export const DECISION_REASONS = [
  'staffing',
  'schedule-conflict',
  'short-notice',
  'worker-asked',
  'entered-in-error',
  'other',
] as const;
export type DecisionReason = (typeof DECISION_REASONS)[number];

export const REQUEST_STATES = ['pending', 'approved', 'refused', 'cancelled'] as const;
export type RequestState = (typeof REQUEST_STATES)[number];

export const REQUEST_ACTIONS = ['approve', 'refuse', 'cancel'] as const;
export type RequestAction = (typeof REQUEST_ACTIONS)[number];

/** At most this many consecutive days in one request; a longer absence is several requests. */
export const MAX_REQUEST_DAYS = 31;
/** A request starts today at the earliest and at most this many days ahead. */
export const MAX_DAYS_AHEAD = 400;

export const DAY_START = '00:00';
/** The end of a whole day: midnight at the start of the next one. */
export const DAY_END = '24:00';

export interface RequestedDay extends TimeRange {
  readonly date: LocalDate;
}

export interface CountedDay extends RequestedDay {
  /** Elapsed minutes in the company's time zone: a whole DST day is 1380 or 1500. */
  readonly minutes: number;
}

export const isCategory = (value: unknown): value is AbsenceCategory =>
  typeof value === 'string' && (ABSENCE_CATEGORIES as readonly string[]).includes(value);

export const isDecisionReason = (value: unknown): value is DecisionReason =>
  typeof value === 'string' && (DECISION_REASONS as readonly string[]).includes(value);

export const isRequestAction = (value: unknown): value is RequestAction =>
  typeof value === 'string' && (REQUEST_ACTIONS as readonly string[]).includes(value);

export const isWholeDay = (day: TimeRange): boolean =>
  day.startsAt === DAY_START && day.endsAt === DAY_END;

export type DaysViolation = 'empty' | 'too-many' | 'date' | 'range' | 'not-consecutive';

const isEnd = (value: unknown): value is string => value === DAY_END || isClock(value);

/**
 * Reads the requested days: each `{ date }` for a whole day, or `{ date, startsAt, endsAt }` for
 * part of it. Dates must follow each other without a gap.
 */
export function readDays(
  input: unknown,
): { ok: true; days: RequestedDay[] } | { ok: false; violation: DaysViolation } {
  if (!Array.isArray(input) || input.length === 0) return { ok: false, violation: 'empty' };
  if (input.length > MAX_REQUEST_DAYS) return { ok: false, violation: 'too-many' };
  const days: RequestedDay[] = [];
  for (const item of input as unknown[]) {
    if (typeof item !== 'object' || item === null) return { ok: false, violation: 'date' };
    const entry = item as Readonly<Record<string, unknown>>;
    const date = entry['date'];
    if (!isLocalDate(date)) return { ok: false, violation: 'date' };
    const startsAt = entry['startsAt'] ?? DAY_START;
    const endsAt = entry['endsAt'] ?? DAY_END;
    if (!isClock(startsAt) || !isEnd(endsAt) || endsAt <= startsAt)
      return { ok: false, violation: 'range' };
    const previous = days.at(-1);
    if (previous !== undefined && addDays(previous.date, 1) !== date)
      return { ok: false, violation: 'not-consecutive' };
    days.push({ date, startsAt, endsAt });
  }
  return { ok: true, days };
}

/**
 * The elapsed minutes of each day in the time zone, or null when a time does not exist on its
 * day (in the hour skipped when clocks go forward).
 */
export function countDays(days: readonly RequestedDay[], timeZone: string): CountedDay[] | null {
  const counted: CountedDay[] = [];
  for (const day of days) {
    const start = localInstant(day.date, day.startsAt, timeZone);
    const end = localInstant(day.date, day.endsAt, timeZone);
    if (start === null || end === null || end <= start) return null;
    counted.push({ ...day, minutes: Math.round((end - start) / 60_000) });
  }
  return counted;
}

/** True when a dated time range (a shift, an absence) overlaps one of the requested days. */
export function overlapsAny(
  days: readonly RequestedDay[],
  other: TimeRange & { readonly date: LocalDate },
): boolean {
  return days.some((day) => day.date === other.date && rangesOverlap(day, other));
}

export type ActionViolation =
  'forbidden' | 'self-approval' | 'invalid-transition' | 'already-started' | 'absence-over';

export interface ActionContext {
  readonly state: RequestState;
  /** The actor is the worker the request is for. */
  readonly owner: boolean;
  readonly admin: boolean;
  readonly firstDate: LocalDate;
  readonly lastDate: LocalDate;
  readonly today: LocalDate;
}

const NEXT: Readonly<Record<RequestAction, RequestState>> = {
  approve: 'approved',
  refuse: 'refused',
  cancel: 'cancelled',
};

/**
 * The state after an action, or why it is not allowed. Administrators approve and refuse, never
 * their own request. The worker cancels while it is pending, or approved and not yet started; an
 * administrator cancels an approved request until its last day has passed.
 */
export function decide(
  action: RequestAction,
  context: ActionContext,
): { ok: true; state: RequestState } | { ok: false; violation: ActionViolation } {
  const { state, owner, admin } = context;
  const refuse = (violation: ActionViolation): { ok: false; violation: ActionViolation } => ({
    ok: false,
    violation,
  });
  if (action === 'approve' || action === 'refuse') {
    if (!admin) return refuse('forbidden');
    if (owner) return refuse('self-approval');
    if (state !== 'pending') return refuse('invalid-transition');
    return { ok: true, state: NEXT[action] };
  }
  if (!owner && !admin) return refuse('forbidden');
  if (state === 'pending') {
    // An administrator answers someone else's pending request by refusing it.
    return owner ? { ok: true, state: 'cancelled' } : refuse('invalid-transition');
  }
  if (state !== 'approved') return refuse('invalid-transition');
  if (owner && context.firstDate > context.today) return { ok: true, state: 'cancelled' };
  if (!admin) return refuse('already-started');
  if (context.lastDate < context.today) return refuse('absence-over');
  return { ok: true, state: 'cancelled' };
}
