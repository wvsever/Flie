/**
 * Working-time advice (BC22, ADR 0044): notes on one worker's week against the Labour Act of
 * 16 March 1971, worked out in the browser from the week's time entries and the company's public
 * holidays. Advice only: nothing here refuses a time record, an approval or an export, computes
 * pay or files anything. A limit that a derogation can lift reads "check whether a derogation
 * applies", unless the company recorded the arrangement it relies on (ADR 0044 amendment of
 * 6 December 2026): those change the wording and the 8-hour threshold of a 9-hour day, never the
 * hours counted.
 */
import type { EventType } from '../api/models';
import { shiftDays } from './today';

export interface TimeEntry {
  readonly type: EventType;
  readonly occurredAt: string;
}

const HOUR = 3_600_000;
/** Art. 19 (`labour-act-1971`, text updated to 1 June 2026): normal limits. */
export const NORMAL_DAY_MS = 8 * HOUR;
export const NORMAL_WEEK_MS = 40 * HOUR;
/**
 * Art. 27, § 1: the ceilings of 11 hours a day and 50 a week, outside the cases of art. 22, 2°
 * (work that cannot be interrupted: § 2 caps it at 12 hours a day and 50 a week, 56 when no day
 * is above 8 hours) and art. 26, § 1, 1° and 2°, and § 2 (accidents and urgent work); § 3 lets
 * a royal decree allow more than 50 hours in some sectors. The note names these; Flie checks 11/50.
 */
export const CEILING_DAY_MS = 11 * HOUR;
export const CEILING_WEEK_MS = 50 * HOUR;
/** Art. 38ter: eleven consecutive hours of rest. */
export const DAILY_REST_MS = 11 * HOUR;
/** Art. 38quater: no more than six hours without a break. */
export const NO_BREAK_MS = 6 * HOUR;
/** Art. 16: Sunday work of more than four hours gives a full day of catch-up rest. */
const SUNDAY_HALF_DAY_MS = 4 * HOUR;
/** On a day with half a day of catch-up rest, at most this much work (arts. 16 and 11). */
const HALF_REST_WORK_MS = 5 * HOUR;
/** Art. 20, § 1: a 9-hour day where the week has a rest day besides Sunday. */
export const NINE_HOUR_DAY_MS = 9 * HOUR;

export type ArrangementKind =
  | 'normal-week'
  | 'nine-hour-day'
  | 'overtime-agreement'
  | 'saturday-agreement'
  /** Work on these days is a regime in the work rules (Act of 6 April 1960, art. 5). */
  | 'saturday-in-rules'
  | 'sunday-in-rules'
  | 'holiday-in-rules';

/** A working-time arrangement the company recorded (`GET /working-time/arrangements`). */
export interface Arrangement {
  readonly id: string;
  readonly kind: ArrangementKind;
  /** The worker an agreement belongs to; null for the company's choices. */
  readonly workerId: string | null;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly weeklyMinutes: number | null;
  readonly reference: string | null;
}

/** Whether an arrangement runs on a local date. */
export const covers = (arrangement: Arrangement, date: string): boolean =>
  arrangement.startsOn <= date && (arrangement.endsOn === null || date <= arrangement.endsOn);

/** The company's choices and the worker's own agreements. */
export const arrangementsFor = (
  arrangements: readonly Arrangement[],
  workerId: string,
): Arrangement[] => arrangements.filter((a) => a.workerId === null || a.workerId === workerId);

/** The latest-starting arrangement of a kind that runs on every one of the dates. */
function covering(
  arrangements: readonly Arrangement[],
  kind: ArrangementKind,
  dates: readonly string[],
): Arrangement | undefined {
  return arrangements
    .filter((a) => a.kind === kind && dates.every((date) => covers(a, date)))
    .sort((a, b) => b.startsOn.localeCompare(a.startsOn))[0];
}

/** One worked session: a start, its stretches of work between breaks, and its stop. */
export interface Shift {
  /** The local date of the start; a shift across midnight is one day. */
  readonly day: string;
  readonly start: number;
  /** Null while the session is still open. */
  readonly end: number | null;
  readonly stretches: readonly (readonly [number, number])[];
}

