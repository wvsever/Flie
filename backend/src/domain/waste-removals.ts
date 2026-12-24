/**
 * Waste removals per site (BC52, ADR 0115): one line for each container or van load, with what left,
 * where it went and where the receipt is. A fact that is not known stays empty; Flie decides
 * nothing about whether a form was needed. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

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
export const CARRIERS = ['collector', 'own'] as const;
export type Carrier = (typeof CARRIERS)[number];
export const TRANSPORT_MODES = ['road', 'rail', 'water'] as const;
export type TransportMode = (typeof TRANSPORT_MODES)[number];
export const COLLECTOR_ROLES = ['collector', 'dealer', 'broker'] as const;
export type CollectorRole = (typeof COLLECTOR_ROLES)[number];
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
export type Processing = (typeof PROCESSINGS)[number];
export const WASTE_DOCUMENTS = [
  'receipt',
  'identification-form',
  'traceability-document',
  'other',
] as const;
export type WasteDocument = (typeof WASTE_DOCUMENTS)[number];

/** It only bounds the listing. */
export const REMOVALS_PER_SITE = 1000;
/**
 * A line is kept at least this many years, whatever shorter period the company chose for ended
 * records: the Flemish Materials Decree, art. 25, § 2, asks for the receipt "tot minstens vijf
 * jaar na de datum van de afgifte". Applied everywhere, since the Brussels period is not known.
 */
export const REMOVAL_MIN_YEARS = 5;

export interface WasteRemovalFields {
  readonly removedOn: LocalDate;
  readonly stream: WasteStream;
  readonly description: string | null;
  readonly wasteCode: string | null;
  readonly kilograms: number | null;
  readonly carrier: Carrier;
  readonly transportMode: TransportMode | null;
  readonly collectorRole: CollectorRole | null;
  readonly collectorName: string | null;
  readonly collectorAddress: string | null;
  readonly collectorNumber: string | null;
  readonly destinationName: string | null;
  readonly destinationAddress: string | null;
  readonly destinationNumber: string | null;
  readonly processing: Processing | null;
  readonly documentKind: WasteDocument | null;
  readonly documentNumber: string | null;
  readonly paperPlace: string | null;
  /** A received invoice the office marked as one for this site's waste; administrators only. */
  readonly supplierInvoiceId: string | null;
}

export interface WasteRemoval extends WasteRemovalFields {
  readonly id: string;
  readonly worksiteId: string;
  readonly hasPhoto: boolean;
  readonly version: number;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

type Problem = { readonly ok: false; readonly field: string; readonly reason: string };

const TEXTS = {
  description: 120,
  collectorName: 80,
  collectorAddress: 160,
  collectorNumber: 20,
  destinationName: 80,
  destinationAddress: 160,
  destinationNumber: 20,
  documentNumber: 60,
  paperPlace: 60,
} as const;
type TextField = keyof typeof TEXTS;

export function readWasteRemoval(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
): { readonly ok: true; readonly fields: WasteRemovalFields } | Problem {
  const bad = (field: string, reason: string): Problem => ({ ok: false, field, reason });
  const removedOn = body['removedOn'];
  if (!isLocalDate(removedOn)) return bad('removedOn', 'date');
  if (removedOn > today) return bad('removedOn', 'not-after-today');
  const stream = WASTE_STREAMS.find((known) => known === body['stream']);
  if (stream === undefined) return bad('stream', 'unknown');
  const carrier = CARRIERS.find((known) => known === body['carrier']);
  if (carrier === undefined) return bad('carrier', 'unknown');

  const texts = {} as Record<TextField, string | null>;
  for (const [field, max] of Object.entries(TEXTS) as [TextField, number][]) {
    const value = textLine(body[field], max);
    if (value === undefined) return bad(field, 'length');
    texts[field] = value;
  }

  // As printed, "17 01 07" or "170107"; a trailing asterisk marks hazardous waste on paper.
  const rawCode = body['wasteCode'] ?? null;
  const code = typeof rawCode === 'string' ? rawCode.replace(/[\s.*]/g, '') : rawCode;
  if (code !== null && code !== '' && !(typeof code === 'string' && /^\d{6}$/.test(code)))
    return bad('wasteCode', 'format');
  const kilograms = body['kilograms'] ?? null;
  if (
    kilograms !== null &&
    (typeof kilograms !== 'number' ||
      !Number.isInteger(kilograms) ||
      kilograms < 1 ||
      kilograms > 1_000_000)
  )
    return bad('kilograms', 'range');

  const choice = <T extends string>(field: string, known: readonly T[]): T | null | undefined => {
    const value = body[field] ?? null;
    return value === null ? null : known.find((each) => each === value);
  };
  const transportMode = choice('transportMode', TRANSPORT_MODES);
  if (transportMode === undefined) return bad('transportMode', 'unknown');
  const collectorRole = choice('collectorRole', COLLECTOR_ROLES);
  if (collectorRole === undefined) return bad('collectorRole', 'unknown');
  const processing = choice('processing', PROCESSINGS);
  if (processing === undefined) return bad('processing', 'unknown');
  const documentKind = choice('documentKind', WASTE_DOCUMENTS);
  if (documentKind === undefined) return bad('documentKind', 'unknown');
  if (documentKind === null && texts.documentNumber !== null)
    return bad('documentKind', 'required');
  const supplierInvoiceId = body['supplierInvoiceId'] ?? null;
  if (
    supplierInvoiceId !== null &&
    (typeof supplierInvoiceId !== 'string' || !UUID.test(supplierInvoiceId))
  )
    return bad('supplierInvoiceId', 'uuid');
  // Own waste driven by the company itself has no collector.
  const collected = carrier === 'collector';
  return {
    ok: true,
    fields: {
      removedOn,
      stream,
      description: texts.description,
      wasteCode: code === '' ? null : code,
      kilograms,
      carrier,
      transportMode,
      collectorRole: collected ? collectorRole : null,
      collectorName: collected ? texts.collectorName : null,
      collectorAddress: collected ? texts.collectorAddress : null,
      collectorNumber: collected ? texts.collectorNumber : null,
      destinationName: texts.destinationName,
      destinationAddress: texts.destinationAddress,
      destinationNumber: texts.destinationNumber,
      processing,
      documentKind,
      documentNumber: texts.documentNumber,
      paperPlace: texts.paperPlace,
      supplierInvoiceId,
    },
  };
}

const FIELDS = [
  'removedOn',
  'stream',
  'description',
  'wasteCode',
  'kilograms',
  'carrier',
  'transportMode',
  'collectorRole',
  'collectorName',
  'collectorAddress',
  'collectorNumber',
  'destinationName',
  'destinationAddress',
  'destinationNumber',
  'processing',
  'documentKind',
  'documentNumber',
  'paperPlace',
  'supplierInvoiceId',
] as const satisfies readonly (keyof WasteRemovalFields)[];

export const sameRemovalFields = (a: WasteRemovalFields, b: WasteRemovalFields): boolean =>
  FIELDS.every((key) => a[key] === b[key]);
