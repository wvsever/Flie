/**
 * Internal timekeeping (not statutory attendance). Events are immutable; the
 * state of a worker's day is derived from them. Instants are UTC ISO 8601, so
 * durations are correct across midnight and daylight-saving changes.
 */
export const EVENT_TYPES = ['start', 'break', 'resume', 'stop'] as const;
export type EventType = (typeof EVENT_TYPES)[number];
export type WorkState = 'off' | 'working' | 'on-break';

export interface TimeEvent {
  /** Client-generated mutation UUID: the durable idempotency key. */
  readonly id: string;
  readonly workerId: string;
  /** Per-worker position in the timeline; unique, so concurrent writers cannot both append. */
  readonly sequence: number;
  readonly type: EventType;
  /** When it happened, as reported by the device. */
  readonly occurredAt: string;
  /** When the server accepted it. */
  readonly receivedAt: string;
  /** Site chosen at start; null means "site pending". Later events inherit the session's site. */
  readonly worksiteId: string | null;
  readonly recordedBy: string;
}

const TRANSITIONS: Readonly<Record<WorkState, Partial<Record<EventType, WorkState>>>> = {
  off: { start: 'working' },
  working: { break: 'on-break', stop: 'off' },
  'on-break': { resume: 'working', stop: 'off' },
};

/** Only valid transitions are stored, so the state follows from the last event alone. */
export function stateAfterLast(last: EventType | null): WorkState {
  if (last === null || last === 'stop') return 'off';
  return last === 'break' ? 'on-break' : 'working';
}

export function stateAfter(events: readonly Pick<TimeEvent, 'type'>[]): WorkState {
  let state: WorkState = 'off';
  for (const event of events) state = TRANSITIONS[state][event.type] ?? state;
  return state;
}

export function isEventType(value: unknown): value is EventType {
  return typeof value === 'string' && (EVENT_TYPES as readonly string[]).includes(value);
}

/** Provisional window for recording an event late; older entries need a supervisor correction (T3). */
export const MAX_LATE_MS = 7 * 24 * 60 * 60 * 1000;
/** Tolerance for device clocks running ahead of the server. */
export const MAX_FUTURE_MS = 5 * 60 * 1000;

export type EventViolation = 'invalid-transition' | 'out-of-order' | 'in-the-future' | 'too-old';

/**
 * A new event must follow the last one in time and be a valid transition from
 * the current state. Nothing is reordered or backdated silently: an event the
 * timeline cannot accept is refused with a reason the app can show.
 */
export function checkNextEvent(
  last: Pick<TimeEvent, 'type' | 'occurredAt'> | null,
  next: { readonly type: EventType; readonly occurredAt: string },
  serverNow: string,
): EventViolation | null {
  const at = Date.parse(next.occurredAt);
  const now = Date.parse(serverNow);
  if (at > now + MAX_FUTURE_MS) return 'in-the-future';
  if (at < now - MAX_LATE_MS) return 'too-old';
  if (last !== null && at < Date.parse(last.occurredAt)) return 'out-of-order';
  return TRANSITIONS[stateAfterLast(last?.type ?? null)][next.type] === undefined
    ? 'invalid-transition'
    : null;
}

export interface Session {
  readonly startEventId: string;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly worksiteId: string | null;
  readonly workedMs: number;
  readonly breakMs: number;
}

/** A stretch of work between two events, breaks left out, in milliseconds since 1970. */
export interface WorkedSpan {
  readonly from: number;
  readonly to: number;
}

/** Groups events into start-to-stop sessions and sums working and break time. */
export function sessions(events: readonly TimeEvent[], now: string): Session[] {
  return sessionsWithSpans(events, now).map(({ session }) => session);
}

