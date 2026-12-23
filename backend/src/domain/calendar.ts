/**
 * The company's calendar of days off (BC12, ADR 0033): public holidays, the sector's collective
 * rest days and the building holiday. Each entry is an inclusive range of local dates. Flie ships
 * no dates: every entry comes from the company, optionally with where its dates come from.
 */
import { isLocalDate } from './dates';
import { readRegion, type SiteRegion } from './sites';
import { addDays } from './timesheets';

export const CALENDAR_KINDS = ['public-holiday', 'rest-day', 'building-holiday'] as const;
export type CalendarKind = (typeof CALENDAR_KINDS)[number];

export interface CalendarEntry {
  readonly id: string;
  readonly kind: CalendarKind;
  readonly name: string;
  readonly startsOn: string;
  readonly endsOn: string;
  /** Where the dates come from, as a person named it; null when not given (ADR 0033 amendment). */
  readonly origin: string | null;
  /** The one site the day off is for; absent for the whole company or a region. */
  readonly worksiteId?: string;
  /** The region whose sites the day off is for; absent for the whole company or one site. */
  readonly region?: SiteRegion;
}

/** The sites an entry is about, read from a site's own facts. */
export interface CalendarSite {
  readonly id: string;
  /** Null until recorded: a region's day off then does not reach the site. */
  readonly region: SiteRegion | null;
}

/** The longest entry: a summer building holiday is about three weeks. */
export const MAX_ENTRY_DAYS = 42;
export const MAX_NAME = 80;
export const MAX_ORIGIN = 200;
/**
 * How many entries one request may add. Thirty of the longest entries stay under the API's 16 KB
 * body limit; the browser sends a longer file in parts, each with the ids it chose beforehand.
 */
export const MAX_ENTRIES_PER_REQUEST = 30;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type EntryProblem =
  | { readonly field: 'id' | 'worksiteId'; readonly reason: 'uuid' }
  | { readonly field: 'region'; readonly reason: 'unknown' | 'one-scope' }
  | { readonly field: 'kind'; readonly reason: 'unknown' }
  | { readonly field: 'name'; readonly reason: 'required' | 'too-long' }
  | { readonly field: 'origin'; readonly reason: 'too-long' }
  | { readonly field: 'startsOn' | 'endsOn'; readonly reason: 'date' }
  | { readonly field: 'endsOn'; readonly reason: 'before-start' | 'too-long' };

const isKind = (value: unknown): value is CalendarKind =>
  typeof value === 'string' && (CALENDAR_KINDS as readonly string[]).includes(value);

/** Reads one entry from an untrusted body; an absent end means a single day. */
export function readCalendarEntry(
  input: unknown,
): { ok: true; entry: CalendarEntry } | { ok: false; problem: EntryProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return { ok: false, problem: { field: 'id', reason: 'uuid' } };
  const kind = body['kind'];
  if (!isKind(kind)) return { ok: false, problem: { field: 'kind', reason: 'unknown' } };
  const rawName = body['name'];
  if (typeof rawName !== 'string' || rawName.trim() === '')
    return { ok: false, problem: { field: 'name', reason: 'required' } };
  const name = rawName.trim();
  if (name.length > MAX_NAME) return { ok: false, problem: { field: 'name', reason: 'too-long' } };
  // Where the dates come from is optional: no duty asks the company to name it.
  const rawOrigin = body['origin'];
  const origin = typeof rawOrigin === 'string' && rawOrigin.trim() !== '' ? rawOrigin.trim() : null;
  if (origin !== null && origin.length > MAX_ORIGIN)
    return { ok: false, problem: { field: 'origin', reason: 'too-long' } };
  const startsOn = body['startsOn'];
  if (!isLocalDate(startsOn)) return { ok: false, problem: { field: 'startsOn', reason: 'date' } };
  const endsOn = body['endsOn'] ?? startsOn;
  if (!isLocalDate(endsOn)) return { ok: false, problem: { field: 'endsOn', reason: 'date' } };
  if (endsOn < startsOn) return { ok: false, problem: { field: 'endsOn', reason: 'before-start' } };
  if (addDays(startsOn, MAX_ENTRY_DAYS - 1) < endsOn)
    return { ok: false, problem: { field: 'endsOn', reason: 'too-long' } };
  const worksiteId = body['worksiteId'] ?? null;
  if (worksiteId !== null && (typeof worksiteId !== 'string' || !UUID.test(worksiteId)))
    return { ok: false, problem: { field: 'worksiteId', reason: 'uuid' } };
  const region = readRegion(body['region'] ?? null);
  if (!('value' in region)) return { ok: false, problem: { field: 'region', reason: 'unknown' } };
  if (worksiteId !== null && region.value !== null)
    return { ok: false, problem: { field: 'region', reason: 'one-scope' } };
  const scope = {
    ...(worksiteId === null ? {} : { worksiteId }),
    ...(region.value === null ? {} : { region: region.value }),
  };
  return { ok: true, entry: { id, kind, name, startsOn, endsOn, origin, ...scope } };
}

/** The entries that make `date` a day off. Entries may overlap: a holiday inside a closure. */
export function entriesOn(entries: readonly CalendarEntry[], date: string): CalendarEntry[] {
  return entries.filter((entry) => entry.startsOn <= date && date <= entry.endsOn);
}

/** Whether an entry is for the whole company rather than one site or region. */
export const isCompanyWide = (entry: CalendarEntry): boolean =>
  entry.worksiteId === undefined && entry.region === undefined;

/** Whether an entry makes its days off at a site: the company's, its region's or its own. */
export const appliesToSite = (entry: CalendarEntry, site: CalendarSite): boolean =>
  isCompanyWide(entry) ||
  entry.worksiteId === site.id ||
  (entry.region !== undefined && entry.region === site.region);

export function sameEntry(a: CalendarEntry, b: CalendarEntry): boolean {
  return (
    a.id === b.id &&
    a.kind === b.kind &&
    a.name === b.name &&
    a.startsOn === b.startsOn &&
    a.endsOn === b.endsOn &&
    a.origin === b.origin &&
    a.worksiteId === b.worksiteId &&
    a.region === b.region
  );
}
