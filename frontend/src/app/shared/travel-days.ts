/**
 * Daily travel of manual workers (BC35, ADR 0077 amendment): how someone travelled and the day's
 * kilometres, for the payroll office. The rules are those of the PC 124 travel agreement of
 * 30 September 2019 (156421/CO/124). Flie computes no allowance.
 */
import { csvField } from './trip-csv';

/** Each role with the article that sets its allowance. */
export const TRAVEL_ARTICLES = {
  passenger: 'art. 5 § 3',
  'driver-staff': 'art. 5 § 5',
  'driver-alone': 'art. 5 § 4',
  'driver-other': 'art. 5 § 6',
  own: 'art. 5 § 3',
  train: 'art. 5 § 2',
  bicycle: 'art. 6',
} as const;
export type TravelRole = keyof typeof TRAVEL_ARTICLES;
export const TRAVEL_ROLES = Object.keys(TRAVEL_ARTICLES) as readonly TravelRole[];

/** The mobility allowance is due from this daily total on (art. 5, § 1). */
export const ALLOWANCE_FROM_KM = 10;

export interface TravelDay {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly role: TravelRole;
  readonly kilometres: number;
}

/** Kilometres as typed, with a comma or point and at most one decimal; null when not readable. */
export function parseKilometres(text: string): number | null {
  if (!/^\d{1,4}([.,]\d)?$/.test(text.trim())) return null;
  const value = Number(text.trim().replace(',', '.'));
  return value > 0 && value <= 2000 ? value : null;
}

/** A sum in tenths, so 0.1 and 0.2 make 0.3. */
export function totalKilometres(days: readonly TravelDay[]): number {
  return days.reduce((sum, day) => sum + Math.round(day.kilometres * 10), 0) / 10;
}

/**
 * True when a day stays under the 10 km from which the mobility allowance is due. Someone who
 * drove staff has a rule of their own from the first kilometre (art. 5, § 5), and a cyclist gets a
 * bicycle allowance instead (art. 6), so neither day is called short.
 */
export function belowAllowance(days: readonly TravelDay[]): boolean {
  return (
    days.length > 0 &&
    !days.some((day) => day.role === 'driver-staff' || day.role === 'bicycle') &&
    totalKilometres(days) < ALLOWANCE_FROM_KM
  );
}

export const TRAVEL_CSV_HEADER = [
  'date',
  'worker_id',
  'worker_name',
  'role',
  'article',
  'kilometres',
  'day_kilometres',
] as const;

/** One line per worker, day and role, by name and date; `day_kilometres` repeats the day's total. */
export function travelCsv(
  days: readonly TravelDay[],
  nameOf: (workerId: string) => string,
): string {
  const sorted = [...days].sort(
    (a, b) =>
      nameOf(a.workerId).localeCompare(nameOf(b.workerId)) ||
      a.workerId.localeCompare(b.workerId) ||
      a.date.localeCompare(b.date) ||
      a.role.localeCompare(b.role),
  );
  const rows = [TRAVEL_CSV_HEADER.map(csvField).join(',')];
  for (const day of sorted)
    rows.push(
      [
        day.date,
        day.workerId,
        nameOf(day.workerId),
        day.role,
        TRAVEL_ARTICLES[day.role],
        day.kilometres,
        totalKilometres(days.filter((d) => d.workerId === day.workerId && d.date === day.date)),
      ]
        .map(csvField)
        .join(','),
    );
  return `${rows.join('\r\n')}\r\n`;
}