/** The same sessions, each with its stretches of work, whose lengths add up to `workedMs`. */
export function sessionsWithSpans(
  events: readonly TimeEvent[],
  now: string,
): { readonly session: Session; readonly spans: readonly WorkedSpan[] }[] {
  interface Open {
    readonly spans: WorkedSpan[];
    readonly start: TimeEvent;
    worked: number;
    breaks: number;
    segmentStart: number;
    onBreak: boolean;
  }
  const result: { session: Session; spans: readonly WorkedSpan[] }[] = [];
  let open: Open | null = null;

  const finish = (
    session: Open,
    endMs: number,
    endedAt: string | null,
  ): { session: Session; spans: readonly WorkedSpan[] } => {
    // A device clock slightly ahead of the server must not produce negative time.
    const segment = Math.max(0, endMs - session.segmentStart);
    if (!session.onBreak && segment > 0)
      session.spans.push({ from: session.segmentStart, to: endMs });
    return {
      session: {
        startEventId: session.start.id,
        startedAt: session.start.occurredAt,
        endedAt,
        worksiteId: session.start.worksiteId,
        workedMs: session.worked + (session.onBreak ? 0 : segment),
        breakMs: session.breaks + (session.onBreak ? segment : 0),
      },
      spans: session.spans,
    };
  };

  for (const event of events) {
    const at = Date.parse(event.occurredAt);
    if (open === null) {
      if (event.type === 'start')
        open = { spans: [], start: event, worked: 0, breaks: 0, segmentStart: at, onBreak: false };
      continue;
    }
    if (event.type === 'break' || event.type === 'resume') {
      const segment = at - open.segmentStart;
      if (open.onBreak) open.breaks += segment;
      else {
        open.worked += segment;
        if (segment > 0) open.spans.push({ from: open.segmentStart, to: at });
      }
      open.segmentStart = at;
      open.onBreak = event.type === 'break';
    } else if (event.type === 'stop') {
      result.push(finish(open, at, event.occurredAt));
      open = null;
    }
  }
  if (open !== null) result.push(finish(open, Date.parse(now), null));
  return result;
}

/** Same payload, same mutation id: a replay. Different payload: a reused id. */
export function samePayload(
  stored: Pick<TimeEvent, 'type' | 'occurredAt' | 'worksiteId' | 'workerId'>,
  incoming: Pick<TimeEvent, 'type' | 'occurredAt' | 'worksiteId' | 'workerId'>,
): boolean {
  return (
    stored.workerId === incoming.workerId &&
    stored.type === incoming.type &&
    Date.parse(stored.occurredAt) === Date.parse(incoming.occurredAt) &&
    stored.worksiteId === incoming.worksiteId
  );
}

/**
 * A reviewer's correction: add a missing event or void a mistaken one.
 * Raw events are never edited; the effective timeline applies adjustments.
 */
export interface Adjustment {
  readonly id: string;
  readonly workerId: string;
  readonly kind: 'add' | 'void';
  /** For 'add': the event added. */
  readonly eventType: EventType | null;
  /** For 'add': when it happened; for 'void': the voided event's time. */
  readonly occurredAt: string;
  readonly worksiteId: string | null;
  /** For 'void': the event that no longer counts. */
  readonly targetEventId: string | null;
  readonly reason: string;
  readonly actorUserId: string;
  readonly createdAt: string;
}

/** Raw events minus voided ones plus added ones, in time order (recorded events first on a tie). */
export function effectiveEvents(
  events: readonly TimeEvent[],
  adjustments: readonly Adjustment[],
): TimeEvent[] {
  const voided = new Set(adjustments.filter((a) => a.kind === 'void').map((a) => a.targetEventId));
  const added: TimeEvent[] = adjustments
    .filter((a) => a.kind === 'add' && a.eventType !== null)
    .map((a) => ({
      id: a.id,
      workerId: a.workerId,
      sequence: Number.MAX_SAFE_INTEGER,
      type: a.eventType as EventType,
      occurredAt: a.occurredAt,
      receivedAt: a.createdAt,
      worksiteId: a.eventType === 'start' ? a.worksiteId : null,
      recordedBy: a.actorUserId,
    }));
  return [...events.filter((event) => !voided.has(event.id)), ...added].sort(
    (a, b) => Date.parse(a.occurredAt) - Date.parse(b.occurredAt) || a.sequence - b.sequence,
  );
}

/**
 * Every transition is valid. Events before the first start in the window are
 * the tail of an earlier session and are skipped, so a window can begin mid-shift.
 */
export function isConsistent(events: readonly Pick<TimeEvent, 'type'>[]): boolean {
  const first = events.findIndex((event) => event.type === 'start');
  if (first === -1) return true;
  let state: WorkState = 'off';
  for (const event of events.slice(first)) {
    const next: WorkState | undefined = TRANSITIONS[state][event.type];
    if (next === undefined) return false;
    state = next;
  }
  return true;
}

/**
 * Strict check from a point where the worker is known to be off (the first
 * start already in the window), plus the lenient check for the whole window.
 */
export function isConsistentAfter(
  events: readonly Pick<TimeEvent, 'type' | 'occurredAt'>[],
  knownOffBefore: string | null,
): boolean {
  if (!isConsistent(events)) return false;
  if (knownOffBefore === null) return true;
  let state: WorkState = 'off';
  for (const event of events.filter((candidate) => candidate.occurredAt >= knownOffBefore)) {
    const next: WorkState | undefined = TRANSITIONS[state][event.type];
    if (next === undefined) return false;
    state = next;
  }
  return true;
}
