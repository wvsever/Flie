/**
 * The day from which the office counts a worker's years of service (BC126, ADR 0241), and the days
 * on which those years are reached. Extra leave after 15, 25 and 30 years (PC 124 agreement of 26
 * June 2023, art. 3); a bonus after 25 and 35 years (agreement of 14 May 2009, arts. 2 and 3). The
 * browser works out days and amounts. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, optionalDate, type Body, type ReadFields } from './office-records';

export interface LongService {
  readonly workerId: string;
  readonly engagementId: string;
  /** The first day that counts, as the office confirmed it; earlier contracts may count along. */
  readonly seniorityFrom: LocalDate;
  /** The years whose extra days were added to the leave figures (BC71), so none is added twice. */
  readonly leaveYears: readonly number[];
}

export const LONG_SERVICE_YEARS = [15, 25, 30, 35] as const;
/** The years that give a bonus. */
export const BONUS_YEARS: readonly number[] = [25, 35];

const EARLIEST = '1950-01-01';
const isYear = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 2020 && value <= 2100;

export function readLongService(body: Body, today: LocalDate): ReadFields<LongService> {
  const { workerId, engagementId, leaveYears = [] } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const seniorityFrom = optionalDate(body['seniorityFrom']);
  if (seniorityFrom === undefined) return bad('seniorityFrom', 'date');
  if (seniorityFrom === null) return bad('seniorityFrom', 'required');
  if (seniorityFrom > today) return bad('seniorityFrom', 'not-after-today');
  if (seniorityFrom < EARLIEST) return bad('seniorityFrom', 'range');
  if (!Array.isArray(leaveYears) || !leaveYears.every(isYear)) return bad('leaveYears', 'range');
  return {
    ok: true,
    fields: {
      workerId,
      engagementId,
      seniorityFrom,
      leaveYears: [...new Set(leaveYears)].sort((a, b) => a - b),
    },
  };
}

/** The same day so many years later; 29 February becomes 1 March in a year without one. */
export function anniversary(from: LocalDate, years: number): LocalDate {
  const day = `${String(Number(from.slice(0, 4)) + years)}${from.slice(4)}`;
  const real = new Date(`${day.slice(0, 5)}01-01T00:00:00Z`);
  real.setUTCMonth(Number(day.slice(5, 7)) - 1, Number(day.slice(8)));
  return real.toISOString().slice(0, 10);
}
