/**
 * The company calendar in planning (BC12, ADR 0033). Administrators add public holidays, the
 * sector's collective rest days and the building holiday by hand or from a file the browser reads,
 * each with where its dates come from, and remove them. Changing the calendar never changes a shift
 * or a published plan: the plan's warnings are worked out from it whenever the plan is read.
 */
import {
  MAX_ENTRIES_PER_REQUEST,
  isCompanyWide,
  readCalendarEntry,
  sameEntry,
  type CalendarEntry,
} from '../domain/calendar';
import { isLocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import type { PlanningDeps } from './planning';
import { fail, ok, type Result } from './result';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** One read covers a year and a bit, so a year's calendar is one page. */
const MAX_RANGE_DAYS = 400;

function admin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** The days off of a range: the whole company's, and apart those of one site or region. */
export interface CalendarList {
  readonly entries: CalendarEntry[];
  readonly siteEntries: CalendarEntry[];
}

export const splitCalendar = (all: readonly CalendarEntry[]): CalendarList => ({
  entries: all.filter(isCompanyWide),
  siteEntries: all.filter((entry) => !isCompanyWide(entry)),
});

/** Entries that touch the inclusive range, for administrators. */
export async function listCalendar(
  deps: PlanningDeps,
  actor: Actor | null,
  from: unknown,
  to: unknown,
): Promise<Result<CalendarList>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if (!isLocalDate(from) || !isLocalDate(to) || to < from || addDays(from, MAX_RANGE_DAYS) < to)
    return fail({ kind: 'invalid', field: 'from', reason: 'range' });
  return ok(splitCalendar(await deps.planning.calendarWithSites(from, to)));
}

/**
 * Adds one entry typed by hand or every entry of a file, all or none. The browser chooses each id,
 * so a repeated request returns the same entries; an id reused for different content is refused.
 */
export async function addCalendarEntries(
  deps: PlanningDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ entries: CalendarEntry[]; replayed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const list =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)['entries']
      : undefined;
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_ENTRIES_PER_REQUEST)
    return fail({ kind: 'invalid', field: 'entries', reason: 'count' });
  const entries: CalendarEntry[] = [];
  for (const [index, item] of (list as unknown[]).entries()) {
    const read = readCalendarEntry(item);
    if (!read.ok)
      return fail({
        kind: 'invalid',
        field: `entries[${String(index)}].${read.problem.field}`,
        reason: read.problem.reason,
      });
    entries.push(read.entry);
  }
  const ids = entries.map((entry) => entry.id);
  if (new Set(ids).size !== ids.length)
    return fail({ kind: 'invalid', field: 'entries', reason: 'duplicate-id' });

  const existing = await deps.planning.calendarEntries(ids);
  if (existing.length > 0) {
    const stored = new Map(existing.map((entry) => [entry.id, entry]));
    const same = entries.every((entry) => {
      const before = stored.get(entry.id);
      return before !== undefined && sameEntry(before, entry);
    });
    return same
      ? ok({ entries: entries.map((entry) => stored.get(entry.id) ?? entry), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  const siteIds = [...new Set(entries.flatMap((entry) => entry.worksiteId ?? []))];
  if (siteIds.length > 0) {
    const known = new Set((await deps.store.listWorksites(siteIds)).map((site) => site.id));
    const index = entries.findIndex(
      ({ worksiteId }) => worksiteId !== undefined && !known.has(worksiteId),
    );
    if (index >= 0)
      return fail({
        kind: 'invalid',
        field: `entries[${String(index)}].worksiteId`,
        reason: 'unknown',
      });
  }
  const now = new Date(deps.clock.now()).toISOString();
  if ((await deps.planning.addCalendarEntries(entries, allowed.value.userId, now)) !== 'added')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ entries, replayed: false });
}

/** Removes an entry. Shifts planned on its days keep the reason they were given. */
export async function removeCalendarEntry(
  deps: PlanningDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const now = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.planning.deleteCalendarEntry(id, allowed.value.userId, now))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
