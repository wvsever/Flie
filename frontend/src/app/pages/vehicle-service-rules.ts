/**
 * A vehicle's next service (BC45, ADR 0215 amendment of 29 December 2026), worked out in the
 * browser. The office types the day, the odometer reading or both from the garage's advice; Flie
 * knows no interval. The reading is compared with the last trip recorded in Flie, or with the
 * highest reading typed with the vehicle's costs when that is higher.
 */
import type { VehicleView } from '../api/models';
import { shiftDays } from '../shared/today';

/** How far before the reading a service is named, in the vehicle's unit (Flie's own choice). */
export const SERVICE_MARGIN = 1_000;

export interface ServiceDue {
  readonly vehicle: VehicleView;
  /** Set when the day is within the reminder period or has passed. */
  readonly day: string | null;
  /** Set when the last reading is within the margin or beyond. */
  readonly reading: number | null;
}

/** The highest reading Flie knows: the last trip's, or one typed with the vehicle's costs. */
export function knownReading(vehicle: VehicleView): number | null {
  const both = [vehicle.lastReading, vehicle.costReading ?? null].filter((one) => one !== null);
  return both.length === 0 ? null : Math.max(...both);
}

/** The active vehicles whose service is due soon or overdue, by day and then by name. */
export function servicesDue(
  vehicles: readonly VehicleView[],
  today: string,
  reminderDays: number,
): readonly ServiceDue[] {
  const last = shiftDays(today, reminderDays);
  return vehicles
    .filter((vehicle) => vehicle.state === 'active')
    .map((vehicle) => {
      const on = vehicle.serviceDueOn ?? null;
      const at = vehicle.serviceDueReading ?? null;
      const driven = knownReading(vehicle);
      return {
        vehicle,
        day: on !== null && on <= last ? on : null,
        reading: at !== null && driven !== null && driven >= at - SERVICE_MARGIN ? at : null,
      };
    })
    .filter((due) => due.day !== null || due.reading !== null)
    .sort(
      (a, b) =>
        (a.day ?? '9999').localeCompare(b.day ?? '9999') ||
        a.vehicle.label.localeCompare(b.vehicle.label),
    );
}
