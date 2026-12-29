/**
 * Vehicles and mileage (E3, ADR 0021). A company vehicle has one odometer unit for life.
 * Administrators assign it to one worker at a time over dated ranges, so a shared vehicle is
 * reassigned by ending one assignment and starting the next, on the same day or later. A worker records a trip as two
 * odometer readings; mileage never comes from location. Readings of one vehicle never overlap
 * and never go back in time, and a reading is changed only by a reasoned correction that keeps
 * what was recorded.
 */
import { isActiveOn, isValidRange, overlaps, type DateRange, type LocalDate } from './dates';
import type { EmissionFacts } from './low-emission-zones';
import type { RecordState } from './sites';

export const ODOMETER_UNITS = ['km', 'mi'] as const;
export type OdometerUnit = (typeof ODOMETER_UNITS)[number];

/**
 * Why a trip was made, as a category only: no free text about where someone went. These are
 * internal labels; Flie does not classify a trip for tax or benefit-in-kind purposes.
 */
export const TRIP_PURPOSES = ['site', 'supplies', 'client', 'other'] as const;
export type TripPurpose = (typeof TRIP_PURPOSES)[number];

/** Highest odometer reading accepted, in the vehicle's unit. */
export const MAX_READING = 9_999_999;
/** Longest single trip accepted, in the vehicle's unit: a typing error is refused, not stored. */
export const MAX_TRIP_DISTANCE = 2_000;
/** How many days back a worker may still record a forgotten trip. */
export const TRIP_BACKDATE_DAYS = 7;
export const VEHICLE_LABEL_MAX = 80;
export const PLATE_MAX = 20;
export const CORRECTION_REASON_RANGE = [3, 500] as const;

/** A company vehicle; its emission facts are what a low-emission zone check reads (ADR 0035). */
export interface Vehicle extends EmissionFacts {
  readonly id: string;
  readonly label: string;
  /** Optional registration plate, as the company writes it; never validated against a register. */
  readonly plate: string | null;
  readonly unit: OdometerUnit;
  readonly state: RecordState;
  readonly version: number;
  /** The day the next service is due, as the office typed it (ADR 0215); null when not recorded. */
  readonly serviceDueOn: LocalDate | null;
  /** The odometer reading the next service is due at, in the vehicle's unit; null when not recorded. */
  readonly serviceDueReading: number | null;
}

/** One worker's use of one vehicle over an inclusive date range; a null end is open-ended. */
export interface VehicleAssignment extends DateRange {
  readonly id: string;
  readonly vehicleId: string;
  readonly workerId: string;
  readonly version: number;
}

/** A trip's odometer readings in the vehicle's unit, and its date. */
export interface Readings {
  readonly startReading: number;
  readonly endReading: number;
}

export interface TripSpan extends Readings {
  readonly id: string;
  readonly tripDate: LocalDate;
}

export type ReadingProblem =
  | { readonly field: 'startReading' | 'endReading'; readonly reason: 'integer' | 'range' }
  | { readonly field: 'endReading'; readonly reason: 'before-start' | 'too-long' };

/** Whole numbers in the vehicle's unit, the end not below the start, and a plausible distance. */
export function readReadings(start: unknown, end: unknown): Readings | ReadingProblem {
  for (const [field, value] of [
    ['startReading', start],
    ['endReading', end],
  ] as const) {
    if (typeof value !== 'number' || !Number.isSafeInteger(value))
      return { field, reason: 'integer' };
    if (value < 0 || value > MAX_READING) return { field, reason: 'range' };
  }
  const startReading = start as number;
  const endReading = end as number;
  if (endReading < startReading) return { field: 'endReading', reason: 'before-start' };
  if (endReading - startReading > MAX_TRIP_DISTANCE)
    return { field: 'endReading', reason: 'too-long' };
  return { startReading, endReading };
}

export const distanceOf = (trip: Readings): number => trip.endReading - trip.startReading;

export type TripConflict = 'overlapping-trip' | 'reading-out-of-order';

/**
 * Whether a trip fits the vehicle's other trips. Two trips overlap when their reading ranges
 * share more than an end point, so a trip may start exactly where the last one ended. Readings
 * also follow the dates: a trip on a later day cannot start below the end of an earlier day's
 * trip, nor a trip on an earlier day end above the start of a later one. On the same day the
 * order is free, as long as the ranges do not overlap. The trip itself (same id) is ignored, so
 * a correction is checked against the others only.
 */
