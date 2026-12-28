/**
 * What a region asks the contractor for when a private customer applies for a renovation premium,
 * compared in the browser with what one invoice and the office's facts hold (BC17, ADR 0088).
 * Advice only: Flie ticks, signs, applies for and computes nothing, and never asks an income.
 *
 * Flanders: Mijn VerbouwPremie, ministerial decrees of 26 June 2025 (applications from 1 July 2025
 * to 28 February 2026) and 25 February 2026 (from 1 March 2026), and arts. 5.189 to 5.191 of the
 * Besluit Vlaamse Codex Wonen van 2021. Brussels: the decree of 31 March 2022, art. 1, 9°. Wallonia
 * gives loans instead of premiums since 1 October 2026, so it has no sheet; one note names the last
 * days for orders from before 14 February 2025. An AI reading, not legal validation.
 */
import type { InvoiceDetail, InvoiceLine } from '../api/models';

/** Raise it with every change to a rule or a text; a statement keeps the version it was made with. */
export const PREMIUM_RULES_VERSION = 2;

export type Region = 'flanders' | 'brussels' | 'wallonia';
export type PremiumApplied = 'before-march-2026' | 'from-march-2026';

export const FIELD_CHOICES = {
  placement: ['pitched', 'flat', 'attic', 'ground', 'cellar'],
  material: ['bio', 'mineral', 'pir', 'eps', 'other'],
  replaced: ['single', 'double', 'both'],
  ventilation: ['invoice', 'certificate', 'not-asked', 'none'],
  pumpType: ['geothermal', 'air-water', 'air-air', 'hybrid'],
  energyLabel: ['A+', 'A++', 'A+++'],
} as const;
export type ChoiceField = keyof typeof FIELD_CHOICES;
export const DECIMAL_FIELDS = [
  'materialCost',
  'placementCost',
  'area',
  'thickness',
  'rd',
  'lambda',
  'ug',
  'u',
  'underlayArea',
  'slatesArea',
  'corrugatedArea',
  'thermalPower',
  'compressorPower',
  'gasPower',
  'efficiency',
  'litres',
] as const;
export type DecimalField = (typeof DECIMAL_FIELDS)[number];
export type DateField = 'declaredOn' | 'inspectedOn';
export type TextField =
  | 'brand'
  | 'type'
  | 'stsNumber'
  | 'certificateNumber'
  | 'architectNumber'
  | 'declarationNumber'
  | 'refrigerant'
  | 'annexCode';
export type PremiumField = ChoiceField | DecimalField | DateField | TextField | 'photo';

export type PremiumForm = 'roof' | 'asbestos' | 'wall' | 'joinery' | 'floor' | 'pump' | 'boiler';
/** The six Flemish categories that count, each for at least €1,000 excluding VAT (art. 5.189). */
export type PremiumCategory = 'roof' | 'wall' | 'joinery' | 'floor' | 'preparation' | 'services';

export type PremiumKind =
  | 'roof-insulation'
  | 'asbestos-roof'
  | 'roof-works'
  | 'cavity-wall'
  | 'wall-outside'
  | 'wall-inside'
  | 'wall-works'
  | 'windows'
  | 'glazing'
  | 'solid-door'
  | 'joinery-works'
  | 'floor-insulation'
  | 'floor-works'
  | 'insulation-preparation'
  | 'electrical'
  | 'pipes'
  | 'heat-pump'
  | 'heat-pump-boiler'
  | 'adaptation'
  | 'brussels';

export interface PremiumLimit {
  readonly field: DecimalField;
  readonly min?: number;
  readonly max?: number;
}

export interface KindRule {
  readonly category: PremiumCategory | null;
  readonly form: PremiumForm | null;
  /** What the application, attestation and invoices must show together: one field of each group. */
  readonly asked: readonly (readonly PremiumField[])[];
  readonly optional: readonly PremiumField[];
  /** Asked by the decree but on no form: it belongs on the invoice or beside it. */
  readonly offForm: readonly PremiumField[];
  readonly limits: readonly PremiumLimit[];
  /** Counts only together with one of these kinds (art. 5.189, §§ 2 and 3). */
  readonly together: readonly PremiumKind[];
}

