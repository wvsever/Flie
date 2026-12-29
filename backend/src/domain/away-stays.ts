/**
 * Days on which a worker could not go home every day (BC35, ADR 0214): the employer then gives board
 * and lodging, or pays an amount per working day (PC 124 conditions, chapter "Kost en huisvesting").
 * Only the days and which of the two it was: no address, no site and no amount. Pure functions.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';

/** `provided`: the company arranged and paid for it. `paid`: the worker gets the amount per day. */
export const STAY_FORMS = ['provided', 'paid'] as const;
export type StayForm = (typeof STAY_FORMS)[number];

export interface AwayStay {
  readonly workerId: string;
  readonly from: LocalDate;
  /** In the same month as `from`, because the payroll office gets one file per month. */
  readonly to: LocalDate;
  /** Working days among them: the amount goes per working day. */
  readonly days: number;
  readonly lodging: StayForm;
  readonly meals: StayForm;
}

export function readAwayStay(body: Body, today: LocalDate): ReadFields<AwayStay> {
  const { workerId, days } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  const from = optionalDate(body['from']);
  if (from === undefined) return bad('from', 'date');
  if (from === null) return bad('from', 'required');
  const to = optionalDate(body['to']);
  if (to === undefined) return bad('to', 'date');
  if (to === null) return bad('to', 'required');
  if (to < from) return bad('to', 'before-start');
  if (to > today) return bad('to', 'not-after-today');
  if (to.slice(0, 7) !== from.slice(0, 7)) return bad('to', 'same-month');
  const longest = Number(to.slice(8)) - Number(from.slice(8)) + 1;
  if (typeof days !== 'number' || !Number.isInteger(days) || days < 1 || days > longest)
    return bad('days', 'days');
  const lodging = oneOf(STAY_FORMS, body['lodging']);
  if (lodging === undefined) return bad('lodging', 'required');
  const meals = oneOf(STAY_FORMS, body['meals']);
  if (meals === undefined) return bad('meals', 'required');
  return { ok: true, fields: { workerId, from, to, days, lodging, meals } };
}

/** Whether two lines count one of the worker's days twice. */
export const sameStay = (a: AwayStay, b: AwayStay): boolean =>
  a.workerId === b.workerId && a.from <= b.to && b.from <= a.to;

/** The period for ended records counts from the end of the year. */
export const stayKeptFrom = ({ to }: Pick<AwayStay, 'to'>): LocalDate => `${to.slice(0, 4)}-12-31`;
