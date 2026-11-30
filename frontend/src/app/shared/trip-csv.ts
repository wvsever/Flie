import type { Trip } from '../api/models';

/**
 * The mileage export (E3, ADR 0021), built on the device from the trips the server let this
 * reader see. Column names are stable English keys for payroll and accounting tools, whatever
 * the interface language. Readings and distances are whole numbers in the vehicle's own unit;
 * a file never adds kilometres to miles.
 */
export const TRIP_CSV_COLUMNS = [
  'tripDate',
  'workerReference',
  'workerName',
  'vehicle',
  'plate',
  'unit',
  'startReading',
  'endReading',
  'distance',
  'recordedStartReading',
  'recordedEndReading',
  'corrections',
  'lastCorrectionReason',
  'purpose',
  'worksite',
  'tripId',
] as const;

const FORMULA_START = /^[=+\-@\t\r]/;

/** One field: quoted, quotes doubled, and spreadsheet formulas neutralised with an apostrophe. */
export function csvField(value: string | number): string {
  const text = String(value);
  const safe = typeof value === 'string' && FORMULA_START.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

/** Trips in date, vehicle and reading order; one header line; CRLF line ends as RFC 4180 asks. */
export function tripsCsv(trips: readonly Trip[]): string {
  const sorted = [...trips].sort(
    (a, b) =>
      a.tripDate.localeCompare(b.tripDate) ||
      a.vehicleLabel.localeCompare(b.vehicleLabel) ||
      a.startReading - b.startReading,
  );
  const lines = [TRIP_CSV_COLUMNS.map(csvField).join(',')];
  for (const trip of sorted)
    lines.push(
      [
        trip.tripDate,
        trip.workerId,
        trip.workerName,
        trip.vehicleLabel,
        trip.plate ?? '',
        trip.unit,
        trip.startReading,
        trip.endReading,
        trip.endReading - trip.startReading,
        trip.recordedStartReading,
        trip.recordedEndReading,
        trip.corrections.length,
        trip.corrections.at(-1)?.reason ?? '',
        trip.purpose ?? '',
        trip.worksiteLabel ?? '',
        trip.id,
      ]
        .map(csvField)
        .join(','),
    );
  return `${lines.join('\r\n')}\r\n`;
}

/** Distance per unit, for the totals shown above the list. */
export function totalsByUnit(trips: readonly Trip[]): { unit: Trip['unit']; distance: number }[] {
  const totals = new Map<Trip['unit'], number>();
  for (const trip of trips)
    totals.set(trip.unit, (totals.get(trip.unit) ?? 0) + trip.endReading - trip.startReading);
  return [...totals].map(([unit, distance]) => ({ unit, distance }));
}
