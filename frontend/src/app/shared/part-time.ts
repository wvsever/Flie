/**
 * Part-time workers (BC55, ADR 0124): the last day to give notice of a variable schedule, what was
 * published later than that, and where recorded time differs from the plan. Worked out in the
 * browser from the published plans and the time record. Advice only: Flie judges no contract and
 * no notice. Pure functions.
 */
import { belgianPublicHolidays } from './belgian-holidays';
import { localToday, shiftDays } from './today';

export interface PartTimeTerms {
  readonly schedule: 'fixed' | 'variable';
  readonly weeklyMinutes: number;
  readonly referenceMonths: number | null;
}

export interface PartTimeEngagement {
  readonly engagementId: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly terms: PartTimeTerms | null;
  readonly version: number;
}

export interface PlannedHours {
  readonly startsAt: string;
  readonly endsAt: string;
}

export interface PlannedDay {
  readonly workerId: string;
  readonly date: string;
  /** Oldest first. */
  readonly versions: readonly {
    readonly publishedAt: string;
    readonly shifts: readonly PlannedHours[];
  }[];
}

export interface DayOffRange {
  readonly startsOn: string;
  readonly endsOn: string;
}

export interface PartTimeOverview {
  readonly enabled: boolean;
  readonly noticeDays: number;
  readonly agreement: string | null;
  readonly appNotice: 'yes' | 'no' | null;
  readonly timeZone: string;
  readonly engagements: readonly PartTimeEngagement[];
  readonly planned: readonly PlannedDay[];
  readonly historyComplete: boolean;
  readonly daysOff: readonly DayOffRange[];
}

export type RecordOrigin = 'live' | 'later' | 'correction';

export interface RecordedSession {
  readonly date: string;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly workedMs: number;
  readonly breakMs: number;
  readonly events: readonly {
    readonly type: 'start' | 'break' | 'resume' | 'stop';
    readonly occurredAt: string;
    readonly receivedAt: string;
    readonly origin: RecordOrigin;
  }[];
}

/** Monday to Friday, no public holiday and no company day off: the careful count. */
export function isWorkingDay(date: string, daysOff: readonly DayOffRange[]): boolean {
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  if (weekday === 0 || weekday === 6) return false;
  if (belgianPublicHolidays(Number(date.slice(0, 4))).some((day) => day.date === date))
    return false;
  return !daysOff.some((day) => day.startsOn <= date && day.endsOn >= date);
}

/**
 * The last working day on which notice still leaves the given number of full working days before
 * the shift (Work Rules Act, art. 6, § 1, 1°). The day of the notice and the shift's own day do
 * not count: a careful reading, since the Act does not say how to count.
 */
export function lastNoticeDay(
  shiftDate: string,
  days: number,
  daysOff: readonly DayOffRange[],
): string {
  let date = shiftDate;
  let left = days + 1;
  // A company closed for years would never end the count; a year back is far enough.
  for (let step = 0; step < 366 && left > 0; step++) {
    date = shiftDays(date, -1);
    if (isWorkingDay(date, daysOff)) left--;
  }
  return date;
}

export const hoursText = (shifts: readonly PlannedHours[]): string =>
  [...shifts]
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map((shift) => `${shift.startsAt}–${shift.endsAt}`)
    .join(', ');

export interface NoticeStep {
  readonly kind: 'planned' | 'changed' | 'cancelled';
  readonly publishedOn: string;
  readonly hours: string;
  /** Published after the last day for notice. */
  readonly late: boolean;
}

export interface NoticeDay {
  readonly date: string;
  readonly lastDay: string;
  readonly steps: readonly NoticeStep[];
  readonly late: boolean;
}

/** Each publication that changed the hours of a day; another site with the same hours is none. */
export function noticeOf(
  day: PlannedDay,
  days: number,
  daysOff: readonly DayOffRange[],
  timeZone: string,
): NoticeDay {
  const lastDay = lastNoticeDay(day.date, days, daysOff);
  const steps: NoticeStep[] = [];
  let before = '';
  for (const version of day.versions) {
    const hours = hoursText(version.shifts);
    if (hours === before) continue;
    const publishedOn = localToday(timeZone, new Date(version.publishedAt));
    steps.push({
      kind: before === '' ? 'planned' : hours === '' ? 'cancelled' : 'changed',
      publishedOn,
      hours,
      late: publishedOn > lastDay,
    });
    before = hours;
  }
  return { date: day.date, lastDay, steps, late: steps.some((step) => step.late) };
}

/** The hours in the newest plan that names the day; empty when the day was taken off it. */
export const newestHours = (day: PlannedDay | undefined): readonly PlannedHours[] =>
  day?.versions.at(-1)?.shifts ?? [];

