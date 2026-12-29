import { describe, expect, it } from 'vitest';
import {
  MAX_READING,
  MAX_TRIP_DISTANCE,
  canArchive,
  checkNewVehicleAssignment,
  checkTripDate,
  holdsVehicleOn,
  readPlate,
  readReadings,
  readReason,
  tripConflict,
  type TripSpan,
  type Vehicle,
  type VehicleAssignment,
} from '../../src/domain/vehicles';

const van: Vehicle = {
  id: 'van',
  label: 'Van 1',
  plate: null,
  unit: 'km',
  state: 'active',
  version: 1,
  fuel: null,
  category: null,
  euroStandard: null,
  n1Class: null,
  n2Mass: null,
  mobileCrane: false,
  hybridCo2: null,
  firstRegisteredOn: null,
  serviceDueOn: null,
  serviceDueReading: null,
};

const assignment = (
  workerId: string,
  startsOn: string,
  endsOn: string | null,
  vehicleId = 'van',
): VehicleAssignment => ({
  id: `${workerId}-${startsOn}`,
  vehicleId,
  workerId,
  startsOn,
  endsOn,
  version: 1,
});

const trip = (
  id: string,
  tripDate: string,
  startReading: number,
  endReading: number,
): TripSpan => ({
  id,
  tripDate,
  startReading,
  endReading,
});

describe('readReadings', () => {
  it('accepts whole numbers with the end not below the start', () => {
    expect(readReadings(1000, 1042)).toEqual({ startReading: 1000, endReading: 1042 });
    expect(readReadings(0, 0)).toEqual({ startReading: 0, endReading: 0 });
  });

  it('refuses fractions, text, negatives, huge readings, a reversed range and an implausible trip', () => {
    expect(readReadings(10.5, 20)).toEqual({ field: 'startReading', reason: 'integer' });
    expect(readReadings(10, '20')).toEqual({ field: 'endReading', reason: 'integer' });
    expect(readReadings(-1, 20)).toEqual({ field: 'startReading', reason: 'range' });
    expect(readReadings(10, MAX_READING + 1)).toEqual({ field: 'endReading', reason: 'range' });
    expect(readReadings(50, 49)).toEqual({ field: 'endReading', reason: 'before-start' });
    expect(readReadings(0, MAX_TRIP_DISTANCE + 1)).toEqual({
      field: 'endReading',
      reason: 'too-long',
    });
    expect(readReadings(0, MAX_TRIP_DISTANCE)).toEqual({
      startReading: 0,
      endReading: MAX_TRIP_DISTANCE,
    });
  });
});

describe('tripConflict', () => {
  const day1 = trip('a', '2026-11-02', 1000, 1050);

  it('lets a trip start exactly where the last one ended', () => {
    expect(tripConflict(trip('b', '2026-11-02', 1050, 1080), [day1])).toBeNull();
    expect(tripConflict(trip('b', '2026-11-03', 1050, 1080), [day1])).toBeNull();
  });

  it('refuses a range that overlaps another trip of the vehicle, on any day', () => {
    expect(tripConflict(trip('b', '2026-11-02', 1049, 1080), [day1])).toBe('overlapping-trip');
    expect(tripConflict(trip('b', '2026-11-05', 1010, 1020), [day1])).toBe('overlapping-trip');
    expect(tripConflict(trip('b', '2026-11-01', 900, 2000), [day1])).toBe('overlapping-trip');
    // A zero-length trip inside another range, or on the same point as another one.
    expect(tripConflict(trip('b', '2026-11-02', 1020, 1020), [day1])).toBe('overlapping-trip');
    expect(
      tripConflict(trip('b', '2026-11-02', 1100, 1100), [trip('c', '2026-11-02', 1100, 1100)]),
    ).toBe('overlapping-trip');
  });

  it('refuses readings that go back in time against another day', () => {
    // A later day cannot start below an earlier day's end.
    expect(tripConflict(trip('b', '2026-11-03', 900, 950), [day1])).toBe('reading-out-of-order');
    // An earlier day cannot end above a later day's start.
    expect(tripConflict(trip('b', '2026-11-01', 1060, 1070), [day1])).toBe('reading-out-of-order');
    // On the same day the order is free.
    expect(tripConflict(trip('b', '2026-11-02', 900, 950), [day1])).toBeNull();
  });

  it('ignores the trip itself, so a correction is checked against the others only', () => {
    expect(tripConflict(trip('a', '2026-11-02', 1000, 1040), [day1])).toBeNull();
  });
});

