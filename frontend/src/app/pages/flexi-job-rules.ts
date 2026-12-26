/**
 * Notes about flexi-jobs (BC89, ADR 0154), worked out in the browser from what the office typed,
 * the plan and the recorded starts. Advice only: nothing here stops a plan or a time record, and
 * none of it was validated by a specialist.
 *
 * - The framework agreement comes before the first employment: Act of 16 November 2015, art. 6
 *   (legal-sources/flexi-job-act-2015-11-16).
 * - The sector keeps building work on a site for pensioners with basic safety training: PC 124
 *   agreement of 15 October 2026, arts. 3 and 4 (legal-sources/pc124-cao-2026-10-15-flexi-jobs),
 *   from 1 July 2026 to 30 June 2027. No royal decree making it binding was found.
 * Pure functions.
 */
import { quarterOf } from './contract-quarters';

export type Pensioner = 'yes' | 'no' | 'unknown';

export interface FlexiJob {
  readonly workerId: string;
  readonly engagementId: string;
  readonly agreementSignedOn: string | null;
  readonly checkedQuarters: readonly string[];
  readonly pensioner: Pensioner;
}

/** A flexi-job worker planned that day, as `GET /flexi-jobs/day` returns them. */
export interface FlexiDayWorker extends Omit<FlexiJob, 'engagementId'> {
  readonly workerName: string;
  readonly firstDay: string | null;
  readonly basicSafety: boolean;
  readonly shifts: readonly {
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly startsAt: string;
    readonly endsAt: string;
    readonly construction: 'yes' | 'no' | 'unknown';
  }[];
  readonly starts: readonly string[];
}

export const SECTOR_AGREEMENT = { from: '2026-07-01', until: '2027-06-30' } as const;

export type AgreementNote = 'agreement-missing' | 'agreement-late';
export type FlexiNote =
  AgreementNote | 'quarter-unchecked' | 'sector-site' | 'sector-ended' | 'no-start';

/** Signed on the first day itself gives nothing: Flie does not know the hour. */
export function agreementNote(
  signedOn: string | null,
  firstDay: string | null,
): AgreementNote | null {
  if (signedOn === null) return 'agreement-missing';
  return firstDay !== null && signedOn > firstDay ? 'agreement-late' : null;
}

/**
 * What to show for one worker on `date`. `time` is the clock at the company (HH:MM) when `date` is
 * today, and null for a day ahead.
 */
export function flexiNotes(
  worker: FlexiDayWorker,
  date: string,
  time: string | null,
): readonly FlexiNote[] {
  const notes: FlexiNote[] = [];
  const agreement = agreementNote(worker.agreementSignedOn, worker.firstDay);
  if (agreement !== null) notes.push(agreement);
  if (!worker.checkedQuarters.includes(quarterOf(date))) notes.push('quarter-unchecked');
  // A place recorded as no construction site, such as the yard, is outside the sector's limit.
  if (worker.shifts.some((shift) => shift.construction !== 'no')) {
    if (date > SECTOR_AGREEMENT.until) notes.push('sector-ended');
    else if (date >= SECTOR_AGREEMENT.from && !(worker.pensioner === 'yes' && worker.basicSafety))
      notes.push('sector-site');
  }
  // One start is enough for a day with two shifts: work may go on from one into the other.
  if (
    time !== null &&
    worker.starts.length === 0 &&
    worker.shifts.some((shift) => shift.startsAt <= time)
  )
    notes.push('no-start');
  return notes;
}