/**
 * The plan as it stood when the day began: the last one published before it. A plan published on
 * the day itself changes a schedule that already ran.
 */
export function hoursAtDawn(day: PlannedDay | undefined, timeZone: string): PlannedHours[] {
  const before = (day?.versions ?? []).filter(
    (version) => localToday(timeZone, new Date(version.publishedAt)) < (day?.date ?? ''),
  );
  return [...(before.at(-1)?.shifts ?? [])];
}

const clock = (iso: string, timeZone: string): string =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(iso));

const minutesOf = (time: string): number =>
  Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

export interface DeviationDay {
  readonly date: string;
  readonly planned: string;
  /** Local times of each session; an end is empty while the session runs. */
  readonly recorded: readonly {
    readonly start: string;
    readonly end: string;
    readonly breaks: readonly string[];
    readonly breakMinutes: number;
  }[];
  readonly kind: 'same' | 'differs' | 'not-planned' | 'not-recorded' | 'running';
  /** Minutes later (positive) or earlier than planned. */
  readonly startDiff: number;
  readonly endDiff: number;
  /** Whether an entry came in afterwards or was added by a reviewer. */
  readonly later: boolean;
  readonly corrected: boolean;
}

/** Every day up to `until` with a plan or a record, compared to the minute. */
export function deviations(
  planned: readonly PlannedDay[],
  sessions: readonly RecordedSession[],
  timeZone: string,
  until: string,
): DeviationDay[] {
  const dates = [
    ...new Set([...planned.map((day) => day.date), ...sessions.map((session) => session.date)]),
  ].sort();
  return dates.flatMap((date): DeviationDay[] => {
    if (date > until) return [];
    const plan = hoursAtDawn(
      planned.find((day) => day.date === date),
      timeZone,
    ).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    const own = sessions
      .filter((session) => session.date === date)
      .sort((a, b) => a.startedAt.localeCompare(b.startedAt));
    if (plan.length === 0 && own.length === 0) return [];
    const recorded = own.map((session) => ({
      start: clock(session.startedAt, timeZone),
      end: session.endedAt === null ? '' : clock(session.endedAt, timeZone),
      breaks: session.events.flatMap((event, index) => {
        if (event.type !== 'break') return [];
        const next = session.events[index + 1];
        const end = next === undefined ? '' : clock(next.occurredAt, timeZone);
        return [`${clock(event.occurredAt, timeZone)}–${end}`];
      }),
      breakMinutes: Math.round(session.breakMs / 60_000),
    }));
    const [first, last] = [own[0], own.at(-1)];
    const ends = plan.map((shift) => shift.endsAt).sort();
    let startDiff = 0;
    let endDiff = 0;
    let kind: DeviationDay['kind'] = 'same';
    if (first === undefined || last === undefined) kind = 'not-recorded';
    else if (plan.length === 0) kind = 'not-planned';
    else {
      startDiff =
        minutesOf(clock(first.startedAt, timeZone)) - minutesOf(plan[0]?.startsAt ?? '00:00');
      if (last.endedAt === null) kind = 'running';
      else {
        // An end after midnight belongs to the day the session started.
        const overnight = localToday(timeZone, new Date(last.endedAt)) > date ? 1_440 : 0;
        endDiff =
          minutesOf(clock(last.endedAt, timeZone)) + overnight - minutesOf(ends.at(-1) ?? '00:00');
        if (startDiff !== 0 || endDiff !== 0 || own.length !== plan.length) kind = 'differs';
      }
    }
    const origins = own.flatMap((session) => session.events.map((event) => event.origin));
    return [
      {
        date,
        planned: hoursText(plan),
        recorded,
        kind,
        startDiff,
        endDiff,
        later: origins.includes('later'),
        corrected: origins.includes('correction'),
      },
    ];
  });
}

/** Weekly hours as typed, "24", "24,5" or "24:30", in minutes; null when not readable. */
export function parseWeeklyHours(text: string): number | null {
  const match = /^(\d{1,2})(?:[.,](\d{1,2})|:([0-5]\d))?$/.exec(text.trim());
  if (match === null) return null;
  const part = match[2] === undefined ? Number(match[3] ?? 0) : Number(`0.${match[2]}`) * 60;
  const minutes = Number(match[1]) * 60 + Math.round(part);
  return minutes >= 1 && minutes <= 2_400 ? minutes : null;
}

export const weeklyHoursText = (minutes: number): string =>
  `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;

/** Under six years, or none set, the time record may go before art. 167 of the 1989 Act allows. */
export const keepsLongEnough = (years: number | null): boolean => years !== null && years >= 6;
