/**
 * Reads an iCalendar file (RFC 5545, `.ics`) in the browser for the company's days off (BC12,
 * ADR 0033 amendment of 23 December 2026). Only what a day off needs is read: each event's first
 * and last day and its name. Nothing is sent: the administrator picks which events to add.
 */
import { MAX_ENTRY_DAYS, MAX_NAME, entryDays } from './calendar';
import { shiftDays } from './today';

export interface IcalEvent {
  readonly name: string;
  readonly startsOn: string;
  /** Inclusive, unlike the file's DTEND. */
  readonly endsOn: string;
}

/** Why an event cannot be added from the file. */
export type IcalProblem = 'date' | 'recurring' | 'name' | 'too-long' | 'end-before-start';

export interface IcalReading {
  /** False when the file is not an iCalendar file. */
  readonly calendar: boolean;
  /** The calendar's own name (`X-WR-CALNAME`), offered as the source of the dates. */
  readonly calendarName: string | null;
  readonly events: readonly IcalEvent[];
  readonly skipped: readonly { readonly name: string; readonly problem: IcalProblem }[];
}

interface Property {
  readonly params: ReadonlyMap<string, string>;
  readonly value: string;
}

/** Splits a content line into its name, parameters and value; quoted parameters may hold ':'. */
function readLine(line: string): { name: string; property: Property } | null {
  let quoted = false;
  let colon = -1;
  for (let i = 0; i < line.length && colon < 0; i++) {
    if (line.charAt(i) === '"') quoted = !quoted;
    else if (line.charAt(i) === ':' && !quoted) colon = i;
  }
  if (colon < 0) return null;
  const [name = '', ...rest] = line.slice(0, colon).split(';');
  const params = new Map(
    rest.map((part) => {
      const at = part.indexOf('=');
      return [part.slice(0, at).toUpperCase(), part.slice(at + 1).replace(/"/g, '')] as const;
    }),
  );
  return { name: name.toUpperCase(), property: { params, value: line.slice(colon + 1) } };
}

const text = (value: string): string =>
  value
    .replace(/\\([nN,;\\])/g, (_, char: string) => (char.toLowerCase() === 'n' ? ' ' : char))
    .replace(/\s+/g, ' ')
    .trim();

const MOMENT = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z?))?$/;

/** A day, and whether it is that day's midnight (always true for a date without a time). */
interface Moment {
  readonly day: string;
  readonly midnight: boolean;
}

/** A date, or a date-time; one in UTC is read on the company's clock, others as written. */
function readMoment({ value }: Property, timeZone: string): Moment | null {
  const match = MOMENT.exec(value.trim());
  if (match === null) return null;
  const [year = 0, month = 0, date = 0, hour = 0, minute = 0, second = 0] = match
    .slice(1, 7)
    .map((part: string | undefined) => Number(part ?? 0));
  const instant = new Date(Date.UTC(year, month - 1, date, hour, minute, second));
  if (instant.getUTCMonth() !== month - 1 || instant.getUTCDate() !== date) return null;
  if (match[7] !== 'Z')
    return {
      day: instant.toISOString().slice(0, 10),
      midnight: hour === 0 && minute === 0 && second === 0,
    };
  const parts = new Map<string, string>(
    new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(instant)
      .map(({ type, value: part }) => [type, part]),
  );
  const at = (type: string): string => parts.get(type) ?? '';
  return {
    day: `${at('year')}-${at('month')}-${at('day')}`,
    midnight: `${at('hour')}${at('minute')}${at('second')}` === '000000',
  };
}

/** Whole weeks and days of a DURATION; null when it holds a time or cannot be read. */
function readDays(value: string): number | null {
  const match = /^\+?P(?:(\d+)W|(\d+)D)$/.exec(value.trim());
  if (match === null) return null;
  return match[1] === undefined ? Number(match[2]) : Number(match[1]) * 7;
}

function readEvent(
  event: ReadonlyMap<string, Property>,
  timeZone: string,
): IcalEvent | { readonly name: string; readonly problem: IcalProblem } {
  const name = text(event.get('SUMMARY')?.value ?? '');
  const skip = (problem: IcalProblem): { name: string; problem: IcalProblem } => ({
    name,
    problem,
  });
  if (event.has('RRULE') || event.has('RDATE')) return skip('recurring');
  const startProperty = event.get('DTSTART');
  const start = startProperty === undefined ? null : readMoment(startProperty, timeZone);
  if (start === null) return skip('date');
  let endsOn = start.day;
  const endProperty = event.get('DTEND');
  const duration = event.get('DURATION');
  if (endProperty !== undefined) {
    const end = readMoment(endProperty, timeZone);
    if (end === null) return skip('date');
    if (end.day < start.day) return skip('end-before-start');
    // The end is not part of the event: one at midnight ends the day before.
    if (end.midnight && end.day > start.day) endsOn = shiftDays(end.day, -1);
    else endsOn = end.day;
  } else if (duration !== undefined) {
    const days = readDays(duration.value);
    if (days === null) return skip('date');
    // Whole days from midnight end the day before; from another hour they end on the last day.
    if (days > 0) endsOn = shiftDays(start.day, start.midnight ? days - 1 : days);
  }
  if (name === '' || name.length > MAX_NAME) return skip('name');
  if (entryDays({ startsOn: start.day, endsOn }) > MAX_ENTRY_DAYS) return skip('too-long');
  return { name, startsOn: start.day, endsOn };
}

/**
 * Reads the events of a file, by start date. A cancelled event is left out. One that repeats by a
 * rule is named as not read rather than added once: the file does not list its dates.
 */
export function readIcal(source: string, timeZone: string): IcalReading {
  // A long line continues on the next one after a space or a tab.
  const lines = source
    .replace(/^\uFEFF/, '')
    .replace(/\r?\n[ \t]/g, '')
    .split(/\r?\n/);
  let calendar = false;
  let calendarName: string | null = null;
  let event: Map<string, Property> | null = null;
  /** Depth of a part inside an event, such as an alarm, whose lines are not the event's. */
  let nested = 0;
  const events: IcalEvent[] = [];
  const skipped: { name: string; problem: IcalProblem }[] = [];
  for (const line of lines) {
    const read = readLine(line);
    if (read === null) continue;
    const { name, property } = read;
    const part = property.value.trim().toUpperCase();
    if (name === 'BEGIN') {
      if (part === 'VCALENDAR') calendar = true;
      else if (event !== null) nested++;
      else if (part === 'VEVENT') event = new Map();
    } else if (name === 'END') {
      if (event === null) continue;
      if (nested > 0) nested--;
      else {
        if (event.get('STATUS')?.value.trim().toUpperCase() !== 'CANCELLED') {
          const result = readEvent(event, timeZone);
          if ('problem' in result) skipped.push(result);
          else events.push(result);
        }
        event = null;
      }
    } else if (event !== null) {
      if (nested === 0 && !event.has(name)) event.set(name, property);
    } else if (name === 'X-WR-CALNAME') calendarName = text(property.value) || null;
  }
  if (!calendar) return { calendar: false, calendarName: null, events: [], skipped: [] };
  events.sort((a, b) => a.startsOn.localeCompare(b.startsOn) || a.endsOn.localeCompare(b.endsOn));
  return { calendar, calendarName, events, skipped };
}
