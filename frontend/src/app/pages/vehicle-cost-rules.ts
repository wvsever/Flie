/**
 * What the company's vehicles cost (BC45, ADR 0215): the years and totals of the lines the office
 * typed, and the file for the bookkeeper. Pure functions. Flie works out no tax or deductible part.
 */
import type { MessageKey } from '../i18n/messages';
import { csvField } from '../shared/trip-csv';

export const COST_KINDS = [
  'fuel',
  'service',
  'tyres',
  'insurance',
  'tax',
  'inspection',
  'lease',
  'other',
] as const;
export type CostKind = (typeof COST_KINDS)[number];
export const kindKey = (kind: CostKind): MessageKey => `vehicleCosts.kind.${kind}`;

/** A line of `GET /vehicle-costs`. */
export interface VehicleCost {
  readonly id: string;
  readonly version: number;
  readonly vehicleId: string;
  readonly kind: CostKind;
  /** Money back, such as a credit note; absent or null is a cost. */
  readonly entry?: 'cost' | 'credit' | null;
  readonly costOn: string;
  readonly amountCents: number;
  readonly reading: number | null;
  readonly note: string | null;
}

/** What the line adds to the year: below zero for money back. */
export const signedCents = ({ entry, amountCents }: VehicleCost): number =>
  entry === 'credit' ? -amountCents : amountCents;

/** The years with a line and this year, newest first. */
export const costYears = (costs: readonly VehicleCost[], today: string): string[] =>
  [...new Set([today.slice(0, 4), ...costs.map(({ costOn }) => costOn.slice(0, 4))])].sort((a, b) =>
    b.localeCompare(a),
  );

export interface VehicleTotal {
  readonly vehicleId: string;
  readonly totalCents: number;
  /** Largest first. */
  readonly kinds: readonly { readonly kind: CostKind; readonly cents: number }[];
  /** Between the lowest and highest reading noted; null when that takes a second reading. */
  readonly distance: number | null;
}

/** Per vehicle, the most expensive first. */
export function vehicleTotals(costs: readonly VehicleCost[]): VehicleTotal[] {
  return [...new Set(costs.map(({ vehicleId }) => vehicleId))]
    .map((vehicleId) => {
      const own = costs.filter((cost) => cost.vehicleId === vehicleId);
      const sum = (lines: readonly VehicleCost[]): number =>
        lines.reduce((total, line) => total + signedCents(line), 0);
      const readings = own.flatMap(({ reading }) => (reading === null ? [] : [reading]));
      const distance = readings.length < 2 ? 0 : Math.max(...readings) - Math.min(...readings);
      return {
        vehicleId,
        totalCents: sum(own),
        kinds: COST_KINDS.map((kind) => ({
          kind,
          cents: sum(own.filter((cost) => cost.kind === kind)),
        }))
          .filter(({ cents }) => cents !== 0)
          .sort((a, b) => b.cents - a.cents),
        distance: distance === 0 ? null : distance,
      };
    })
    .sort((a, b) => b.totalCents - a.totalCents || a.vehicleId.localeCompare(b.vehicleId));
}

/** The kinds that say how a vehicle was looked after. */
const SERVICE_KINDS: readonly CostKind[] = ['service', 'tyres', 'inspection'];

/** A vehicle's servicing over all years, oldest first; money back is not work on the vehicle. */
export const serviceHistory = (costs: readonly VehicleCost[], vehicleId: string): VehicleCost[] =>
  costs
    .filter(
      (cost) =>
        cost.vehicleId === vehicleId &&
        cost.entry !== 'credit' &&
        SERVICE_KINDS.includes(cost.kind),
    )
    .sort((a, b) => a.costOn.localeCompare(b.costOn) || a.id.localeCompare(b.id));

const HEADER = [
  'date',
  'vehicle',
  'plate',
  'kind',
  'amount',
  'currency',
  'odometer',
  'unit',
  'note',
];

/** One line per cost in day order, with stable English column names; money back is below zero. */
export function costCsv(
  costs: readonly VehicleCost[],
  vehicleOf: (id: string) => { label: string; plate: string | null; unit: string } | undefined,
): string {
  const lines = [...costs]
    .sort((a, b) => a.costOn.localeCompare(b.costOn) || a.id.localeCompare(b.id))
    .map((cost) => {
      const vehicle = vehicleOf(cost.vehicleId);
      return [
        cost.costOn,
        vehicle?.label ?? cost.vehicleId,
        vehicle?.plate ?? '',
        cost.kind,
        signedCents(cost) / 100,
        'EUR',
        cost.reading ?? '',
        cost.reading === null ? '' : (vehicle?.unit ?? ''),
        cost.note ?? '',
      ];
    });
  return [HEADER, ...lines].map((line) => `${line.map(csvField).join(',')}\r\n`).join('');
}
