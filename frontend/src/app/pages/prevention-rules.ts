/**
 * Reading the references to the company's prevention documents (BC37, ADR 0084): the period the
 * Code of well-being at work gives a plan, and where each kind stands today. Advice only.
 */
import { shiftDays } from '../shared/today';
import { addMonths } from './public-contract-rules';

export const PREVENTION_KINDS = ['global-plan', 'action-plan', 'external-service'] as const;
export type PreventionKind = (typeof PREVENTION_KINDS)[number];

export interface PreventionDocument {
  readonly id: string;
  readonly kind: PreventionKind;
  readonly reference: string | null;
  readonly organisation: string | null;
  readonly startsOn: string;
  readonly endsOn: string | null;
}

/** Code, arts. I.2-8 (five years) and I.2-9 (one service year); none for the external service. */
const MONTHS: Record<PreventionKind, number | null> = {
  'global-plan': 60,
  'action-plan': 12,
  'external-service': null,
};

/** The last day of a plan that starts on `startsOn`, to propose; '' when there is none. */
export function proposedEnd(kind: PreventionKind, startsOn: string): string {
  const months = MONTHS[kind];
  return months === null || !/^\d{4}-\d\d-\d\d$/.test(startsOn)
    ? ''
    : shiftDays(addMonths(startsOn, months), -1);
}

/** Flie's own choice, not a legal term: how long before its last day a document "ends soon". */
export const SOON_DAYS = 90;
export type PreventionState = 'not-recorded' | 'current' | 'ends-soon' | 'ended' | 'future';

export interface KindState {
  readonly state: PreventionState;
  /** The document the state is about: today's, else the latest. */
  readonly document: PreventionDocument | null;
}

/** A plan that follows on without a gap replaces "ends soon". */
export function kindState(
  documents: readonly PreventionDocument[],
  kind: PreventionKind,
  today: string,
): KindState {
  const own = documents
    .filter((one) => one.kind === kind)
    .sort((a, b) => b.startsOn.localeCompare(a.startsOn));
  const [latest] = own;
  if (latest === undefined) return { state: 'not-recorded', document: null };
  const current = own.find(
    (one) => one.startsOn <= today && (one.endsOn === null || one.endsOn >= today),
  );
  if (current === undefined)
    return { state: latest.startsOn > today ? 'future' : 'ended', document: latest };
  const { endsOn } = current;
  const soon =
    endsOn !== null &&
    shiftDays(endsOn, -SOON_DAYS) <= today &&
    !own.some(
      (one) => one.startsOn <= shiftDays(endsOn, 1) && (one.endsOn === null || one.endsOn > endsOn),
    );
  return { state: soon ? 'ends-soon' : 'current', document: current };
}

/**
 * Art. I.2-10: where there is a Committee, it has the draft of the next yearly action plan by the
 * first day of the second month before the service year starts.
 */
export function draftBy(endsOn: string): string {
  return addMonths(`${shiftDays(endsOn, 1).slice(0, 7)}-01`, -2);
}