const rule = (over: Partial<KindRule>): KindRule => ({
  category: null,
  form: null,
  asked: [],
  optional: [],
  offForm: [],
  limits: [],
  together: [],
  ...over,
});

const COSTS = [['materialCost'], ['placementCost']] as const;
const COST_FIELDS = ['materialCost', 'placementCost'] as const;
const PRODUCT = [['material'], ['brand'], ['type'], ['area'], ['thickness']] as const;
const WALLS = ['cavity-wall', 'wall-outside', 'wall-inside'] as const;

/** The rules for one kind, for the application date the office stated (the current ones if not). */
export function kindRule(kind: PremiumKind, applied: PremiumApplied | null): KindRule {
  const early = applied === 'before-march-2026';
  switch (kind) {
    case 'roof-insulation':
      return rule({
        category: 'roof',
        form: 'roof',
        asked: [['placement'], ...PRODUCT, ['rd'], ...COSTS],
        offForm: COST_FIELDS,
        limits: [{ field: 'rd', min: 4.5 }],
      });
    case 'asbestos-roof':
      return rule({
        category: 'roof',
        form: 'asbestos',
        // The 2025 decree asks a date, the 2026 decree the declaration number, or the date of the
        // notice to FOD WASO when no declaration of works is due.
        asked: [
          ['underlayArea', 'slatesArea', 'corrugatedArea'],
          early ? ['declaredOn'] : ['declarationNumber', 'declaredOn'],
        ],
        optional: early ? ['declarationNumber'] : [],
        together: ['roof-insulation'],
      });
    case 'roof-works':
      return rule({ category: 'roof', together: ['roof-insulation'] });
    case 'cavity-wall':
      return rule({
        category: 'wall',
        form: 'wall',
        asked: [...PRODUCT, ['lambda'], ['stsNumber'], ...COSTS],
        offForm: COST_FIELDS,
        // The cavity is at least 50 mm wide and filled over its full width.
        limits: [
          { field: 'lambda', max: 0.065 },
          { field: 'thickness', min: 5 },
        ],
      });
    case 'wall-outside':
      return rule({
        category: 'wall',
        form: 'wall',
        asked: [...PRODUCT, ['rd'], ...COSTS],
        offForm: COST_FIELDS,
        limits: [{ field: 'rd', min: 3 }],
      });
    case 'wall-inside':
      return rule({
        category: 'wall',
        form: 'wall',
        asked: [...PRODUCT, ['rd'], ['certificateNumber', 'architectNumber'], ...COSTS],
        offForm: COST_FIELDS,
        limits: [{ field: 'rd', min: 2 }],
      });
    case 'wall-works':
      return rule({ category: 'wall', together: WALLS });
    case 'windows':
    case 'glazing':
      return rule({
        category: 'joinery',
        form: 'joinery',
        asked: [
          ['brand'],
          ['type'],
          ['area'],
          ['ug'],
          ...COSTS,
          ['photo'],
          ...(kind === 'windows' ? ([['ventilation']] as const) : []),
        ],
        optional: ['replaced'],
        offForm: [...COST_FIELDS, 'photo'],
        limits: [{ field: 'ug', max: 1 }],
      });
    case 'solid-door':
      return rule({
        category: 'joinery',
        form: 'joinery',
        asked: [['brand'], ['type'], ['area'], ['u'], ['ventilation']],
        limits: [{ field: 'u', max: 2 }],
      });
    case 'joinery-works':
      return rule({ category: 'joinery', together: ['windows', 'glazing'] });
    case 'floor-insulation':
      return rule({
        category: 'floor',
        form: 'floor',
        asked: [['placement'], ...PRODUCT, ['rd'], ...COSTS],
        offForm: COST_FIELDS,
        limits: [{ field: 'rd', min: 2 }],
      });
    case 'floor-works':
      return rule({ category: 'floor', together: ['floor-insulation'] });
    case 'insulation-preparation':
      return rule({ category: 'preparation' });
    case 'electrical':
      return rule({ category: 'services', asked: [['inspectedOn']], offForm: ['inspectedOn'] });
    case 'pipes':
      return rule({ category: 'services' });
    case 'heat-pump':
      return rule({
        form: 'pump',
        asked: [
          ['pumpType'],
          ['brand'],
          ['type'],
          ['thermalPower'],
          ['compressorPower', 'gasPower'],
          ['energyLabel', 'efficiency'],
          ['certificateNumber'],
          ...(early ? [] : ([['refrigerant']] as const)),
          ...COSTS,
        ],
        offForm: COST_FIELDS,
      });
    case 'heat-pump-boiler':
      return rule({
        form: 'boiler',
        asked: [
          ['brand'],
          ['type'],
          ['thermalPower'],
          ['compressorPower'],
          ['litres'],
          ['energyLabel'],
          ...(early ? [] : ([['refrigerant']] as const)),
          ...COSTS,
        ],
        offForm: [...COST_FIELDS, 'litres', 'refrigerant'],
      });
    case 'adaptation':
      return rule({});
    case 'brussels':
      return rule({ asked: [['annexCode']], optional: ['rd'], offForm: ['annexCode', 'rd'] });
  }
}

