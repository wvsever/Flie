/**
 * Weekend and public-holiday work on construction sites (BC22, ADR 0044 amendment of 23 December
 * 2026), worked out in the browser from the plan. The Act of 6 April 1960, art. 4, keeps the works
 * it lists off Saturdays, Sundays and public holidays; a derogation used outside the work rules is
 * told to the social inspector of the district by letter, at the latest the day before or, when
 * that was not possible, within 24 hours after the works start (art. 5; royal decree of 30 May
 * 1960, art. 2). Advice only: Flie sends nothing, refuses no shift and does not judge the
 * derogation.
 */
import { belgianPublicHolidays, type PublicHoliday } from './belgian-holidays';
import { entriesOn, reachesSite, type CalendarEntry } from './calendar';
import { replacedHolidayDates } from './replacement-days';
import { shiftDays } from './today';
import { isoWeekday, workRulesOn, type WorkRulesHours } from './work-rules';
import {
  covers,
  localMoment,
  weekNotes,
  type Arrangement,
  type ArrangementKind,
  type TimeEntry,
  type WorkingTimeNote,
} from './working-time';

export type WeekendDayKind = 'saturday' | 'sunday' | 'public-holiday';

export interface WeekendShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

export interface NoticeDay {
  readonly date: string;
  readonly kind: WeekendDayKind;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly crew: number;
}

/** A letter the office recorded (`GET /working-time/weekend-notices`), the latest first. */
export interface WeekendNotice {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly notifiedOn: string;
  readonly notifiedTo: string;
  readonly ground: string;
  readonly days: readonly NoticeDay[];
  readonly recordedByName: string;
  readonly recordedAt: string;
}

/** The work planned at one site on one Saturday, Sunday or public holiday. */
export interface SiteDay extends NoticeDay {
  readonly worksiteId: string;
  readonly siteLabel: string;
  /** The holiday's name; null on an ordinary Saturday or Sunday. */
  readonly holidayName: string | null;
}

/** What a plan answers about days off, as `GET /plan` returns it. */
export interface PlanCalendar {
  readonly calendar: readonly CalendarEntry[];
  /** Days off of one site or region. */
  readonly siteCalendar?: readonly CalendarEntry[];
}

type HolidayName = (holiday: PublicHoliday) => string;

/** The statutory holidays of a stretch of days, by date. */
function statutory(from: string, to: string, name: HolidayName): Map<string, string> {
  const holidays = new Map<string, string>();
  for (let year = Number(from.slice(0, 4)); year <= Number(to.slice(0, 4)); year++)
    for (const { holiday, date } of belgianPublicHolidays(year)) holidays.set(date, name(holiday));
  return holidays;
}

/** The public holidays of a week: the statutory ones and the company's, replacement days too. */
export function holidaysOf(
  from: string,
  to: string,
  calendar: readonly CalendarEntry[],
  name: HolidayName,
): Map<string, string> {
  const holidays = statutory(from, to, name);
  for (let date = from; date <= to; date = shiftDays(date, 1))
    for (const entry of entriesOn(calendar, date))
      if (entry.kind === 'public-holiday') holidays.set(date, entry.name);
  return holidays;
}

/** The planned work per site on Saturdays, Sundays and public holidays, by date and site. */
export function siteDays(
  shifts: readonly WeekendShift[],
  plan: PlanCalendar,
  name: HolidayName,
  regionOf: (worksiteId: string) => Parameters<typeof reachesSite>[1]['region'] = () => null,
): SiteDay[] {
  const dates = shifts.map((shift) => shift.date).sort();
  const [first, last] = [dates[0], dates.at(-1)];
  if (first === undefined || last === undefined) return [];
  const holidays = holidaysOf(first, last, plan.calendar, name);
  const days = new Map<string, { day: SiteDay; workers: Set<string> }>();
  for (const shift of shifts) {
    const site = { id: shift.worksiteId, region: regionOf(shift.worksiteId) };
    const here = entriesOn(plan.siteCalendar ?? [], shift.date).find(
      (entry) => entry.kind === 'public-holiday' && reachesSite(entry, site),
    );
    const holidayName = here?.name ?? holidays.get(shift.date) ?? null;
    const weekday = isoWeekday(shift.date);
    if (holidayName === null && weekday < 6) continue;
    const key = `${shift.date} ${shift.worksiteId}`;
    const found = days.get(key);
    const workers = (found?.workers ?? new Set<string>()).add(shift.workerId);
    const { startsAt, endsAt } = found?.day ?? shift;
    days.set(key, {
      workers,
      day: {
        worksiteId: shift.worksiteId,
        siteLabel: shift.worksiteLabel,
        date: shift.date,
        kind: holidayName !== null ? 'public-holiday' : weekday === 6 ? 'saturday' : 'sunday',
        holidayName,
        startsAt: shift.startsAt < startsAt ? shift.startsAt : startsAt,
        endsAt: shift.endsAt > endsAt ? shift.endsAt : endsAt,
        crew: workers.size,
      },
    });
  }
  return [...days.values()]
    .map(({ day }) => day)
    .sort((a, b) => a.date.localeCompare(b.date) || a.siteLabel.localeCompare(b.siteLabel));
}

/** The company arrangement that says a kind of day is a regime in the work rules. */
export const REGIME: Readonly<Record<WeekendDayKind, ArrangementKind>> = {
  saturday: 'saturday-in-rules',
  sunday: 'sunday-in-rules',
  'public-holiday': 'holiday-in-rules',
};

/**
 * Whether the work rules provide for work on this day, as the company recorded it: an arrangement
 * for that kind of day, or the weekday among the days the work rules state (ADR 0063). A stated
 * weekday says nothing about a public holiday on it.
 */
