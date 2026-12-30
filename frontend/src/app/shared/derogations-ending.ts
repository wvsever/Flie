import type { Derogation } from '../api/models';
import { addMonths } from '../pages/maintenance-rules';
import { shiftDays } from './today';

/** Whether another of the same vehicle and zone continues this one without a day between. */
const continued = (one: Derogation, all: readonly Derogation[]): boolean =>
  all.some(
    (other) =>
      other.vehicleId === one.vehicleId &&
      other.zoneId === one.zoneId &&
      other.lastDay > one.lastDay &&
      other.firstDay <= shiftDays(one.lastDay, 1),
  );

/** The last day to read derogations for, so that every extension to ask now is among them. */
export const extensionHorizon = (today: string, reminderDays: number): string =>
  // Three months back from the 31st can fall on the 28th; the rest is the day that continues one.
  shiftDays(addMonths(shiftDays(today, reminderDays), 3), 5);

/**
 * Derogations of a Brussels zone whose extension must be asked soon, or should have been: "minstens
 * drie maanden vóór het verstrijken" (decree of 25 January 2018, art. 8). One too short to ask for
 * an extension in time is left to the ordinary reminder.
 */
export function extensionsToAsk(
  derogations: readonly Derogation[],
  today: string,
  reminderDays: number,
  vehicleIds: ReadonlySet<string>,
  brusselsZoneIds: ReadonlySet<string>,
): { readonly derogation: Derogation; readonly askBy: string }[] {
  return derogations
    .filter((one) => vehicleIds.has(one.vehicleId) && brusselsZoneIds.has(one.zoneId))
    .map((derogation) => ({ derogation, askBy: addMonths(derogation.lastDay, -3) }))
    .filter(
      ({ derogation, askBy }) =>
        derogation.lastDay >= today &&
        askBy <= shiftDays(today, reminderDays) &&
        askBy > derogation.firstDay &&
        !continued(derogation, derogations),
    )
    .sort(
      (a, b) => a.askBy.localeCompare(b.askBy) || a.derogation.id.localeCompare(b.derogation.id),
    );
}

/**
 * Derogations for a low-emission zone that end within the reminder period, first day first
 * (BC21, ADR 0035). One that another continues without a day between is left out.
 */
export function derogationsEndingSoon(
  derogations: readonly Derogation[],
  today: string,
  reminderDays: number,
  vehicleIds: ReadonlySet<string>,
): Derogation[] {
  const horizon = shiftDays(today, reminderDays);
  return (
    derogations
      .filter((one) => vehicleIds.has(one.vehicleId))
      .filter((one) => one.lastDay >= today && one.lastDay <= horizon)
      // A permit for a day or two is not something to renew.
      .filter((one) => one.lastDay > shiftDays(one.firstDay, reminderDays))
      .filter((one) => !continued(one, derogations))
      .sort((a, b) => a.lastDay.localeCompare(b.lastDay) || a.id.localeCompare(b.id))
  );
}