export const FLEMISH_KINDS: readonly PremiumKind[] = [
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
];
/** The kinds a region's rules know; none where Flie has no rule source. */
export function kindsOf(region: Region | null): readonly PremiumKind[] {
  if (region === 'flanders') return FLEMISH_KINDS;
  return region === 'brussels' ? ['brussels'] : [];
}

/** Where a roof's or a floor's insulation can go. */
export function placementsOf(kind: PremiumKind): readonly string[] {
  return kind === 'floor-insulation' ? ['ground', 'cellar'] : ['pitched', 'flat', 'attic'];
}

export interface PremiumLine {
  readonly kind: PremiumKind;
  readonly values: Partial<Record<PremiumField, string>>;
}
export interface PremiumSheet {
  readonly worksiteId: string | null;
  readonly applied: PremiumApplied | null;
  readonly applicantNamed: 'yes' | 'no' | null;
  readonly worksDoneOn: string | null;
  readonly lines: Readonly<Record<string, PremiumLine>>;
  readonly version: number;
}
export interface PremiumSite {
  readonly id: string;
  readonly label: string;
  readonly address: string;
  readonly region: Region | null;
}
export interface PremiumSources {
  readonly sites: readonly PremiumSite[];
  readonly declarations: readonly {
    readonly worksiteId: string;
    readonly reference: string;
    readonly startsOn: string;
  }[];
  readonly orders: readonly {
    readonly id: string;
    readonly worksiteId: string;
    readonly title: string;
    readonly plannedOn: string;
  }[];
  readonly photos: readonly {
    readonly id: string;
    readonly orderId: string;
    readonly worksiteId: string;
    readonly orderTitle: string;
    readonly addedAt: string;
  }[];
  /** Workers' recorded certificates with a number, while the company chose it (ADR 0211). */
  readonly certificates?: readonly {
    readonly number: string;
    readonly label: string;
    readonly workerName: string;
    readonly validUntil: string | null;
  }[];
  /** The product facts typed on the quotation line that an invoice line bills (ADR 0166). */
  readonly quoted: Readonly<Record<string, PremiumLine>>;
}

/**
 * The product facts a quotation line can hold; the server takes no others. Amounts, dates, the
 * photo and the number of a person's certificate belong to the works and the invoice.
 */
