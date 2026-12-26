/**
 * Waste removals per site (BC52, ADR 0115), worked out in the browser: which receipt is not
 * recorded, which columns of the Flemish register are empty, and the register file. It points at
 * what is empty; it never says that a form was required or that a register is complete.
 */
import type { SiteRegion } from '../api/models';
import { csvField } from '../shared/trip-csv';

export const WASTE_STREAMS = [
  'rubble',
  'wood',
  'metal',
  'plasterboard',
  'cellular-concrete',
  'roofing',
  'insulation',
  'plastic',
  'paper',
  'glass',
  'green',
  'hazardous',
  'asbestos',
  'mixed',
  'other',
] as const;
export type WasteStream = (typeof WASTE_STREAMS)[number];
export const TRANSPORT_MODES = ['road', 'rail', 'water'] as const;
export const COLLECTOR_ROLES = ['collector', 'dealer', 'broker'] as const;
/** The treatments the Flemish register names (VLAREMA, art. 7.2.1.1), and 'other'. */
export const PROCESSINGS = [
  'landfill',
  'energy-recovery',
  'incineration',
  'reuse',
  'composting',
  'recycling',
  'sorting',
  'storage',
  'drying',
  'other',
] as const;
export const WASTE_DOCUMENTS = [
  'receipt',
  'identification-form',
  'traceability-document',
  'other',
] as const;

export interface WasteRemoval {
  readonly id: string;
  readonly removedOn: string;
  readonly stream: WasteStream;
  readonly description: string | null;
  readonly wasteCode: string | null;
  readonly kilograms: number | null;
  readonly carrier: 'collector' | 'own';
  readonly transportMode: (typeof TRANSPORT_MODES)[number] | null;
  readonly collectorRole: (typeof COLLECTOR_ROLES)[number] | null;
  readonly collectorName: string | null;
  readonly collectorAddress: string | null;
  readonly collectorNumber: string | null;
  readonly destinationName: string | null;
  readonly destinationAddress: string | null;
  readonly destinationNumber: string | null;
  readonly processing: (typeof PROCESSINGS)[number] | null;
  readonly documentKind: (typeof WASTE_DOCUMENTS)[number] | null;
  readonly documentNumber: string | null;
  readonly paperPlace: string | null;
  readonly supplierInvoiceId: string | null;
  readonly hasPhoto: boolean;
  readonly version: number;
}

export interface WasteInvoice {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: string;
}

/**
 * The columns of the waste register of art. 7.2.1.1 of VLAREMA, as worded from 1 April 2024: the
 * date, the way of transport, the amount in tonnes, the nature with its EURAL code, a
 * description, the treatment, what the collector is, and who collected and who processed it.
 */
export const REGISTER_FIELDS = [
  'removedOn',
  'transportMode',
  'kilograms',
  'stream',
  'wasteCode',
  'description',
  'processing',
  'collectorRole',
  'collectorName',
  'collectorAddress',
  'collectorNumber',
  'destinationName',
  'destinationAddress',
  'destinationNumber',
] as const satisfies readonly (keyof WasteRemoval)[];
export type RegisterField = (typeof REGISTER_FIELDS)[number];

/** Which columns are empty; what the company drove away itself has no collector. */
export function emptyFields(removal: WasteRemoval): RegisterField[] {
  return REGISTER_FIELDS.filter(
    (field) =>
      removal[field] === null && !(removal.carrier === 'own' && field.startsWith('collector')),
  );
}

/**
 * Above this weight a company driving its own waste in Brussels carries a traceability document;
 * up to it Brudalex, art. 1.5, § 2, 4°, exempts it.
 */
export const BRUSSELS_OWN_KILOGRAMS = 500;
/** From this day the Flemish sorting list (VLAREMA, art. 4.3.2) has three more kinds, 30° to 32°. */
export const FLEMISH_LIST_GROWS = '2027-01-01';

export type WasteNote = 'no-receipt' | 'brussels-own' | 'flemish-2027';

export function wasteNotes(removal: WasteRemoval, region: SiteRegion | null): WasteNote[] {
  const notes: WasteNote[] = [];
  if (removal.documentKind === null) notes.push('no-receipt');
  if (
    region === 'brussels' &&
    removal.carrier === 'own' &&
    removal.kilograms !== null &&
    removal.kilograms > BRUSSELS_OWN_KILOGRAMS &&
    removal.documentKind !== 'traceability-document'
  )
    notes.push('brussels-own');
  if (region === 'flanders' && removal.removedOn >= FLEMISH_LIST_GROWS) notes.push('flemish-2027');
  return notes;
}

/** Linked invoices that no removal names; a credit note announces no container. */
export function invoicesWithoutRemoval(
  invoices: readonly WasteInvoice[],
  removals: readonly WasteRemoval[],
): WasteInvoice[] {
  const named = new Set(removals.map((removal) => removal.supplierInvoiceId));
  return invoices.filter((invoice) => invoice.kind === 'invoice' && !named.has(invoice.id));
}

type Party = 'collector' | 'destination';

/** What an earlier line, latest first, says about a collector or destination of that name. */
export function knownParty(
  removals: readonly WasteRemoval[],
  party: Party,
  name: string,
): WasteRemoval | undefined {
  const wanted = name.trim().toLocaleLowerCase();
  return wanted === ''
    ? undefined
    : removals.find((removal) => removal[`${party}Name`]?.toLocaleLowerCase() === wanted);
}

/** The names used on this site before, for the form to offer. */
export const partyNames = (removals: readonly WasteRemoval[], party: Party): string[] =>
  [...new Set(removals.flatMap((removal) => removal[`${party}Name`] ?? []))].sort((a, b) =>
    a.localeCompare(b),
  );

export interface RegisterWords {
  /** The heading of a column. */
  readonly column: (field: RegisterField | 'document' | 'site') => string;
  /** The words for a stored value of a column. */
  readonly value: (field: RegisterField, value: string) => string;
  readonly document: (removal: WasteRemoval) => string;
  readonly notRecorded: string;
  readonly own: string;
}

/**
 * The register for a period as a spreadsheet file, oldest first: one row per line, in tonnes. An
 * empty column says that it is not recorded, so a gap never looks like an answer.
 */
export function registerCsv(
  removals: readonly WasteRemoval[],
  site: string,
  words: RegisterWords,
): string {
  const rows = [...removals]
    .sort((a, b) => a.removedOn.localeCompare(b.removedOn))
    .map((removal) => [
      site,
      ...REGISTER_FIELDS.map((field) => {
        const value = removal[field];
        if (value === null)
          return removal.carrier === 'own' && field.startsWith('collector')
            ? words.own
            : words.notRecorded;
        return typeof value === 'number' ? value / 1000 : words.value(field, value);
      }),
      words.document(removal),
    ]);
  const header = [
    words.column('site'),
    ...REGISTER_FIELDS.map((field) => words.column(field)),
    words.column('document'),
  ];
  return `${[header, ...rows].map((row) => row.map(csvField).join(',')).join('\r\n')}\r\n`;
}