export type WorkingTimeNote =
  | { readonly kind: 'day-ceiling'; readonly date: string; readonly ms: number }
  | { readonly kind: 'week-ceiling'; readonly ms: number }
  | {
      readonly kind: 'day-normal';
      readonly dates: readonly string[];
      /** Set when a recorded 9-hour day raises the threshold on these dates. */
      readonly limitMs?: number;
      /** The start of a voluntary overtime agreement running on these dates (art. 25bis). */
      readonly overtimeFrom?: string;
    }
  | { readonly kind: 'week-normal'; readonly ms: number; readonly overtimeFrom?: string }
  /** Above the company's recorded normal week, but within the Act's 40 hours. */
  | { readonly kind: 'company-week'; readonly ms: number; readonly normalMs: number }
  /** Saturday work, with the start of the worker's Saturday agreement when one runs. */
  | {
      readonly kind: 'saturday';
      readonly date: string;
      readonly ms: number;
      readonly agreementFrom?: string;
    }
  | { readonly kind: 'short-rest'; readonly date: string; readonly restMs: number }
  | { readonly kind: 'no-break'; readonly date: string; readonly ms: number }
  | {
      readonly kind: 'sunday';
      readonly date: string;
      readonly ms: number;
      readonly fullDay: boolean;
      readonly restBy: string;
    }
  | {
      readonly kind: 'public-holiday';
      readonly date: string;
      readonly name: string;
      readonly ms: number;
      readonly restBy: string;
      /**
       * Set on a statutory holiday that another day replaces (on a Sunday, or with a replacement
       * entry): whether its art. 11 rest is owed is not settled, so no rest is stated as owed.
       */
      readonly replaced?: true;
    }
  | { readonly kind: 'night'; readonly dates: readonly string[] }
  | { readonly kind: 'open-session'; readonly date: string };

export type NoteKind = WorkingTimeNote['kind'];

/** A local date and minute of the day of an instant in a time zone. */
export function localMoment(ms: number, timeZone: string): { date: string; minute: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(ms));
  const part = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? '00';
  return {
    date: `${part('year')}-${part('month')}-${part('day')}`,
    minute: Number(part('hour')) * 60 + Number(part('minute')),
  };
}

/** Sessions from entries in any order; a start while a session is open leaves that one open. */
export function shiftsOf(entries: readonly TimeEntry[], timeZone: string): Shift[] {
  const sorted = [...entries].sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
  const shifts: Shift[] = [];
  let current: { start: number; stretches: [number, number][] } | null = null;
  let working: number | null = null;
  const close = (end: number | null): void => {
    if (current === null) return;
    shifts.push({
      day: localMoment(current.start, timeZone).date,
      start: current.start,
      end,
      stretches: current.stretches,
    });
    current = null;
    working = null;
  };
  for (const entry of sorted) {
    const at = Date.parse(entry.occurredAt);
    if (Number.isNaN(at)) continue;
    if (entry.type === 'start') {
      close(null);
      current = { start: at, stretches: [] };
      working = at;
    } else if (current === null) {
      continue;
    } else if (entry.type === 'break' || entry.type === 'stop') {
      if (working !== null && at > working) current.stretches.push([working, at]);
      working = null;
      if (entry.type === 'stop') close(at);
    } else if (working === null) {
      working = at;
    }
  }
  close(null);
  return shifts;
}

const worked = (shift: Shift): number =>
  shift.stretches.reduce((sum, [from, to]) => sum + (to - from), 0);

/**
 * Whether a stretch has any minute between 20:00 and 06:00 local time: night work as art. 35, § 1,
 * defines it since 1 June 2026 (Act of 18 May 2026, art. 12, `labour-act-2026-05-18`). The
 * distribution sector's 23:00 to 06:00 (§ 2) is not applied: Flie does not record the sector.
 */
function touchesNight(from: number, to: number, timeZone: string): boolean {
  for (let at = from; at < to; at += 60_000) {
    const { minute } = localMoment(at, timeZone);
    if (minute < 6 * 60 || minute >= 20 * 60) return true;
  }
  return false;
}

