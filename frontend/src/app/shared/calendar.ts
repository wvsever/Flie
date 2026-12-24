/**
 * The company's days off in planning (BC12, ADR 0033): public holidays, the sector's collective
 * rest days and the building holiday. Flie ships no dates; the company enters each year's days by
 * hand or from a file, which this module reads in the browser. The server checks every entry again.
 */
import type { SiteRegion } from '../api/models';
import { shiftDays } from './today';

export const CALENDAR_KINDS = ['public-holiday', 'rest-day', 'building-holiday'] as const;
export type CalendarKind = (typeof CALENDAR_KINDS)[number];

export interface DayOff {
  readonly id: string;
  readonly kind: CalendarKind;
  readonly name: string;
  readonly startsOn: string;
  readonly endsOn: string;
}

export interface CalendarEntry extends DayOff {
  /** Where the dates come from: the company's decision or a published source; null when not given. */
  readonly origin: string | null;
  /** The one site the day off is for; absent for the whole company or a region. */
  readonly worksiteId?: string;
  /** The region whose sites the day off is for; absent for the whole company or one site. */
  readonly region?: SiteRegion;
}

/** What `GET /calendar` answers: the whole company's days off, and those of one site or region. */
export interface CalendarList {
  readonly entries: CalendarEntry[];
  readonly siteEntries?: CalendarEntry[];
}

/** Whether a day off of one site or region reaches this site (ADR 0033, 23 December 2026). */
export function reachesSite(
  entry: CalendarEntry,
  site: { readonly id: string; readonly region: SiteRegion | null },
): boolean {
  return (
    entry.worksiteId === site.id || (entry.region !== undefined && entry.region === site.region)
  );
}

/** Where a day off applies, as the page's select holds it: '' for the whole company. */
export type CalendarScope = '' | `region:${SiteRegion}` | `site:${string}`;

/** The fields a scope adds to an entry; none for the whole company. */
export function scopeFields(
  scope: CalendarScope,
): Pick<CalendarEntry, 'worksiteId'> | Pick<CalendarEntry, 'region'> {
  if (scope.startsWith('site:')) return { worksiteId: scope.slice('site:'.length) };
  if (scope.startsWith('region:')) return { region: scope.slice('region:'.length) as SiteRegion };
  return {};
}

/** The server's limits, repeated so a file is checked before anything is sent. */
export const MAX_ENTRY_DAYS = 42;
export const MAX_NAME = 80;
export const MAX_ORIGIN = 200;
/** Entries per request; a longer file goes in parts (the API takes small bodies). */
export const ENTRIES_PER_REQUEST = 30;

export function isCalendarKind(value: string): value is CalendarKind {
  return (CALENDAR_KINDS as readonly string[]).includes(value);
}

/** The entries that make a date a day off; a holiday inside a closure gives two. */
export function entriesOn<T extends DayOff>(entries: readonly T[], date: string): T[] {
  return entries.filter((entry) => entry.startsOn <= date && date <= entry.endsOn);
}

/** The number of days of an entry, both ends included. */
export function entryDays(entry: Pick<DayOff, 'startsOn' | 'endsOn'>): number {
  const [from, to] = [entry.startsOn, entry.endsOn].map((d) => Date.parse(`${d}T00:00:00Z`));
  return Math.round(((to ?? 0) - (from ?? 0)) / 86_400_000) + 1;
}

export type RowProblem = 'date' | 'end-before-start' | 'too-long' | 'kind' | 'name';

export interface FileReading {
  /** False when the first line does not name the start, kind and name columns. */
  readonly header: boolean;
  readonly entries: readonly Omit<DayOff, 'id'>[];
  /** Line numbers as a spreadsheet shows them, the header being line 1. */
  readonly problems: readonly { readonly line: number; readonly problem: RowProblem }[];
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
/** How Belgian spreadsheets write dates: 25/12/2031, 25-12-2031 or 25.12.2031. */
const DAY_FIRST = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/;

function readDate(text: string): string | null {
  const iso = ISO_DATE.exec(text);
  const dayFirst = DAY_FIRST.exec(text);
  const [year, month, day] =
    iso !== null
      ? [Number(iso[1]), Number(iso[2]), Number(iso[3])]
      : dayFirst !== null
        ? [Number(dayFirst[3]), Number(dayFirst[2]), Number(dayFirst[1])]
        : [0, 0, 0];
  if (year === 0) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  )
    return null;
  return date.toISOString().slice(0, 10);
}

/** Splits one line on the separator, honouring double quotes ("" inside quotes is one "). */
function splitLine(line: string, separator: string): string[] {
  const cells: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const char = line.charAt(i);
    if (quoted) {
      if (char === '"' && line.charAt(i + 1) === '"') {
        cell += '"';
        i++;
      } else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"') quoted = true;
    else if (char === separator) {
      cells.push(cell.trim());
      cell = '';
    } else cell += char;
  }
  cells.push(cell.trim());
  return cells;
}

/**
 * Reads a calendar file: a header line naming the columns start, end, kind and name, in any order,
 * then one day or range per line. Commas or semicolons separate the columns, as spreadsheets in
 * Belgium save them. An empty end means one day. Nothing is sent: the caller shows the result.
 */
export function readCalendarFile(text: string): FileReading {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const first = lines[0] ?? '';
  const separator = first.split(';').length > first.split(',').length ? ';' : ',';
  const columns = splitLine(first, separator).map((name) => name.toLowerCase());
  const at = (name: string): number => columns.indexOf(name);
  if (at('start') < 0 || at('kind') < 0 || at('name') < 0)
    return { header: false, entries: [], problems: [] };
  const entries: Omit<DayOff, 'id'>[] = [];
  const problems: { line: number; problem: RowProblem }[] = [];
  lines.slice(1).forEach((line, index) => {
    if (line.trim() === '') return;
    const cells = splitLine(line, separator);
    const cell = (name: string): string => cells[at(name)] ?? '';
    const lineNumber = index + 2;
    const startsOn = readDate(cell('start'));
    const endText = at('end') < 0 ? '' : cell('end');
    const endsOn = endText === '' ? startsOn : readDate(endText);
    const kind = cell('kind').toLowerCase();
    const name = cell('name');
    const problem: RowProblem | null =
      startsOn === null || endsOn === null
        ? 'date'
        : endsOn < startsOn
          ? 'end-before-start'
          : shiftDays(startsOn, MAX_ENTRY_DAYS - 1) < endsOn
            ? 'too-long'
            : !isCalendarKind(kind)
              ? 'kind'
              : name === '' || name.length > MAX_NAME
                ? 'name'
                : null;
    if (problem !== null || startsOn === null || endsOn === null || !isCalendarKind(kind))
      problems.push({ line: lineNumber, problem: problem ?? 'date' });
    else entries.push({ kind, name, startsOn, endsOn });
  });
  return { header: true, entries, problems };
}
