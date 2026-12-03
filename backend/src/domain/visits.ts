/**
 * Visits the office confirms to a customer (BC18, ADR 0029). A visit is a date, a window and a
 * state on one of the project's sites, kept apart from the published plan. Pure rules only.
 */
import { isLocalDate, type LocalDate } from './dates';

export const VISIT_STATES = ['planned', 'confirmed', 'done', 'cancelled'] as const;
export type VisitState = (typeof VISIT_STATES)[number];

/** In display order within a day. */
export const VISIT_WINDOWS = ['morning', 'afternoon', 'day'] as const;
export type VisitWindow = (typeof VISIT_WINDOWS)[number];

export const VISIT_ACTIONS = ['confirm', 'move', 'editNote', 'done', 'cancel'] as const;
export type VisitActionType = (typeof VISIT_ACTIONS)[number];

/** States a visit may be created in. */
export const CREATE_STATES = ['planned', 'confirmed'] as const satisfies readonly VisitState[];

export const PREPARE_NOTE_MAX = 500;
export const FLAG_NOTE_MAX = 500;
/** A customer sees visits from this many days ago onwards. */
export const CUSTOMER_HISTORY_DAYS = 30;

/** States a customer sees. Planned visits are the office's draft and stay internal. */
const CUSTOMER_STATES: readonly VisitState[] = ['confirmed', 'done', 'cancelled'];

const TRANSITIONS: Readonly<Record<VisitActionType, readonly VisitState[]>> = {
  confirm: ['planned'],
  move: ['planned', 'confirmed'],
  editNote: ['planned', 'confirmed'],
  done: ['confirmed'],
  cancel: ['planned', 'confirmed'],
};

export function isVisitWindow(value: unknown): value is VisitWindow {
  return typeof value === 'string' && (VISIT_WINDOWS as readonly string[]).includes(value);
}

export function isVisitAction(value: unknown): value is VisitActionType {
  return typeof value === 'string' && (VISIT_ACTIONS as readonly string[]).includes(value);
}

export function isCreateState(value: unknown): value is (typeof CREATE_STATES)[number] {
  return typeof value === 'string' && (CREATE_STATES as readonly string[]).includes(value);
}

/** The state after the action, or null when the action is not allowed from this state. */
export function nextVisitState(state: VisitState, action: VisitActionType): VisitState | null {
  if (!TRANSITIONS[action].includes(state)) return null;
  switch (action) {
    case 'confirm':
      return 'confirmed';
    case 'done':
      return 'done';
    case 'cancel':
      return 'cancelled';
    case 'move':
    case 'editNote':
      return state;
  }
}

/** A visit date is a valid calendar date between 2000 and 2099. */
export function isVisitDate(value: unknown): value is LocalDate {
  return isLocalDate(value) && value >= '2000-01-01' && value <= '2099-12-31';
}

export type NoteReading =
  | { readonly ok: true; readonly note: string | null }
  | { readonly ok: false; readonly reason: 'type' | 'too-long' };

/** A "what to prepare" note: trimmed, empty means none, at most PREPARE_NOTE_MAX characters. */
export function readPrepareNote(value: unknown): NoteReading {
  if (value === undefined || value === null) return { ok: true, note: null };
  if (typeof value !== 'string') return { ok: false, reason: 'type' };
  const note = value.trim();
  if (note.length > PREPARE_NOTE_MAX) return { ok: false, reason: 'too-long' };
  return { ok: true, note: note === '' ? null : note };
}

export type FlagNoteReading =
  | { readonly ok: true; readonly note: string }
  | { readonly ok: false; readonly reason: 'required' | 'too-long' };

/** The customer's "I can't be there" note: required, trimmed, at most FLAG_NOTE_MAX characters. */
export function readFlagNote(value: unknown): FlagNoteReading {
  if (typeof value !== 'string' || value.trim() === '') return { ok: false, reason: 'required' };
  const note = value.trim();
  return note.length > FLAG_NOTE_MAX ? { ok: false, reason: 'too-long' } : { ok: true, note };
}

/** The local date `days` days before `date`. */
export function daysBefore(date: LocalDate, days: number): LocalDate {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(year, month - 1, day - days)).toISOString().slice(0, 10);
}

interface Slot {
  readonly date: LocalDate;
  readonly window: VisitWindow;
}

/** Orders by date, then morning, afternoon, whole day. */
export function compareVisits(a: Slot, b: Slot): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  return VISIT_WINDOWS.indexOf(a.window) - VISIT_WINDOWS.indexOf(b.window);
}

/** Whether a customer sees this visit today: confirmed, done or cancelled, from 30 days ago. */
export function isCustomerVisible(
  visit: Slot & { readonly state: VisitState },
  today: LocalDate,
): boolean {
  return (
    CUSTOMER_STATES.includes(visit.state) && visit.date >= daysBefore(today, CUSTOMER_HISTORY_DAYS)
  );
}

/** The visits a customer sees, in display order. */
export function customerVisits<V extends Slot & { readonly state: VisitState }>(
  visits: readonly V[],
  today: LocalDate,
): V[] {
  return visits.filter((visit) => isCustomerVisible(visit, today)).sort(compareVisits);
}

export type FlagRefusal = 'visit-not-confirmed' | 'visit-past' | 'flag-open';

/**
 * Whether a customer may say "I can't be there": only on a confirmed visit that is today or
 * later, and only when they have no open flag on it yet.
 */
export function flagRefusal(
  visit: Slot & { readonly state: VisitState },
  today: LocalDate,
  hasOpenFlag: boolean,
): FlagRefusal | null {
  if (visit.state !== 'confirmed') return 'visit-not-confirmed';
  if (visit.date < today) return 'visit-past';
  return hasOpenFlag ? 'flag-open' : null;
}
