/**
 * Retention of internal time records (REL1). The company chooses how many
 * whole years to keep them, from its own legal duty; until it does, nothing
 * is deleted. Only whole approved weeks are deleted, and only whole sessions,
 * so what remains always reads the same as before.
 */
import type { LocalDate } from './dates';
import { weekStart } from './timesheets';
import type { EventType } from './time';

export const TIME_RECORD_YEARS_RANGE = [1, 30] as const;

/** Spent invitations and their state stay visible this long before they are deleted. */
export const INVITATION_GRACE_DAYS = 30;

/** The same calendar day `years` earlier; 29 February becomes 28 February. */
export function yearsBefore(date: LocalDate, years: number): LocalDate {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  const year = y - years;
  const lastDay = new Date(Date.UTC(year, m, 0)).getUTCDate();
  return `${String(year).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(Math.min(d, lastDay)).padStart(2, '0')}`;
}

/**
 * The first week still kept: every week that starts before it ended more than
 * `years` years before `today`.
 */
export function firstKeptWeek(today: LocalDate, years: number): LocalDate {
  return weekStart(yearsBefore(today, years));
}

export interface RetentionEvent {
  readonly sequence: number;
  readonly type: EventType;
  readonly occurredAt: string;
}

export interface RetentionInput {
  /** From firstKeptWeek. */
  readonly firstKeptWeek: LocalDate;
  /** One worker's oldest recorded events before the first kept week, by sequence. */
  readonly events: readonly RetentionEvent[];
  /** True when more old events exist than were read. */
  readonly more: boolean;
  /** When each event added by a reviewer before the first kept week happened. */
  readonly addedAt: readonly string[];
  /** The worker's weeks, before the first kept week, whose timesheet is approved. */
  readonly approvedWeeks: ReadonlySet<LocalDate>;
  /** The company's week of an instant. */
  readonly weekOf: (instant: string) => LocalDate;
}

export interface RetentionPlan {
  /** Delete recorded events up to and including this sequence; null deletes none. */
  readonly throughSequence: number | null;
  /** Delete approved weeks, and reviewers' added events, before this week. */
  readonly beforeWeek: LocalDate;
  /** True when a week that is not approved stops deletion before the first kept week. */
  readonly blocked: boolean;
}

const earlier = (a: LocalDate, b: LocalDate): LocalDate => (a < b ? a : b);

/** Which of one worker's old records may go now. Pure, so the rules are tested without a database. */
export function planTimeRetention(input: RetentionInput): RetentionPlan {
  const { events, weekOf, approvedWeeks } = input;
  let boundary = input.firstKeptWeek;
  // A week with time in it that is not approved stops deletion there.
  for (const at of input.addedAt) {
    const week = weekOf(at);
    if (!approvedWeeks.has(week)) boundary = earlier(boundary, week);
  }
  for (const event of events) {
    const week = weekOf(event.occurredAt);
    if (event.type === 'start' && !approvedWeeks.has(week)) boundary = earlier(boundary, week);
  }
  const blocked = boundary < input.firstKeptWeek;
  // The rest of the last week read may not have been read.
  const last = events.at(-1);
  if (input.more && last !== undefined) boundary = earlier(boundary, weekOf(last.occurredAt));

  // Delete whole sessions only: up to the last stop before the boundary. If the next session
  // started before the boundary but carries on past it, keep its whole week and look again.
  for (;;) {
    let through: number | null = null;
    for (const event of events) {
      if (weekOf(event.occurredAt) >= boundary) break;
      if (event.type === 'stop') through = event.sequence;
    }
    const after = events.find((event) => event.sequence > (through ?? 0));
    if (after !== undefined && weekOf(after.occurredAt) < boundary) {
      boundary = weekOf(after.occurredAt);
      continue;
    }
    return { throughSequence: through, beforeWeek: boundary, blocked };
  }
}