export const inWorkRules = (
  day: Pick<SiteDay, 'date' | 'kind'>,
  arrangements: readonly Arrangement[],
  workRules: readonly WorkRulesHours[],
): boolean =>
  arrangements.some((a) => a.kind === REGIME[day.kind] && covers(a, day.date)) ||
  (day.kind !== 'public-holiday' &&
    (workRulesOn(workRules, day.date)?.hours?.days.includes(isoWeekday(day.date)) ?? false));

export type NoticeState =
  | { readonly state: 'covered' }
  | {
      readonly state: 'notified';
      readonly notice: WeekendNotice;
      /** The plan now has more workers or longer hours than the letter said. */
      readonly changed: boolean;
    }
  /** Before the day: the letter is due at the latest the day before. */
  | { readonly state: 'due'; readonly by: string }
  /** The day has come: within 24 hours after the start, if the day before was not possible. */
  | { readonly state: 'after-start'; readonly by: string; readonly time: string }
  | { readonly state: 'missed'; readonly by: string; readonly time: string };

/** The local date and time now, `2027-01-14T09:30`. */
export function localNow(timeZone: string, now: number = Date.now()): string {
  const { date, minute } = localMoment(now, timeZone);
  const two = (n: number): string => String(n).padStart(2, '0');
  return `${date}T${two(Math.floor(minute / 60))}:${two(minute % 60)}`;
}

/** `now` is the local date and time in the company's time zone, `2027-01-14T09:30`. */
export function noticeState(
  day: SiteDay,
  input: {
    readonly notices: readonly WeekendNotice[];
    readonly arrangements: readonly Arrangement[];
    readonly workRules: readonly WorkRulesHours[];
    readonly now: string;
  },
): NoticeState {
  for (const notice of input.notices) {
    if (notice.worksiteId !== day.worksiteId) continue;
    const said = notice.days.find((d) => d.date === day.date);
    if (said === undefined) continue;
    const changed =
      day.crew > said.crew || day.startsAt < said.startsAt || day.endsAt > said.endsAt;
    return { state: 'notified', notice, changed };
  }
  if (inWorkRules(day, input.arrangements, input.workRules)) return { state: 'covered' };
  if (input.now.slice(0, 10) < day.date) return { state: 'due', by: shiftDays(day.date, -1) };
  const by = shiftDays(day.date, 1);
  const time = day.startsAt;
  return { state: input.now <= `${by}T${time}` ? 'after-start' : 'missed', by, time };
}

/** From this many letters for one kind of day in a calendar year, a regime is worth a thought. */
export const REGIME_SUGGESTION = 3;

/** The kinds of day with at least three letters in the year and no regime recorded today. */
export function regimeSuggestions(
  notices: readonly WeekendNotice[],
  arrangements: readonly Arrangement[],
  today: string,
): { readonly kind: WeekendDayKind; readonly letters: number }[] {
  const year = today.slice(0, 4);
  return (['saturday', 'sunday', 'public-holiday'] as const)
    .filter((kind) => !arrangements.some((a) => a.kind === REGIME[kind] && covers(a, today)))
    .map((kind) => ({
      kind,
      letters: notices.filter((notice) =>
        notice.days.some((day) => day.kind === kind && day.date.startsWith(year)),
      ).length,
    }))
    .filter(({ letters }) => letters >= REGIME_SUGGESTION);
}

export type PlanNote = Extract<
  WorkingTimeNote,
  { kind: 'day-ceiling' | 'week-ceiling' | 'short-rest' | 'sunday' | 'public-holiday' | 'night' }
>;

const PLAN_KINDS: readonly WorkingTimeNote['kind'][] = [
  'day-ceiling',
  'week-ceiling',
  'short-rest',
  'sunday',
  'public-holiday',
  'night',
];

/**
 * Notes on the planned week before the work is done, per worker: the same limits as the notes on
 * recorded time. A plan holds no breaks, so the 8- and 40-hour limits and the break itself are
 * left to the recorded time; the 11- and 50-hour ceilings compare the planned length, breaks
 * included. The rest before Monday is not seen, since only the week shown is read.
 */
export function planNotes(
  shifts: readonly WeekendShift[],
  monday: string,
  calendar: readonly CalendarEntry[],
  name: HolidayName,
): { readonly workerId: string; readonly workerName: string; readonly note: PlanNote }[] {
  const sunday = shiftDays(monday, 6);
  const holidays = holidaysOf(monday, sunday, calendar, name);
  const years = new Set([Number(monday.slice(0, 4)), Number(sunday.slice(0, 4))]);
  const replacedHolidays = replacedHolidayDates(years, calendar);
  const workers = new Map<string, { workerName: string; entries: TimeEntry[] }>();
  // Planned times are wall-clock times, so they are compared as if the company were in UTC.
  const at = (date: string, time: string): string => `${date}T${time}:00.000Z`;
  for (const shift of [...shifts].sort(
    (a, b) => a.date.localeCompare(b.date) || a.startsAt.localeCompare(b.startsAt),
  )) {
    const worker = workers.get(shift.workerId) ?? { workerName: shift.workerName, entries: [] };
    worker.entries.push(
      { type: 'start', occurredAt: at(shift.date, shift.startsAt) },
      { type: 'stop', occurredAt: at(shift.date, shift.endsAt) },
    );
    workers.set(shift.workerId, worker);
  }
  return [...workers.entries()]
    .sort(([, a], [, b]) => a.workerName.localeCompare(b.workerName))
    .flatMap(([workerId, { workerName, entries }]) =>
      weekNotes({ monday, entries, before: [], timeZone: 'UTC', holidays, replacedHolidays })
        .filter((note): note is PlanNote => PLAN_KINDS.includes(note.kind))
        .map((note) => ({ workerId, workerName, note })),
    );
}
