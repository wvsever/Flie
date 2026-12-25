/**
 * What trainings (BC74, ADR 0143) and safety qualifications (BC8, ADR 0039) say about each other
 * (ADR 0180), worked out in the browser: who of a training already has a qualification from it, and
 * whose qualifications end soon. Attendance shows that somebody was there, never that they passed.
 * Pure functions.
 */
import type { SafetyKind, SafetyQualification } from '../api/models';
import { shiftDays } from '../shared/today';
import type { Training } from './training-rules';

/** Somebody who was at a training. */
export interface Attendee {
  readonly workerId: string;
  /** The last day they were there: the day a qualification is recorded as obtained. */
  readonly lastDay: string;
  readonly minutes: number;
  /** A qualification of the chosen kind was obtained during the training. */
  readonly recorded: boolean;
}

export function attendees(
  training: Training,
  qualifications: readonly SafetyQualification[],
  kind: SafetyKind,
): Attendee[] {
  const people = new Map<string, { lastDay: string; minutes: number }>();
  for (const { workerId, date, minutes } of training.attendance) {
    const one = people.get(workerId) ?? { lastDay: date, minutes: 0 };
    people.set(workerId, {
      lastDay: date > one.lastDay ? date : one.lastDay,
      minutes: one.minutes + minutes,
    });
  }
  return [...people].map(([workerId, one]) => ({
    workerId,
    ...one,
    recorded: qualifications.some(
      (record) =>
        record.workerId === workerId &&
        record.kind === kind &&
        record.exemptionReason === null &&
        record.obtainedOn >= training.startsOn &&
        record.obtainedOn <= training.endsOn,
    ),
  }));
}

/** Days ahead, and back, that a last day counts for the list. Flie's choice, not the law's. */
export const NEEDED_AHEAD = 90;
export const NEEDED_BACK = 365;

export interface TrainingNeed {
  readonly kind: SafetyKind;
  /** The course name; only for `other`, whose kind says nothing. */
  readonly label: string | null;
  readonly people: readonly { readonly workerId: string; readonly endsOn: string }[];
}

/**
 * Per kind, the active workers whose last record or exemption of that kind ends within 90 days or
 * ended in the past year. One without a last day needs nothing.
 */
export function trainingNeeds(
  qualifications: readonly SafetyQualification[],
  active: ReadonlySet<string>,
  today: string,
): TrainingNeed[] {
  const groups = new Map<
    string,
    { kind: SafetyKind; label: string | null; last: Map<string, string | null> }
  >();
  for (const { workerId, kind, label: name, validUntil } of qualifications) {
    if (!active.has(workerId)) continue;
    const label = kind === 'other' ? name : null;
    const key = `${kind} ${label ?? ''}`;
    const group = groups.get(key) ?? { kind, label, last: new Map<string, string | null>() };
    const before = group.last.get(workerId);
    if (before !== null)
      group.last.set(
        workerId,
        validUntil === null || before === undefined || validUntil > before ? validUntil : before,
      );
    groups.set(key, group);
  }
  return [...groups.values()].flatMap(({ kind, label, last }) => {
    const people = [...last]
      .flatMap(([workerId, endsOn]) =>
        endsOn !== null &&
        endsOn <= shiftDays(today, NEEDED_AHEAD) &&
        endsOn >= shiftDays(today, -NEEDED_BACK)
          ? [{ workerId, endsOn }]
          : [],
      )
      .sort((a, b) => a.endsOn.localeCompare(b.endsOn) || a.workerId.localeCompare(b.workerId));
    return people.length === 0 ? [] : [{ kind, label, people }];
  });
}
