/**
 * A manual worker's daily travel (BC35, ADR 0077 amendment): how they travelled and how many
 * kilometres that day, there and back. The PC 124 travel agreement of 30 September 2019 pays by
 * both. Flie records what the office states: no address, no route, no amount.
 */
import { isLocalDate } from './dates';

/** Each role is one rule of the agreement: art. 5, §§ 2 to 6, and art. 6 for the bicycle. */
export const TRAVEL_ROLES = [
  'train',
  'own',
  'passenger',
  'driver-alone',
  'driver-staff',
  'driver-other',
  'bicycle',
] as const;
export type TravelRole = (typeof TRAVEL_ROLES)[number];

/** Longest day accepted, in kilometres: a typing error is refused, not stored. */
export const MAX_TRAVEL_KILOMETRES = 2_000;

/** The mobility allowance is due from this daily total on (art. 5, § 1). */
export const ALLOWANCE_FROM_KM = 10;

export interface TravelDay {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly role: TravelRole;
  /** The day's total for the role, with at most one decimal. */
  readonly kilometres: number;
}

export type TravelDayProblem =
  | { readonly field: 'id' | 'workerId'; readonly reason: 'uuid' }
  | { readonly field: 'date'; readonly reason: 'date' }
  | { readonly field: 'role'; readonly reason: 'unknown' }
  | { readonly field: 'kilometres'; readonly reason: 'range' };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const isRole = (value: unknown): value is TravelRole =>
  typeof value === 'string' && (TRAVEL_ROLES as readonly string[]).includes(value);

/** More than zero, at most the maximum, and no finer than a tenth of a kilometre. */
const isDistance = (value: unknown): value is number =>
  typeof value === 'number' &&
  value > 0 &&
  value <= MAX_TRAVEL_KILOMETRES &&
  Math.round(value * 10) / 10 === value;

/** Reads one day's travel from an untrusted body. */
export function readTravelDay(
  input: unknown,
): { ok: true; value: TravelDay } | { ok: false; problem: TravelDayProblem } {
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const fail = (problem: TravelDayProblem): { ok: false; problem: TravelDayProblem } => ({
    ok: false,
    problem,
  });
  const { id, workerId, date, role, kilometres } = body;
  if (typeof id !== 'string' || !UUID.test(id)) return fail({ field: 'id', reason: 'uuid' });
  if (typeof workerId !== 'string' || !UUID.test(workerId))
    return fail({ field: 'workerId', reason: 'uuid' });
  if (!isLocalDate(date)) return fail({ field: 'date', reason: 'date' });
  if (!isRole(role)) return fail({ field: 'role', reason: 'unknown' });
  if (!isDistance(kilometres)) return fail({ field: 'kilometres', reason: 'range' });
  return { ok: true, value: { id, workerId, date, role, kilometres } };
}

export const sameTravelDay = (a: TravelDay, b: TravelDay): boolean =>
  a.id === b.id &&
  a.workerId === b.workerId &&
  a.date === b.date &&
  a.role === b.role &&
  a.kilometres === b.kilometres;
