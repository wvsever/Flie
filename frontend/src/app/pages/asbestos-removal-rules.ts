/**
 * A company that removes asbestos itself (BC48, ADR 0198): the last day for the notice to the labour
 * inspectorate and the trainings of the people planned, worked out on the device. Flie's reading of
 * the Code of well-being at work, arts. VI.3-27, § 2, VI.3-67 and VI.3-68; advice only, it stops no
 * plan and no time record.
 */
import type { SafetyValidity } from '../api/models';
import { shiftDays } from '../shared/today';
import { yearlyEnd } from './safety-rules';

/** Only the simple operations of annex VI.3-2, A, or any other technique. */
export type RemovalMethod = 'simple' | 'other';

export interface RemovalFacts {
  readonly noticeSentOn: string | null;
  /** The first day of the works that the notice states. */
  readonly noticeStartOn: string | null;
  /** The inspectorate's written agreement to urgent works. */
  readonly agreedOn: string | null;
}

export interface AsbestosRemoval extends RemovalFacts {
  readonly method: RemovalMethod | null;
  readonly noticeReference: string | null;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

/** Own removal work planned on a day (`GET /ready-check`). */
export interface PlannedRemoval extends RemovalFacts {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly method: RemovalMethod;
}

const NOTICE_DAYS = 15;

/** The notice goes at the latest 15 calendar days before the planned start (art. VI.3-27, § 2). */
export const lastNoticeDay = (start: string): string => shiftDays(start, -NOTICE_DAYS);

export type NoticeIssue = 'missing' | 'short' | 'moved';

/**
 * What is open about a notice: none sent, sent too late without a written agreement, or the work is
 * planned on another day than the notice states, which the inspectorate must hear of too.
 */
export function noticeIssues(facts: RemovalFacts, plannedOn: string): readonly NoticeIssue[] {
  const { noticeSentOn: sent, noticeStartOn: start } = facts;
  if (sent === null || start === null) return ['missing'];
  const issues: NoticeIssue[] = [];
  if (sent > lastNoticeDay(start) && facts.agreedOn === null) issues.push('short');
  if (start !== plannedOn) issues.push('moved');
  return issues;
}

export type TrainingState = 'held' | 'none' | 'lapsed';

/**
 * Whether someone's trainings cover asbestos removal on a day. The short training is for simple
 * operations only. A refresher carries a training on when it was followed before the training or the
 * last refresher ended; whoever missed one follows the basic training again (art. VI.3-68).
 */
export function removalTraining(
  records: readonly SafetyValidity[],
  method: RemovalMethod,
  day: string,
): TrainingState {
  const past = records.filter((record) => record.obtainedOn <= day);
  const endOf = (record: SafetyValidity): string =>
    record.validUntil ?? yearlyEnd(record.obtainedOn);
  const refreshers = past
    .filter(({ kind }) => kind === 'asbestos-refresher')
    .sort((a, b) => a.obtainedOn.localeCompare(b.obtainedOn));
  const basics = past.filter(
    ({ kind }) =>
      kind === 'asbestos-training' || (method === 'simple' && kind === 'asbestos-simple-training'),
  );
  if (basics.length === 0) return 'none';
  const held = basics.some((basic) => {
    let end = endOf(basic);
    for (const refresher of refreshers)
      if (
        refresher.obtainedOn >= basic.obtainedOn &&
        refresher.obtainedOn <= end &&
        endOf(refresher) > end
      )
        end = endOf(refresher);
    return end >= day;
  });
  return held ? 'held' : 'lapsed';
}