/** The daily and weekly limits of arts. 19 and 27, from worked time per local date. */
function limitNotes(
  days: readonly (readonly [string, number])[],
  monday: string,
  arrangements: readonly Arrangement[],
): WorkingTimeNote[] {
  const notes: WorkingTimeNote[] = [];
  const total = days.reduce((sum, [, ms]) => sum + ms, 0);
  for (const [date, ms] of days)
    if (ms > CEILING_DAY_MS) notes.push({ kind: 'day-ceiling', date, ms });
  if (total > CEILING_WEEK_MS) notes.push({ kind: 'week-ceiling', ms: total });
  // A recorded 9-hour day raises the day's threshold; days of each threshold are one note.
  const limitOn = (date: string): number =>
    covering(arrangements, 'nine-hour-day', [date]) === undefined
      ? NORMAL_DAY_MS
      : NINE_HOUR_DAY_MS;
  for (const limit of [NORMAL_DAY_MS, NINE_HOUR_DAY_MS]) {
    const longDays = days
      .filter(([date, ms]) => limitOn(date) === limit && ms > limit && ms <= CEILING_DAY_MS)
      .map(([d]) => d);
    if (longDays.length === 0) continue;
    const overtime = covering(arrangements, 'overtime-agreement', longDays);
    notes.push({
      kind: 'day-normal',
      dates: longDays,
      ...(limit === NORMAL_DAY_MS ? {} : { limitMs: limit }),
      ...(overtime === undefined ? {} : { overtimeFrom: overtime.startsOn }),
    });
  }
  const week = [monday, shiftDays(monday, 6)];
  if (total > NORMAL_WEEK_MS && total <= CEILING_WEEK_MS) {
    const overtime = covering(arrangements, 'overtime-agreement', week);
    notes.push({
      kind: 'week-normal',
      ms: total,
      ...(overtime === undefined ? {} : { overtimeFrom: overtime.startsOn }),
    });
  }
  const normalWeek = covering(arrangements, 'normal-week', week);
  if (normalWeek !== undefined && normalWeek.weeklyMinutes !== null) {
    const normalMs = normalWeek.weeklyMinutes * 60_000;
    if (total > normalMs && total <= NORMAL_WEEK_MS)
      notes.push({ kind: 'company-week', ms: total, normalMs });
  }
  return notes;
}

/**
 * Saturday work. Nothing in the Labour Act forbids it, but construction works may not be carried
 * out on Saturday (Act of 6 April 1960, art. 4, 2°) unless a derogation applies (art. 5). Royal
 * decree no. 213, art. 7, § 2, is one: three cases, the union delegation's agreement or an
 * accession protocol, and the worker's written, voluntary agreement, at most 96 hours a year.
 */
function saturdayNote(
  days: readonly (readonly [string, number])[],
  monday: string,
  arrangements: readonly Arrangement[],
): WorkingTimeNote[] {
  const date = shiftDays(monday, 5);
  const ms = days.find(([day]) => day === date)?.[1] ?? 0;
  if (ms === 0) return [];
  const agreement = covering(arrangements, 'saturday-agreement', [date]);
  return [
    {
      kind: 'saturday',
      date,
      ms,
      ...(agreement === undefined ? {} : { agreementFrom: agreement.startsOn }),
    },
  ];
}

/**
 * Sunday work (arts. 11 and 16) and work on a public holiday (Public Holidays Act, art. 11). A
 * session counts on the date it started, as the weekly review counts it, so the Sunday hours of a
 * session begun on Saturday evening are not seen here: a known simplification, not the Act's rule.
 * A statutory holiday in `replaced` falls on a Sunday or usual day off and is replaced by another
 * day (Public Holidays Act, art. 6, `public-holidays-act-1974`); art. 11 speaks of "een feestdag"
 * only, and no text read says whether work on the original date or on the replacement day earns
 * its rest, so the note says that instead of a due day (Fable review, 7 December 2026).
 */
function dayNotes(
  days: readonly (readonly [string, number])[],
  sunday: string,
  holidays: ReadonlyMap<string, string>,
  replaced: ReadonlySet<string> = new Set(),
): WorkingTimeNote[] {
  const notes: WorkingTimeNote[] = [];
  for (const [date, ms] of days) {
    if (ms === 0) continue;
    if (date === sunday) {
      notes.push({
        kind: 'sunday',
        date,
        ms,
        fullDay: ms > SUNDAY_HALF_DAY_MS,
        restBy: shiftDays(date, 6),
      });
    }
    const name = holidays.get(date);
    if (name !== undefined)
      notes.push({
        kind: 'public-holiday',
        date,
        name,
        ms,
        restBy: shiftDays(date, 42),
        ...(replaced.has(date) ? { replaced: true as const } : {}),
      });
  }
  return notes;
}

/**
 * The notes that the week's daily totals alone give (limits, Sunday and holiday work), for a
 * summary before the week's entries are read. `dailyMs` runs Monday to Sunday.
 */
