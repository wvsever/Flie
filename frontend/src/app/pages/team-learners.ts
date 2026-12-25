/**
 * Who the office's own lists name as a student or a learner on a day (BC51 with BC75 and BC90,
 * ADR 0180), so the team-work page can tick them. Students and learners in alternating training
 * don't count for a team (Income Tax Code 1992, art. 275/5, § 5); a young worker does. Pure
 * function; nothing is stored.
 */
import type { Apprentice } from './apprentice-rules';

/** `GET /student-contracts`, as far as this needs it; both lists are empty while it is off. */
export interface StudentList {
  readonly records: readonly { readonly engagementId: string }[];
  readonly engagements: readonly {
    readonly id: string;
    readonly workerId: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
  }[];
}

export interface Learners {
  readonly students: StudentList | null;
  readonly apprentices: readonly Apprentice[] | null;
}

/** The workers a list names on a day; a list that could not be read (null) names nobody. */
export function learnersOn({ students, apprentices }: Learners, date: string): ReadonlySet<string> {
  const runs = (one: { readonly startsOn: string; readonly endsOn: string | null }): boolean =>
    one.startsOn <= date && (one.endsOn ?? date) >= date;
  const engaged = new Set((students?.records ?? []).map((record) => record.engagementId));
  return new Set([
    ...(students?.engagements ?? [])
      .filter((engagement) => engaged.has(engagement.id) && runs(engagement))
      .map((engagement) => engagement.workerId),
    ...(apprentices ?? [])
      .filter((record) => record.kind !== 'young-worker' && runs(record))
      .map((record) => record.workerId),
  ]);
}
