/**
 * The kind of a worker's contract with the company itself, its last day and the day it was signed
 * (BC121, ADR 0240; Employment Contracts Act, arts. 7 and 9 to 11quater). For a replacement no field
 * asks who is replaced or why. The browser works out every note. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';

export const CONTRACT_KINDS = ['fixed-term', 'defined-work', 'replacement', 'no-end'] as const;
export type ContractKindName = (typeof CONTRACT_KINDS)[number];

export interface ContractKind {
  readonly workerId: string;
  readonly engagementId: string;
  readonly kind: ContractKindName;
  /** The last day the contract names; a contract for defined work or a replacement may name none. */
  readonly endsOn: LocalDate | null;
  readonly signedOn: LocalDate | null;
}

export function readContractKind(body: Body, today: LocalDate): ReadFields<ContractKind> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const kind = oneOf(CONTRACT_KINDS, body['kind']);
  if (kind === undefined) return bad('kind', 'required');
  const endsOn = optionalDate(body['endsOn']);
  if (endsOn === undefined) return bad('endsOn', 'date');
  if (kind === 'fixed-term' && endsOn === null) return bad('endsOn', 'required');
  if (kind === 'no-end' && endsOn !== null) return bad('endsOn', 'not-allowed');
  const signedOn = optionalDate(body['signedOn']);
  if (signedOn === undefined) return bad('signedOn', 'date');
  if (signedOn !== null && signedOn > today) return bad('signedOn', 'not-after-today');
  return { ok: true, fields: { workerId, engagementId, kind, endsOn, signedOn } };
}
