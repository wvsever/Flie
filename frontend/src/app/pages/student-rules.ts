/**
 * Notes about students (BC90, ADR 0155), worked out in the browser from what the office typed, the
 * plan and the approved hours. Advice only, and not validated by a specialist.
 *
 * - The contract is written at the latest when the student starts: Act of 3 July 1978, art. 123
 *   (legal-sources/employment-contracts-act-1978).
 * - Saturdays, PC 124 agreement of 11 September 2014
 *   (legal-sources/pc124-cao-2014-09-11-student-saturday-work): a letter to the chair of the joint
 *   committee (art. 4), a risk analysis signed by the student before the first work (art. 6: a later
 *   one does not repair that, so it is compared with the first day), and no Saturday work with actual economic unemployment in that week or the next (art. 7).
 * - Basic safety training is the sector's own rule for work on a site (BC8, ADR 0039); the note
 *   only says that none is recorded.
 * Pure functions.
 */
import { mondayOf, shiftDays } from '../shared/today';
import { weekday } from './economic-unemployment-rules';

export interface StudentContract {
  readonly workerId: string;
  readonly engagementId: string;
  readonly contractSignedOn: string | null;
  readonly declared: readonly { readonly quarter: string; readonly hours: number }[];
  readonly chairLetterOn: string | null;
  readonly riskTalkOn: string | null;
}

export interface StudentQuarter {
  readonly quarter: string;
  readonly hours: number;
  readonly approvedMinutes: number;
  readonly plannedMinutes: number;
}

/** Minutes above the declared hours; 0 when they fit. */
export const minutesOver = (line: StudentQuarter): number =>
  Math.max(0, line.approvedMinutes + line.plannedMinutes - line.hours * 60);

export type ContractNote = 'contract-missing' | 'contract-late';

/** Signed on the first day itself gives nothing: Flie does not know the hour. */
export function contractNote(signedOn: string | null, firstDay: string): ContractNote | null {
  if (signedOn === null) return 'contract-missing';
  return signedOn > firstDay ? 'contract-late' : null;
}

/** What `GET /student-contracts/plan` returns for the planned week. */
export interface StudentPlan {
  readonly enabled: boolean;
  readonly students: readonly (Omit<StudentContract, 'declared'> & {
    readonly startsOn: string;
    readonly endsOn: string | null;
    readonly firstDay: string | null;
  })[];
  readonly basicSafety: readonly {
    readonly workerId: string;
    readonly obtainedOn: string;
    readonly validUntil: string | null;
  }[];
  readonly unemploymentDays: readonly string[];
}

export const STUDENT_NOTES = [
  'contract-missing',
  'contract-late',
  'saturday-letter',
  'saturday-risk-talk',
  'saturday-safety',
  'saturday-unemployment',
] as const;
export type StudentNoteKind = (typeof STUDENT_NOTES)[number];

export interface StudentNote {
  readonly workerId: string;
  readonly kind: StudentNoteKind;
  /** The planned days it is about, in order. */
  readonly dates: readonly string[];
}

export function studentNotes(
  plan: StudentPlan,
  shifts: readonly { readonly workerId: string; readonly date: string }[],
): readonly StudentNote[] {
  const notes: StudentNote[] = [];
  for (const student of plan.students) {
    const { workerId } = student;
    const dates = [
      ...new Set(
        shifts
          .filter(
            (shift) =>
              shift.workerId === workerId &&
              shift.date >= student.startsOn &&
              shift.date <= (student.endsOn ?? shift.date),
          )
          .map((shift) => shift.date),
      ),
    ].sort();
    const [first] = dates;
    if (first === undefined) continue;
    const contract = contractNote(student.contractSignedOn, student.firstDay ?? first);
    if (contract !== null) notes.push({ workerId, kind: contract, dates });
    const saturdays = dates.filter((date) => weekday(date) === 6);
    const add = (kind: StudentNoteKind, applies: (date: string) => boolean): void => {
      const about = saturdays.filter(applies);
      if (about.length > 0) notes.push({ workerId, kind, dates: about });
    };
    add(
      'saturday-letter',
      (date) => student.chairLetterOn === null || student.chairLetterOn > date,
    );
    const firstDay = student.firstDay ?? first;
    add('saturday-risk-talk', () => student.riskTalkOn === null || student.riskTalkOn > firstDay);
    add(
      'saturday-safety',
      (date) =>
        !plan.basicSafety.some(
          (record) =>
            record.workerId === workerId &&
            record.obtainedOn <= date &&
            (record.validUntil ?? date) >= date,
        ),
    );
    add('saturday-unemployment', (date) => {
      const monday = mondayOf(date);
      return plan.unemploymentDays.some((day) => day >= monday && day <= shiftDays(monday, 13));
    });
  }
  return notes;
}