export const QUOTED_FIELDS: readonly PremiumField[] = [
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
/** The facts to type on a quotation line of this kind. */
export function quotedFieldsOf(kind: PremiumKind): PremiumField[] {
  const { asked, optional } = kindRule(kind, null);
  return [...asked.flat(), ...optional].filter((field) => QUOTED_FIELDS.includes(field));
}

/**
 * What an invoice line takes over from its quotation line, or null when the region does not know
 * the kind. An area billed in square metres is the area placed, so it goes before the quoted one.
 */
export function takenOver(
  line: Pick<InvoiceLine, 'unit' | 'quantityThousandths'>,
  quoted: PremiumLine | undefined,
  region: Region | null,
): PremiumLine | null {
  if (quoted === undefined || !kindsOf(region).includes(quoted.kind)) return null;
  const billed = line.unit === 'square-metre' && quotedFieldsOf(quoted.kind).includes('area');
  const area = Math.round(line.quantityThousandths / 10) / 100;
  return billed && area > 0
    ? { kind: quoted.kind, values: { ...quoted.values, area: String(area) } }
    : quoted;
}

export interface PremiumContent {
  readonly title: string;
  readonly sections: readonly PremiumSection[];
}
export interface PremiumSection {
  readonly heading: string;
  readonly rows: readonly { readonly label: string; readonly value: string }[];
  readonly texts: readonly string[];
  readonly photo: string | null;
}
export interface PremiumStatement {
  readonly id: string;
  readonly rulesVersion: number;
  readonly content: PremiumContent;
  readonly issuedAt: string;
}
export interface PremiumRecord {
  readonly sheet: PremiumSheet;
  readonly sources: PremiumSources;
  readonly statements: readonly PremiumStatement[];
}

export type PremiumParticular =
  | 'customer'
  | 'site-address'
  | 'seller-address'
  | 'seller-number'
  | 'bank-account'
  | 'delivery-date';

export type PremiumNote = { readonly tone: 'missing' | 'check' | 'info' } & (
  | {
      readonly id:
        | 'no-site'
        | 'region-unknown'
        | 'wallonia'
        | 'no-lines'
        | 'applied-unknown'
        | 'not-named'
        | 'name-unknown'
        | 'no-works-date'
        | 'no-site-address'
        | 'brussels-suspended'
        | 'brussels-attestation'
        | 'brussels-annex'
        | 'brussels-legal-form'
        | 'subcontractor'
        | 'pump-apply-by';
    }
  | { readonly id: 'apply-by'; readonly region: 'flanders' | 'brussels'; readonly date: string }
  | { readonly id: 'brussels-particulars'; readonly items: readonly PremiumParticular[] }
  | {
      readonly id: 'below-minimum';
      readonly category: PremiumCategory;
      readonly cents: number;
    }
  | {
      readonly id:
        | 'other-region'
        | 'credited'
        | 'ventilation-missing'
        | 'inspection-early'
        | 'split'
        | 'photo-gone'
        | 'adaptation'
        | 'pump-statement'
        | 'pump-only-heating'
        | 'asbestos-cost';
      readonly line: InvoiceLine;
    }
  | {
      readonly id: 'fields';
      readonly line: InvoiceLine;
      readonly groups: readonly (readonly PremiumField[])[];
    }
  | { readonly id: 'limit'; readonly line: InvoiceLine; readonly limit: PremiumLimit }
  | { readonly id: 'together'; readonly line: InvoiceLine; readonly kinds: readonly PremiumKind[] }
);

export interface PremiumEntry {
  readonly line: InvoiceLine;
  readonly kind: PremiumKind;
  readonly rule: KindRule;
  readonly values: PremiumLine['values'];
}

const filled = (value: string | null | undefined): boolean => (value ?? '').trim() !== '';
const isCredited = (line: InvoiceLine): boolean => line.creditedBy?.state === 'issued';
const cents = (value: string | undefined): number | null =>
  value === undefined ? null : Math.round(Number(value) * 100);

/** The same day `months` later, or the last day of that month. */
export function monthsLater(date: string, months: number): string {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 1 + months, Math.min(day, last)))
    .toISOString()
    .slice(0, 10);
}

export const siteOf = (sheet: PremiumSheet, sources: PremiumSources): PremiumSite | null =>
  sources.sites.find((site) => site.id === sheet.worksiteId) ?? null;

