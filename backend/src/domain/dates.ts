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

/** The calendar date of an instant in a time zone. */
export function localDateIn(instant: Date, timeZone: string): LocalDate {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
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
