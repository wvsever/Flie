import { addMonths } from './maintenance-rules';

/** The facts of the premium for an asbestos roof replaced under solar panels (BC111, ADR 0218). */
export const ROOF_ANSWERS = ['home', 'heated', 'before2006', 'rebuilt'] as const;
/** Kinds of asbestos roofing, for the papers only: covering and underlay can lie on one roof. */
export const ROOF_KINDS = ['corrugatedDm2', 'slatesDm2', 'underlayDm2'] as const;
export const ROOF_PRICES = ['removalCents', 'disposalCents'] as const;
export const ROOF_DAYS = [
  'quoteSignedOn',
  'firstInvoiceOn',
  'activationOn',
  'serviceOn',
  'notifiedOn',
  'paymentAskedOn',
] as const;
export const ROOF_PAPERS = [
  'removalPrice',
  'disposalPrice',
  'areaPerKind',
  'worksDeclaration',
  'fullyRemoved',
  'roofRenewed',
  'notHeated',
  'handlingCertificate',
  'goodPractice',
  'ownSite',
  'installerCertificate',
] as const;
export type RoofAnswer = (typeof ROOF_ANSWERS)[number];
export type RoofDay = (typeof ROOF_DAYS)[number];
export type RoofPaper = (typeof ROOF_PAPERS)[number];
/** Typed with two decimals and kept as whole hundredths. */
export type RoofAmount =
  'clearedDm2' | (typeof ROOF_KINDS)[number] | (typeof ROOF_PRICES)[number] | 'panelDm2';

export type RoofFacts = Readonly<
  Record<RoofAnswer, boolean | null> &
    Record<RoofAmount | 'panelCount', number | null> &
    Record<RoofDay, string | null>
> & { readonly papers: readonly RoofPaper[] };
export type RoofPremium = RoofFacts & { readonly projectId: string; readonly version: number };
export interface RoofPremiumPage {
  readonly projectLabel: string;
  readonly premium: RoofPremium | null;
  readonly inFlanders: boolean;
}

/** Energy Decision of 19 November 2010, art. 6.4.1/5/2, § 3. */
const LAST_ACTIVATION = '2029-12-31';
const LAST_NOTICE = '2031-09-30';
const LAST_REQUEST = '2031-12-31';
/** € 12 per m² is 12 cents per square decimetre. */
const CENTS_PER_DM2 = 12;

/** Why this building gives no premium; empty when nothing recorded rules it out. */
export type RoofExclusion = 'flanders' | RoofAnswer;
export function exclusions(facts: RoofFacts | null, inFlanders: boolean): RoofExclusion[] {
  return [
    ...(inFlanders ? [] : (['flanders'] as const)),
    ...ROOF_ANSWERS.filter((field) => facts?.[field] === (field !== 'before2006')),
  ];
}

export interface RoofAmounts {
  readonly full: number;
  /** Removal and disposal together, without VAT; null while one of the two is not known. */
  readonly cost: number | null;
  readonly premium: number;
}

/** "12 euro per m2 dakoppervlakte", never more than the cost of removal and disposal. */
export function roofAmounts(facts: RoofFacts): RoofAmounts | null {
  // The roof area, so a covering and its underlay count once.
  const area = facts.clearedDm2 ?? 0;
  if (area === 0) return null;
  const full = area * CENTS_PER_DM2;
  const { removalCents, disposalCents } = facts;
  const cost =
    removalCents === null || disposalCents === null ? null : removalCents + disposalCents;
  return { full, cost, premium: cost === null ? full : Math.min(full, cost) };
}

/** The panels in square decimetres and the tenth of the cleared roof they must reach. */
export function panelShare(
  facts: RoofFacts,
): { readonly panels: number; readonly needed: number; readonly enough: boolean } | null {
  const area = facts.clearedDm2 ?? 0;
  const { panelCount, panelDm2 } = facts;
  if (area === 0 || panelCount === null || panelDm2 === null) return null;
  const panels = panelCount * panelDm2;
  return { panels, needed: Math.ceil(area / 10), enough: panels * 10 >= area };
}

export type RoofDateNote =
  | 'quoteOutside'
  | 'invoiceMissing'
  | 'invoiceOld'
  | 'activateBy'
  | 'activatedLate'
  | 'serviceEarly'
  | 'notifyBy'
  | 'notifiedLate'
  | 'notifiedEarly'
  | 'askBy'
  | 'askedLate';
export interface DateLine {
  readonly note: RoofDateNote;
  /** The last day, or for `serviceEarly` the first day that counts. */
  readonly date: string;
  readonly warn: boolean;
}

const first = (...days: readonly (string | null)[]): string =>
  days.filter((day) => day !== null).sort()[0] ?? '';

/** What the recorded days say, in the order in which they must happen. */
export function dateLines(facts: RoofFacts, today: string): DateLine[] {
  const { quoteSignedOn, firstInvoiceOn, activationOn, serviceOn, notifiedOn, paymentAskedOn } =
    facts;
  const lines: DateLine[] = [];
  const by = (note: RoofDateNote, date: string): void => {
    lines.push({ note, date, warn: date < today });
  };
  const late = (note: RoofDateNote, done: string, date: string): void => {
    if (done > date) lines.push({ note, date, warn: true });
  };
  if (activationOn === null) by('activateBy', LAST_ACTIVATION);
  else {
    late('activatedLate', activationOn, LAST_ACTIVATION);
    // The signed quotation goes with the request and is at most two years older.
    if (
      quoteSignedOn !== null &&
      (quoteSignedOn > activationOn || addMonths(quoteSignedOn, 24) < activationOn)
    )
      lines.push({ note: 'quoteOutside', date: activationOn, warn: true });
    // So does an invoice for at least a tenth of the removal.
    if (firstInvoiceOn !== null && firstInvoiceOn > activationOn)
      lines.push({ note: 'invoiceMissing', date: activationOn, warn: true });
    if (firstInvoiceOn !== null && addMonths(firstInvoiceOn, 24) < activationOn)
      lines.push({ note: 'invoiceOld', date: activationOn, warn: true });
  }
  if (serviceOn !== null && firstInvoiceOn !== null && serviceOn < firstInvoiceOn)
    lines.push({ note: 'serviceEarly', date: firstInvoiceOn, warn: true });
  const notice = first(
    serviceOn === null ? null : addMonths(serviceOn, 3),
    activationOn === null ? null : addMonths(activationOn, 24),
    LAST_NOTICE,
  );
  if (notifiedOn !== null) {
    late('notifiedLate', notifiedOn, notice);
    // "binnen de twee jaar na de aanvraag tot activatie".
    if (activationOn !== null && notifiedOn < activationOn)
      lines.push({ note: 'notifiedEarly', date: activationOn, warn: true });
  } else if (serviceOn !== null || activationOn !== null) by('notifyBy', notice);
  if (notifiedOn !== null) {
    const request = first(addMonths(notifiedOn, 3), LAST_REQUEST);
    if (paymentAskedOn === null) by('askBy', request);
    else late('askedLate', paymentAskedOn, request);
  }
  return lines;
}
