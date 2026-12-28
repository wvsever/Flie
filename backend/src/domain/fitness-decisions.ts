/**
 * The outcome of a worker's health assessment, as the occupational physician's form gives it (BC8
 * and BC37, ADR 0210; Code on Well-being at Work, arts. I.4-46 to I.4-49). Health data, so only the
 * outcome and two days have a field: no reason, diagnosis, recommendation, name of a doctor or copy
 * of the form. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';

/** `adapted`: the form asks for measures or other work. `not-fit`: not this work, for now or for good. */
export const FITNESS_OUTCOMES = ['fit', 'adapted', 'not-fit'] as const;
export type FitnessOutcome = (typeof FITNESS_OUTCOMES)[number];

export interface FitnessDecision {
  readonly workerId: string;
  readonly engagementId: string;
  readonly outcome: FitnessOutcome;
  readonly decidedOn: LocalDate;
  /** The day of the next assessment, or the last day the decision holds, as the form says. */
  readonly nextOn: LocalDate | null;
}

export function readFitnessDecision(body: Body, today: LocalDate): ReadFields<FitnessDecision> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  // Never a default: an empty answer must not become a decision about somebody's health.
  const outcome = oneOf(FITNESS_OUTCOMES, body['outcome']);
  if (outcome === undefined) return bad('outcome', 'required');
  const decidedOn = optionalDate(body['decidedOn']);
  if (decidedOn === undefined) return bad('decidedOn', 'date');
  if (decidedOn === null) return bad('decidedOn', 'required');
  if (decidedOn > today) return bad('decidedOn', 'not-after-today');
  const nextOn = optionalDate(body['nextOn']);
  if (nextOn === undefined) return bad('nextOn', 'date');
  if (nextOn !== null && nextOn < decidedOn) return bad('nextOn', 'before-start');
  return { ok: true, fields: { workerId, engagementId, outcome, decidedOn, nextOn } };
}

/** Whether the office should read the form again before that day's work; it says nothing about why. */
export const asksForALook = (
  { outcome, nextOn }: Pick<FitnessDecision, 'outcome' | 'nextOn'>,
  day: LocalDate,
): boolean => outcome !== 'fit' || (nextOn !== null && nextOn < day);