export function totalsNotes(
  monday: string,
  dailyMs: readonly number[],
  holidays: ReadonlyMap<string, string> = new Map(),
  arrangements: readonly Arrangement[] = [],
  replacedHolidays: ReadonlySet<string> = new Set(),
): WorkingTimeNote[] {
  const days = dailyMs
    .map((ms, offset) => [shiftDays(monday, offset), ms] as const)
    .filter(([, ms]) => ms > 0);
  return [
    ...limitNotes(days, monday, arrangements),
    ...dayNotes(days, shiftDays(monday, 6), holidays, replacedHolidays),
  ];
}

/**
 * The notes for the week starting `monday`. `before` holds the entries of the week before, so the
 * rest before Monday's first shift is checked; leave it empty when they cannot be read.
 * `holidays` maps a date to the name of the public holiday or replacement day on it;
 * `replacedHolidays` holds the statutory holidays another day replaces (see dayNotes).
 */
export function weekNotes(input: {
  readonly monday: string;
  readonly entries: readonly TimeEntry[];
  readonly before: readonly TimeEntry[];
  readonly timeZone: string;
  readonly holidays: ReadonlyMap<string, string>;
  readonly replacedHolidays?: ReadonlySet<string>;
  /** The company's choices and this worker's agreements; none when not given. */
  readonly arrangements?: readonly Arrangement[];
}): WorkingTimeNote[] {
  const { monday, timeZone, holidays } = input;
  const arrangements = input.arrangements ?? [];
  const sunday = shiftDays(monday, 6);
  const all = shiftsOf([...input.before, ...input.entries], timeZone);
  const week = all.filter((shift) => shift.day >= monday && shift.day <= sunday);
  const notes: WorkingTimeNote[] = [];

  const perDay = new Map<string, number>();
  for (const shift of week) perDay.set(shift.day, (perDay.get(shift.day) ?? 0) + worked(shift));
  const days = [...perDay.entries()].sort(([a], [b]) => a.localeCompare(b));
  notes.push(...limitNotes(days, monday, arrangements));

  // Rest between two working days (art. 38ter): from the end of a day's last shift to the start
  // of the next day's first shift. Shifts on the same day are treated as split work, not daily
  // rest: Flie's simplification. Art. 38ter § 2, 2° only says the right "kan worden afgeweken" for
  // work in split periods; it does not exclude same-day breaks from the rest.
  const ended = all.filter((shift) => shift.end !== null);
  for (const shift of week) {
    const previous = ended
      .filter((other) => other.day < shift.day && (other.end ?? 0) <= shift.start)
      .sort((a, b) => (b.end ?? 0) - (a.end ?? 0))[0];
    if (previous === undefined || previous.end === null) continue;
    const firstOfDay = week.find((other) => other.day === shift.day);
    if (firstOfDay !== shift) continue;
    const restMs = shift.start - previous.end;
    if (restMs < DAILY_REST_MS) notes.push({ kind: 'short-rest', date: shift.day, restMs });
  }

  for (const shift of week) {
    const longest = Math.max(0, ...shift.stretches.map(([from, to]) => to - from));
    if (longest > NO_BREAK_MS) notes.push({ kind: 'no-break', date: shift.day, ms: longest });
  }

  notes.push(...saturdayNote(days, monday, arrangements));
  notes.push(...dayNotes(days, sunday, holidays, input.replacedHolidays));

  const nights = [
    ...new Set(
      week
        .filter((shift) => shift.stretches.some(([from, to]) => touchesNight(from, to, timeZone)))
        .map((shift) => shift.day),
    ),
  ].sort();
  if (nights.length > 0) notes.push({ kind: 'night', dates: nights });

  for (const shift of week)
    if (shift.end === null) notes.push({ kind: 'open-session', date: shift.day });

  return notes;
}

/** One worker's recorded time per day for a week, as the weekly review lists it. */
export interface WeekTotals {
  readonly monday: string;
  readonly rows: readonly {
    readonly workerId: string;
    readonly workerName: string;
    /** Monday to Sunday. */
    readonly dailyMs: readonly number[];
  }[];
}

/** A day the company gave as catch-up rest: a marked planned absence or approved request. */
export interface RestDay {
  readonly workerId: string;
  readonly date: string;
  /** Only the morning or only the afternoon; left out for a full day. */
  readonly half?: boolean;
}

/** Catch-up rest of half a day lies before or after this hour (arts. 16 and 11, below). */
const HALF_DAY_AT = '13:00';

