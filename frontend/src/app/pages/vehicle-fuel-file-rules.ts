/**
 * A fuel card's, charging card's or toll company's CSV file as costs of vehicles (BC45, ADR 0215
 * amendment). Card companies agree on no layout, so Flie proposes a column for each fact from its
 * name and the office checks them. Drivers, card numbers, places and times are never taken over:
 * rows are added up per vehicle and month. Pure functions.
 */
import type { VehicleView } from '../api/models';
import {
  bare,
  cell,
  csvCents,
  csvDay,
  decimalMark,
  plain,
  type BankTable as CsvTable,
} from './bank-csv';
import { signedCents, type CostKind, type VehicleCost } from './vehicle-cost-rules';
import type { ReceivedInvoice } from './vehicle-cost-source-rules';

export const FUEL_FIELDS = ['day', 'vehicle', 'amount', 'reading', 'currency'] as const;
export type FuelField = (typeof FUEL_FIELDS)[number];
/** The place of each fact's column; null when the file has none. */
export type FuelColumns = Readonly<Record<FuelField, number | null>>;

const WITHOUT_VAT =
  /\b(excl\w*|zonder btw|hors tva|hors taxes?|htva|ht|netto|net|nett|without vat|ex vat)\b/;
const WITH_VAT = /\b(incl\w*|met btw|ttc|tvac|bruto|brut|gross|with vat)\b/;
/** An amount per litre, a tax or a discount is not the amount of the row. */
const PART = /\b(prijs|prix|price|korting|remise|discount|percent|percentage|tarief|taux|rate)\b/;
const VAT_ITSELF = /^((bedrag|montant|amount) )?(btw|tva|vat)( (bedrag|montant|amount))?$/;
const AMOUNT = /\b(bedrag|montant|amount|totaal|total)\b|bedrag$/;

/** Names a column may have in Dutch, French or English, likeliest first. */
const NAMES: Readonly<Record<Exclude<FuelField, 'amount'>, readonly RegExp[]>> = {
  day: [
    /^(transactiedatum|datum transactie|date (de )?(la )?transaction|transaction date|leverdatum|delivery date)\b/,
    /^(datum|date)\b/,
    /\b(datum|date)\b|datum$/,
  ],
  vehicle: [
    /\b(nummerplaat|kenteken|plaat|immatriculation|plaque|licen[cs]e plate|number plate|plate|registration)\b/,
    /\b(voertuig|vehicule|vehicle)\b/,
    /\b(kaartnummer|kaart|carte|card)\b/,
  ],
  reading: [
    /\b(kilometerstand|km stand|kilometrage|odometer|mileage|compteur|tellerstand)\b/,
    /^(km|kms|kilometers|kilometres)$/,
  ],
  currency: [/^(munt|munteenheid|devise|monnaie|currency|valuta)( \w+)?$/],
};
/** The day of the invoice or its payment is not the day of the row. */
const OTHER_DAY = /factu|invoice|verval|echeance|due|betaal|paiement|payment/;

/** The columns by their names; what no name tells stays null for the office to choose. */
export function proposeFuelColumns({ header, rows }: CsvTable): FuelColumns {
  const names = header.map(plain);
  const find = (
    patterns: readonly RegExp[],
    fits: (name: string, column: number) => boolean = () => true,
  ): number | null => {
    for (const pattern of patterns) {
      const found = names.findIndex((name, column) => pattern.test(name) && fits(name, column));
      if (found >= 0) return found;
    }
    return null;
  };
  const amount = (name: string): boolean => !PART.test(name) && !VAT_ITSELF.test(name);
  return {
    day: find(NAMES.day, (name) => !OTHER_DAY.test(name)) ?? find(NAMES.day),
    vehicle: find(NAMES.vehicle),
    amount:
      find([AMOUNT, WITHOUT_VAT], (name) => amount(name) && WITHOUT_VAT.test(name)) ??
      find([AMOUNT], (name) => amount(name) && !WITH_VAT.test(name)) ??
      find([AMOUNT], amount),
    reading: find(NAMES.reading),
    currency: find(NAMES.currency, (_, column) =>
      rows.every((row) => /^([A-Z]{3}|€)?$/.test(cell(row, column))),
    ),
  };
}

