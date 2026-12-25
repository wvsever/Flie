/**
 * What the office notes about a student (BC90, ADR 0155): when the contract was signed, the hours it
 * declared per quarter and, for Saturday work, the two formalities of the sector's agreement of
 * 11 September 2014 (arts. 4 and 6). No birth date, school or certificate has a field. Also the
 * count of a student's hours per quarter. Pure functions, no I/O.
 */
import { localDateIn, startOfLocalDay, type LocalDate } from './dates';
import { bad, isUuid, optionalDate, type Body, type ReadFields } from './office-records';
import { isQuarter, quarterOf, quarterRange, QUARTERS_MAX } from './quarters';
import type { TimeEvent } from './time';
import { addDays, weekStart } from './timesheets';

export interface DeclaredHours {
  readonly quarter: string;
  /** Whole hours, as Dimona takes them. */
  readonly hours: number;
}

export interface StudentContract {
  readonly workerId: string;
  readonly engagementId: string;
  readonly contractSignedOn: LocalDate | null;
  /** In order, one line per quarter. */
  readonly declared: readonly DeclaredHours[];
  /** The letter to the chair of the joint committee before students work on a Saturday. */
  readonly chairLetterOn: LocalDate | null;
  /** The risk analysis discussed with the student and signed by them. */
  readonly riskTalkOn: LocalDate | null;
}

/** The hours a year at the student contribution (royal decree of 28 November 1969, art. 17bis). */
export const STUDENT_HOURS_MAX = 650;

function readDeclared(raw: unknown): readonly DeclaredHours[] | string {
  if (!Array.isArray(raw) || raw.length > QUARTERS_MAX) return 'list';
  const lines: DeclaredHours[] = [];
  for (const one of raw as readonly unknown[]) {
    if (typeof one !== 'object' || one === null) return 'list';
    const { quarter, hours } = one as Body;
    if (!isQuarter(quarter)) return 'quarter';
    if (typeof hours !== 'number' || !Number.isInteger(hours) || hours < 1) return 'hours';
    if (hours > STUDENT_HOURS_MAX) return 'hours';
    if (lines.some((line) => line.quarter === quarter)) return 'repeated';
    lines.push({ quarter, hours });
  }
  return lines.sort((a, b) => a.quarter.localeCompare(b.quarter));
}

export function readStudentContract(body: Body, today: LocalDate): ReadFields<StudentContract> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const days: Partial<Record<'contractSignedOn' | 'chairLetterOn' | 'riskTalkOn', string | null>> =
    {};
  for (const field of ['contractSignedOn', 'chairLetterOn', 'riskTalkOn'] as const) {
    const day = optionalDate(body[field]);
    if (day === undefined) return bad(field, 'date');
    if (day !== null && day > today) return bad(field, 'not-after-today');
    days[field] = day;
  }
  const declared = readDeclared(body['declared'] ?? []);
  if (typeof declared === 'string') return bad('declared', declared);
  return {
    ok: true,
    fields: {
      workerId,
      engagementId,
      contractSignedOn: days.contractSignedOn ?? null,
      declared,
      chairLetterOn: days.chairLetterOn ?? null,
      riskTalkOn: days.riskTalkOn ?? null,
    },
  };
}

export interface QuarterHours extends DeclaredHours {
  readonly approvedMinutes: number;
  /** Planned and not in an approved week, or still ahead; a planned shift holds no break. */
  readonly plannedMinutes: number;
}

export interface PlannedTime {
  readonly date: LocalDate;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** The stretches of work, breaks taken out, of the sessions that started in an approved week. */
function approvedStretches(
  timeline: readonly TimeEvent[],
  approvedWeeks: ReadonlySet<string>,
  timeZone: string,
): (readonly [number, number])[] {
  const stretches: (readonly [number, number])[] = [];
  let open: number | null = null;
  let working = false;
  let counts = false;
  for (const { type, occurredAt } of timeline) {
    const at = Date.parse(occurredAt);
    if (type === 'start') {
      counts = approvedWeeks.has(weekStart(localDateIn(new Date(occurredAt), timeZone)));
      working = true;
    } else if (open !== null && at > open && counts) stretches.push([open, at]);
    // A break or stop before any start is the tail of a session outside what was read.
    open = working && (type === 'start' || type === 'resume') ? at : null;
    if (type === 'stop') working = false;
  }
  return stretches;
}

const minuteOfDay = (time: string): number =>
  Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

/**
 * The declared, approved and planned hours of each declared quarter. Work across a quarter's end
 * counts in each quarter for its own part.
 */
export function studentHours(
  declared: readonly DeclaredHours[],
  timeline: readonly TimeEvent[],
  shifts: readonly PlannedTime[],
  approvedWeeks: ReadonlySet<string>,
  timeZone: string,
  today: LocalDate,
): readonly QuarterHours[] {
  const stretches = approvedStretches(timeline, approvedWeeks, timeZone);
  const planned = shifts.filter(({ date }) => date > today || !approvedWeeks.has(weekStart(date)));
  return declared.map(({ quarter, hours }) => {
    const { from, to } = quarterRange(quarter);
    const start = Date.parse(startOfLocalDay(from, timeZone));
    const end = Date.parse(startOfLocalDay(addDays(to, 1), timeZone));
    const approved = stretches.reduce(
      (sum, [first, last]) => sum + Math.max(0, Math.min(last, end) - Math.max(first, start)),
      0,
    );
    let plannedMinutes = 0;
    for (const { date, startsAt, endsAt } of planned) {
      const [first, last] = [minuteOfDay(startsAt), minuteOfDay(endsAt)];
      const overnight = last <= first;
      if (quarterOf(date) === quarter) plannedMinutes += (overnight ? 1440 : last) - first;
      if (overnight && quarterOf(addDays(date, 1)) === quarter) plannedMinutes += last;
    }
    return {
      quarter,
      hours,
      approvedMinutes: Math.round(approved / 60_000),
      plannedMinutes,
    };
  });
}
