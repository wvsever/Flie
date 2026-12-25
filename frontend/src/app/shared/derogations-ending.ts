import type { Derogation } from '../api/models';
import { shiftDays } from './today';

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
      .filter(
        (one) =>
          !derogations.some(
            (other) =>
              other.vehicleId === one.vehicleId &&
              other.zoneId === one.zoneId &&
              other.lastDay > one.lastDay &&
              other.firstDay <= shiftDays(one.lastDay, 1),
          ),
      )
      .sort((a, b) => a.lastDay.localeCompare(b.lastDay) || a.id.localeCompare(b.id))
  );
}
