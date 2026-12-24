/**
 * Renovation premium sheet of an invoice (BC17, ADR 0088). Pure functions, no I/O. The server
 * checks the shape of what the office types and of the text it prints; which facts a region asks
 * for, and what is missing, is advice the browser works out from versioned rules.
 */
import { isLocalDate, type LocalDate } from './dates';

export const PREMIUM_KINDS = [
  'roof-insulation',
  'asbestos-roof',
  'roof-works',
  'cavity-wall',
  'wall-outside',
  'wall-inside',
  'wall-works',
  'windows',
  'glazing',
  'solid-door',
  'joinery-works',
  'floor-insulation',
  'floor-works',
  'insulation-preparation',
  'electrical',
  'pipes',
  'heat-pump',
  'heat-pump-boiler',
  'adaptation',
  'brussels',
] as const;
export type PremiumKind = (typeof PREMIUM_KINDS)[number];

type FieldType = 'text' | 'decimal' | 'date' | 'photo' | readonly string[];
/** Every fact a line can hold, with what it accepts. Decimals are text with a point: "4.5". */
export const PREMIUM_FIELDS = {
  placement: ['pitched', 'flat', 'attic', 'ground', 'cellar'],
  material: ['bio', 'mineral', 'pir', 'eps', 'other'],
  brand: 'text',
  type: 'text',
  materialCost: 'decimal',
  placementCost: 'decimal',
  area: 'decimal',
  thickness: 'decimal',
  rd: 'decimal',
  lambda: 'decimal',
  ug: 'decimal',
  u: 'decimal',
  stsNumber: 'text',
  certificateNumber: 'text',
  architectNumber: 'text',
  replaced: ['single', 'double', 'both'],
  ventilation: ['invoice', 'certificate', 'not-asked', 'none'],
  photo: 'photo',
  underlayArea: 'decimal',
  slatesArea: 'decimal',
  corrugatedArea: 'decimal',
  declarationNumber: 'text',
  declaredOn: 'date',
  inspectedOn: 'date',
  pumpType: ['geothermal', 'air-water', 'air-air', 'hybrid'],
  thermalPower: 'decimal',
  compressorPower: 'decimal',
  gasPower: 'decimal',
  energyLabel: ['A+', 'A++', 'A+++'],
  efficiency: 'decimal',
  refrigerant: 'text',
  litres: 'decimal',
  annexCode: 'text',
} as const satisfies Record<string, FieldType>;
export type PremiumField = keyof typeof PREMIUM_FIELDS;

export interface PremiumLine {
  readonly kind: PremiumKind;
  readonly values: Partial<Record<PremiumField, string>>;
}

export interface PremiumFacts {
  readonly worksiteId: string | null;
  readonly applied: 'before-march-2026' | 'from-march-2026' | null;
  readonly applicantNamed: 'yes' | 'no' | null;
  readonly worksDoneOn: LocalDate | null;
  readonly lines: Readonly<Record<string, PremiumLine>>;
}

export interface PremiumSheet extends PremiumFacts {
  readonly version: number;
}

export const EMPTY_PREMIUM_SHEET: PremiumSheet = {
  worksiteId: null,
  applied: null,
  applicantNamed: null,
  worksDoneOn: null,
  lines: {},
  version: 0,
};

/** The sheet as printed: a title and sections of labelled values and sentences. */
export interface PremiumContent {
  readonly title: string;
  readonly sections: readonly {
    readonly heading: string;
    readonly rows: readonly { readonly label: string; readonly value: string }[];
    readonly texts: readonly string[];
    /** A work-order photo, as "order/photo", with its caption in the rows. */
    readonly photo: string | null;
  }[];
}

export type Problem = { readonly field: string; readonly reason: string };
type Raw = Readonly<Record<string, unknown>>;

const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const ID = new RegExp(`^${UUID}$`);
const PHOTO = new RegExp(`^${UUID}/${UUID}$`);
const DECIMAL = /^\d{1,7}(\.\d{1,4})?$/;
const TEXT_MAX = 80;

const isObject = (raw: unknown): raw is Raw =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw);
const bad = (field: string, reason: string): Problem => ({ field, reason });

function readValue(field: PremiumField, raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const value = raw.trim().replace(/\s+/g, ' ');
  const type: FieldType = PREMIUM_FIELDS[field];
  switch (type) {
    case 'text':
      return value !== '' && value.length <= TEXT_MAX ? value : null;
    case 'decimal':
      return DECIMAL.test(value) ? value : null;
    case 'date':
      return isLocalDate(value) ? value : null;
    case 'photo':
      return PHOTO.test(value) ? value : null;
    default:
      return type.includes(value) ? value : null;
  }
}

function readLine(raw: unknown): PremiumLine | Problem {
  if (!isObject(raw) || !(PREMIUM_KINDS as readonly unknown[]).includes(raw['kind']))
    return bad('lines', 'kind');
  const given = raw['values'] ?? {};
  if (!isObject(given)) return bad('lines', 'values');
  const values: Partial<Record<PremiumField, string>> = {};
  for (const [name, entry] of Object.entries(given)) {
    // An empty value reads as not recorded, so a cleared field needs no special request.
    if (entry === null || entry === '') continue;
    if (!Object.hasOwn(PREMIUM_FIELDS, name)) return bad('lines', 'unknown-field');
    const field = name as PremiumField;
    const value = readValue(field, entry);
    if (value === null) return bad(field, 'value');
    values[field] = value;
  }
  return { kind: raw['kind'] as PremiumKind, values };
}

