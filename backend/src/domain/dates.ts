/**
 * Effective dates are local calendar dates (YYYY-MM-DD) in the company's time
 * zone. Ranges are inclusive; a null end means open-ended.
 */
export type LocalDate = string;

const LOCAL_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isLocalDate(value: unknown): value is LocalDate {
  if (typeof value !== 'string') return false;
  const match = LOCAL_DATE.exec(value);
  if (match === null) return false;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  );
}

/**
 * One formatter per time zone and purpose, reused. Building an Intl.DateTimeFormat for every
 * call made a weekly review allocate thousands of them; on Node.js their native memory is freed
 * late and the process grew past 1 GiB (REL2, ADR 0022).
 */
function cachedFormat(
  cache: Map<string, Intl.DateTimeFormat>,
  timeZone: string,
  create: () => Intl.DateTimeFormat,
): Intl.DateTimeFormat {
  let format = cache.get(timeZone);
  if (format === undefined) {
    format = create();
    cache.set(timeZone, format);
  }
  return format;
}

const DATE_FORMATS = new Map<string, Intl.DateTimeFormat>();
const OFFSET_FORMATS = new Map<string, Intl.DateTimeFormat>();

/** The calendar date of an instant in a time zone. */
export function localDateIn(instant: Date, timeZone: string): LocalDate {
  // en-CA formats as YYYY-MM-DD.
  return cachedFormat(
    DATE_FORMATS,
    timeZone,
    () =>
      new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }),
  ).format(instant);
}

export interface DateRange {
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
}

export function isActiveOn(range: DateRange, date: LocalDate): boolean {
  return range.startsOn <= date && (range.endsOn === null || range.endsOn >= date);
}

export function isValidRange(range: DateRange): boolean {
  return range.endsOn === null || range.endsOn >= range.startsOn;
}

export function overlaps(a: DateRange, b: DateRange): boolean {
  const aEnd = a.endsOn ?? '9999-12-31';
  const bEnd = b.endsOn ?? '9999-12-31';
  return a.startsOn <= bEnd && b.startsOn <= aEnd;
}

/** Ranges that start inside or before another cover it when they contain it entirely. */
export function covers(outer: DateRange, inner: DateRange): boolean {
  const outerEnd = outer.endsOn ?? '9999-12-31';
  const innerEnd = inner.endsOn ?? '9999-12-31';
  return outer.startsOn <= inner.startsOn && innerEnd <= outerEnd;
}

/** Offset of a time zone from UTC at an instant, in milliseconds (positive east of UTC). */
function offsetMs(instantMs: number, timeZone: string): number {
  const parts = cachedFormat(
    OFFSET_FORMATS,
    timeZone,
    () =>
      new Intl.DateTimeFormat('en-US', {
        timeZone,
        hourCycle: 'h23',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
  ).formatToParts(new Date(instantMs));
  const value = (type: string): number =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  const asUtc = Date.UTC(
    value('year'),
    value('month') - 1,
    value('day'),
    value('hour'),
    value('minute'),
    value('second'),
  );
  return asUtc - Math.floor(instantMs / 1000) * 1000;
}

/** The UTC instant at which a local calendar date begins in a time zone (handles DST days). */
export function startOfLocalDay(date: LocalDate, timeZone: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const wallClock = Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1);
  let instant = wallClock - offsetMs(wallClock, timeZone);
  // A second pass corrects days where the offset changes between the guess and the answer.
  instant = wallClock - offsetMs(instant, timeZone);
  return new Date(instant).toISOString();
}

/**
 * The instant of a local wall-clock time ("HH:MM", or "24:00" for the end of the day) on a local
 * date, in milliseconds. Null when that time does not exist, in the hour skipped when clocks go
 * forward; a time that happens twice, when clocks go back, is its first occurrence.
 */
export function localInstant(date: LocalDate, time: string, timeZone: string): number | null {
  const [year = 1970, month = 1, day = 1] = date.split('-').map(Number);
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  // Date.UTC rolls 24:00 over to midnight of the next day.
  const wallClock = Date.UTC(year, month - 1, day, hours, minutes);
  const DAY = 86_400_000;
  // A day has at most one offset change, so the offsets a day either side cover both.
  const offsets = new Set([
    offsetMs(wallClock - DAY, timeZone),
    offsetMs(wallClock + DAY, timeZone),
  ]);
  const instants = [...offsets]
    .map((offset) => wallClock - offset)
    .filter((instant) => offsetMs(instant, timeZone) === wallClock - instant)
    .sort((a, b) => a - b);
  return instants[0] ?? null;
}

/** The first day of the month before a date's. */
export function monthBefore(date: string): string {
  const [year = 0, month = 0] = date.split('-').map(Number);
  return month === 1
    ? `${String(year - 1)}-12-01`
    : `${String(year)}-${String(month - 1).padStart(2, '0')}-01`;
}
