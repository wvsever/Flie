/**
 * Tachographs (BC119, ADR 0248): the company's own answer whether a vehicle has one that must be
 * used, the days it was last downloaded and inspected, and, encrypted, the end day and last download
 * of a driver's card. Never a driving time, a place or the downloaded data. The next days are worked
 * out in the browser, as reminders. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, optionalDate, type ReadFields } from './office-records';
import { answer, pastDay, reading, required, type Body, type Read } from './record-fields';

export interface VehicleTachograph {
  readonly needed: boolean;
  readonly downloadedOn: LocalDate | null;
  readonly inspectedOn: LocalDate | null;
}

export const readTachograph = (body: Body, today: LocalDate): Read<VehicleTachograph> =>
  reading(() => {
    const needed = required('needed', answer(body, 'needed'));
    const downloadedOn = pastDay(body, 'downloadedOn', today);
    const inspectedOn = pastDay(body, 'inspectedOn', today);
    // "No tachograph needed" keeps no days.
    return needed
      ? { needed, downloadedOn, inspectedOn }
      : { needed, downloadedOn: null, inspectedOn: null };
  });

export interface DriverCard {
  readonly workerId: string;
  readonly engagementId: string;
  readonly endsOn: LocalDate | null;
  readonly downloadedOn: LocalDate | null;
}

export function readDriverCard(body: Body, today: LocalDate): ReadFields<DriverCard> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const endsOn = optionalDate(body['endsOn']);
  if (endsOn === undefined) return bad('endsOn', 'date');
  const downloadedOn = optionalDate(body['downloadedOn']);
  if (downloadedOn === undefined) return bad('downloadedOn', 'date');
  if (downloadedOn !== null && downloadedOn > today) return bad('downloadedOn', 'not-after-today');
  return { ok: true, fields: { workerId, engagementId, endsOn, downloadedOn } };
}