/** The invoice lines marked for a premium that the region's rules know, in invoice order. */
export function premiumEntries(
  detail: InvoiceDetail,
  sheet: PremiumSheet,
  region: Region | null,
): PremiumEntry[] {
  const known = kindsOf(region);
  return detail.lines.flatMap((line) => {
    const marked = sheet.lines[line.id];
    return marked === undefined || !known.includes(marked.kind) || isCredited(line)
      ? []
      : [
          {
            line,
            kind: marked.kind,
            rule: kindRule(marked.kind, sheet.applied),
            values: marked.values,
          },
        ];
  });
}

/** The limits that a recorded value does not meet; an absent value passes none. */
function limitsPassed({ limits }: KindRule, values: PremiumLine['values']): PremiumLimit[] {
  return limits.filter(({ field, min, max }) => {
    const value = values[field];
    if (value === undefined) return false;
    return Number(value) < (min ?? -Infinity) || Number(value) > (max ?? Infinity);
  });
}

/**
 * What a quotation line still lacks for the premium sheet, and the values the region would not
 * accept, by the current rules. Only facts a quotation can hold count; the area of a line in square
 * metres is its quantity, as in `takenOver`.
 */
export function quotedGaps(
  { kind, values }: PremiumLine,
  squareMetres: boolean,
): {
  readonly groups: readonly (readonly PremiumField[])[];
  readonly limits: readonly PremiumLimit[];
} {
  const asked = kindRule(kind, null);
  return {
    groups: asked.asked.filter(
      (group) =>
        group.every((field) => QUOTED_FIELDS.includes(field)) &&
        !(squareMetres && group.includes('area')) &&
        !group.some((field) => filled(values[field])),
    ),
    limits: limitsPassed(asked, values),
  };
}

/** What one marked line still lacks or should have looked at. */
function lineNotes(
  entry: PremiumEntry,
  entries: readonly PremiumEntry[],
  sheet: PremiumSheet,
  sources: PremiumSources,
): PremiumNote[] {
  const { line, kind, rule: asked, values } = entry;
  const notes: PremiumNote[] = [];
  const groups = asked.asked.filter((group) => !group.some((field) => filled(values[field])));
  if (groups.length > 0)
    notes.push({ id: 'fields', tone: kind === 'brussels' ? 'check' : 'missing', line, groups });
  if (values.ventilation === 'none')
    notes.push({ id: 'ventilation-missing', tone: 'missing', line });
  for (const limit of limitsPassed(asked, values))
    notes.push({ id: 'limit', tone: 'check', line, limit });
  const { inspectedOn, photo } = values;
  if (inspectedOn !== undefined && sheet.worksDoneOn !== null && inspectedOn < sheet.worksDoneOn)
    notes.push({ id: 'inspection-early', tone: 'check', line });
  const [material, placement] = [cents(values.materialCost), cents(values.placementCost)];
  if (material !== null && placement !== null && material + placement !== line.netCents)
    notes.push({ id: 'split', tone: 'check', line });
  if (photo !== undefined && !sources.photos.some((p) => `${p.orderId}/${p.id}` === photo))
    notes.push({ id: 'photo-gone', tone: 'missing', line });
  if (asked.together.length > 0 && !entries.some((other) => asked.together.includes(other.kind)))
    notes.push({ id: 'together', tone: 'check', line, kinds: asked.together });
  if (kind === 'adaptation') notes.push({ id: 'adaptation', tone: 'check', line });
  if (kind === 'heat-pump') notes.push({ id: 'pump-statement', tone: 'info', line });
  // Art. 2, 1°, i), 7), and art. 2, 7°, c), 4), of the ministerial decree of 25 February 2026.
  if (sheet.applied !== 'before-march-2026') {
    if (kind === 'heat-pump' && values.pumpType === 'air-water')
      notes.push({ id: 'pump-only-heating', tone: 'info', line });
    if (kind === 'asbestos-roof') notes.push({ id: 'asbestos-cost', tone: 'info', line });
  }
  return notes;
}

