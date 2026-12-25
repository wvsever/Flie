/**
 * A worker's written request that needs an answer by a certain day (BC91, ADR 0156): time credit,
 * more predictable work or the reasons of a dismissal. Only days, the kind and the size group: the
 * worker's motive, the reason of a dismissal and the letter itself have no field, since they often
 * touch on care or illness. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';

export const REQUEST_KINDS = ['time-credit', 'predictable-work', 'dismissal-reasons'] as const;
export type RequestKind = (typeof REQUEST_KINDS)[number];
/** The groups the rules tell apart: at most ten workers, fewer than twenty, twenty or more. */
export const REQUEST_SIZES = ['up-to-10', '11-to-19', '20-plus'] as const;
export type RequestSize = (typeof REQUEST_SIZES)[number];

export interface WorkerRequest {
  readonly workerId: string;
  readonly kind: RequestKind;
  /** The day the letter arrived or, for the reasons of a dismissal, the day it was posted. */
  readonly madeOn: LocalDate;
  /** Null while not known: then the page shows every date that may apply. */
  readonly size: RequestSize | null;
  readonly answeredOn: LocalDate | null;
  /** For the reasons of a dismissal: they were given in writing before (agreement 109, art. 6). */
  readonly alreadyGiven: boolean;
  /** For the same: an adviser said that agreement no. 109 applies, so its date may be shown. */
  readonly adviserConfirmed: boolean;
}

export function readWorkerRequest(body: Body, today: LocalDate): ReadFields<WorkerRequest> {
  const { workerId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  const kind = oneOf(REQUEST_KINDS, body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const madeOn = optionalDate(body['madeOn']);
  if (madeOn === undefined) return bad('madeOn', 'date');
  if (madeOn === null) return bad('madeOn', 'required');
  if (madeOn > today) return bad('madeOn', 'not-after-today');
  const given: unknown = body['size'] ?? null;
  const size = given === null || given === '' ? null : oneOf(REQUEST_SIZES, given);
  if (size === undefined) return bad('size', 'unknown');
  const answeredOn = optionalDate(body['answeredOn']);
  if (answeredOn === undefined) return bad('answeredOn', 'date');
  if (answeredOn !== null && answeredOn < madeOn) return bad('answeredOn', 'before-request');
  if (answeredOn !== null && answeredOn > today) return bad('answeredOn', 'not-after-today');
  const flags = { alreadyGiven: false, adviserConfirmed: false };
  for (const field of ['alreadyGiven', 'adviserConfirmed'] as const) {
    const value = body[field] ?? false;
    if (typeof value !== 'boolean') return bad(field, 'boolean');
    // Only a dismissal has either; another kind stores no.
    flags[field] = value && kind === 'dismissal-reasons';
  }
  return { ok: true, fields: { workerId, kind, madeOn, size, answeredOn, ...flags } };
}

/** The period for ended records counts from the end of the year of the letter. */
export const requestKeptFrom = ({ madeOn }: Pick<WorkerRequest, 'madeOn'>): LocalDate =>
  `${madeOn.slice(0, 4)}-12-31`;

/** Whether somebody still has to do something about it. */
export const requestOpen = (request: Pick<WorkerRequest, 'answeredOn' | 'alreadyGiven'>): boolean =>
  request.answeredOn === null && !request.alreadyGiven;