/**
 * The product facts a quotation line can hold (BC17, ADR 0166). Left out: amounts and dates, which
 * belong to the invoice and the works, the photo, and the numbers that name a person's certificate.
 */
export const QUOTED_PREMIUM_FIELDS: readonly PremiumField[] = [
  'placement',
  'material',
  'brand',
  'type',
  'area',
  'thickness',
  'rd',
  'lambda',
  'ug',
  'u',
  'stsNumber',
  'pumpType',
  'thermalPower',
  'compressorPower',
  'gasPower',
  'energyLabel',
  'efficiency',
  'refrigerant',
  'litres',
  'annexCode',
];

/** The facts typed on a quotation line: undefined when left out, null when taken off. */
export function readQuotedPremium(raw: unknown): PremiumLine | null | undefined | Problem {
  if (raw === undefined || raw === null) return raw;
  const line = readLine(raw);
  if ('field' in line) return line;
  const other = Object.keys(line.values).find(
    (field) => !(QUOTED_PREMIUM_FIELDS as readonly string[]).includes(field),
  );
  return other === undefined ? line : bad(other, 'not-on-a-quotation');
}

function choice<T extends string>(raw: unknown, allowed: readonly T[]): T | null | undefined {
  if (raw === undefined || raw === null) return null;
  return allowed.find((value) => value === raw);
}

/** The facts as typed, or the first one the server cannot read. Lines must be the invoice's. */
export function readPremiumFacts(raw: Raw, lineIds: readonly string[]): PremiumFacts | Problem {
  const worksiteId = raw['worksiteId'] ?? null;
  if (worksiteId !== null && (typeof worksiteId !== 'string' || !ID.test(worksiteId)))
    return bad('worksiteId', 'id');
  const applied = choice(raw['applied'], ['before-march-2026', 'from-march-2026'] as const);
  if (applied === undefined) return bad('applied', 'value');
  const applicantNamed = choice(raw['applicantNamed'], ['yes', 'no'] as const);
  if (applicantNamed === undefined) return bad('applicantNamed', 'value');
  const worksDoneOn = raw['worksDoneOn'] ?? null;
  if (worksDoneOn !== null && (typeof worksDoneOn !== 'string' || !isLocalDate(worksDoneOn)))
    return bad('worksDoneOn', 'date');
  const given = raw['lines'] ?? {};
  if (!isObject(given)) return bad('lines', 'object');
  const lines: Record<string, PremiumLine> = {};
  for (const lineId of Object.keys(given).sort()) {
    if (!lineIds.includes(lineId)) return bad('lines', 'unknown-line');
    const line = readLine(given[lineId]);
    if ('field' in line) return line;
    lines[lineId] = line;
  }
  return { worksiteId, applied, applicantNamed, worksDoneOn, lines };
}

const canonical = (facts: PremiumFacts): string =>
  JSON.stringify([
    facts.worksiteId,
    facts.applied,
    facts.applicantNamed,
    facts.worksDoneOn,
    Object.entries(facts.lines)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([lineId, line]) => [
        lineId,
        line.kind,
        Object.entries(line.values).sort(([a], [b]) => a.localeCompare(b)),
      ]),
  ]);
export const samePremiumFacts = (a: PremiumFacts, b: PremiumFacts): boolean =>
  canonical(a) === canonical(b);

const isText = (raw: unknown, max: number): raw is string =>
  typeof raw === 'string' && raw.length <= max;

/** The printed sheet, kept as it was shown; null when it does not have the shape of one. */
export function readPremiumContent(raw: unknown): PremiumContent | null {
  if (!isObject(raw) || !isText(raw['title'], 200) || !Array.isArray(raw['sections'])) return null;
  const given = raw['sections'] as unknown[];
  if (given.length === 0 || given.length > 250) return null;
  const sections: PremiumContent['sections'][number][] = [];
  for (const section of given) {
    if (!isObject(section) || !isText(section['heading'], 300)) return null;
    const { heading, rows, texts, photo } = section;
    if (!Array.isArray(rows) || rows.length > 60 || !Array.isArray(texts) || texts.length > 60)
      return null;
    const read: { label: string; value: string }[] = [];
    for (const row of rows as unknown[]) {
      if (!isObject(row) || !isText(row['label'], 300) || !isText(row['value'], 1000)) return null;
      read.push({ label: row['label'], value: row['value'] });
    }
    if (!(texts as unknown[]).every((text) => isText(text, 1500))) return null;
    if (photo !== null && !(typeof photo === 'string' && PHOTO.test(photo))) return null;
    sections.push({ heading, rows: read, texts: texts as string[], photo });
  }
  const content = { title: raw['title'], sections };
  return JSON.stringify(content).length <= 100_000 ? content : null;
}
