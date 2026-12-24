/**
 * Yearly holiday days per worker as the office typed them (BC71, ADR 0142). Flie knows no worker's
 * status, pattern or earned days, so it works out no entitlement; the browser subtracts what the
 * plan shows. Half days are the smallest part (royal decree of 30 March 1967, art. 64, 6°).
 */
import { bad, isUuid, type Body, type ReadFields } from './office-records';

export interface LeaveAllowance {
  readonly workerId: string;
  readonly year: number;
  /** The year's days, in halves. */
  readonly halfDays: number;
  /** In halves: taken outside Flie (positive), or counted too many (negative). */
  readonly correctionHalfDays: number;
}

export const isLeaveYear = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 2020 && value <= 2100;
/** Sixty days, in halves; it only catches a mistyped number. */
export const HALF_DAYS_MAX = 120;

export function readLeaveAllowance(body: Body): ReadFields<LeaveAllowance> {
  const { workerId, year, halfDays, correctionHalfDays = 0 } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isLeaveYear(year)) return bad('year', 'range');
  if (
    typeof halfDays !== 'number' ||
    !Number.isInteger(halfDays) ||
    halfDays < 0 ||
    halfDays > HALF_DAYS_MAX
  )
    return bad('halfDays', 'range');
  if (
    typeof correctionHalfDays !== 'number' ||
    !Number.isInteger(correctionHalfDays) ||
    Math.abs(correctionHalfDays) > HALF_DAYS_MAX
  )
    return bad('correctionHalfDays', 'range');
  return { ok: true, fields: { workerId, year, halfDays, correctionHalfDays } };
}