/** The rest days among planned absences: parts of one day count together, on both sides of 13:00. */
export function restDaysOf(
  parts: readonly {
    readonly workerId: string;
    readonly date: string;
    readonly startsAt: string;
    readonly endsAt: string;
  }[],
): RestDay[] {
  const days = new Map<
    string,
    { workerId: string; date: string; before: boolean; after: boolean }
  >();
  for (const { workerId, date, startsAt, endsAt } of parts) {
    const key = `${workerId} ${date}`;
    const day = days.get(key) ?? { workerId, date, before: false, after: false };
    day.before ||= startsAt < HALF_DAY_AT;
    day.after ||= endsAt > HALF_DAY_AT;
    days.set(key, day);
  }
  return [...days.values()].map(({ workerId, date, before, after }) => ({
    workerId,
    date,
    half: !(before && after),
  }));
}

/**
 * `unsettled`: work on a statutory holiday another day replaces; whether art. 11 rest is owed for
 * it is not settled by the texts read, so no due day is stated and no rest day is counted for it.
 */
export type RestState = 'granted' | 'open' | 'overdue' | 'unsettled';

/** Catch-up rest owed for one day of Sunday or public-holiday work. */
export interface RestOwed {
  readonly workerId: string;
  readonly workerName: string;
  readonly kind: 'sunday' | 'public-holiday';
  /** The day worked. */
  readonly date: string;
  readonly holidayName: string | null;
  readonly ms: number;
  /** A full day for more than four hours of work, otherwise at least half a day. */
  readonly fullDay: boolean;
  readonly dueBy: string;
  /** The rest day counted for it, or null. */
  readonly grantedOn: string | null;
  /** Half a day planned towards a full day that is still owed, or null. */
  readonly halfOn: string | null;
  /** Work recorded on the rest day beyond what the articles allow: any, or over five hours. */
  readonly workedMs: number;
  readonly state: RestState;
}

/**
 * The catch-up rest ledger (BC22, ADR 0044 amendment of 6 December 2026): per day of Sunday
 * work, a rest day within the six days after (Labour Act, art. 16); per day of work on a public
 * holiday, a rest day within the six weeks after (Public Holidays Act, art. 11); in both, a full
 * day for more than four hours and at least half a day otherwise, before or after 13:00, with at
 * most five hours of work that day. Each rest day of the worker after the day worked and by the
 * due day counts once, the earliest due first. Half a day never settles a full day, and is used
 * before a full one where half is enough. Whether the Sunday
 * work was allowed at all, and any other rule a derogation sets, is not known to Flie.
 */
export function catchUpLedger(input: {
  readonly weeks: readonly WeekTotals[];
  readonly holidays: ReadonlyMap<string, string>;
  /** Statutory holidays another day replaces (Public Holidays Act, art. 6); see dayNotes. */
  readonly replacedHolidays?: ReadonlySet<string>;
  readonly restDays: readonly RestDay[];
  readonly today: string;
}): RestOwed[] {
  const replaced = input.replacedHolidays ?? new Set<string>();
  type Owed = Omit<RestOwed, 'grantedOn' | 'halfOn' | 'workedMs' | 'state'>;
  const owed: Owed[] = [];
  const recorded = new Map<string, number>();
  for (const week of input.weeks) {
    for (const row of week.rows) {
      row.dailyMs.forEach((ms, offset) => {
        if (ms <= 0) return;
        const date = shiftDays(week.monday, offset);
        recorded.set(`${row.workerId} ${date}`, ms);
        const base = {
          workerId: row.workerId,
          workerName: row.workerName,
          date,
          ms,
          fullDay: ms > SUNDAY_HALF_DAY_MS,
        };
        if (offset === 6)
          owed.push({ ...base, kind: 'sunday', holidayName: null, dueBy: shiftDays(date, 6) });
        const name = input.holidays.get(date);
        if (name !== undefined)
          owed.push({
            ...base,
            kind: 'public-holiday',
            holidayName: name,
            dueBy: shiftDays(date, 42),
          });
      });
    }
  }
  const used = new Set<RestDay>();
  const rest = [...input.restDays].sort((a, b) => a.date.localeCompare(b.date));
  const byDue = [...owed].sort(
    (a, b) => a.dueBy.localeCompare(b.dueBy) || a.date.localeCompare(b.date),
  );
  const settled = (item: Owed): boolean =>
    !(item.kind === 'public-holiday' && replaced.has(item.date));
  const free = (item: Owed, half: boolean): RestDay | undefined =>
    rest.find(
      (r) =>
        !used.has(r) &&
        (r.half ?? false) === half &&
        r.workerId === item.workerId &&
        r.date > item.date &&
        r.date <= item.dueBy,
    );
  const granted = new Map<Owed, string>();
  const halves = new Map<Owed, string>();
  // Full days first: only a full rest day can settle those.
  for (const fullDay of [true, false])
    for (const item of byDue) {
      if (item.fullDay !== fullDay || !settled(item)) continue;
      const day = (fullDay ? undefined : free(item, true)) ?? free(item, false);
      if (day === undefined) continue;
      used.add(day);
      granted.set(item, day.date);
    }
  for (const item of byDue) {
    if (!item.fullDay || granted.has(item) || !settled(item)) continue;
    const day = free(item, true);
    if (day === undefined) continue;
    used.add(day);
    halves.set(item, day.date);
  }
  return owed
    .map((item) => {
      const grantedOn = granted.get(item) ?? null;
      const state: RestState = !settled(item)
        ? 'unsettled'
        : grantedOn !== null
          ? 'granted'
          : item.dueBy < input.today
            ? 'overdue'
            : 'open';
      const worked = recorded.get(`${item.workerId} ${grantedOn ?? ''}`) ?? 0;
      return {
        ...item,
        grantedOn,
        halfOn: halves.get(item) ?? null,
        workedMs: worked > (item.fullDay ? 0 : HALF_REST_WORK_MS) ? worked : 0,
        state,
      };
    })
    .sort(
      (a, b) =>
        Number(a.state === 'granted') - Number(b.state === 'granted') ||
        a.dueBy.localeCompare(b.dueBy) ||
        a.workerName.localeCompare(b.workerName),
    );
}