export interface FuelRow {
  readonly day: string;
  /** The plate, name or card as the file has it. */
  readonly vehicle: string;
  /** Below zero for a correction. */
  readonly cents: number;
  readonly reading: number | null;
}
export type FuelProblem = 'damaged' | 'columns' | 'day' | 'amount' | 'currency';
export type FuelRows =
  | { readonly rows: readonly FuelRow[]; readonly skipped: number }
  | { readonly problem: FuelProblem; readonly value?: string };

/** "41.200", "41 200 km" and "41200,0" are the same reading; 0 is what a driver types for none. */
function readingOf(value: string): number | null {
  const text = value.replace(/\s*km$/i, '').replace(/[.,]0{1,2}$/, '');
  if (!/^\d{1,3}([ .,]\d{3})+$|^\d+$/.test(text)) return null;
  const reading = Number(text.replace(/\D/g, ''));
  return reading > 0 && reading <= 999_999 ? reading : null;
}

/** The rows by the columns the office checked. A value that can be read in two ways is refused. */
export function readFuelRows(table: CsvTable, columns: FuelColumns, today: string): FuelRows {
  if (columns.day === null || columns.vehicle === null || columns.amount === null)
    return { problem: 'columns' };
  // A separator inside a text without quotes moves every column after it.
  if (table.rows.some((row) => row.slice(table.header.length).some((one) => one.trim() !== '')))
    return { problem: 'damaged' };
  const kept = table.rows.filter(
    (row) => cell(row, columns.day) !== '' && cell(row, columns.amount) !== '',
  );
  const amounts = kept.map((row) => bare(cell(row, columns.amount)));
  const mark = decimalMark(amounts);
  if (mark === null) return { problem: 'amount', value: amounts.find((one) => /[.,]/.test(one)) };
  const rows: FuelRow[] = [];
  for (const [index, row] of kept.entries()) {
    const day = csvDay(cell(row, columns.day));
    if (day === null || day > today) return { problem: 'day', value: cell(row, columns.day) };
    const cents = csvCents(amounts[index] ?? '', mark);
    if (cents === null) return { problem: 'amount', value: cell(row, columns.amount) };
    if (!/^(EUR|€)?$/i.test(cell(row, columns.currency))) return { problem: 'currency' };
    rows.push({
      day,
      vehicle: cell(row, columns.vehicle),
      cents,
      reading: readingOf(cell(row, columns.reading)),
    });
  }
  return { rows, skipped: table.rows.length - kept.length };
}

export type FuelVehicle = Pick<VehicleView, 'id' | 'label' | 'plate' | 'state'>;
/** One cost to save: what a vehicle had in one month. */
export interface FuelLine {
  readonly key: string;
  readonly vehicleId: string;
  /** The last day of the month with a row. */
  readonly costOn: string;
  readonly cents: number;
  readonly count: number;
  /** The highest of the last day that has one: earlier days say nothing more. */
  readonly reading: number | null;
}
export interface UnknownVehicle {
  readonly value: string;
  readonly count: number;
  readonly cents: number;
}

const bareName = (text: string): string => plain(text).replace(/ /g, '');
/** The one vehicle in use with this plate or name; undefined when none or several have it. */
function vehicleOf(value: string, vehicles: readonly FuelVehicle[]): FuelVehicle | undefined {
  const wanted = bareName(value);
  if (wanted === '') return undefined;
  const active = vehicles.filter(({ state }) => state === 'active');
  for (const of of [({ plate }: FuelVehicle) => plate, ({ label }: FuelVehicle) => label]) {
    const found = active.filter((vehicle) => bareName(of(vehicle) ?? '') === wanted);
    if (found.length > 0) return found.length === 1 ? found[0] : undefined;
  }
  return undefined;
}

/** A card the office had Flie remember: a line of `GET /vehicle-cards`. */
export interface VehicleCard {
  readonly id: string;
  readonly version: number;
  readonly vehicleId: string;
  readonly fingerprint: string;
}

