/**
 * Letters by which a bailiff or the tax office claims a worker's wage (BC82, ADR 0250). Only the
 * days: no creditor, debt, kind, reference or amount, because the payroll office handles the letter
 * itself. Pure functions.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, optionalDate, type Body, type ReadFields } from './office-records';

export interface WageClaim {
  readonly workerId: string;
  readonly receivedOn: LocalDate;
  /** The day the declaration of what the company owes went out. */
  readonly declaredOn: LocalDate | null;
  /** The day the letter went to the payroll office. */
  readonly payrollOn: LocalDate | null;
  /** The day the claim was lifted or settled; null while it runs. */
  readonly closedOn: LocalDate | null;
}

export function readWageClaim(body: Body, today: LocalDate): ReadFields<WageClaim> {
  const { workerId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  const receivedOn = optionalDate(body['receivedOn']);
  if (receivedOn === undefined) return bad('receivedOn', 'date');
  if (receivedOn === null) return bad('receivedOn', 'required');
  if (receivedOn > today) return bad('receivedOn', 'not-after-today');
  const later: Record<'declaredOn' | 'payrollOn' | 'closedOn', LocalDate | null> = {
    declaredOn: null,
    payrollOn: null,
    closedOn: null,
  };
  for (const field of ['declaredOn', 'payrollOn', 'closedOn'] as const) {
    const day = optionalDate(body[field]);
    if (day === undefined) return bad(field, 'date');
    if (day !== null && day < receivedOn) return bad(field, 'before-received');
    if (day !== null && day > today) return bad(field, 'not-after-today');
    later[field] = day;
  }
  return { ok: true, fields: { workerId, receivedOn, ...later } };
}

/** A claim that still runs is never old enough to delete: it can take years to pay off. */
export const claimKeptFrom = ({ closedOn }: Pick<WageClaim, 'closedOn'>): LocalDate =>
  `${closedOn === null ? '9999' : closedOn.slice(0, 4)}-12-31`;

/** Whether somebody still has to declare or pass on a claim that runs. */
export const wageClaimWaits = (
  claim: Pick<WageClaim, 'declaredOn' | 'payrollOn' | 'closedOn'>,
): boolean => claim.closedOn === null && (claim.declaredOn === null || claim.payrollOn === null);