export function tripConflict(trip: TripSpan, others: readonly TripSpan[]): TripConflict | null {
  let outOfOrder = false;
  for (const other of others) {
    if (other.id === trip.id) continue;
    if (trip.startReading < other.endReading && other.startReading < trip.endReading)
      return 'overlapping-trip';
    // Two trips of zero distance at the same reading would be indistinguishable.
    if (
      distanceOf(trip) === 0 &&
      distanceOf(other) === 0 &&
      trip.startReading === other.startReading
    )
      return 'overlapping-trip';
    if (other.tripDate < trip.tripDate && other.endReading > trip.startReading) outOfOrder = true;
    if (other.tripDate > trip.tripDate && other.startReading < trip.endReading) outOfOrder = true;
  }
  return outOfOrder ? 'reading-out-of-order' : null;
}

export type VehicleAssignmentViolation =
  'invalid-range' | 'vehicle-archived' | 'worker-inactive' | 'overlapping-vehicle-assignment';

/** The day one worker hands the vehicle to another: the last of the one, the first of the other. */
const isHandover = (first: DateRange, next: DateRange): boolean =>
  first.endsOn !== null && first.endsOn === next.startsOn;

/**
 * A vehicle is with one worker at a time. Reassigning a shared vehicle means ending the current
 * assignment and starting the next one, at the earliest on that last day: then both hold it that
 * day, and the odometer readings keep their trips apart.
 */
export function checkNewVehicleAssignment(input: {
  readonly range: DateRange;
  readonly vehicle: Vehicle;
  readonly workerId: string;
  readonly workerActive: boolean;
  readonly existing: readonly VehicleAssignment[];
}): VehicleAssignmentViolation | null {
  if (!isValidRange(input.range)) return 'invalid-range';
  if (input.vehicle.state !== 'active') return 'vehicle-archived';
  if (!input.workerActive) return 'worker-inactive';
  return input.existing.some(
    (other) =>
      other.vehicleId === input.vehicle.id &&
      overlaps(other, input.range) &&
      (other.workerId === input.workerId ||
        !(isHandover(other, input.range) || isHandover(input.range, other))),
  )
    ? 'overlapping-vehicle-assignment'
    : null;
}

/** True when the worker holds the vehicle on that day. */
export function holdsVehicleOn(
  assignments: readonly VehicleAssignment[],
  vehicleId: string,
  workerId: string,
  date: LocalDate,
): boolean {
  return assignments.some(
    (assignment) =>
      assignment.vehicleId === vehicleId &&
      assignment.workerId === workerId &&
      isActiveOn(assignment, date),
  );
}

/** A vehicle is archived only once no assignment runs today or later. */
export function canArchive(assignments: readonly VehicleAssignment[], today: LocalDate): boolean {
  return assignments.every((assignment) => assignment.endsOn !== null && assignment.endsOn < today);
}

export type DateProblem = 'in-the-future' | 'too-old';

/** A trip is recorded for today or one of the last few days, never ahead. */
export function checkTripDate(
  tripDate: LocalDate,
  today: LocalDate,
  earliest: LocalDate,
): DateProblem | null {
  if (tripDate > today) return 'in-the-future';
  if (tripDate < earliest) return 'too-old';
  return null;
}

export function isOdometerUnit(value: unknown): value is OdometerUnit {
  return typeof value === 'string' && (ODOMETER_UNITS as readonly string[]).includes(value);
}

export function isTripPurpose(value: unknown): value is TripPurpose {
  return typeof value === 'string' && (TRIP_PURPOSES as readonly string[]).includes(value);
}

/** A label: trimmed, not empty, not longer than the limit. Null when it is not acceptable. */
export function readText(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim().replace(/\s+/g, ' ');
  return text === '' || text.length > max ? null : text;
}

/** A plate: optional; null or '' clears it. Undefined when it is not acceptable. */
export function readPlate(value: unknown): string | null | undefined {
  if (value === null || value === undefined || value === '') return null;
  const text = readText(value, PLATE_MAX);
  return text === null ? undefined : text.toUpperCase();
}

export function readReason(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text.length < CORRECTION_REASON_RANGE[0] || text.length > CORRECTION_REASON_RANGE[1]
    ? null
    : text;
}