/** What Flie keeps of a card: the same for another spacing, and never the number itself. */
export async function cardFingerprint(value: string): Promise<string> {
  const text = new TextEncoder().encode(`flie-vehicle-card:${bareName(value)}`);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', text));
  return [...digest].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

const sum = (rows: readonly { readonly cents: number }[]): number =>
  rows.reduce((total, { cents }) => total + cents, 0);
const groups = <T>(all: readonly T[], keyOf: (one: T) => string): [string, T[]][] => {
  const found = new Map<string, T[]>();
  for (const one of all) found.set(keyOf(one), [...(found.get(keyOf(one)) ?? []), one]);
  return [...found];
};

/** Adds the rows up per vehicle and month. `chosen` holds the vehicle the office gave a value. */
export function fuelLines(
  rows: readonly FuelRow[],
  vehicles: readonly FuelVehicle[],
  chosen: Readonly<Record<string, string>> = {},
): { readonly lines: readonly FuelLine[]; readonly unknown: readonly UnknownVehicle[] } {
  const known = new Map(
    [...new Set(rows.map(({ vehicle }) => vehicle))].map((value) => [
      value,
      vehicleOf(value, vehicles)?.id,
    ]),
  );
  const idOf = ({ vehicle }: FuelRow): string => known.get(vehicle) ?? chosen[vehicle] ?? '';
  const unknown = groups(
    rows.filter(({ vehicle }) => known.get(vehicle) === undefined),
    ({ vehicle }) => vehicle,
  ).map(([value, own]) => ({ value, count: own.length, cents: sum(own) }));
  const lines = groups(
    rows.filter((row) => idOf(row) !== ''),
    (row) => `${idOf(row)}|${row.day.slice(0, 7)}`,
  )
    .map(([key, own]): FuelLine => {
      const read = own.filter(({ reading }) => reading !== null);
      const lastRead = read.reduce((last, { day }) => (day > last ? day : last), '');
      const readings = read
        .filter(({ day }) => day === lastRead)
        .map(({ reading }) => reading ?? 0);
      return {
        key,
        vehicleId: key.slice(0, key.indexOf('|')),
        costOn: own.reduce((last, { day }) => (day > last ? day : last), ''),
        cents: sum(own),
        count: own.length,
        reading: readings.length === 0 ? null : Math.max(...readings),
      };
    })
    // A purchase and its correction in the same month cost nothing.
    .filter(({ cents }) => cents !== 0)
    .sort((a, b) => a.costOn.localeCompare(b.costOn) || a.key.localeCompare(b.key));
  return { lines, unknown };
}

export interface FuelInvoice extends ReceivedInvoice {
  readonly vatCents: number;
}
/**
 * `with-vat`: the file comes to the invoice with VAT, so the wrong column was chosen. `rounding`: no
 * more than the half cent that each row can be rounded by.
 */
export type InvoiceOutcome = 'same' | 'rounding' | 'with-vat' | 'more' | 'less';

/** The file beside its invoice; the difference is above zero when the invoice is higher. */
export function compareWithInvoice(
  fileCents: number,
  rowCount: number,
  { netCents, vatCents }: Pick<FuelInvoice, 'netCents' | 'vatCents'>,
): { readonly outcome: InvoiceOutcome; readonly differenceCents: number } {
  const differenceCents = netCents - fileCents;
  const near = (cents: number): boolean => Math.abs(cents) * 2 <= rowCount;
  const outcome =
    differenceCents === 0
      ? 'same'
      : near(differenceCents)
        ? 'rounding'
        : vatCents > 0 && near(netCents + vatCents - fileCents)
          ? 'with-vat'
          : differenceCents > 0
            ? 'more'
            : 'less';
  return { outcome, differenceCents };
}

/** Whether this very line is recorded, and what else of its kind the month already has. */
export function alreadyRecorded(
  line: FuelLine,
  kind: CostKind,
  costs: readonly VehicleCost[],
): { readonly same: boolean; readonly otherCents: number } {
  const month = costs.filter(
    (cost) =>
      cost.vehicleId === line.vehicleId &&
      cost.kind === kind &&
      cost.costOn.slice(0, 7) === line.costOn.slice(0, 7),
  );
  return {
    same: month.some((cost) => cost.costOn === line.costOn && signedCents(cost) === line.cents),
    otherCents: month.reduce((total, cost) => total + signedCents(cost), 0),
  };
}
