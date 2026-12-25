/**
 * Apprentices, students and young workers (BC75, ADR 0144): the mentor, the school days and the
 * agreement's days, for notes beside the plan. Often about minors, so no school, result, parent or
 * allowance has a field, and the eighteenth birthday is stored only while it is ahead. Pure
 * functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';

export const APPRENTICE_KINDS = ['alternating', 'student', 'young-worker'] as const;
export type ApprenticeKind = (typeof APPRENTICE_KINDS)[number];

export interface Apprentice {
  readonly workerId: string;
  readonly mentorWorkerId: string | null;
  readonly kind: ApprenticeKind;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  /** Weekdays at school in order: Monday is 1, Saturday is 6. */
  readonly schoolDays: readonly number[];
  /** The eighteenth birthday; null when not given or already past. */
  readonly adultOn: LocalDate | null;
}

const isSchoolDay = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 6;

export function readApprentice(body: Body, today: LocalDate): ReadFields<Apprentice> {
  const { workerId, startsOn } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  const mentorWorkerId = body['mentorWorkerId'] ?? null;
  if (mentorWorkerId !== null && !isUuid(mentorWorkerId)) return bad('mentorWorkerId', 'uuid');
  if (mentorWorkerId === workerId) return bad('mentorWorkerId', 'self');
  const kind = oneOf(APPRENTICE_KINDS, body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  if (!isLocalDate(startsOn)) return bad('startsOn', 'date');
  const endsOn = optionalDate(body['endsOn']);
  if (endsOn === undefined) return bad('endsOn', 'date');
  if (endsOn !== null && endsOn < startsOn) return bad('endsOn', 'before-start');
  const raw: unknown = body['schoolDays'] ?? [];
  if (!Array.isArray(raw)) return bad('schoolDays', 'list');
  const schoolDays = raw as unknown[];
  if (!schoolDays.every(isSchoolDay)) return bad('schoolDays', 'range');
  if (new Set(schoolDays).size !== schoolDays.length) return bad('schoolDays', 'repeated');
  const adultOn = optionalDate(body['adultOn']);
  if (adultOn === undefined) return bad('adultOn', 'date');
  // Nobody here is younger than fifteen (Labour Act, art. 2), so a later day is a mistake.
  if (adultOn !== null && Number(adultOn.slice(0, 4)) > Number(today.slice(0, 4)) + 4)
    return bad('adultOn', 'too-late');
  return {
    ok: true,
    fields: {
      workerId,
      mentorWorkerId,
      kind,
      startsOn,
      endsOn,
      schoolDays: [...schoolDays].sort((a, b) => a - b),
      adultOn: adultOn !== null && adultOn > today ? adultOn : null,
    },
  };
}