/**
 * Royal decree no. 213, art. 7 (`royal-decree-213-1983`, text updated to 10 January 2022): yearly
 * limits for construction (PC 124). § 1: 180 hours, at most 1h30 a day, the first 130 with the
 * union delegation's prior agreement; § 2: 96 Saturday hours, deducted from the 180.
 */
export const EXTRA_YEAR_MS = 180 * HOUR;
export const SATURDAY_YEAR_MS = 96 * HOUR;
export const UNION_AGREEMENT_MS = 130 * HOUR;
export const DAILY_EXTRA_MS = 1.5 * HOUR; // 1h30

/** One worker's counts for a calendar year against royal decree no. 213, art. 7. */
export interface YearlyCount {
  readonly workerId: string;
  readonly workerName: string;
  /** Time worked on Saturdays in the year (art. 7, § 2: at most 96 hours). */
  readonly saturdayMs: number;
  /**
   * Time above the art. 19 limits on the other days (art. 7, § 1), counted against the first 130
   * hours (§ 1, fifth para.: "de eerste 130 uren van de in het eerste lid bedoelde overschrijding";
   * § 2 deducts Saturday hours from the 180 only).
   */
  readonly extraMs: number;
  /** extraMs + saturdayMs, counted against the 180 hours (art. 7, § 2: Saturday hours are deducted). */
  readonly countedMs: number;
  /** Local dates (not Saturdays) more than 1h30 above that day's limit, ascending. */
  readonly longDays: readonly string[];
  /**
   * The stricter count, from 8 hours also on dates a recorded 9-hour day covers (owner decision of
   * 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4). Art. 7, § 1 names only "de grenzen
   * van de arbeidsduur, vastgesteld bij artikel 19" (8 hours); the Labour Act's art. 20, § 1 lets
   * "de dagelijkse grens van de arbeidsduur" be raised to nine hours. The saved texts do not settle
   * which applies, so both are shown. Equal to the fields above when no 9-hour day is recorded.
   */
  readonly fromEight: {
    readonly extraMs: number;
    readonly countedMs: number;
    /** Local dates (not Saturdays) above 9h30 (8 hours + 1h30), ascending. */
    readonly longDays: readonly string[];
  };
}

/**
 * The yearly counts of royal decree no. 213, art. 7 (construction, PC 124), from weekly totals.
 * § 1 lets the Labour Act's art. 19 limits be exceeded by 180 hours a calendar year, at most 1h30
 * a day; the first 130 hours need the union delegation's prior agreement. § 2 allows up to 96
 * hours of Saturday work a year, deducted from the 180. Per week, the time above art. 19 on the
 * days other than Saturday is the larger of the hours above each day's limit (9 hours where a
 * recorded 9-hour day covers the date) and the hours above 40 in the week; a company's shorter
 * normal week does not lower the 40. `fromEight` repeats the count with 8 hours on every day.
 * Advice only: nothing is refused.
 */
