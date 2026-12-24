/**
 * Trainings, who followed them and the refund asked from Constructiv (BC74, ADR 0143). The office
 * records facts; the browser checks them against Constructiv's published conditions, adds up the
 * hours and prints the lists. No amount is stored. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';
import { textLine } from './site-safety-records';

export const TRAINING_KINDS = [
  'in-company',
  'weekday',
  'winter',
  'saturday',
  'evening',
  'other',
] as const;
export type TrainingKind = (typeof TRAINING_KINDS)[number];
export const TRAINING_OUTCOMES = ['received', 'refused'] as const;
export type TrainingOutcome = (typeof TRAINING_OUTCOMES)[number];

export interface TrainingAttendance {
  readonly workerId: string;
  readonly date: LocalDate;
  readonly minutes: number;
}

export interface Training {
  readonly title: string;
  readonly provider: string | null;
  readonly kind: TrainingKind;
  readonly formal: boolean;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate;
  readonly plannedPeople: number | null;
  readonly planSentOn: LocalDate | null;
  readonly planApprovedOn: LocalDate | null;
  /** Where the proof of attendance is kept. */
  readonly proof: string | null;
  readonly askedOn: LocalDate | null;
  readonly outcome: TrainingOutcome | null;
  readonly outcomeOn: LocalDate | null;
  /** By date, then worker. */
  readonly attendance: readonly TrainingAttendance[];
}

/** Lines of attendance on one training; it bounds the size of a request. */
export const ATTENDANCE_MAX = 500;
const PEOPLE_MAX = 500;
const MINUTES = [15, 720] as const;

const isWhole = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;

function readAttendance(
  raw: unknown,
  startsOn: LocalDate,
  endsOn: LocalDate,
  today: LocalDate,
): readonly TrainingAttendance[] | string {
  if (!Array.isArray(raw)) return 'list';
  if (raw.length > ATTENDANCE_MAX) return 'too-many';
  const lines: TrainingAttendance[] = [];
  const seen = new Set<string>();
  for (const line of raw as unknown[]) {
    if (typeof line !== 'object' || line === null) return 'list';
    const { workerId, date, minutes } = line as Body;
    if (!isUuid(workerId)) return 'uuid';
    if (!isLocalDate(date)) return 'date';
    if (date < startsOn || date > endsOn) return 'outside-training';
    // Planned people are a number; attendance says who was there.
    if (date > today) return 'not-after-today';
    if (!isWhole(minutes, ...MINUTES)) return 'minutes';
    if (seen.has(`${date} ${workerId}`)) return 'repeated';
    seen.add(`${date} ${workerId}`);
    lines.push({ workerId, date, minutes });
  }
  return lines.sort((a, b) => a.date.localeCompare(b.date) || a.workerId.localeCompare(b.workerId));
}

export function readTraining(body: Body, today: LocalDate): ReadFields<Training> {
  const title = textLine(body['title'], 120);
  if (title === undefined || title === null)
    return bad('title', title === null ? 'required' : 'length');
  const provider = textLine(body['provider'], 80);
  if (provider === undefined) return bad('provider', 'length');
  const kind = oneOf(TRAINING_KINDS, body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const formal = body['formal'];
  if (typeof formal !== 'boolean') return bad('formal', 'boolean');
  const { startsOn, endsOn } = body;
  if (!isLocalDate(startsOn)) return bad('startsOn', 'date');
  if (!isLocalDate(endsOn)) return bad('endsOn', 'date');
  if (endsOn < startsOn) return bad('endsOn', 'before-start');
  const plannedPeople = body['plannedPeople'] ?? null;
  if (plannedPeople !== null && !isWhole(plannedPeople, 1, PEOPLE_MAX))
    return bad('plannedPeople', 'range');

  const days: Record<'planSentOn' | 'planApprovedOn' | 'askedOn' | 'outcomeOn', LocalDate | null> =
    { planSentOn: null, planApprovedOn: null, askedOn: null, outcomeOn: null };
  for (const field of Object.keys(days) as (keyof typeof days)[]) {
    const value = optionalDate(body[field]);
    if (value === undefined) return bad(field, 'date');
    if (value !== null && value > today) return bad(field, 'not-after-today');
    days[field] = value;
  }
  const { planSentOn, planApprovedOn, askedOn, outcomeOn } = days;
  if (planApprovedOn !== null) {
    if (planSentOn === null) return bad('planSentOn', 'required');
    if (planApprovedOn < planSentOn) return bad('planApprovedOn', 'before-sent');
  }
  const proof = textLine(body['proof'], 120);
  if (proof === undefined) return bad('proof', 'length');
  const raw = body['outcome'] ?? null;
  const outcome = raw === null ? null : oneOf(TRAINING_OUTCOMES, raw);
  if (outcome === undefined) return bad('outcome', 'unknown');
  if ((outcome === null) !== (outcomeOn === null))
    return bad('outcomeOn', outcome === null ? 'not-allowed' : 'required');
  if (outcomeOn !== null) {
    if (askedOn === null) return bad('askedOn', 'required');
    if (outcomeOn < askedOn) return bad('outcomeOn', 'before-asked');
  }
  const attendance = readAttendance(body['attendance'] ?? [], startsOn, endsOn, today);
  if (typeof attendance === 'string') return bad('attendance', attendance);
  return {
    ok: true,
    fields: {
      title,
      provider,
      kind,
      formal,
      startsOn,
      endsOn,
      plannedPeople,
      planSentOn,
      planApprovedOn,
      proof,
      askedOn,
      outcome,
      outcomeOn,
      attendance,
    },
  };
}