/**
 * Energiebesluit, art. 6.4.1/1/1, first paragraph, 2° to 5°: amounts for applications up to this day.
 * The region's page says for whom: investors and owner-occupiers in income category 1 or 2.
 */
const PUMP_LAST_DAY = '2027-12-31';

function flemishNotes(
  entries: readonly PremiumEntry[],
  detail: InvoiceDetail,
  sheet: PremiumSheet,
): PremiumNote[] {
  const notes: PremiumNote[] = [];
  if (sheet.applied === null) notes.push({ id: 'applied-unknown', tone: 'check' });
  const totals = new Map<PremiumCategory, number>();
  for (const { line, rule: asked } of entries)
    if (asked.category !== null)
      totals.set(asked.category, (totals.get(asked.category) ?? 0) + line.netCents);
  for (const [category, total] of totals)
    if (total < 100_000) notes.push({ id: 'below-minimum', tone: 'check', category, cents: total });
  if (entries.some((entry) => entry.rule.form !== null))
    notes.push({ id: 'subcontractor', tone: 'info' });
  // At most two years old on the day of the application (art. 5.191, § 1).
  if (detail.invoice.issuedOn !== null) {
    const date = monthsLater(detail.invoice.issuedOn, 24);
    notes.push({ id: 'apply-by', tone: 'info', region: 'flanders', date });
    // Not every customer: Flie never asks the income, so the office asks the customer.
    if (
      date > PUMP_LAST_DAY &&
      sheet.applied !== 'before-march-2026' &&
      entries.some(({ kind }) => kind === 'heat-pump' || kind === 'heat-pump-boiler')
    )
      notes.push({ id: 'pump-apply-by', tone: 'check' });
  }
  return notes;
}

function brusselsNotes(
  entries: readonly PremiumEntry[],
  detail: InvoiceDetail,
  sheet: PremiumSheet,
  site: PremiumSite,
  settings: SellerDetails | null,
): PremiumNote[] {
  const { invoice } = detail;
  const seller = invoice.state === 'issued' ? invoice : settings;
  const present: Readonly<Record<PremiumParticular, boolean>> = {
    customer: filled(invoice.billToName),
    'site-address': filled(site.address),
    'seller-address': filled(seller?.sellerAddress),
    'seller-number': filled(seller?.sellerVatNumber),
    'bank-account': filled(seller?.sellerBankAccount),
    'delivery-date': sheet.worksDoneOn !== null,
  };
  const items = (Object.keys(present) as PremiumParticular[]).filter((item) => !present[item]);
  const notes: PremiumNote[] = [{ id: 'brussels-suspended', tone: 'check' }];
  if (items.length > 0) notes.push({ id: 'brussels-particulars', tone: 'missing', items });
  notes.push({ id: 'brussels-legal-form', tone: 'check' });
  notes.push({ id: 'brussels-attestation', tone: 'check' });
  if (entries.some((entry) => filled(entry.values.annexCode)))
    notes.push({ id: 'brussels-annex', tone: 'check' });
  // Within 12 months of the final invoice (art. 12, § 1); Flie does not know which one is final.
  if (invoice.issuedOn !== null)
    notes.push({
      id: 'apply-by',
      tone: 'info',
      region: 'brussels',
      date: monthsLater(invoice.issuedOn, 12),
    });
  return notes;
}

export interface SellerDetails {
  readonly sellerName: string;
  readonly sellerAddress: string;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
}

const TONES = ['missing', 'check', 'info'] as const;