export function yearlyCounts(input: {
  readonly year: number;
  readonly weeks: readonly WeekTotals[];
  /** All arrangements; filtered per worker with arrangementsFor. */
  readonly arrangements: readonly Arrangement[];
}): YearlyCount[] {
  const prefix = `${String(input.year).padStart(4, '0')}-`;
  const inYear = (date: string): boolean => date.startsWith(prefix);
  const counts = new Map<
    string,
    {
      workerName: string;
      saturdayMs: number;
      extraMs: number;
      longDays: Set<string>;
      extraFromEightMs: number;
      longDaysFromEight: Set<string>;
    }
  >();
  for (const week of input.weeks) {
    // A week counts in the year of its Thursday (the ISO convention), so a week across New Year
    // counts once; its Saturday and long days still count by their own dates.
    const weekInYear = inYear(shiftDays(week.monday, 3));
    for (const row of week.rows) {
      const own = arrangementsFor(input.arrangements, row.workerId);
      const limitOn = (date: string): number =>
        covering(own, 'nine-hour-day', [date]) === undefined ? NORMAL_DAY_MS : NINE_HOUR_DAY_MS;
      const count = counts.get(row.workerId) ?? {
        workerName: row.workerName,
        saturdayMs: 0,
        extraMs: 0,
        longDays: new Set<string>(),
        extraFromEightMs: 0,
        longDaysFromEight: new Set<string>(),
      };
      if (row.workerName !== '') count.workerName = row.workerName;
      let dayExcess = 0;
      let dayExcessFromEight = 0;
      let total = 0;
      row.dailyMs.forEach((ms, offset) => {
        const date = shiftDays(week.monday, offset);
        if (offset === 5) {
          if (inYear(date) && ms > 0) count.saturdayMs += ms;
          return;
        }
        const limit = limitOn(date);
        total += ms;
        dayExcess += Math.max(0, ms - limit);
        dayExcessFromEight += Math.max(0, ms - NORMAL_DAY_MS);
        if (inYear(date) && ms > limit + DAILY_EXTRA_MS) count.longDays.add(date);
        if (inYear(date) && ms > NORMAL_DAY_MS + DAILY_EXTRA_MS) count.longDaysFromEight.add(date);
      });
      if (weekInYear) {
        count.extraMs += Math.max(dayExcess, total - NORMAL_WEEK_MS, 0);
        count.extraFromEightMs += Math.max(dayExcessFromEight, total - NORMAL_WEEK_MS, 0);
      }
      counts.set(row.workerId, count);
    }
  }
  return (
    [...counts.entries()]
      // The count from 8 hours is never lower, so it decides who is listed.
      .filter(([, c]) => c.saturdayMs > 0 || c.extraFromEightMs > 0 || c.longDaysFromEight.size > 0)
      .map(([workerId, c]) => ({
        workerId,
        workerName: c.workerName,
        saturdayMs: c.saturdayMs,
        extraMs: c.extraMs,
        countedMs: c.extraMs + c.saturdayMs,
        longDays: [...c.longDays].sort(),
        fromEight: {
          extraMs: c.extraFromEightMs,
          countedMs: c.extraFromEightMs + c.saturdayMs,
          longDays: [...c.longDaysFromEight].sort(),
        },
      }))
      .sort((a, b) => b.countedMs - a.countedMs || a.workerName.localeCompare(b.workerName))
  );
}

/** Art. 25bis § 1 (Act of 18 May 2026, in effect from 1 April 2026): voluntary hours a calendar year. */
export const VOLUNTARY_YEAR_MS = 360 * HOUR;
/** The first calendar year with that maximum; earlier years had another one. */
export const VOLUNTARY_FIRST_YEAR = 2026;
/** Art. 26bis § 1bis: hours above the average at any moment; Flie only reminds of it. */
export const INTERNAL_LIMIT_MS = 143 * HOUR;
/** Agreements that started before this day fall under the act's transitional rule (art. 8). */
export const VOLUNTARY_NEW_AGREEMENTS = '2026-06-01';

/** The time above the limits on one date. */
export interface OverDay {
  readonly date: string;
  readonly ms: number;
}

/**
 * One worker's time above the limits per date (ADR 0168), for the week starting `monday`: what is
 * above the day's limit (9 hours where a recorded 9-hour day covers the date, else 8), and what
 * brings the rest of the week above 40 hours, on the day that does. No hour counts twice, and the
 * week's sum is the larger of the two excesses. Saturday and Sunday count as any other day. With
 * `companyWeek`, the company's own shorter normal week is used instead of 40 hours.
 */
