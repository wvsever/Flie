/**
 * What the office notes, encrypted, beside an engagement (ADR 0202): the reference of its Dimona
 * declaration (BC11) and the days about the renewal of a work permit (BC36). Flie declares nothing
 * and asks no government service. No nationality, reason or copy has a field; the permit itself is
 * a document of the dossier (ADR 0031). Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, optionalDate, shortText, type Body, type ReadFields } from './office-records';

export interface DimonaReference {
  readonly workerId: string;
  readonly engagementId: string;
  /** The number that identifies the declaration of the start (royal decree of 5 November 2002). */
  readonly reference: string;
  readonly declaredOn: LocalDate | null;
}

export interface PermitRenewal {
  readonly workerId: string;
  readonly engagementId: string;
  readonly askedOn: LocalDate;
  /** The last day of a paper that allows the work while the answer is awaited, as the office read it. */
  readonly temporaryUntil: LocalDate | null;
}

export const REFERENCE_MAX = 40;

export function readDimonaReference(body: Body, today: LocalDate): ReadFields<DimonaReference> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const reference = shortText(body['reference'], REFERENCE_MAX);
  if (reference === undefined) return bad('reference', 'length');
  if (reference === null) return bad('reference', 'required');
  const declaredOn = optionalDate(body['declaredOn']);
  if (declaredOn === undefined) return bad('declaredOn', 'date');
  if (declaredOn !== null && declaredOn > today) return bad('declaredOn', 'not-after-today');
  return { ok: true, fields: { workerId, engagementId, reference, declaredOn } };
}

export function readPermitRenewal(body: Body, today: LocalDate): ReadFields<PermitRenewal> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const askedOn = optionalDate(body['askedOn']);
  if (askedOn === undefined) return bad('askedOn', 'date');
  if (askedOn === null) return bad('askedOn', 'required');
  if (askedOn > today) return bad('askedOn', 'not-after-today');
  const temporaryUntil = optionalDate(body['temporaryUntil']);
  if (temporaryUntil === undefined) return bad('temporaryUntil', 'date');
  if (temporaryUntil !== null && temporaryUntil < askedOn)
    return bad('temporaryUntil', 'before-start');
  return { ok: true, fields: { workerId, engagementId, askedOn, temporaryUntil } };
}