describe('vehicle assignments', () => {
  it('keep a vehicle with one worker at a time, who may hand it over on their last day', () => {
    const robin = assignment('robin', '2026-11-01', '2026-11-15');
    const check = (startsOn: string, endsOn: string | null, workerId = 'kim') =>
      checkNewVehicleAssignment({
        range: { startsOn, endsOn },
        vehicle: van,
        workerId,
        workerActive: true,
        existing: [robin],
      });
    expect(check('2026-11-15', null)).toBeNull();
    expect(check('2026-10-01', '2026-11-01')).toBeNull();
    // More than the day of the handover, or the same worker twice, is still refused.
    for (const [from, to] of [
      ['2026-11-14', null],
      ['2026-10-01', '2026-11-02'],
      ['2026-10-01', '2026-11-15'],
      ['2026-11-05', '2026-11-05'],
    ] as const)
      expect(check(from, to)).toBe('overlapping-vehicle-assignment');
    expect(check('2026-11-15', null, 'robin')).toBe('overlapping-vehicle-assignment');
    expect(check('2026-11-16', null)).toBeNull();
    expect(check('2026-10-01', '2026-10-31')).toBeNull();
    expect(check('2026-11-20', '2026-11-19')).toBe('invalid-range');
  });

  it('ignore other vehicles, and refuse archived vehicles and inactive workers', () => {
    const other = assignment('robin', '2026-11-01', null, 'truck');
    const range = { startsOn: '2026-11-01', endsOn: null };
    expect(
      checkNewVehicleAssignment({
        range,
        vehicle: van,
        workerId: 'kim',
        workerActive: true,
        existing: [other],
      }),
    ).toBeNull();
    expect(
      checkNewVehicleAssignment({
        range,
        vehicle: { ...van, state: 'archived' },
        workerId: 'kim',
        workerActive: true,
        existing: [],
      }),
    ).toBe('vehicle-archived');
    expect(
      checkNewVehicleAssignment({
        range,
        vehicle: van,
        workerId: 'kim',
        workerActive: false,
        existing: [],
      }),
    ).toBe('worker-inactive');
  });

  it('say who holds the vehicle on a day, including an open-ended assignment', () => {
    const list = [
      assignment('robin', '2026-11-01', '2026-11-15'),
      assignment('kim', '2026-11-16', null),
    ];
    expect(holdsVehicleOn(list, 'van', 'robin', '2026-11-15')).toBe(true);
    expect(holdsVehicleOn(list, 'van', 'robin', '2026-11-16')).toBe(false);
    expect(holdsVehicleOn(list, 'van', 'kim', '2027-06-01')).toBe(true);
    expect(holdsVehicleOn(list, 'truck', 'kim', '2027-06-01')).toBe(false);
  });

  it('allow archiving only once every assignment ended before today', () => {
    expect(canArchive([assignment('robin', '2026-11-01', '2026-11-15')], '2026-11-16')).toBe(true);
    expect(canArchive([assignment('robin', '2026-11-01', '2026-11-16')], '2026-11-16')).toBe(false);
    expect(canArchive([assignment('robin', '2026-11-01', null)], '2026-11-16')).toBe(false);
    expect(canArchive([], '2026-11-16')).toBe(true);
  });
});

describe('trip dates and text fields', () => {
  it('accept today and the last few days, never ahead', () => {
    expect(checkTripDate('2026-11-30', '2026-11-30', '2026-11-23')).toBeNull();
    expect(checkTripDate('2026-11-23', '2026-11-30', '2026-11-23')).toBeNull();
    expect(checkTripDate('2026-12-01', '2026-11-30', '2026-11-23')).toBe('in-the-future');
    expect(checkTripDate('2026-11-22', '2026-11-30', '2026-11-23')).toBe('too-old');
  });

  it('normalise plates and require a reason of a few words', () => {
    expect(readPlate(' 1-abc-123 ')).toBe('1-ABC-123');
    expect(readPlate('')).toBeNull();
    expect(readPlate(null)).toBeNull();
    expect(readPlate('x'.repeat(21))).toBeUndefined();
    expect(readReason('  ok  ')).toBeNull();
    expect(readReason('Typo in the end reading')).toBe('Typo in the end reading');
    expect(readReason('x'.repeat(501))).toBeNull();
  });
});