export function overDays(
  monday: string,
  dailyMs: readonly number[],
  arrangements: readonly Arrangement[],
  companyWeek = false,
): OverDay[] {
  const minutes = companyWeek
    ? covering(arrangements, 'normal-week', [monday, shiftDays(monday, 6)])?.weeklyMinutes
    : null;
  const week = Math.min(NORMAL_WEEK_MS, (minutes ?? Infinity) * 60_000);
  let normal = 0;
  return dailyMs.flatMap((ms, offset) => {
    const date = shiftDays(monday, offset);
    const limit =
      covering(arrangements, 'nine-hour-day', [date]) === undefined
        ? NORMAL_DAY_MS
        : NINE_HOUR_DAY_MS;
    const before = Math.max(0, normal - week);
    normal += Math.min(ms, limit);
    const over = Math.max(0, ms - limit) + Math.max(0, normal - week) - before;
    return over > 0 ? [{ date, ms: over }] : [];
  });
}

/** One worker's time above the limits between two dates. */
export interface OvertimeCount {
  readonly workerId: string;
  readonly workerName: string;
  readonly overMs: number;
  /** The part on dates the worker's voluntary overtime agreement ran. */
  readonly agreedMs: number;
  /** `agreedMs` counted from the company's shorter normal week; equal when there is none. */
  readonly agreedCompanyWeekMs: number;
  /** The worker's voluntary overtime agreements that ran between the dates. */
  readonly agreements: readonly Arrangement[];
}

/** Every worker with recorded time between the dates, by name. */
export function overtimeCounts(input: {
  readonly from: string;
  readonly to: string;
  readonly weeks: readonly WeekTotals[];
  readonly arrangements: readonly Arrangement[];
}): OvertimeCount[] {
  const { from, to } = input;
  const inside = (day: OverDay): boolean => day.date >= from && day.date <= to;
  const sum = (days: readonly OverDay[]): number => days.reduce((total, day) => total + day.ms, 0);
  const counts = new Map<string, OvertimeCount>();
  for (const { monday, rows } of input.weeks) {
    if (shiftDays(monday, 6) < from || monday > to) continue;
    for (const row of rows) {
      const own = arrangementsFor(input.arrangements, row.workerId);
      const agreements = own.filter(
        (a) =>
          a.kind === 'overtime-agreement' &&
          a.startsOn <= to &&
          (a.endsOn === null || a.endsOn >= from),
      );
      const agreed = (day: OverDay): boolean => agreements.some((a) => covers(a, day.date));
      const over = overDays(monday, row.dailyMs, own).filter(inside);
      const company = overDays(monday, row.dailyMs, own, true).filter(inside);
      const count = counts.get(row.workerId);
      counts.set(row.workerId, {
        workerId: row.workerId,
        workerName: row.workerName === '' ? (count?.workerName ?? '') : row.workerName,
        overMs: (count?.overMs ?? 0) + sum(over),
        agreedMs: (count?.agreedMs ?? 0) + sum(over.filter(agreed)),
        agreedCompanyWeekMs: (count?.agreedCompanyWeekMs ?? 0) + sum(company.filter(agreed)),
        agreements,
      });
    }
  }
  return [...counts.values()].sort((a, b) => a.workerName.localeCompare(b.workerName));
}

/** The recovery year of PC 124 (agreement of 12 June 2014, art. 6) and what follows its end. */
export interface RecoveryYear {
  readonly from: string;
  readonly to: string;
  /** Three months before the end: when Flie starts to remind (Flie's choice, not the law's). */
  readonly remindFrom: string;
  /** Three months after the end (Labour Act, art. 26bis § 3), for some hours only. */
  readonly lateUntil: string;
}

/** The recovery year that holds a date: from 1 April, or from 1 July for some installers. */
export function recoveryYearOf(date: string, july: boolean): RecoveryYear {
  const start = july ? '-07-01' : '-04-01';
  const year = Number(date.slice(0, 4)) - (date.slice(4) < start ? 1 : 0);
  const [end, remind, late] = july
    ? ['-06-30', '-04-01', '-09-30']
    : ['-03-31', '-01-01', '-06-30'];
  const next = String(year + 1);
  return {
    from: `${String(year)}${start}`,
    to: `${next}${end}`,
    remindFrom: `${next}${remind}`,
    lateUntil: `${next}${late}`,
  };
}