/** The advice for one invoice: what is missing first, then what to check, then what to know. */
export function premiumNotes(
  detail: InvoiceDetail,
  sheet: PremiumSheet,
  sources: PremiumSources,
  settings: SellerDetails | null,
): PremiumNote[] {
  const site = siteOf(sheet, sources);
  if (site === null) return [{ id: 'no-site', tone: 'missing' }];
  if (site.region === null) return [{ id: 'region-unknown', tone: 'missing' }];
  if (site.region === 'wallonia') return [{ id: 'wallonia', tone: 'check' }];
  const entries = premiumEntries(detail, sheet, site.region);
  const notes: PremiumNote[] = [];
  if (entries.length === 0) notes.push({ id: 'no-lines', tone: 'missing' });
  if (sheet.applicantNamed === 'no') notes.push({ id: 'not-named', tone: 'missing' });
  if (sheet.applicantNamed === null) notes.push({ id: 'name-unknown', tone: 'check' });
  if (site.region === 'brussels') {
    notes.push(...brusselsNotes(entries, detail, sheet, site, settings));
  } else {
    if (sheet.worksDoneOn === null) notes.push({ id: 'no-works-date', tone: 'missing' });
    if (!filled(site.address)) notes.push({ id: 'no-site-address', tone: 'missing' });
    notes.push(...flemishNotes(entries, detail, sheet));
  }
  const known = kindsOf(site.region);
  for (const line of detail.lines) {
    const marked = sheet.lines[line.id];
    if (marked === undefined) continue;
    if (!known.includes(marked.kind)) notes.push({ id: 'other-region', tone: 'check', line });
    else if (isCredited(line)) notes.push({ id: 'credited', tone: 'check', line });
  }
  for (const entry of entries) notes.push(...lineNotes(entry, entries, sheet, sources));
  return TONES.flatMap((tone) => notes.filter((note) => note.tone === tone));
}

const HOUSING = 'Besluit Vlaamse Codex Wonen van 2021';
const BRUSSELS = 'Regeringsbesluit van 31 maart 2022';
/** The text a note rests on, by its official name; null for a note about Flie's own records. */
export function noteSource(note: PremiumNote, applied: PremiumApplied | null): string | null {
  const decree =
    applied === 'before-march-2026'
      ? 'Ministerieel besluit van 26 juni 2025, art. 2-3'
      : 'Ministerieel besluit van 25 februari 2026, art. 2, 3 en 6';
  switch (note.id) {
    case 'wallonia':
      return 'Arrêté du Gouvernement wallon du 24 septembre 2026, art. 1-2';
    case 'pump-apply-by':
      return 'Energiebesluit van 19 november 2010, art. 6.4.1/1/1; vlaanderen.be, Mijn VerbouwPremie voor warmtepomp';
    case 'applied-unknown':
      return 'Ministerieel besluit van 25 februari 2026, art. 8';
    case 'not-named':
    case 'name-unknown':
      return `${HOUSING}, art. 5.191, § 1; ${BRUSSELS}, art. 1, 9°`;
    case 'below-minimum':
      return `${HOUSING}, art. 5.189, § 6`;
    case 'together':
      return `${HOUSING}, art. 5.189, §§ 2-3`;
    case 'ventilation-missing':
      return 'Ministerieel besluit van 28 juni 2022, art. 5';
    case 'inspection-early':
      return `${HOUSING}, art. 5.189, § 2, 6°`;
    case 'apply-by':
      return note.region === 'flanders'
        ? `${HOUSING}, art. 5.191, § 1`
        : `${BRUSSELS}, art. 12, § 1`;
    case 'brussels-particulars':
    case 'brussels-legal-form':
      return `${BRUSSELS}, art. 1, 9°`;
    case 'brussels-attestation':
      return `${BRUSSELS}, art. 1, 4°`;
    case 'brussels-annex':
      return 'Ministerieel besluit van 19 december 2022, bijlage 1';
    case 'brussels-suspended':
      return 'environnement.brussels, primes RENOLUTION';
    case 'subcontractor':
      return 'Mijn VerbouwPremie, attesten voor de aannemer';
    case 'fields': {
      if (note.groups.some((group) => group.includes('inspectedOn')))
        return `${HOUSING}, art. 5.189, § 2, 6°`;
      return note.groups.some((group) => group.includes('annexCode'))
        ? 'Ministerieel besluit van 19 december 2022, bijlage 1'
        : decree;
    }
    case 'limit':
    case 'split':
    case 'no-works-date':
    case 'pump-statement':
    case 'pump-only-heating':
    case 'asbestos-cost':
      return decree;
    default:
      return null;
  }
}
